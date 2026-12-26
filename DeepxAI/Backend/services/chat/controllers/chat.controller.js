import conversationModel from "../models/conversation.model.js"
import messageModel from "../models/message.model.js"

const createConversation = async(req, res) => {

    try{
        const userId = req.headers["x-user-id"]
        // console.log("userId %%%%%%%%%%%%%%%%%%%%%%%%%%% ", userId)

        const conversation = await conversationModel.create({
            userId: userId
        })

        res.status(200).json({
            message: "Conversation chat created",
            conversation
        })
    }
    catch(error) {
        console.error("Chat conversation issue: ", error)
        res.status(500).json({
            message: "Create conversation error: ",
            error
        })
    }

}

const getConversations = async(req, res) => {

    try{
        const userId = req.headers["x-user-id"]
        
        const conversations = await conversationModel.find({
            userId: userId
        }).sort({
            updatedAt: -1
        })

        res.status(200).json({
            // message: "Conversation Get",
            conversations
        })
    }
    catch(error) {
        console.log("Chat get conversation issue: ", error)
        res.status(500).json({
            message: "Get conversation error: ",
            error
        })
    }

}

const saveMessage = async(req, res) => {

    try{
        const { conversationId, role, content } = req.body;

        if(!conversationId || !role || !content) {
            return res.status(400).json({
                message: "Something missing, please try again"
            })
        }

        const message = await messageModel.create({
            conversationId,
            content,
            role
        })

        res.status(200).json({
            message: "Save message",
            message
        })
    }
    catch(error) {
        console.log("Save message conversation have issue: ", error)
        res.status(500).json({
            message: "Save message error",
            error
        })
    }

}

const getMessage = async(req, res) => {

    try{
        // const { conversationId } = req.body;
    
        // if(!conversationId) {
        //     return res.status(400).json({
        //         message: "Something missing, please try again"
        //     })
        // }
    
        const messages = await messageModel.find({
            conversationId: req.params.conversationId
        }).sort({
            createdAt: -1
        })
    
        res.status(200).json({
            message: "Get message",
            messages
        })
    }
    catch(error) {
        console.error("Get messages have issue: ", error)
        res.status(500).json({
            message: "Get messages have error"
        })
    }

}

const updateTitleConversation = async (req, res) => {

    try{
        const { id, title } = req.body;

        if(!id || !title) {
            return res.status(400).json({
                message: "Something missing, please try again"
            })
        }

        const conversation = await conversationModel.findById(id, {
            title: title
        })

        res.status(201).json({
            message: "Conversation title update",
            conversation
        })
    }
    catch(error) {
        console.log("Conversation title have issue: ", error)
        res.status(500).json({
            message: "Conversation title have issue",
            error
        })
    }
}

export {
    createConversation,
    getConversations,
    saveMessage,
    getMessage,
    updateTitleConversation
}