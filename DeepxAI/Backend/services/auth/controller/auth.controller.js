import { getAuth } from 'firebase-admin/auth'
import { app } from '../config/firebase.js'
import userModel from '../models/user.model.js'
import redis from '../../../shared/redis/redis.js'

const login = async (req, res) => {

    try{

        const { token } = req.body

        const decoded = await getAuth(app).verifyIdToken(token)

        let user = await userModel.findOne({
            firebaseUID: decoded.uid,
        })

        if(!user) {
            user = await userModel.create({
                firebaseUID: decoded.uid,
                name: decoded.name,
                email: decoded.email,
                avatar: decoded.picture
            })
        }

        const sessionId = crypto.randomUUID()
        // console.log("sessionID ############################################################################### : ", sessionId)
        await redis.set(`session-${sessionId}`, JSON.stringify({
            userId: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar
        }), "EX", 7*24*60*60)

        res.cookie("session", sessionId, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 7*24*60*60*1000
        })

        res.status(200).json({
            message: "User login successfully",
            user: user
        })

    }
    catch(err) {
        console.log('auth.controller.js Login error: ', err)
        res.status(500).json({
            message: "There are some issue in the login process",
            error: err.message
        })
    }

}

const logOut = async(req, res) => {

    try{

        const sessionId = req.cookies?.session

        await redis.del(`session-${sessionId}`)

        res.clearCookie("session")

        res.status(200).json({
            message: "User logout successfully"
        })

    }
    catch(error) {
        console.error("Logout have issue: ", error)
    }

}

export {
    login, 
    logOut
}