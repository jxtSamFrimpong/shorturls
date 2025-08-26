import '../../styles/login.css'
import Footer from '../../components/Footer'
import { login } from '../../services/login'
import { useState } from 'react'
import {
 Link, useNavigate
} from 'react-router-dom'

const Login = ()=> {
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleEmailChange = (e) => {
        e.preventDefault()
        console.debug(e.target.value)
        setEmail(e.target.value)
    }

    const handlePasswordChange = (e) => {
        // Handle password input change if needed
        e.preventDefault()
        console.debug(e.target.value)
        setPassword(e.target.value)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const loggedIn = await login(email, password)
        console.info('logged In')
        console.debug(loggedIn)
         localStorage.setItem('authToken', loggedIn.token);
         //TODO snackbar for successful login
         navigate('/')
    }

    return (
        <div className="container">
        <nav>
            <a href="/" className="logo">
                <div className="logo-circle"></div>
                SHORTEN.IT
            </a>
        </nav>

        <div className="login-container">
            <h1 className="login-title">Login</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Email</label>
                    <input 
                        type="text" 
                        className="form-input" 
                        placeholder="Enter your Email"
                        value={email}
                        onChange={handleEmailChange}
                        autoComplete="email"
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input 
                        type="password" 
                        className="form-input" 
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        value={password}
                        onChange={handlePasswordChange}
                    />
                </div>
                <button type="submit" className="login-btn">LOGIN</button>
            </form>
            <div className='container signin'>
                <span>
                    {"Don't have an Account ?"}
                </span>
                <span><Link to='/signup' >Sign up</Link></span>
            </div>
        </div>
        <Footer />
    </div>
    )
}

export default Login