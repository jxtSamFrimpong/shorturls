import axios from "axios"

const signup = async({fname, lname, email, password}) => {
    console.debug('Attempting login with', fname, lname, email, password)
    try {
        const baseURL = import.meta.env.VITE_BASE_URL
        const usersRoute = import.meta.env.VITE_USERS_ROUTE
        const response = await axios.post(`${baseURL}${usersRoute}`, {
            fname,
            lname,
            email,
            passwd: password
        }, 
        // {
        //     withCredentials: true //TODO: experiment with session based auth (cookies etc) in order to actually make this config useful
        // }
    )
        return response.data
    } catch (error) {
        console.error('Signup failed:', error)
        throw error
    }   
}

export default signup;