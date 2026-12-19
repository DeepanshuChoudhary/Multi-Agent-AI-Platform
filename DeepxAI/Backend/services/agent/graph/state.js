import { Annotation } from '@langchain/langgraph'

const agentState = Annotation.Root({
    prompt: Annotation(),
    aiResponse: Annotation(),
    agentKey: Annotation()
})

export default agentState