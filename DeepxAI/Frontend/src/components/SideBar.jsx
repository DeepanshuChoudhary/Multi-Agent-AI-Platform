import React from 'react'
import { PanelLeftIcon, PenBoxIcon, PenSquareIcon } from "lucide-react"

const SideBar = () => {

    return (
        <div className='hidden lg:flex h-full border-1 border-white/[0.06] flex-col overflow-hidden shrink-0 w-[250px]'>
            <div className='flex flex-col h-full'>
                <div className='flex items-center gap-2.5 px-4 py-4 border-b border-white/[0.06]'>
                    <div className='hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer'>
                        <PanelLeftIcon />
                    </div>
                    <span className='text-[16px] font-semibold text-slate-100 tracking-tight flex-1'>
                        DeepxAI
                    </span>
                    <span className='text-[10px] font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full tracking-wide'>Free</span>
                    <button className='flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer'>
                        <PenSquareIcon size={14}/>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default SideBar