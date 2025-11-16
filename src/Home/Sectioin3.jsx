import React from 'react'
import Title from '../UI/Title'
import SecondaryButton from '../UI/SecondaryButton'
import Title1 from '../UI/Title1'

export default function Sectioin3() {
  return (
    <div className='mt-[100px] md:mt-[150px] lg:mt-[200px] bg-[#ECF4FF]'>
      
      <div className='flex flex-col text-center justify-center items-center mb-[60px] md:mb-[80px] lg:mb-[98px] pt-[40px] md:pt-[50px] lg:pt-[60px]'>
        <Title1 text={'Our All The Online Courses'} text2={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placerat mauris non dictumst '} text3={'in leo. Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}/>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px] md:gap-[24px] max-w-7xl mx-auto px-4'>
        <Title followers={'5.8k'} views={'69k'} rating={'4.5'} />
        <Title followers={'5.8k'} views={'69k'} rating={'4.5'} />
        <Title followers={'5.8k'} views={'69k'} rating={'4.5'} />
        <Title followers={'5.8k'} views={'69k'} rating={'4.5'} />
        <Title followers={'5.8k'} views={'69k'} rating={'4.5'} />
        <Title followers={'5.8k'} views={'69k'} rating={'4.5'} />
      </div>

      <div className='flex justify-center items-center mt-[40px] md:mt-[55px] lg:mt-[64px] pb-[50px] md:pb-[70px] lg:pb-[77px]'>
        <SecondaryButton text={'View All Course'} />
      </div>

    </div>
  )
}
