import React from 'react'

export default function ButtonMain({ text }: { text: string }) {
    return (
        <button className="button_main text-white rounded-full pr-1 py-1 flex items-center gap-4 max-h-10  cursor-pointer"><span className="pl-6 py-1">{text}</span><span className="bg-[#3e9a64] block rounded-full w-8 h-8 aspect-square">-</span></button>

    )
}
