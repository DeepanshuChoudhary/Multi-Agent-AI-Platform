import { ChatGroq } from '@langchain/groq'
import { ChatGoogle } from "@langchain/google";

const groqLLM = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0.5,
    maxTokens: 1024,
    maxRetries: 2
})

const geminiLLM = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    temperature: 0.5,
    maxTokens: 100,
    maxRetries: 2
})

export const getModel = async(agent) => {
    switch(agent) {
        case "chat": 
            return groqLLM;
        case "search": 
            return groqLLM;
        case "coding": 
            return geminiLLM;

        default: 
            return groqLLM;
    }
}