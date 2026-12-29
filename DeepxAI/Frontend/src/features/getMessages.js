import api from '../../utils/axios'

const getMessages = async(id) => {
    
    try{
        const { data } = await api.get(`/api/chat/get-messages/${id}`)

        console.log("getMessages : ", data)
        return data
    }
    catch(error) {
        console.log("getMessages having issue : ", error)
        return error
    }

}

export default getMessages
