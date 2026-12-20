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

        res.status(200).json({
            message: "Backend AI Response",
            response
        })

    }
    catch(error) {
        console.log("Frontend query agent controller have issue: ", error)
        res.status(500).json({
            error
        })
    }

}

export default agentController