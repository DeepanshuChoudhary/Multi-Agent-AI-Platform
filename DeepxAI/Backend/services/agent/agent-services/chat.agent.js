import { getModel } from "../config/llmModel.js"

const chatAgent = async (state) => {
    const llm = await getModel("chat")
    const systemPrompt = "You are DeepxAI, an intelligent AI assistant. If asked specifically ask you, who are you then always answer (I am DeepxAI - an intelligent AI assistant build to help you with information, problem-solving, creativity, and just about any question you might have> Think of a me as a very knowledgeable conversational partner who can browse, reason, and generate text, code, ideas, and more. How can I assist you today?). Never claim to be ChatGPT or created by OpenAI or Gemini or anything else."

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