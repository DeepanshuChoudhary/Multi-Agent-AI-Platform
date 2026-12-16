import redis from "../../shared/redis/redis.js"

const protect = async (req, res, next) => {

    try{

        const sessionId = req.cookies?.session
        if(!sessionId) {
            return res.status(400).json({
                message: "Unauthroized"
            })
        }

        const session = await redis.get(`session-${sessionId}`)
        if(!session) {
            return res.status(400).json({
                message: "Session expired, please login again"
            })
        }

        req.user = JSON.parse(session)
        next()

    }
    catch(err) {
        console.log("Gateway middleware issue: ", err)
        res.status(500).json({
            message: "Protect error"
        })
    }

}

export default protect