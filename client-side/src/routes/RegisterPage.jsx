import { useState } from "react";

function Register() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [emailErrorMessage, setEmailErrorMessage] = useState("")
    const [passwordErrorMessage, setPasswordErrorMessage] = useState("")
    const [message, setMessage] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const registerUser = async (e) => {

    }


return (
    <h1>Sign Up</h1>
)
}
export default Register;