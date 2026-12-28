import React from 'react';
import api from '../../utils/axios';

const logOut = async () => {

    try {
        const { data } = await api.get("/api/auth/logout")

        console.log(data)

        return true
    }
    catch (error) {
        console.log("Error in logout module: ", error)
        return false
    }

}

export default logOut