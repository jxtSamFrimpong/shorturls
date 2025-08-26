import '../../styles/login.css'
import Footer from '../../components/Footer'
import { useState } from "react"
import signup from "../../services/signup"
import {
 Link, useNavigate
} from 'react-router-dom'

const SingUp = ()=> {

    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [fname, setFname] = useState('')
    const [lname, setLname] = useState('')

    const handleFnameChange = (e) => {
        e.preventDefault()
        console.debug(e.target.value)
        setFname(e.target.value)
    }

    const handleLnameChange = (e) => {
        e.preventDefault()
        console.debug(e.target.value)
        setLname(e.target.value)
    }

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
        const signUp = await signup({fname, lname, email, password})
        console.info('User Created')
        console.debug(signUp)
        //Snackbar for successful signup
        navigate('/login')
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
            <h1 className="login-title">Sign Up</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">First Name</label>
                    <input 
                        type="text" 
                        className="form-input" 
                        placeholder="Enter your First Name"
                        value={fname}
                        onChange={handleFnameChange}
                        autoComplete="fname"
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Last Name</label>
                    <input 
                        type="text" 
                        className="form-input" 
                        placeholder="Enter your Surname"
                        value={lname}
                        onChange={handleLnameChange}
                        autoComplete="lname"
                    />
                </div>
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
                <button type="submit" className="login-btn">Sign Up</button>
            </form>
            <div className='container signin'>
                <span>
                    {"Already have an Account ?"}
                </span>
                <span><Link to='/login' >Login</Link></span>
            </div>
        </div>
        <Footer />
    </div>
    )
}

export default SingUp;