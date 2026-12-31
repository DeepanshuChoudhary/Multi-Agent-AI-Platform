import api from "../../utils/axios"

const sendMessage = async(payload) => {
    
    try{

        const { data } = await api.post("/api/agent/chat", payload)
        console.log("sendMessage: ", data)

        return data

    }
    catch(error) {
        console.error("Send Message Error: ", error)
        return null
    }

}

export default sendMessage
