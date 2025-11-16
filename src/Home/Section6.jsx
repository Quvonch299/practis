import React from 'react'
import Number from '../UI/Number'

export default function Section6() {
  return (
    <div className='bg-[#D3E5FE] h-[247px] flex items-center justify-center mt-[200px] px-4'>
      <div className='grid grid-cols-4 gap-[160px] max-xl:gap-[100px] max-lg:gap-[60px] max-md:grid-cols-2 max-sm:grid-cols-1 text-center'>
        <Number number1={'85+'} number2={'Teachers'} />
        <Number number1={'850+'} number2={'Students'} />
        <Number number1={'55+'} number2={'Courses'} />
        <Number number1={'25+'} number2={'Country'} />
      </div>
    </div>
  )
}
