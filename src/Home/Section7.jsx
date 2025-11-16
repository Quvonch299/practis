import React from 'react'
import Title1 from '../UI/Title1'
import CardTitle from '../UI/CardTitle'
import SecondaryButton from '../UI/SecondaryButton'

export default function Section7() {
  return (
    <div className='mt-[200px] max-w-7xl m-auto px-4'>
      <div>
        <Title1
          text={'Our Latest Blog'}
          text2={'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}
          text3={'Amet, vestibulum euismod nullam at entum.'}
        />
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[24px] mt-[42px]'>
        <CardTitle />
        <CardTitle />
        <CardTitle />
      </div>

      <div className='flex justify-center items-center mt-[56px]'>
        <SecondaryButton text={'View All'} />
      </div>
    </div>
  )
}