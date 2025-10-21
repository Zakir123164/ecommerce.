import React from 'react'
import NavCommon from './common/NavCommon'
import ProductCom from './common/ProductCom'
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";

const AllProduct = () => {


     const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    appendDots: dots => (
      <div
        style={{
          backgroundColor: "#ddd",
          borderRadius: "10px",
          padding: "10px"
        }}
      >
        <ul style={{ margin: "0px" }}> {dots} </ul>
      </div>
    ),
    customPaging: i => (
      <div
        style={{
          width: "30px",
          color: "blue",
          border: "1px blue solid"
        }}
      >
        {i + 1}
      </div>
    )
  };







  return (
    <>
    


    <section>
        <div className="container">
            <NavCommon />
            <div className="AntorProductRow">
                  <div className="slider-container">
      <Slider {...settings}>
        <div>
        
                <ProductCom />
        </div>
        <div>
    
                <ProductCom />
        </div>
        <div>

                <ProductCom />
        </div>
        <div>

                <ProductCom />
        </div>
        <div>
         
                <ProductCom />
        </div>
        <div>
  
                <ProductCom />
        </div>
      </Slider>
    </div>

                


            </div>
        </div>
    </section>
    
    
    
    
    
    
    
    
    
    
    
    
    
    </>
  )
}

export default AllProduct