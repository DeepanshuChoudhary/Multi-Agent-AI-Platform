import api from "../../utils/axios"

const getCurrentUser = async() => {
    try{

        const { data } = await api.get('/api/me')
        // console.log("getCurrentUser data : ####################### ", data);

        return data

    }
    catch(err) {
        console.log("Get current user error: ", err)
        return null
    }
}

export default getCurrentUser