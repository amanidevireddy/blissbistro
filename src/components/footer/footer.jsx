import React from 'react';
import twitterIcon from '../../assets/footerImages/twitter.png'
import fbIcon from '../../assets/footerImages/facebook.png'
import instaIcon from '../../assets/footerImages/insta.png'
import gitIcon from '../../assets/footerImages/git.png'
import footerLogo from '../../assets/footerImages/footerLogo.png'
import Fries from '../../assets/footerImages/fries.png'
import Egg from '../../assets/footerImages/Egg.png'
import Pancake from '../../assets/footerImages/pancake.png'
import Fetafries from '../../assets/footerImages/Fetafries.png'
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <div className='p-4 md:p-8 xl:p-16 bg-[#474747]  '>
            <div className='grid   grid-cols-1  lg:grid-cols-3 gap-[40px]  lg:gap-[60px] xl:gap-[120px] pb-[40px] lg:pb-[60px]'>
                
                    <div className='flex flex-col gap-[15px] lg:gap-[30px] items-center '>
                      <div className='flex items-center gap-2'>
                            <img src={footerLogo} className='w-[26px] h-[26px] lg:w-[56px] lg:h-[56px]'/>
                            <h1 className='italic font-semibold text-[20px] md:text-[32px] text-white'>Bistro Bliss</h1>
                      </div>
                        <p className='text-[16px] leading-[24px] text-[#ADB29E] text-center'>In the new era of technology we look a in the future with certainty and pride to for our company and.</p>
                        <div className='flex gap-2 '>
                            <img src={twitterIcon} alt='twitterIcon' className='w-[27px] h-[27px]'/>
                            <img src={fbIcon} alt='fbIcon' className='w-[27px] h-[27px]'/>
                            <img src={instaIcon} alt='instaIcon' className='w-[27px] h-[27px]'/>
                            <img src={gitIcon} alt='gitIcon' className='w-[27px] h-[27px]'/>
                    
                        </div>

                    </div>
                    <div className='grid grid-cols-2 gap-[10px] '>
                        <div className='md:flex md:flex-col md:items-center '>
                            <h2 className='text-[16px] leading-[24px] font-bold mb-[30px] text-white'>Pages</h2>
                            <ul className='flex flex-col gap-[20px] text-[#DBDFD0] text-[16px] leading-[24px] md:items-center'>
                                <Link to='/'><li>Home</li></Link>
                                <Link to='/about'><li>About</li></Link>
                                <Link to='/menu'><li>Menu</li></Link>
                                <Link to='/'><li>Pricing</li></Link>
                                <Link to='/blog'><li>Blog</li></Link>
                                <Link to='/contact'><li>Contact</li></Link>
                                <Link to='/'><li>Delivery</li></Link>
                            </ul>
                        </div>
                        <div className='md:flex md:flex-col md:items-center'>
                            <h2 className='text-[16px] leading-[24px] font-bold  mb-[30px] text-white'>Utility Pages</h2>
                            <ul className='flex flex-col gap-[20px] text-[#DBDFD0] text-[16px] leading-[24px] md:items-center'>
                                <li>Start Here</li>
                                <li>Styleguide</li>
                                <li>Password Protected</li>
                                <li>404 Not Found</li>
                                <li>Licenses</li>
                                <li>Changelog</li>
                                <li>View More</li>
                            </ul>
                        </div>

                    </div>
                    <div className='md:flex md:flex-col md:items-center'>
                        <h2 className='text-[16px] leading-[24px] font-bold text-white  mb-[12px] lg:mb-[30px]'>Follow Us On Instagram</h2>
                        <div className='grid grid-cols-2 gap-[20px]'>
                            <img src={Egg} alt='Egg' className='w-[200px] h-[150px] rounded-[12px]'/>
                            <img src={Fries} alt='Fries' className='w-[200px] h-[150px] rounded-[12px]'/>
                            <img src={Fetafries} alt='Fetafries' className='w-[200px] h-[150px] rounded-[12px]'/>
                            <img src={Pancake} alt='Pancake' className='w-[200px] h-[150px] rounded-[12px]'/>


                        </div>
                    </div>
            </div>
            <hr className='border border-[#414536]'/>
            <p className=' pt-[20px] lg:pt-[50px] text-[16px] leading-[24px] text-[#ADB29E]  text-center'>Copyright © 2025 amanidevireddy. All Rights Reserved</p>

            
        </div>
    );
};

export default Footer;