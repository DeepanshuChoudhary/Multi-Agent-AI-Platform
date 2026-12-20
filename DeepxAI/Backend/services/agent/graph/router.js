import { getModel } from "../config/llmModel"

const router = async (state) => {

    const llm = await getModel("router")

    const prompt = `
        You are an agent router.

        Available agents : 
            - Chat
            - Search
            - Code
            - Pdf
            - Ppt
            - Image

        Rules: 
        

        Chat: 
            General conversation,
            explanation,
            learning,
            question.

        Search: 
            Current events,
            latest informations,
            news,
            recent developments,
            internet lookup.

        Coding: 
            Generate code,
            debug code,
            build projects,
            architecture,
            API design.

        Pdf: 
            Questions about generate PDFs,
            or documents context.

        Ppt: 
            Questions about generate PPT,
            or ppt context.

        Image: 
            When user ask/say to generate image.
    `

}

export default router