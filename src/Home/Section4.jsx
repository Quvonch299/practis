import React from 'react'
import TitleUi from '../UI/TitleUi'

export default function Section4() {
  return (
    <div className='mt-[200px]'>
        <div className='flex  justify-center flex-col items-center'>

<h2 className='text-[48px] font-bold'>Meet with Our Mentor</h2>
<p className=' flex justify-center flex-col items-center' >Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet,<br/> <span className='flex justify-center items-center'>vestibulum euismod nullam elementum. Urna, posuere nisi sit gravida massa.</span> </p>
        </div>
    <div className='flex flex-wrap mt-20 gap-[24px] max-w-7xl m-auto justify-center '>
        <TitleUi name={'Mohammod Ali'} title={'CEO, Developer'} followers={'8.2k'} rating={'4.5'} courses={'25+Courses'}/>
        <TitleUi name={'Mohammod Ali'} title={'CEO, Developer'} followers={'8.2k'} rating={'4.5'} courses={'25+Courses'}/>
        <TitleUi name={'Mohammod Ali'} title={'CEO, Developer'} followers={'8.2k'} rating={'4.5'} courses={'25+Courses'}/>
    </div>
    </div>
  )
}
