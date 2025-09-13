import React from "react";
import phoneIcon from "../../assets/aboutImages/healthSection/phone.png";
import mailIcon from "../../assets/aboutImages/healthSection/mail.png";
import locationIcon from "../../assets/aboutImages/healthSection/location.png";
import EggOmlet from "../../assets/aboutImages/healthSection/EggOmlet.png";
import sampleVideo from "../../assets/aboutImages/videoSection/5498709-uhd_3840_2160_25fps.mp4";
import menuIcon from "../../assets/aboutImages/orderSection/menuIcon.png";
import orderListIcon from "../../assets/aboutImages/orderSection/orderListIcon.png";
import timerIcon from "../../assets/aboutImages/orderSection/timerIcon.png";
import Broccoli from "../../assets/aboutImages/infoSection/brocoli.png";
import customer1 from "../../assets/homeImages/customerSection/customer1.png";
import customer2 from "../../assets/homeImages/customerSection/customer2.png";
import customer3 from "../../assets/homeImages/customerSection/customer3.png";

const About = () => {
  const orders = [
    { id: 1, src: menuIcon, title: "Multi Cuisine" },
    { id: 2, src: orderListIcon, title: "Easy To Order" },
    { id: 3, src: timerIcon, title: "Fast Delivery" },
  ];
  const info = [
    { id: 1, number: "3", title: "Locations" },
    { id: 2, number: "1995", title: "Founded" },
    { id: 3, number: "65+", title: "Staff Members" },
    { id: 4, number: "100%", title: "Satisfied Customers" },
  ];
  const reviews = [
    {
      id: 1,
      title: "“The best restaurant”",
      description:
        "Last night, we dined at place and were simply blown away. From the moment we stepped in, we were enveloped in an inviting atmosphere and greeted with warm smiles beautifully presented.",
      src: customer1,
      name: "Sophire Robson",
      address: "Los Angeles, CA",
    },
    {
      id: 2,
      title: "“Simply delicious”",
      description:
        "Place exceeded my expectations on all fronts. The ambiance was cozy and relaxed, making it a perfect venue for our anniversary dinner. Each dish was prepared and beautifully presented.",
      src: customer2,
      name: "Matt Cannon",
      address: "San Diego, CA",
    },
    {
      id: 3,
      title: "“Ossum restaurant”",
      description:
        "The culinary experience at place is first to none. The atmosphere is vibrant, the food - nothing short of extraordinary. The food was the highlight of our evening. Highly recommended.",
      src: customer3,
      name: "Andy Smith",
      address: "San Francisco, CA",
    },
  ];
  return (
    <div id="aboutSection" className="space-y-[20px]">
      {/* We provide healthy food for your family. */}
      <div className="bg-[#F9F9F7] p-4 md:p-8 xl:p-16 mb-[100px] md:mb-0 ">
        <div className="grid grid-cols-1 lg:grid-cols-2  gap-[40px] md:gap-[120px] ">
          <div className="relative text-white order-2 md:order-1">
            <div className="w-full h-[290px] md:h-[420px]  xl:h-[520px]">
              <img
                src={EggOmlet}
                alt="EggOmlet"
                className=" w-full h-full object-cover rounded-[12px]"
              />
            </div>

            <div className="absolute bottom-[-18%] right-[-3%] md:bottom-[-15%] md:right-[-3%]  lg:bottom-[-5%] lg:right-[-10%] xl:bottom-[-8%] xl:right-[-13%] bg-[#474747] z-10 w-[220px] h-[190px] md:w-[280px] md:h-[260px]  lg:w-[300px] md:h-[270px]  xl:w-[330px] xl:h-[290px] rounded-[12px] p-4 md:p-4 lg:p-[30px] ">
              <h2 className="text-[16px] md:text-[24px] font-bold tracking-[-0.72px] mb-[12px] md:mb-[20px] lg:mb-[45px]">
                Come and visit us
              </h2>
              <div className="flex flex-col gap-2  md:gap-[20px]">
                <div className="flex gap-2">
                  <img
                    src={phoneIcon}
                    alt="phoneIcon"
                    className="w-[16px] h-[16px] md:w-[24px] md:h-[24px]"
                  />
                  <span className="text-[12px] md:text-[16px] md:leading-[24px]">
                    (414) 857 - 0107
                  </span>
                </div>
                <div className="flex gap-2">
                  <img
                    src={mailIcon}
                    alt="mailIcon"
                    className="w-[16px] h-[16px] md:w-[24px] md:h-[24px]"
                  />
                  <span className="text-[12px] md:text-[16px] md:leading-[24px]">
                    happytummy@restaurant.com
                  </span>
                </div>
                <div className="flex gap-2">
                  <img
                    src={locationIcon}
                    alt="locationIcon"
                    className="w-[16px] h-[16px] md:w-[24px] md:h-[24px]"
                  />
                  <span className="text-[12px] md:text-[16px] md:leading-[24px]">
                    837 W. Marshall Lane Marshalltown, IA 50158, Los Angeles
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 md:gap-[24px] justify-center order-1 md:order-2">
            <h1 className="text-[32px] md:text-[55px] md:leading-[60px] font-medium">
              We provide healthy food for your family.
            </h1>
            <p className=" text-[16px] md:text-[18px] leading-[28px]">
              Our story began with a vision to create a unique dining experience
              that merges fine dining, exceptional service, and a vibrant
              ambiance. Rooted in city's rich culinary culture, we aim to honor
              our local roots while infusing a global palate.
            </p>
            <p className="text-[14px] md:text-[16px] leading-[24px] text-[#414536]">
              At place, we believe that dining is not just about food, but also
              about the overall experience. Our staff, renowned for their warmth
              and dedication, strives to make every visit an unforgettable
              event.
            </p>
          </div>
        </div>
      </div>

      {/* video  */}
      <div>
        <video width="full" controls>
          <source src={sampleVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* order section  */}
      <div className=" p-4 md:p-8 xl:p-16 grid grid-cols-1 lg:grid-cols-3 gap-[40px] md:gap-[80px]">
        {orders.map((item) => (
          <div key={item.id} className="flex gap-[20px]">
            <div>
              <img
                src={item.src}
                alt={item.title}
                className="w-[48px] h-[48px]"
              />
            </div>
            <div className="flex flex-col gap-[10px]">
              <h2 className=" text-[16px] md:text-[20px] font-bold leading-[24px]">
                {item.title}
              </h2>
              <p className="text-[14px] md:text-[16px]  leading-[24px] text-[#414536]">
                In the new era of technology we look in the future with
                certainty life.
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* A little information for our valuable guest */}
      <div className="bg-[#F9F9F7] p-4 md:p-8 xl:p-16 grid grid-cols-1 lg:grid-cols-2  gap-[40px] md:gap-[80px]">
        <div className="flex flex-col gap-[20px]">
          <h1 className="text-[32px] md:text-[55px] md:leading-[60px] font-medium">
            A little information <br /> for our valuable guest
          </h1>
          <p className="text-[16px] text-[#414536] leading-[24px]">
            At place, we believe that dining is not just about food, but also
            about the overall experience. Our staff, renowned for their warmth
            and dedication, strives to make every visit an unforgettable event.
          </p>

          <div className="grid grid-cols-2  gap-[20px] ">
            {info.map((item) => (
              <div
                key={item.id}
                className="px-[20px] py-[15px] flex flex-col gap-[10px] items-center justify-center bg-white   rounded-[8px]"
              >
                <h1 className=" text-[32px] md:text-[55px] md:leading-[60px]  font-medium">
                  {item.number}
                </h1>
                <h2 className=" text-[16px] md:text-[18px] text-[#414536] md:leading-[60px] font-medium">
                  {item.title}
                </h2>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center items-center">
          <img
            src={Broccoli}
            alt="Broccoli"
            className="  w-full h-[300px]  md:h-[650px] rounded-[12px]"
          />
        </div>
      </div>

      {/* What Our Customers Say */}
      <div className="p-4 md:p-8 xl:p-16 space-y-[32px] md:space-y-[64px]">
        <h1 className="text-[32px] md:text-[55px] md:leading-[60px] font-medium text-center">
          What Our Customers Say
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
          {reviews.map((item) => (
            <div key={item.id} className="bg-[#F9F9F7] p-[20px] rounded-[12px]">
              <h2 className="text-[24px] text-[#AD343E] font-bold tracking-[-0.72px] mb-[24px]">
                {item.title}
              </h2>
              <p className="text-[18px] text-[#414536] mb-[32px]">
                {item.description}
              </p>
              <hr className="mb-[32px]" />
              <div className="flex gap-[20px]">
                <div>
                  <img src={item.src} className="w-[70px] h-[70px]" />
                </div>
                <div className="flex flex-col justify-center">
                  <h2 className="text-[16px] font-bold leading-[24px]">
                    {item.name}
                  </h2>
                  <p className="text-[16px] text-[#414536] leading-[24px]">
                    {item.address}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
