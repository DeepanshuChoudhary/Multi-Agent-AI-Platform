import { StateGraph } from "@langchain/langgraph";
import agentState from "./state.js";
import router from "./router.js";
import chatAgent from "../agent-services/chat.agent.js";
import searchAgent from "../agent-services/search.agent.js";
import codingAgent from "../agent-services/coding.agent.js";
import pdfAgent from "../agent-services/pdf.agent.js";
import pptAgent from "../agent-services/ppt.agent.js";
import imageAgent from "../agent-services/image.agent.js";

const workflow = new StateGraph(agentState)

workflow.addNode("router", router)
workflow.addNode("chat", chatAgent)
workflow.addNode("search", searchAgent)
workflow.addNode("code", codingAgent)
workflow.addNode("pdf", pdfAgent)
workflow.addNode("ppt", pptAgent)
workflow.addNode("image", imageAgent)

workflow.addEdge("__start__", "router")
workflow.addConditionalEdges("router", (state) => {
    switch (state.agentKey) {
        case "chat":
            return "chat";
        case "search":
            return "search";
        case "code":
            return "code";
        case "pdf":
            return "pdf";
        case "ppt":
            return "ppt";
        case "image":
            return "image";

        default:
            return "chat";
    }
}, {
    chat: "chat",
    search: "search",
    code: "code",
    pdf: "pdf",
    ppt: "ppt",
    image: "image"
})
workflow.addEdge("search", "chat")
workflow.addEdge("chat", "__end__")
workflow.addEdge("code", "__end__")
workflow.addEdge("pdf", "__end__")
workflow.addEdge("ppt", "__end__")
workflow.addEdge("image", "__end__")

export const graph = workflow.compile()