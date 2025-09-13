
import React from 'react';
import downArrow from '../../assets/bookImages/cheveron-down.png'
import { FaCalendar } from 'react-icons/fa';

const Book = () => {
    const diningTimes = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"
];
    return (
        <div id='bookSection' className=' relative '>
            {/* text  */}
            <div className='min-h-[500px] bg-[#F9F9F7] text-center flex flex-col gap-[15px] p-4  '>
             <h1 className='text-[32px] md:text-[55px] md:leading-[60px]'>Book A Table</h1>
                <p className='text-[18px] md:text-[20px] text-[#495460]'>
                    <span className='hidden md:inline'> We consider all the drivers of change gives you the components  <br/>you need to change to create a truly happens.</span>
                    <span className='inline md:hidden'> We consider all the drivers of change gives you the components you need to change to create a truly happens.</span>
                </p>
            </div>
            
            {/* form  */}
            <div className='absolute left-1/2 top-[20%] -translate-x-1/2 z-10 w-full px-4 '>
                <form className='bg-white w-full max-w-[812px] mx-auto p-4 md:p-6 rounded-[16px] '>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        {/* <div className='flex flex-col gap-2'>
                            <label className='text-[16px] font-bold'>Date</label>
                            <input type="date" className='w-full px-6 py-4  border border-[1px] border-[#DBDFD0] rounded-[72px]'/>
                        </div> */}
                        <div className='flex flex-col gap-2'>
                            <label className='text-[16px] font-bold'>Date</label>
                            <div className="relative w-full">
                                <input type="date" className='w-full px-6 py-4 pr-12 border border-[#DBDFD0] rounded-[72px] appearance-none'/>
                                <span className="pointer-events-none absolute inset-y-0 right-6 flex items-center">
                                    <FaCalendar />
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-[16px] font-bold">Time</label>
                        <div className="relative w-full">
                            <select className="w-full px-6 py-4 pr-10 border border-[#DBDFD0] rounded-[72px] appearance-none">
                            {diningTimes.map((time) => (
                                <option key={time} value={time}>{time}</option>
                            ))}
                            </select>
                            {/* <span className="pointer-events-none absolute inset-y-0 right-6 flex items-center ">
                            ▼ 
                            </span> */}
                            <span className="pointer-events-none absolute inset-y-0 right-6 flex items-center">
                            <img src={downArrow} className="w-4 h-4 " />
                            </span>
                        </div>
                        </div>
                         <div className='flex flex-col gap-2'>
                            <label className='text-[16px] font-bold'>Name</label>
                            <input type='text' placeholder='Enter your name' className=' px-6 py-4  text-[16px] text-[#737865] leading-[24px]  border border-[1px] border-[#DBDFD0] rounded-[72px]'/>
                        </div>
                         <div className='flex flex-col gap-2'>
                            <label className='text-[16px] font-bold'>Phone</label>
                            <input type='tel' placeholder='x-xxx-xxx-xxxx' className='  px-6 py-4 text-[16px] text-[#737865]   border border-[1px] border-[#DBDFD0] rounded-[72px]'/>
                        </div>
                        <div className='flex flex-col gap-2 md:col-span-2'>
                            <label className='text-[16px] font-bold'>Total Person</label>
                              <div className="relative w-full">
                                <select className='w-full px-6 py-4 border border-[1px] border-[#DBDFD0] rounded-[72px] appearance-none'>
                                <option>1 Person</option>
                                <option>2 Persons</option>
                                <option>3 Persons</option>
                                <option>4 Persons</option>
                                 <option>More than 4 Persons</option>

                            </select>
                             <span className="pointer-events-none absolute inset-y-0 right-6 flex items-center">
                            <img src={downArrow} className="w-4 h-4 " />
                            </span>
                              </div>
                            
                            
                        </div>
                        <div className='bg-[#AD343E] md:col-span-2 px-8 py-5 text-center rounded-[118px]'>
                            <button className='text-[16px] font-bold leading-[24px] text-white '>Book A Table</button>
                        </div>
                         
                       
                    </div>
                </form>
            </div>
            
            {/* map */}
             <div className='w-full '>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.500175645795!2d78.39009229999999!3d17.483621199999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb913cbd843df1%3A0x58b8b62e46737534!2sItihaas%20Restaurant%20and%20Banquets!5e0!3m2!1sen!2sin!4v1748081746914!5m2!1sen!2sin" width="100%" height="600px"  allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>

            </div>

        </div>
    );
};

export default Book;