import api from "../../utils/axios"

export const getConversations = async() => {

    try{

        const { data } = await api.get("/api/chat/get-conversations")
        // console.log("getConversations: ",data)

        return data.conversations ?? []
    }
    catch(error) {
        console.error("Get conversation error: ", error)
        return []
    }

}