import api from "../../utils/axios"

const getCurrentUser = async() => {
    try{

        const { data } = await api.get('/api/me')
        console.log(data);

    }
    catch(err) {
        console.log("Get current user error: ", err)
    }
}

export default getCurrentUser