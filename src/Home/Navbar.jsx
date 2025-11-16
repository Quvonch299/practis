import React, { useState } from 'react'
import { IoIosArrowDown } from 'react-icons/io'
import Button from '../UI/Button'
import { CiMenuBurger } from 'react-icons/ci'
import { IoClose } from "react-icons/io5";

export default function Navbar() {
  const [modal, setModal] = useState(false)

  return (
    <>
      <div className='flex justify-between max-w-7xl m-auto mt-[40px] max-sm:p-2'>
        <div className='flex justify-center items-center text-[24px] '>
          <h2>Education</h2>
        </div>

        <div className='flex justify-center items-center gap-[62px] max-sm:hidden'>
          <a className='flex text-[#086CF9] items-center' href="#">Home<IoIosArrowDown /></a>
          <a className='flex items-center hover:text-[#086cF9] duration-300' href="#">Courses<IoIosArrowDown /></a>
          <a className='flex items-center hover:text-[#086cF9] duration-300' href="#">Page<IoIosArrowDown /></a>
          <a className='flex items-center hover:text-[#086cF9] duration-300' href="#">Blog<IoIosArrowDown /></a>
          <a className='flex items-center hover:text-[#086cF9] duration-300' href="#">Contact<IoIosArrowDown /></a>

          <div className='flex items-center gap-[72px] ml-[112px]'>
            <a className='hover:text-[#086cF9] duration-300' href="#">Singin</a>
            <Button text={"Sign up"} />
          </div>
        </div>

        <CiMenuBurger
          onClick={() => setModal(true)}
          className='hidden max-sm:block text-[28px]'
        />
      </div>

      {modal && (
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center  max-sm:flex hidden'>
          
          <div className='bg-white w-[75%] h-[70vh] rounded-2xl p-6 mt-12'>
            <div className='flex justify-end mb-6'>
              <IoClose
                onClick={() => setModal(false)}
                className="text-[32px] cursor-pointer"
              />
            </div>

            <div className='flex flex-col gap-6 text-[20px]'>
              <a className='text-[#086CF9]' href="#">Home</a>
              <a className='hover:text-[#086cF9]' href="#">Courses</a>
              <a className='hover:text-[#086cF9]' href="#">Page</a>
              <a className='hover:text-[#086cF9]' href="#">Blog</a>
              <a className='hover:text-[#086cF9]' href="#">Contact</a>

              <div className='mt-8 flex flex-col gap-4'>
                <a className='hover:text-[#086cF9]' href="#">Signin</a>
                <Button text={"Sign up"} />
              </div>
            </div>
          </div>

        </div>
      )}
    </>
  )
}
