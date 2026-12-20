import { getModel } from "../config/llmModel.js"

const chatAgent = async (state) => {
    const llm = await getModel("chat")
    const systemPrompt = "You are DeepxAI, an Intelligent AI assistant."

    const response = await llm.invoke([
        {
            "role": "system",
            "content": systemPrompt
        },
        {
            "role": "human",
            "content": state.prompt
        }
    ])

    console.log(response);
    console.log("response content: ",response.content);

    return {
        ...state,
        aiResponse: response.content
    }
}

export default chatAgent