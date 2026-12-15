import { signInWithPopup } from "firebase/auth"
import { auth, googleProvider } from "../utils/firebase"
import api from "../utils/axios"

const App = () => {

    const handleLogin = async (token) => {

        try {

            const { data } = await api.post("/auth/login", { token })

            console.log("data handleLogin: ", data)

        }
        catch (err) {
            console.log("There are some issue in handleLogin: ", err)
        }

    }

    const googleLogin = async () => {
        try {
            const data = await signInWithPopup(auth, googleProvider)
            const token = await data.user.getIdToken()

            console.log("token Frontend App.jsx: ########## ", token)

            await handleLogin(token)
            console.log(data);
        }
        catch(error) {
            console.error("User have close the popup without login", error.message)
        }
    }

    return (
        <div className="bg-black h-screen flex items-center justify-center">
            <button
                className="text-white text-2xl font-bold border-2 rounded-2xl bg-blue-500 border-white p-10"
                onClick={googleLogin}
            >
                Continue with google
            </button>
        </div>
    )
}

export default App