import React from 'react'
import Button from './common/Btn'
import Input from './common/Input'

function Header() {
  return (
    <div className="bg-[url('/assets/images/png/header_bg.png')] bg-no-repeat bg-cover  w-full h-[810px] max-lg:h-[1500px] relative  bg-top ">
      <div className='absolute w-full mt-[202px]'>
        <div className='max-w-285 px-3 mx-auto w-full '>
          <div className='flex flex-row flex-wrap -mx-3 max-lg:flex-col-reverse'  >
            <div className='w-full lg:w-1/2 px-3'>
              <div className='flex flex-col justify-between h-full max-lg:justify-center max-lg:flex max-lg:items-center max-lg:text-center max-lg:pt-5'>
                <div className='max-lg:flex max-lg:flex-col max-lg:items-center'>
                  <h1 className='max-w-[612px] max-lg:max-w-full font-normal text-[64px] text-white leading-[110%] tracking-[0] capitalize'>Easily Compare <span className='font-bold'>Energy, Gas, and Internet </span>Plans</h1>
                  <p className='max-w-[506px] max-lg:max-w-full pt-4 pb-10.5 font-normal text-[16px] leading-[150%] tracking-[0] text-white'>Find and switch to the best energy, gas, and internet plans with ease. Our platform simplifies your search, letting you compare providers and make informed decisions, all in one place.</p>
                  <div className=''> 
                    <Input placeholderText={"Start typing your address"} text={"Compare"} className="bg-[#00A8E8] text-white py-3 px-5 " svgColor={'stroke-[white]'}  />
                    

                  </div>
                </div>
                <div className=''>
                  <p className=' w-full   text-[34px] min-[1130px]:text-[#003459] text-white  font-normal leading-[110%] tracking-[0] max-w-[548px] min-[1130px]:mb-0 mb-4  '>More Than <span className='text-[38px] font-bold text-[#00A8E8] leading-[110%] tracking-[0]'>80,000</span>+ Companies Trust Bill Central </p>
                </div>
              </div>
            </div>

            <div className='w-full lg:w-1/2 px-3 max-lg:justify-center max-lg:flex max-lg:items-center'>
              <img src="/assets/images/png/header_image.png" alt="#" className='w-full min-[1130px]:h-full h-[608px] max-lg:w-[558px] max-lg:h-full  relative' /></div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Header