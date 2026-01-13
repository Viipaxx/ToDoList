import { useState, useEffect, useMemo } from 'react'
import './styles.css'

import { auth, db } from '../../firebaseConnection'
import { signOut } from 'firebase/auth'

import {
  addDoc,
  collection,
  onSnapshot,
  query,
  orderBy,
  where,
  doc,
  deleteDoc,
  updateDoc
} from 'firebase/firestore'

export default function Admin() {
  const [inputTask, setInputTask] = useState('')
  const [user, setUser] = useState({})
  const [edit, setEdit] = useState({})
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    async function loadTasks() {

      const userDetail = localStorage.getItem("@detailUser")
      setUser(JSON.parse(userDetail))

      if (userDetail) {
        const data = JSON.parse(userDetail);

        const taskRef = collection(db, "tasks")
        const q = query(taskRef, orderBy("created", "desc"), where("userUid", "==", data?.uid))

        const unsub = onSnapshot(q, (snapshot) => {
          let taskList = [];

          snapshot.forEach((doc) => {
            taskList.push({
              id: doc.id,
              taskName: doc.data().taskName,
              userUid: doc.data().userUid,
              status: doc.data().status
            })
          })

          setTasks(taskList);

        })
      }
    }

    loadTasks();
  }, [])

  async function handleRegister(e) {
    e.preventDefault();

    if (inputTask === '') {
      alert("Enter something...")
      return;
    }

    if (edit?.id) {
      handleUpdateTask();
      return;
    }

    await addDoc(collection(db, "tasks"), {
      taskName: inputTask,
      created: new Date(),
      userUid: user?.uid,
      status: 'in progress'
    })
      .then(() => {
        console.log("TAREFA REGISTRADA")
        setInputTask('')
      })
      .catch((error) => {
        console.log("Error adding " + error)
      })

  }

  async function handleLogout() {
    localStorage.setItem('@detailUser', null)
    await signOut(auth)
  }

  async function deleteTask(id) {
    const docRef = doc(db, "tasks", id)
    await deleteDoc(docRef)
  }

  function updateTask(item) {
    setInputTask(item.taskName)
    setEdit(item);
  }

  async function handleCompleteTask(task) {
    const docRef = doc(db, "tasks", task.id)

    if (task.status === 'in progress') {

      await updateDoc(docRef, {
        status: 'completed'
      })
        .then(() => {
          console.log("Task completed.")
        })
        .catch(() => console.log("Error editing."))

      return
    }

    await updateDoc(docRef, {
      status: 'in progress'
    })
      .then(() => {
        console.log("Task in progress.")
      })
      .catch(() => {
        console.log("Error editing")
      })

  }

  async function handleUpdateTask() {
    const docRef = doc(db, "tasks", edit?.id)
    await updateDoc(docRef, {
      taskName: inputTask
    })
      .then(() => {
        console.log("TAREFA ATUALIZADA")
        setInputTask('')
        setEdit({})
      })
      .catch(() => {
        console.log("ERRO AO ATUALIZAR")
        setInputTask('')
        setEdit({})
      })
  }

  const taskToDo = useMemo(() => {
    return tasks.filter(task => task?.status === 'in progress').length
  }, [tasks])

  return (
    <div className="admin-container">
      {console.log(tasks)}
      <h1>Your To Do</h1>

      <form className="form-task" onSubmit={handleRegister}>
        <input
          type='text'
          placeholder="Add new task"
          value={inputTask}
          onChange={(e) => setInputTask(e.target.value)}
        />

        {Object.keys(edit).length > 0 ? (
          <button className="btn-register" type="submit">✓</button>
        ) : (
          <button className="btn-register" type="submit">+</button>
        )}
      </form>

      <ul className="tasks">

        {tasks.length === 0 && <span className='no-tasks'>{'< '}There are no tasks at the moment. Add new tasks.{' />'}</span>}

        {tasks.map(task => (
          <li className={`task ${task.status === 'completed' ? 'completed' : ''}`} key={task.id}>
            <input
              type="checkbox"
              checked={task.status === 'completed'}
              onChange={() => handleCompleteTask(task)}
            />

            <p>{task.taskName}</p>

            <div>
              <button onClick={() => updateTask(task)}>✏️</button>
              <button onClick={() => deleteTask(task.id)}>❌</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="positive-message">
        <p>Your remaining todos: {taskToDo}</p>
        <span>“Doing what you love is the cornerstone of having abundance in your life.” — Wayne Dyer</span>
      </div>

      <button className="btn-logout" onClick={handleLogout}>Log out</button>

    </div>
  )
}