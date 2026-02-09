import React, { useEffect, useState } from 'react'
import logo from '../../public/assets/images/svg/logo.svg'
import Button from './common/Btn';

function Navbar() {
    const navlinks = ["About", "How It Works", "Services", "Testimonials", "Why Us", "FAQ"];
    const [state, setIsOpen] = useState(null);
    const [scrolled, setScrolled] = useState(false);


    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


    return (
        <nav className={`py-5  w-full fixed top-0  transition-all duration-200 ease-in-out z-20 ${scrolled ? 'bg-[#0B496F] shadow-lg ' : 'bg-transparent'}`}>
            <div className='max-w-285 mx-auto px-3 flex items-center justify-between'>
                <img src={logo} alt="logo" className='cursor-pointer' />
                <div>
                    <ul className={`flex items-center menulist max-lg:justify-center max-lg:gap-15 z-9  top-0 gap-6 max-lg:flex-col lg:flex-row transition-[right] duration-300  max-lg:h-full max-sm:w-full max-lg:w-full max-lg:bg-[#0B496F] max-lg:fixed ${state === "show" ? 'right-0' : 'max-lg:-right-full'}`}>
                        {navlinks.map((item, i) => (
                            <li>
                                <a href="#" key={i} className='capitalize text-white whitespace-nowrap cursor-pointer relative inline-block group' >
                                    {item}
                                    <span
                                        className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#E6EDF0] transition-all duration-300 group-hover:w-full rounded"></span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className='flex items-center gap-1'>
                    <Button className='bg-white px-5 py-3.75 '
                        text={"Get Started"}
                    />
                    <button onClick={() => setIsOpen(state === "show" ? null : "show")}
                        className='w-10 h-8  z-10 flex flex-col justify-between lg:hidden'>
                        <span className={`h-1 w-full bg-white rounded-[50px] transition-all duration-200 ${state === "show" ? 'rotate-45 origin-left' : ''}`}></span>
                        <span className={`h-1 w-full bg-white rounded-[50px] transition-all duration-200 ${state === "show" ? 'hidden' : ''}`}></span>
                        <span className={`h-1 w-full bg-white rounded-[50px] transition-all duration-200 ${state === "show" ? '-rotate-45 origin-left' : ''}`}></span>
                    </button>
                </div>
            </div>
        </nav>

    )
}

export default Navbar