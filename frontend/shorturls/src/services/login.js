import axios from 'axios'

const login = async (email, password) => {
    console.debug('Attempting login with', email, password)
    try {
        const baseURL = import.meta.env.VITE_BASE_URL
        const loginRoute = import.meta.env.VITE_LOGIN_ROUTE
        const response = await axios.post(`${baseURL}${loginRoute}`, {
            email,
            passwd: password
        }, 
        // {
        //     withCredentials: true //TODO: experiment with session based auth (cookies etc) in order to actually make this config useful
        // }
    )
        return response.data
    } catch (error) {
        console.error('Login failed:', error)
        throw error
    }
}

export { login }