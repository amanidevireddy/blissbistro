
import React from 'react';
import bgimage from '../../assets/homeImages/herosectionImgs/bgimage.png'
import Breakfast from '../../assets/homeImages/browseMenuSection/Breakfast.png'
import Maindish from '../../assets/homeImages/browseMenuSection/Maindish.png'
import Drink from '../../assets/homeImages/browseMenuSection/Drink.png'
import Dessert from '../../assets/homeImages/browseMenuSection/Dessert.png'
import chickenRoll from '../../assets/homeImages/provideHealthSection/chickenroll.png'
import phoneIcon from '../../assets/homeImages/provideHealthSection/phone.png'
import mailIcon from '../../assets/homeImages/provideHealthSection/mail.png'
import locationIcon from '../../assets/homeImages/provideHealthSection/location.png'
import Catering from '../../assets/homeImages/servicesSection/Caterings.png'
import Birthday from '../../assets/homeImages/servicesSection/Birthdays.png'
import wedding from '../../assets/homeImages/servicesSection/Wedding.jpg'
import Events from '../../assets/homeImages/servicesSection/Events.png'
import Chef from '../../assets/homeImages/DeliverySection/chef.png'
import Grilled from '../../assets/homeImages/DeliverySection/grilled.png'
import Prawns from '../../assets/homeImages/DeliverySection/prawns.png'
import deliveryIcon from '../../assets/homeImages/DeliverySection/deliveryIcon.png'
import cartIcon from '../../assets/homeImages/DeliverySection/cartIcon.png'
import offerIcon from '../../assets/homeImages/DeliverySection/offerIcon.png'
import customer1 from '../../assets/homeImages/customerSection/customer1.png'
import customer2 from '../../assets/homeImages/customerSection/customer2.png'
import customer3 from '../../assets/homeImages/customerSection/customer3.png'
import burger from '../../assets/homeImages/articleSection/burger.png'
import cupcake from '../../assets/homeImages/articleSection/cupcake.png'
import frenchfries from '../../assets/homeImages/articleSection/frenchfries.png'
import kfc from '../../assets/homeImages/articleSection/kfc.png'
import pizza from '../../assets/homeImages/articleSection/pizza.png'
import { HashLink } from 'react-router-hash-link';




const Home = () => {
const browseMenu = [
  { id: 1, src: Breakfast, title: 'Breakfast' },
  { id: 2, src: Maindish, title: 'Main Dishes' },
  { id: 3, src: Drink, title: 'Drinks' },
  { id: 4, src: Dessert, title: 'Desserts' },
];
const services =[
    {id:1,src:Catering ,title:'Caterings'},
    {id:2,src:Birthday ,title:'Birthdays'},
    {id:3,src:wedding ,title:'weddings'},
    {id:4,src:Events ,title:'Events'},

];

const reviews = [
    {id:1,title:'“The best restaurant”',description:'Last night, we dined at place and were simply blown away. From the moment we stepped in, we were enveloped in an inviting atmosphere and greeted with warm smiles a perfect venue for our  dinner.',src:customer1,name:'Sophire Robson',address:'Los Angeles, CA'},
      {id:2,title:'“Simply delicious”',description:'Place exceeded my expectations on all fronts. The ambiance was cozy and relaxed, making it a perfect venue for our anniversary dinner. Each dish was prepared and beautifully presented.',src:customer2,name:'Matt Cannon',address:'San Diego, CA'},
        {id:3,title:'“Ossum restaurant”',description:'The culinary experience at place is first to none. The atmosphere is vibrant, the food - nothing short of extraordinary. The food was the highlight of our evening. Highly recommended.',src:customer3,name:'Andy Smith',address:'San Francisco, CA'},
]
const articles = [
    {id:1,src:frenchfries,description:'How to prepare french fries in an air fryer'},
    {id:2,src:kfc,description:'How to prepare delicious chicken tenders'},
     {id:3,src:cupcake,description:'7 delicious cheesecake recipes you can prepare'},
      {id:4,src:pizza,description:'5 great pizza restaurants you should visit this city'},
    
]
   
    return (
        <div className='text-[#2C2F24] space-y-[40px] w-full' >
            {/* hero section  */}
            <div className='bg-center bg-cover w-full  h-[275px]  md:h-[500px] lg:h-[700px]' style={{backgroundImage :`url(${bgimage})`}}>
                <div className=' flex flex-col items-center justify-center h-full  mx-auto text-center gap-2 md:gap-[32px] '>
                   <h1 className=' text-[32px] md:text-[60px]  lg:text-[100px] lg:leading-[96px]  md:font-normal'>Best food for <br/>your taste</h1>
                   <p className=' text-[12px] font-medium md:text-[20px] md:leading-[32px]'>Discover delectable cuisine and unforgettable moments <br/> in our welcoming, culinary haven.</p>
                   <div className='flex gap-[16px]'>
                    <HashLink smooth to='/book#bookSection'><button className='bg-[#AD343E]  px-4 py-2 md:px-8 md:py-5  rounded-[118px] text-white  text-[12px] md:text-[16px]'>Book A Table</button></HashLink>
                    <HashLink smooth to='/menu#menuSection'><button className='border border-[1.5px] border-[#2C2F24] px-4 py-2 md:px-8 md:py-5 rounded-[118px] text-[12px] md:text-[16px] '>Explore Menu</button></HashLink>
                   </div>
                </div>
            </div>

            {/* Browse Our Menu */}
            <div className='px-4 py-4 md:px-8 md:py-8 xl:px-[64px] lg:py-[64px] space-y-[40px]'>
                <h1 className='text-[32px] md:text-[55px] md:leading-[60px] text-center'>Browse Our Menu</h1>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-[20px]'>
                    {browseMenu.map((item)=>(
                        <div key={item.id} className='text-center border border-[1.5px] border-[#DBDFD0] rounded-[12px] flex flex-col items-center justify-center h-auto py-[20px] px-[15px]' >
                            <img src={item.src} alt={item.title} className='w-[100px] h-[100px] mb-[30px]'/>
                            <h2 className='text-[24px] font-bold leading-[30px] tracking-[-0.72px] mb-[15px]'>{item.title}</h2>
                            <p className='text-[16px] mb-[30px] leading-[24px]'>In the new era of technology we look in the future with certainty and pride for our life.</p>
                            <HashLink smooth to="/menu#menuSection"><button className='text-[16px] text-[#AD343E] leading-[24px] font-bold'>Explore Menu</button></HashLink>

                        </div>

                    ))}

                </div>

            </div>

            {/* We provide healthy food for your family. */}
            <div className='bg-[#F9F9F7] p-4 md:p-8 xl:p-16'>
                <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-[120px]'>
                    <div className='relative text-white '>
                        <div className='w-full h-[290px] md:h-[420px]  xl:h-[520px]'>
                             <img src={chickenRoll} alt='chickenRoll' className=' w-full h-full object-cover rounded-[12px]'/>
                        </div>
                        <div className='absolute bottom-[-18%] right-[-3%] md:bottom-[-15%] md:right-[-3%]  lg:bottom-[0%] lg:right-[-5%] xl:bottom-[-8%] xl:right-[-13%] bg-[#474747] z-10 w-[220px] h-[190px] md:w-[280px] md:h-[260px]  lg:w-[300px] md:h-[270px]  xl:w-[330px] xl:h-[290px] rounded-[12px] p-4 md:p-4 lg:p-[30px] '>
                            <h2 className='text-[16px] md:text-[24px] font-bold tracking-[-0.72px] mb-[12px] md:mb-[20px] lg:mb-[45px]'>Come and visit us</h2>
                            <div className='flex flex-col gap-2  md:gap-[20px]'>
                                <div className='flex gap-2'>
                                    <img src={phoneIcon} alt='phoneIcon'className='w-[16px] h-[16px] md:w-[24px] md:h-[24px]'/><span className='text-[12px] md:text-[16px] md:leading-[24px]'>(414) 857 - 0107</span>
                                </div>
                                 <div className='flex gap-2'>
                                    <img src={mailIcon} alt='mailIcon'className='w-[16px] h-[16px] md:w-[24px] md:h-[24px]'/><span className='text-[12px] md:text-[16px] md:leading-[24px]'>happytummy@restaurant.com</span>
                                </div>
                                 <div className='flex gap-2'>
                                    <img src={locationIcon} alt='locationIcon'className='w-[16px] h-[16px] md:w-[24px] md:h-[24px]'/><span className='text-[12px] md:text-[16px] md:leading-[24px]'>837 W. Marshall Lane Marshalltown, IA 50158, Los Angeles</span>
                                </div>
                                 
                            </div>


                        </div>
                    </div>
                    <div className='flex flex-col gap-[24px]'>
                        <h1 className='text-[32px] md:text-[55px] md:leading-[60px] font-medium'>We provide healthy food for your family.</h1>
                        <p className=' text-[16px] md:text-[18px] leading-[28px]'>Our story began with a vision to create a unique dining experience that merges fine dining, exceptional service, and a vibrant ambiance. Rooted in city's rich culinary culture, we aim to honor our local roots while infusing a global palate.</p>
                        <p className=' text-[14px] md:text-[16px] leading-[24px] text-[#414536]'>At place, we believe that dining is not just about food, but also about the overall experience. Our staff, renowned for their warmth and dedication, strives to make every visit an unforgettable event.</p>
                        <div className='  mt-2 md:mt-[16px]'>
                        <HashLink smooth to='/about#aboutSection'><button className=' text-[14px] md:text-[16px] leading-[24px] font-bold border border-[1.5px] border-[#2C2F24] px-4 py-2 md:px-8 md:py-5 rounded-[118px]'>More About Us</button></HashLink>
                        </div>
                    </div>

                </div>

            </div>
            {/* We also offer unique services for your events */}
            <div className='p-4 md:p-8 xl:p-16 space-y-[40px]'>
                <h1 className='text-[32px] md:text-[55px] md:leading-[60px] font-medium'>We also offer unique <br/>services for your events</h1>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[15px]'>
                    {services.map((item)=>(
                    <div key={item.id} className='flex flex-col gap-[15px]' >
                        <img src={item.src} alt={item.title} className='w-full h-full object-cover rounded-[12px] '/>
                        <h2 className='text-[20px] md:text-[24px] font-bold leading-[30px] tracking-[-0.72px]'>{item.title}</h2>
                        <p className='text-[16px] leading-[24px]'>In the new era of technology we look in the future with certainty for life.</p>
                    </div>
                ))}
                </div>
                

            </div>
            {/* Fastest Food Delivery in City */}
            <div className='bg-[#F9F9F7] p-4 md:p-8 xl:p-16 space-y-[40px] grid grid-cols-1 lg:grid-cols-12 lg:gap-[40px] gap-[60px] '>
                <div className='col-span-7'>
                    <div className=' flex gap-3 md:gap-[25px]'>
                    <div>
                        <img src={Chef} className=' w-[160px] h-[300px] md:w-[400px] md:h-[600px] object-cover rounded-[12px]'/>
                    </div>
                    <div className='flex flex-col gap-3  md:gap-[20px] mt-[40px]'>
                        <img src={Prawns} className=' w-[120px] h-[130px] md:w-[290px] md:h-[333px] object-cover  rounded-[12px]' />
                        <img src={Grilled} className=' w-[120px] h-[130px] md:w-[290px] md:h-[333px] object-cover  rounded-[12px]'/>
                    </div>

                </div>

                </div>
                
                <div className='col-span-5 flex flex-col justify-center'>
                    <h1 className='text-[32px] md:text-[55px] md:leading-[60px] font-medium mb-[20px]' >Fastest Food Delivery in City</h1>
                    <p className='text-[16px]  text-[#414536] leading-[24px] mb-[50px]'>Our visual designer lets you quickly and of drag a down your way to customapps for both keep desktop. </p>
                    <div className='flex flex-col gap-[25px]'>
                        <div className='flex gap-[20px] items-center'>
                            <img src={deliveryIcon} alt='deliveryIcon' className='w-[30px] h-[30px]'/><span className='text-[16px] md:text-[20px] font-medium leading-[26px]'>Delivery within 30 minutes</span>
                        </div>
                         <div className='flex gap-[20px] items-center'>
                            <img src={offerIcon} alt='deliveryIcon' className='w-[30px] h-[30px]'/><span className='text-[16px] md:text-[20px] font-medium leading-[26px]'>Best Offer & Prices</span>
                        </div>
                         <div className='flex gap-[20px] items-center'>
                            <img src={cartIcon} alt='deliveryIcon' className='w-[30px] h-[30px]'/><span className='text-[16px] md:text-[20px] font-medium leading-[26px]'>Online Services Available</span>
                        </div>
                       
                    </div>

                </div>
               
            </div>

            {/* What Our Customers Say */}

            <div className='p-4 md:p-8 xl:p-16 space-y-[64px]'>
                <h1 className='text-[32px] md:text-[55px] md:leading-[60px] font-medium text-center'>What Our Customers Say</h1>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]'>
                    {reviews.map((item)=>(
                        <div key={item.id} className='bg-[#F9F9F7] p-[20px] rounded-[12px]'>
                            <h2 className='text-[18px] md:text-[24px] text-[#AD343E] font-bold tracking-[-0.72px] mb-[24px]'>{item.title}</h2>
                            <p className=' text-[16px] md:text-[18px] text-[#414536] mb-[32px]'>{item.description}</p>
                            <hr className='mb-[32px]'/>
                            <div className='flex gap-[20px]'>
                                <div><img src={item.src} className='w-[70px] h-[70px]'/></div>
                                 <div className='flex flex-col justify-center'>
                                    <h2 className='text-[16px] font-bold leading-[24px]'>{item.name}</h2>
                                    <p className='text-[16px] text-[#414536] leading-[24px]'>{item.address}</p>
                                 </div>
                            </div>
                        </div>
                    ))}


                </div>

            </div>

            {/* Our Blog & Articles */}
            <div className='bg-[#F9F9F7] p-4 md:p-8 xl:p-16 space-y-[64px]'>
                <div className='flex-col md:flex md:flex-row md:justify-between'>
                    <h1 className='text-[32px] md:text-[55px] md:leading-[60px] font-medium mb-4 md:mb-0'>Our Blog & Articles</h1>
                    <HashLink smooth to='/blog#articleSection'><button className='bg-[#AD343E] px-4 py-3 text-[14px] rounded-[34px] md:text-[16px] md:px-8 md:py-5 font-bold text-white md:rounded-[118px]'>Read All Articles</button></HashLink>
                </div>
                <div className='grid grid-cols-1  xl:grid-cols-2 gap-[40px]'>
                    <div className=''>
                        <img src={burger} alt='burger' className='w-full h-[300px]  md:h-[500px] xl:h-[550px]'/>
                        <div className='flex flex-col gap-[15px] bg-white rounded-[12px] p-2 md:px-[30px] md:py-[20px] '>
                        <p className='text-[16px] text-[#737865] leading-[24px]'>January 3, 2023</p>
                        <p className='text-[18px] md:text-[20px] font-medium leading-[26px]'>The secret tips & tricks to prepare a perfect burger & pizza for our customers</p>
                        <p className='text-[16px] text-[#414536] leading-[24px]'>Lorem ipsum dolor sit amet consectetur of a adipiscing elitilmim semper adipiscing massa gravida nisi cras enim quis nibholm varius amet gravida ut facilisis neque egestas.</p>
                        </div>
                        
                    </div>
                    <div className=' grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-[20px]'>
                        {articles.map((item)=>(
                            <div key={item.id} className=''>
                                <img src={item.src}  className=' w-full h-[189px] md:w-[330] md:h-[250px] xl:h-[240px] rounded-t-[12px]'/>
                                <div className=' flex flex-col gap-[12px] px-[25px] py-[20px] bg-white rounded-[12px]'>
                                <p className='text-[16px] text-[#737865] leading-[24px]'>January 3, 2023</p>
                                <p className=' text-[18px] md:text-[20px] font-bold leading-[26px]'>{item.description}</p>
                                </div>
                            </div>
                        ))}

                        

                    </div>

                </div>
            </div>


            
        </div>
    );
};

export default Home;