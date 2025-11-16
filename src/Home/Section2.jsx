import React from 'react'

export default function Section2() {
  return (
    <div className='max-w-7xl m-auto mt-[228px]'>
        
        <div className='flex justify-center items-center flex-col mb-[48px]'>
            <h2 className='text-[48px] max-sm:text-[32px]'>How It Work</h2>
            <span className='text-center'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam et <br/>
              hendrerit euismod fusce sit.
            </span>
        </div>

        <div className="grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-10 mt-[48px] p-3">

            <div className="items flex flex-col justify-center items-center gap-5">
                <img src="./DESK.png" alt=""/>
                <h2 className='text-[24px]'>Learn More Online</h2>
                <p className='text-center'>
                  Lorem ipsum dolor sit amet, consecte tur adipiscing elit. Aliquam et hendrerit
                  <span className='max-sm:hidden'> euismod fusce sit.</span>
                </p>
            </div>

            <div className="items flex flex-col justify-center items-center gap-5">
                <img src="./DESK.png" alt=""/>
                <h2 className='text-[24px]'>Learn More Online</h2>
                <p className='text-center'>
                  Lorem ipsum dolor sit amet, consecte tur adipiscing elit. Aliquam et hendrerit
                  <span className='max-sm:hidden'> euismod fusce sit.</span>
                </p>
            </div>

            <div className="items flex flex-col justify-center items-center gap-5">
                <img src="./DESK.png" alt=""/>
                <h2 className='text-[24px]'>Learn More Online</h2>
                <p className='text-center'>
                  Lorem ipsum dolor sit amet, consecte tur adipiscing elit. Aliquam et hendrerit
                  <span className='max-sm:hidden'> euismod fusce sit.</span>
                </p>
            </div>

            <div className="items flex flex-col justify-center items-center gap-5">
                <img src="./DESK.png" alt=""/>
                <h2 className='text-[24px]'>Learn More Online</h2>
                <p className='text-center'>
                  Lorem ipsum dolor sit amet, consecte tur adipiscing elit. Aliquam et hendrerit
                  <span className='max-sm:hidden'> euismod fusce sit.</span>
                </p>
            </div>

        </div>
    </div>
  )
}
