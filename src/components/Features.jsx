import React from "react";
import { CiDeliveryTruck } from "react-icons/ci";
import { TbTruckDelivery } from "react-icons/tb";

const Features = () => {
  return (
    <section id="talha-features">
      <div className="container px-[40px] py-[24px] grid grid-cols-4">
        <div className="singleFeature flex gap-[13px]">
          <TbTruckDelivery className="text-4xl" />
          <div>
            <h3 className="text-[18px] font-semibold font-poppins text-second">
              Free shipping
            </h3>
            <p className="text-[14px] font-poppins text-primary">
              On orders over $50.00
            </p>
          </div>
        </div>

        <div className="singleFeature flex gap-[13px]">
          <CiDeliveryTruck className="text-4xl" />
          <div>
            <h3 className="text-[18px] font-semibold font-poppins text-second">
              Free shipping
            </h3>
            <p className="text-[14px] font-poppins text-primary">
              On orders over $50.00
            </p>
          </div>
        </div>

        <div className="singleFeature flex gap-[13px]">
          <CiDeliveryTruck className="text-4xl" />
          <div>
            <h3 className="text-[18px] font-semibold font-poppins text-second">
              Free shipping
            </h3>
            <p className="text-[14px] font-poppins text-primary">
              On orders over $50.00
            </p>
          </div>
        </div>

        <div className="singleFeature flex gap-[13px]">
          <CiDeliveryTruck className="text-4xl" />
          <div>
            <h3 className="text-[18px] font-semibold font-poppins text-second">
              Free shipping
            </h3>
            <p className="text-[14px] font-poppins text-primary">
              On orders over $50.00
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
