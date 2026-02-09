import React from 'react'


const Button = (props) => {
    return (
        <button className={`${props.className} font-bold sm:text-base text-[16px] max-sm:text-[13px] rounded-tr-[50px] rounded-br-[50px] rounded-bl-[50px]  whitespace-nowrap flex items-center gap-2.25 cursor-pointer hover:scale-105 transition-colors leading-[100%] tracking-[0] `}>{props.text}
            <svg className={props.svgColor ? props.svgColor : `stroke-[#00171F]`} width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 14.3691L14 1.36914M14 1.36914V13.8491M14 1.36914H1.52" stroke="" strokeWidth="1.93338" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </button>
    )
}

export default Button