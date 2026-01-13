import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import GoogleLogo from '../../assets/google.svg'
import AppleLogo from '../../assets/apple.svg'
import { appleProvider, auth, googleProvider } from '../../firebaseConnection'
import {
    createUserWithEmailAndPassword,
    signInWithPopup
} from "firebase/auth"


export default function Register() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [passwordConfirm, setPasswordConfirm] = useState('')
    const navigate = useNavigate()

    async function handleRegister(e) {
        e.preventDefault()

        if (!email || !password || !passwordConfirm) {
            alert("Fill in all the fields.")
            return
        }

        if (password !== passwordConfirm) {
            alert("The passwords don't match.")
            return
        }

        await createUserWithEmailAndPassword(auth, email, password)
            .then(() => {
                navigate('/admin', { replace: true })
            })
            .catch(() => {
                console.log("Error registering.")
            })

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
            <h1>Register</h1>
            <span>Let's create your account.</span>

            <form className="form" onSubmit={handleRegister}>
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

                <input type="password"
                    placeholder="Confirm your password"
                    value={passwordConfirm}
                    onChange={(e) => setPasswordConfirm(e.target.value)}
                />

                <button type="submit">Register</button>
            </form>

            <div className="social-login">
                <p>Or authorize with</p>
                <div>
                    <button onClick={handleGoogleLogin}><img src={GoogleLogo} alt="google icon" />Google</button>
                    <button onClick={handleAppleLogin}><img src={AppleLogo} alt="apple icon" />Apple</button>
                </div>
            </div>

            <div className="other">
                <p className="button-link">Do you have an account? <Link to={'/'}>Log in</Link></p>
            </div>
        </div>
    )
} 
