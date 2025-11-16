import React from 'react'
import Button from '../UI/Button'
import SecondaryButton from '../UI/SecondaryButton'

export default function Hero() {
  return (
    <div className='max-w-7xl gap-10 mt-[32px] m-auto h-[739px] flex flex-col justify-center items-center max-sm:p-2 text-center'>

      <h2 className='text-white text-[56px] max-lg:text-[44px] max-sm:text-[32px] leading-tight'>
        Self-Paced Learning Courses Online
      </h2>

      <p className='text-white font-extralight max-w-2xl max-lg:text-[16px] max-sm:text-[14px]'>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet, vestibulum euismod nullam elementum. 
        Urna, posuere nisi sit gravida massa. Ultrices bibendum sagittis pellentesque vitae sit.
      </p>

      <SecondaryButton text={'Start a coures'} />
      
    </div>
  )
}
