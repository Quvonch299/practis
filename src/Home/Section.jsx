import React from 'react'
import SecondaryButton from '../UI/SecondaryButton'

export default function Section() {
  return (
    <div className='max-w-7xl m-auto grid grid-cols-2 mt-[200px] gap-[32px] max-sm:grid-cols-1 p-3'>
        <div className='max-sm:flex max-sm:flex-col justify-center items-center'>
            <h2 className='text-[48px] font-bold mb-[24px]'>Find Your Course That Makes Bright Future</h2>
            <p className='mb-[32px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ultricies at diam magnis faucibus et faucibus gravida.  malesuada fauci bus iaculis eu. Fusce est, consectetur tempor penatibus sed. Ut dolor, vulputate quam nec aliquam aliquam nisl. Auctor eros, iaculis quam nisi, <br/><br/>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam et hendrerit euismod fusce sit. 
            </p>
            <SecondaryButton text={'Learn More'}/>
        </div>
        <div className=' '>
            <img  src="./section1.png" alt=""/>
        </div>
    </div>
  )
}
