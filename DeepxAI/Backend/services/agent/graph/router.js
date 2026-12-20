import { getModel } from "../config/llmModel.js"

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
            latest information,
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
            Generate image,
            create image.

        Return ONLY one word and that is agent name: 

        chat
        search
        coding
        pdf
        ppt
        image


        User Query:
            ${state.prompt}
    `

    const response = await llm.invoke(prompt)
    console.log(response)

    return {
        ...state,
        agentKey: response.content.trim().toLowerCase()
    }

}

export default router