import api from "../../utils/axios"

export const createConversation = async () => {

    try {
        const { data } = await api.get("/api/chat/create-conversation")
        // console.log("createConversation.js ### data: ", data);
        
        return data.conversation
    }
    catch (error) {
        console.error("Create conversation error: ", error)
        // return []
        return null
    }

}