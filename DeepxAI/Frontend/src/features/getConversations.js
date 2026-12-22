import api from "../../utils/axios"

export const getConversations = async() => {

    try{

        const { data } = api.get("/api/chat/get-conversations")
        console.log(data)

        return data
    }
    catch(error) {
        console.error("Get conversation error: ", error)
        return []
    }

}