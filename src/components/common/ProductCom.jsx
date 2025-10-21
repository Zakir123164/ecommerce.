import React from 'react'
import { FaStar } from "react-icons/fa";
import img from "../../assets/iamges/images.png"
import { FaCartShopping } from "react-icons/fa6";



const ProductCom = () => {
  return (
    <>
    

    <div className='w-[309px] h-[448px] rounded-[16px] relative'   >
        <div className='w-[36px] h-[36px] rounded-full bg-white flex justify-center items-center absolute top-[19px] right-[14px]'><FaCartShopping /></div>
        <div className='w-full h-[347px] rounded-[16px] bg-[#F8FAFC]'><img src={img} alt="product_img" /></div>

        <div>
<div className='mt-[20px]'>

            <div  className='flex justify-between items-center'>
                <h2 className='text-[16px] font-semibold font-poppins text-second' >Black Automatic Watch</h2>
                <h3 className='text-[16px] font-semibold font-poppins text-second'  >$169.99</h3>
            </div>
            <div className='flex justify-between items-center mb-[15px]'>
                <h5 className='text-[14px] font-normal font-poppins text-primary'>Accessories</h5>
                <h4 className='text-[14px] font-normal font-poppins text-primary'>$199.99</h4>
            </div>

</div>


            <div className='flex items-center gap-[5px]'>
                < FaStar className='text-[#FBBF24]'/>
                <p className='text-[14px] font-normal font-poppins text-primary'>4.9 (98)</p>
            </div>
        </div>

    </div>
    
    
    
    
    
    
    
    </>
  )
}

export default ProductCom