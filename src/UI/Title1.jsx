import React from 'react'

export default function Title1({ text2, text, text3 }) {
  return (
    <div className='flex justify-center flex-col items-center'>
      <h2 className='text-[48px] font-bold md:text-[48px] sm:text-[36px] text-[28px]'>
        {text}
      </h2>

      <p className='flex justify-center flex-col items-center text-center md:text-[20px] sm:text-[18px] text-[16px]'>
        {text2}
        <br />
        <span className='flex justify-center items-center'>
          {text3}
        </span>
      </p>
    </div>
  )
}
