import axios from "axios";
import { graph } from "../graph/graph.js";

const agentController = async (req, res) => {

    try{
        const { prompt, conversationId } = req.body;

        await axios.post(`${process.env.CHAT_SERVICE}/save-message`, {
            conversationId,
            role: "user",
            content: prompt
        })

        const result = await graph.invoke({
            prompt,
            conversationId
        })

        const response = result.aiResponse

        // save the AI response in same mongodb folder
        await axios.post(`${process.env.CHAT_SERVICE}/save-message`, {
            conversationId,
            role: "assistant",
            content: response
        })

        res.status(200).json({
            response
        })

    }
    catch(error) {
        console.log("Backend query agent controller have issue: ", error)
        res.status(500).json({
            error
        })
    }

}

export default agentController