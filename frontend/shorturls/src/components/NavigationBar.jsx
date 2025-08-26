import {
  BrowserRouter as Router,
  Routes, Route, Link
} from 'react-router-dom'

const NavigationBar = ()=> {
    return (
        <nav>
            <Link to={'/'} className="logo">
                <div className="logo">
                    SHORTEN.IT
                </div>
            </Link>
            <Link to={'/login'} className="login-button">
                LOGIN
            </Link>
        </nav>
    )
}

export default NavigationBar