import React from 'react'

export default function CardTitle() {
  return (
    <div className='border border-black/20 rounded-2xl w-[368px]'>
        <div>
            <img className='rounded-t-2xl' src="./CardTitle.png" alt=""/>
        </div>
        <div className='w-[309px] p-2'>
            <h2 className='text-[20px]  mb-[16px]'>Product Marketing Creative Camping Brand Image</h2>
            <p className='mb-[24px] text-black/50'>Lorem ipsum dolor sit amet, consectetur adipis cing elit. Amet, vestibulum euismod nullam at entum. Urna, posuere nisi sit gravida massa.</p>
            <a className='text-[#086CF9] hover:underline' href="#">Read More...</a>
        </div>
    </div>
  )
}

