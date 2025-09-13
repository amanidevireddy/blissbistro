import React from 'react';

const Contact = () => {
    return (
        <div className='flex flex-col min-h-screen '>
                        {/* text  */}
                        <div className=' bg-[#F9F9F7] min-h-[500px] text-center flex flex-col gap-[15px] p-4 '>
                         <h1 className='text-[32px] md:text-[55px] md:leading-[60px]'>Contact Us</h1>
                        <p className=' text-[18px] md:text-[20px] text-[#495460]'>
                            <span className='hidden md:inline'> We consider all the drivers of change gives you the components  <br/>you need to change to create a truly happens.</span>
                            <span className='inline md:hidden'> We consider all the drivers of change gives you the components you need to change to create a truly happens.</span>
                            </p>
                        </div>
                        
                        {/* form  */}
                        <div className=' -mt-[280px] p-4 md:p-8 xl:p-16'>
                            <form className='bg-white mx-auto w-full max-w-[812px]  p-4  md:p-6 rounded-[16px] [box-shadow:0px_2.979px_59.574px_0px_rgba(0,0,0,0.08)] mb-[12px]'>
                                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                    <div className='flex flex-col gap-2'>
                                        <label className='text-[16px] font-bold'>Name</label>
                                        <input type='text' placeholder='Enter your name' className=' px-6 py-4  text-[16px] text-[#737865] leading-[24px] px-[24px]  border border-[1px] border-[#DBDFD0] rounded-[72px]'/>
                                    </div>
                                    <div className='flex flex-col gap-2'>
                                        <label className='text-[16px] font-bold'>Email</label>
                                        <input type='text' placeholder='Enter email address' className='  px-6 py-4 text-[16px] text-[#737865]  px-[24px] border border-[1px] border-[#DBDFD0] rounded-[72px]'/>
                                    </div>
                                    <div className='flex flex-col gap-2 md:col-span-2'>
                                        <label className='text-[16px] font-bold'>Subject</label>
                                        <input type='text' placeholder='Write a subject' className='  px-6 py-4 text-[16px] text-[#737865]  px-[24px] border border-[1px] border-[#DBDFD0] rounded-[72px]'/>
                                    </div>
                                    <div className='flex flex-col gap-2 md:col-span-2'>
                                        <label className='text-[16px] font-bold'>Message</label>
                                        {/* <input type='text' placeholder='Write a subject' className='  px-6 py-4 text-[16px] text-[#737865]  px-[24px] border border-[1px] border-[#DBDFD0] rounded-[72px]'/> */}
                                        <textarea rows="5"
                                        placeholder="Write your message"
                                         className="w-full px-6 py-4 text-[16px] text-[#737865] border border-[#DBDFD0] rounded-[24px] resize-none"
                                        />
                                    </div>
                                   
                                    <div className='bg-[#AD343E] md:col-span-2 px-8 py-5 text-center rounded-[118px]'>
                                        <button className='text-[16px] font-bold leading-[24px] text-white '>Send</button>
                                    </div>
                                     
                                   
                                </div>
                            </form>
                        </div>
                        
                            <div className=' grid grid-cols-1 md:grid-cols-3  w-full max-w-[812px] mx-auto p-4 md:p-8  gap-[10px] md:gap-[20px]'>
                                <div className='flex flex-col gap-1 md:gap-[10px]'>
                                    <h2 className=' text-[16px] md:text-[18px] font-bold md:leading-[24px]'>Call Us:</h2>
                                    <p className='text-[14px] md:text-[16px] text-[#AD343E] font-bold md:leading-[30px] tracking-[-0.72px]'>+1-234-567-8900</p>
                                </div>
                                <div className='flex flex-col gap-1 md:gap-[10px]'>
                                    <h2  className='text-[16px] md:text-[18px] font-bold md:leading-[26px]'>Hours:</h2>
                                    <p className='text-[14px] md:text-[16px]  md:leading-[24px] tracking-[-0.72px]'>Mon-Fri: 11am - 8pm <br/>Sat, Sun: 9am - 10pm</p>
                                </div>
                                <div className='flex flex-col gap-1 md:gap-[10px] '>
                                    <h2  className='text-[16px] md:text-[18px] font-bold md:leading-[26px]'>Our Location:</h2>
                                    <p className='text-[14px] md:text-[16px]  md:leading-[24px] tracking-[-0.72px]'>123 Bridge Street<br/> Nowhere Land, LA 12345 <br/>United States</p>
                                </div>

                            </div>
        </div>
    );
};

export default Contact;