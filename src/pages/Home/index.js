import { useState, } from "react"
import './styles.css'
import { Link } from "react-router-dom"
import GoogleLogo from '../../assets/google.svg'
import AppleLogo from '../../assets/apple.svg'
import { appleProvider, auth, googleProvider } from '../../firebaseConnection'

import { useNavigate } from "react-router-dom"
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth"

export default function Home() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    async function handleLogin(e) {
        e.preventDefault()

        if (email !== "" && password !== "") {

            await signInWithEmailAndPassword(auth, email, password)
                .then(() => {
                    navigate('/admin', { replace: true })
                })
                .catch(() => {
                    console.log("Error logging in.")
                })

            return
        }

        alert("Preencha todos os campos.")
    }

    async function handleGoogleLogin() {
        try {
            await signInWithPopup(auth, googleProvider);
            navigate('/admin', { replace: true });
        } catch (error) {
            console.log("Google login error:", error);
        }
    }

    async function handleAppleLogin() {
        try {
            await signInWithPopup(auth, appleProvider);
            navigate('/admin', { replace: true });
        } catch (error) {
            console.log("Apple login error:", error);
        }
    }

    return (
        <div className="home-container">
            <h1>To Do List</h1>
            <span>Manage your schedule easily and quickly.</span>

            <form className="form" onSubmit={handleLogin}>
                <input type="email"
                    placeholder="E-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Log in</button>
            </form>

            <div className="social-login">
                <p>Or authorize with</p>
                <div>
                    <button onClick={handleGoogleLogin}><img src={GoogleLogo} alt="google icon" />Google</button>
                    <button onClick={handleAppleLogin}><img src={AppleLogo} alt="apple icon" />Apple</button>
                </div>
            </div>

            <div className="other">
                <Link to={'/forgot-password'} className="forgot-password">Forgot password?</Link>
                <p className="button-link">Don't have an account? <Link to={'/register'}>Sign up</Link></p>
            </div>
        </div>
    )
}
