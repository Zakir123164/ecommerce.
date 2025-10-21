import React from 'react'
import tshirt from '../assets/Images/image 7.png'
import pant from '../assets/Images/image 8 (1).png'
import shirt from '../assets/Images/image 9 (1).png'
import polo from '../assets/Images/image 10 (1).png'
import { ImStarFull } from "react-icons/im";


const Arrivals = () => {
  return (
    <>
      <div className="Arrivals">
        <div className="container">
           <div className="ArrivalHeading mt-[72px] mb-[55px] text-center text-[48px] font-bold">
            <h1>NEW ARRIVALS</h1>
           </div>
           <div className="Product flex justify-between ">
            <div className="singleProduct1">
              <img className=' w-[295px] h-[298px] rounded-[20px]' src={tshirt} alt="" />
              <h2 className='mt-4 mb-2'>T-SHIRT WITH TAPE DETAILS</h2>
              <div className='flex gap-[5px] text-[#FFC633]' >
                <ImStarFull /><ImStarFull /><ImStarFull /><ImStarFull />
                <p className='ml-[13px] text-[#000000] font-normal text-[14px]'>4.5/5</p>
              </div>
              <h2 className='font-bold text-[24px] text-[#000000]'>$240</h2>
            </div>

              <div className="singleProduct2">
              <img className='  w-[295px] h-[298px]  rounded-[20px]' src={pant} alt="" />
              <h2 className='mt-4 mb-2'>SKINNY FIT JEANS</h2>
              <div className='flex gap-[5px] text-[#FFC633]' >
                <ImStarFull /><ImStarFull /><ImStarFull /><ImStarFull />
                <p className='ml-[13px] text-[#000000] font-normal text-[14px]'>3.5/5</p>
              </div>
              <h2 className='font-bold text-[24px] text-[#000000]'>$240</h2>
            </div>

              <div className="singleProduc3">
              <img className=' w-[295px] h-[298px]  rounded-[20px]' src={shirt} alt="" />
              <h2 className='mt-4 mb-2'>CHECKERED SHIRT</h2>
              <div className='flex gap-[5px] text-[#FFC633]' >
                <ImStarFull /><ImStarFull /><ImStarFull /><ImStarFull />
                <p className='ml-[13px] text-[#000000] font-normal text-[14px]'>4.5/5</p>
              </div>
              <h2 className='font-bold text-[24px] text-[#000000]'>$180</h2>
            </div>

              <div className="singleProduct4">
              <img className='w-[295px] h-[298px]  rounded-[20px]' src={polo} alt="" />
              <h2 className='mt-4 mb-2'>SLEEVE STRIPED T-SHIRT</h2>
              <div className='flex gap-[5px] text-[#FFC633]' >
                <ImStarFull /><ImStarFull /><ImStarFull /><ImStarFull />
                <p className='ml-[13px] text-[#000000] font-normal text-[14px]'>4.5/5</p>
              </div>
              <h2 className='font-bold text-[24px] text-[#000000]'>$130</h2>
            </div>
           </div>
           <div className=' text-center mt-[36px] mb-[64px]'>
          <button className='btn w-[218px] h-[52px] border-solid border-[1px] rounded-[62px] border-[#00000010]'>View All</button>
           </div>
           <hr />
        </div>
      </div>
    </>
  )
}

export default Arrivals