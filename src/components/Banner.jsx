import React from 'react'
<<<<<<< HEAD
import bannerP from '../assets/Images/Frame 126.png'
import brandP1 from '../assets/Images/Group.png'
import brandP2 from '../assets/Images/zara-logo-1 1.png'
import brandP3 from '../assets/Images/gucci-logo-1 1.png'
import brandP4 from '../assets/Images/prada-logo-1 1.png'
import brandP5 from '../assets/Images/Group (1).png'
=======
import "slick-carousel/slick/slick.css";
import CommonBanner from './common/commonBanner'
import Slider from 'react-slick';
import back from '../assets/images/hero.png'


>>>>>>> 9787a8a3c3fea9604e7697ebe06aa809ce2b9308

const Banner = () => {
const setting = {
dots:true,
infinite: true,
speed:500,
slidesTooshow:1,
slidesToscroll:1,
arrows:false,

};





  return (
    <>
<<<<<<< HEAD
    <section id='Banner'>
     <div className='banner-img mt-6'> 
    <img className='w-full bg-cover bg-center' src={bannerP} alt="banner" />   
    </div>
    <div className='brandDetails bg-[#000000] w-full h-[122px] '>
     <div className='container flex justify-between items-center py-[43px]'>
      <img src={brandP1} alt="Versace" />
      <img src={brandP2} alt="Zara" />
      <img src={brandP3} alt="Gucci" />
      <img src={brandP4} alt="Prada" />
      <img src={brandP5} alt="Calvin" />
     </div>
      </div>
   

    </section>

=======
    <section className='banner bg-[#f3f3f3]'>
      <Slider {...setting}>
        <div>
            <CommonBanner
              hero={back}
              textOne={"Starting from: $49.99"}
              textTwo={"Exclusive collection for everyone"}
            />
          </div>
          <div>
            <CommonBanner
              hero={back}
              textOne={"Starting from: $49.99"}
              textTwo={"Exclusive collection for everyone"}
            />
          </div>
          <div>
            <CommonBanner
              hero={back}
              textOne={"Starting from: $49.99"}
              textTwo={"Exclusive collection for everyone"}
            />
          </div>


        


























      </Slider>















    </section>
    
    
    
    
    
    
    
    
    
    
>>>>>>> 9787a8a3c3fea9604e7697ebe06aa809ce2b9308
    </>
  )
}

export default Banner