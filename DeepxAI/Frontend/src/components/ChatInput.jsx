import { Mic, Paperclip, Send } from "lucide-react"
import { useState } from "react"
import sendMessage from "../features/sendMessage"
import { useSelector } from "react-redux"

const ChatInput = () => {

    const [value, setValue] = useState("")
    const { selectedConversation } = useSelector(state=>state.conversations)

    // console.log(selectedConversation)

    const handleSendMessage = async() => {
        try{
            const payload = {
                prompt: value.trim(),
                conversationId: selectedConversation._id
            }

            const data = await sendMessage(payload)
            console.log("ChatInput.jsx handleSendMessage data : ", data.response    )
        }
        catch(error) {
            console.log("handleSendMessage have error: ", error)
        }
    }
    
    return (
        <div className="w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]">
            <div>
                <div className="flex flex-col gap-2 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3">

                    <textarea
                        placeholder="Ask DeepxAI"
                        onChange={(e) => setValue(e.target.value)}
                        value={value}
                        className="w-full bg-transparent outline-none resize-none text-[14px] text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50"
                        rows={3}
                    />
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                            <button className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-200 bg-transparent cursor-pointer">
                                <Paperclip size={16} />
                            </button>
                            <button className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-200 bg-transparent cursor-pointer">
                                <Mic size={16} />
                            </button>
                        </div>
                        <div>
                            <button
                                disabled={!value}
                                onClick={handleSendMessage}
                                className={`flex items-center justify-center w-8 h-8 rounded-lg border-none curser-pointer transition-all duration-200 ${value.trim() ? "bg-linear-to-br from-indigo-500 to-violet-700 hover:opacity-90 text-white" : "bg-white/[0.05] text-slate-600 cursor-not-allowed"}`}
                            >
                                <Send size={15} />
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default ChatInput
