import { useEffect, useState } from 'react'
import { CoinsIcon, LogOut, MessageSquare, PanelLeftIcon, PanelRightIcon, PenSquareIcon, Plus, UserIcon } from "lucide-react"
import { addConversation, setConversations, setSelectedConversation } from '../redux/conversationSlice.js'
import { useDispatch, useSelector } from 'react-redux'
import { getConversations } from '../features/getConversations.js'
import { createConversation } from '../features/createConversation.js'
import logOut from '../features/logOut.js'
import { setUserData } from '../redux/userSlice.js'

const SideBar = () => {

    const [collapsed, setCollapsed] = useState(false)

    // console.log("SideBar.jsx ### collapsed: ", collapsed)

    const dispatch = useDispatch()

    const [imageError, setImageError] = useState(false)
    const { conversations, selectedConversation } = useSelector(state => state.conversations)
    const { userData } = useSelector(state => state.user)

    useEffect(() => {
        if (!userData) return

        const getConv = async () => {
            const data = await getConversations()
            dispatch(setConversations(data))
        }
        getConv()
    }, [userData, dispatch])

    const handleCreateConversation = async () => {
        const data = await createConversation()
        if(!data) return

        dispatch(addConversation(data))
    }


    if (collapsed) {
        return (
            <div className='hidden lg:flex flex-col items-center w-[56px] h-screen bg-[#0d0f14] border-r border-white/[0.06] py-4 gap-1 shrink-0'>

                <button
                    className='flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer mb-1'
                    onClick={() => setCollapsed(false)}
                >
                    <PanelRightIcon />
                </button>

                <button
                    className='flex items-center justify-center w-9 h-9 rounded-xl text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer'
                    onClick={handleCreateConversation}
                >
                    <Plus />
                </button>

                <div className='flex-1 overflow-y-auto px-2 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden w-full pt-5'>

                    {conversations.map((conv) => {
                        const isActive = selectedConversation?._id === conv?._id
                        return (
                            <div
                                key={conv._id}
                                onClick={() => dispatch(setSelectedConversation(conv))}
                                className={`flex items-center justify-center cursor-pointer mb-0.5 aspect-square rounded-[10px] border transition-colors duration-150 ${isActive ? "bg-indigo-500/10 border-indigo-500/[0.18]" : "bg-transparent border-transparent"}`}
                            >
                                <div className={`flex items-center justify-center shrink-0 w-[28px] h-[28px] rounded-lg transition-colors duration-150 ${isActive ? "bg-indigo-500/15 text-indigo-400" : "bg-white/[0.05] text-slate-500"}`}
                                >
                                    <MessageSquare size={13} />
                                </div>

                            </div>
                        )
                    })}

                </div>

                <div className='relative shrink-0'>
                    {
                        (userData?.avatar && !imageError)
                            ?
                            <img
                                className='w-9 h-9 rounded-[10px] object-cover border-2 border-indigo-500/25'
                                src={userData?.avatar}
                                alt="image"
                                onError={() => setImageError(true)}
                            />
                            :
                            <div className='w-9 h-9 rounded-[10px] bg-white/[0.06] flex items-center justify-center'>
                                <UserIcon size={15} className='text-slate-400' />
                            </div>
                    }
                </div>

            </div>
        )
    }

    return (
        <div className='hidden lg:flex h-full border-1 border-white/[0.06] flex-col overflow-hidden shrink-0 w-[250px]'>
            <div className='flex flex-col h-full'>

                <div className='flex items-center gap-2.5 px-4 py-4 border-b border-white/[0.06]'>
                    <div
                        className='hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer'
                        onClick={() => setCollapsed((value) => !value)}>
                        <PanelLeftIcon />
                    </div>
                    <span className='text-[16px] font-semibold text-slate-100 tracking-tight flex-1'>
                        DeepxAI
                    </span>
                    <span className='text-[10px] font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full tracking-wide'>Free</span>
                    <button
                        type='button'
                        className='flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer'
                        onClick={handleCreateConversation}>
                        <PenSquareIcon size={14} />
                    </button>
                </div>

                <div className='px-4 pt-4 pb-1'>
                    <button
                        type='button'
                        className='w-full flex items-center justify-center gap-2 text-sm font-medium text-white bg-linear-to-br from-indigo-500 to-violet-700 rounded-xl py-[10px] border-none cursor-pointer hover:opacity-90 transition-opacity duration-150'
                        onClick={handleCreateConversation}>
                        <Plus size={15} />
                        New Chat
                    </button>
                </div>

                {conversations.length == 0
                    ?
                    <div className='px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600'>
                        No Recent Conversation
                    </div>

                    :

                    (
                        <div className='px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600'>
                            Recents
                        </div>
                    )
                }

                <div className='flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>

                    {conversations.map((conv) => {
                        const isActive = selectedConversation?._id === conv?._id
                        return (
                            <div
                                key={conv._id}
                                onClick={() => dispatch(setSelectedConversation(conv))}
                                className={`flex items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-[10px] border transition-colors duration-150 ${isActive ? "bg-indigo-500/10 border-indigo-500/[0.18]" : "bg-transparent border-transparent"}`}
                            >
                                <div className={`flex items-center justify-center shrink-0 w-[28px] h-[28px] rounded-lg transition-colors duration-150 ${isActive ? "bg-indigo-500/15 text-indigo-400" : "bg-white/[0.05] text-slate-500"}`}
                                >
                                    <MessageSquare size={13} />
                                </div>
                                <span
                                    className={`text-[13px] font-medium truncate ${isActive ? "text-slate-100" : "text-slate-400"}`}
                                >
                                    {conv.title || "New Chat"}
                                </span>

                            </div>
                        )
                    })}

                </div>

                <div className='mx-2.5 h-px bg-white/[0.06]' />

                <div className='px-3.5 py-3.5'>

                    {userData ?
                        <div className='flex items-center gap-2.5 cursor-pointer rounded-xl px-3 py-2.5 hover:bg-white/[0.05] transition-colors duration-150'>
                            {/* Display Picture */}
                            <div className='relative shrink-0'>
                                {
                                    (userData?.avatar && !imageError)
                                        ?
                                        <img
                                            className='w-9 h-9 rounded-[10px] object-cover border-2 border-indigo-500/25'
                                            src={userData?.avatar}
                                            alt="image"
                                            onError={() => setImageError(true)}
                                        />
                                        :
                                        <div className='w-9 h-9 rounded-[10px] bg-white/[0.06] flex items-center justify-center'>
                                            <UserIcon size={15} className='text-slate-400' />
                                        </div>
                                }
                            </div>

                            {/* name */}
                            <div className='flex-1 min-w-0'>
                                <p className='text-[13.5px] font-semibold text-slate-100 truncate'>{userData.name || "user"}</p>
                                <p className='text-[12px] text-slate-600 mt-px'>{"Free Plan"}</p>
                            </div>

                            {/* Coin Icon and Logout Button */}
                            <div className='flex gap-1'>
                                <button className='flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-transparent text-yellow-600 cursor-pointer hover:bg-white/[0.08] hover:text-slate-400 transition-all duration-150'>
                                    <CoinsIcon size={16} />
                                </button>
                                <button
                                    onClick={async () => {
                                        const ok = await logOut()
                                        if(!ok) return
                                        dispatch(setUserData(null))
                                        dispatch(setConversations([]))
                                        dispatch(setSelectedConversation(null))
                                    }}
                                    className='flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-transparent text-slate-600 cursor-pointer hover:bg-white/[0.08] hover:text-slate-400 transition-all duration-150'
                                >
                                    <LogOut size={16} />
                                </button>
                            </div>
                        </div>
                        :
                        <button
                            className='w-full flex items-center justify-center gap-2 text-sm font-medium text-slate-200 bg-white/[0.05] border border-white/[0.08] rounded-xl py-[11px] cursor-pointer hover:bg-white/[0.08] transition-color duration-150'
                        >
                            Login
                        </button>
                    }

                </div>

            </div>
        </div>
    )

}

export default SideBar
