import { ArrowRightIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function ButtonMain({ text, link }: { text: string, link: string }) {
    return (
        <Link href={link} className="cursor-pointer">
            <button className="group bg-[#3a7a54] pl-4 pr-1 hover:bg-[#4b8262] duration-150 text-white rounded-full py-1 w-max flex items-center gap-4 max-h-10 cursor-pointer">
                <span className="py-1 text-xs">{text}</span>
                <span className="relative bg-[#3e9a64] flex items-center justify-center rounded-full w-8 h-8 aspect-square overflow-hidden">
                    <ArrowRightIcon className="w-4 h-4 absolute inset-0 m-auto transform transition-all duration-300 group-hover:translate-x-3 group-hover:opacity-0" />
                    <ArrowRightIcon className="w-4 h-4 absolute inset-0 m-auto transform -translate-x-4 opacity-0 transition-all duration-300 group-hover:delay-150 group-hover:translate-x-0 group-hover:opacity-100" />
                </span>
            </button>
        </Link>
    )
}
