import React from 'react'
import { CiLocationOn } from 'react-icons/ci'
import { TbClockHour12 } from 'react-icons/tb'

export default function Card() {
  return (
    <div className='bg-[#FFFFFF] shadow  p- w-[368px] rounded-[6px] overflow-hidden '>
        <div className=' w-full   relative mb-[24px]' >
            <img src="./Position.png" alt=""/>
                <div className=' absolute top-0 left-0 p-2 bg-[#086CF9] w-[65px] h-[62px] flex flex-col justify-center items-center text-white'>
                  <h1>10</h1>
                  <p>APR</p>
                </div>
        </div>
        <div className='mb-[20px] p-2'>
          <h2 className='text-[20px]'>TED Talks at UCF College of <br/> Education </h2>
        </div>
        <div className='mb-22px flex gap-[29px] p-2'>
          <span className='flex justify-center items-center gap-3'><TbClockHour12 />4.00 pm - 8.00 pm </span>
          <span className='flex justify-center items-center gap-3'><CiLocationOn />Dhaka Bangladesh</span>
        </div>
    </div>
  )
}
