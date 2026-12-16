const getCurrentUser = async (req, res) => {

    try{

        const user = req.user

        return res.status(200).json({
            message: "Get current user",
            user
        })

    }
    catch(err) {
        console.log("Get current user issue: ", err)
        res.status(500).json({
            message: "Get current user error"
        })
    }

}

export default getCurrentUser