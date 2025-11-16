import React from 'react'
import Card from '../UI/Card'
import Title1 from '../UI/Title1'

export default function Section5() {
  return (
    <div className='mt-[200px] max-w-7xl m-auto px-4'>
      <div className='mb-[48px]'>
        <Title1
          text={'Upcoming Event'}
          text2={'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}
          text3={'Amet, vestibulum euismod nullam elementum.'}
        />
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  )
}