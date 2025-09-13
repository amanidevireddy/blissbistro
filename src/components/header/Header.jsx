import React, { useState } from 'react';
import phoneIcon from '../../assets/headerImages/phone.png'
import mailIcon from '../../assets/headerImages/mail.png'
import twitterIcon from '../../assets/headerImages/twitter.png'
import fbIcon from '../../assets/headerImages/facebook.png'
import instaIcon from '../../assets/headerImages/insta.png'
import gitIcon from '../../assets/headerImages/git.png'
import Logo from '../../assets/headerImages/Logo.png'
import { Link, NavLink } from 'react-router-dom';
import { HiMenu,HiX } from 'react-icons/hi';

const Header = () => {
     const[menuOpen,setMenuOpen]=useState(false);
     const toggleMenu =()=>{
        setMenuOpen(prev => !prev)
     }
     const closeMenu =()=>setMenuOpen(false);
   

    return (
        <>

         <div className=' hidden md:flex bg-[#474747] p-4 md:px-8 xl:px-16 flex flex-col  gap-[8px]  md:flex-row   md:items-center md:justify-between text-[#F9F9F7] text-[14px]  md:text-[16px] '>
            <div className='  flex  gap-[12px] md:gap-[25px]'>
                <div className='flex items-center gap-1 '>
                <img src={phoneIcon} alt='phoneIcon' className=' w-[16px] h-[16px] md:w-[18px] md:h-[18px]  '/><span className=' '>(414) 857 - 0107</span>
                </div>
                 <div className='flex items-center gap-1 '>
                <img src={mailIcon} alt='mailIcon' className='w-[15px] h-[15px] md:w-[18px] md:h-[18px] '/><span className=' '>yummy@bistrobliss</span>
                </div>
            </div>
            {/* social links */}
            <div className='flex  gap-4 md:gap-2  '>
                <img src={twitterIcon} alt='twitterIcon' className='w-[22px] h-[22px] md:w-[27px] md:h-[27px]'/>
                <img src={fbIcon} alt='fbIcon' className='w-[22px] h-[22px] md:w-[27px] md:h-[27px]'/>
                <img src={instaIcon} alt='instaIcon' className='w-[22px] h-[22px] md:w-[27px] md:h-[27px]'/>
                <img src={gitIcon} alt='gitIcon' className='w-[22px] h-[22px] md:w-[27px] md:h-[27px]'/>

            </div>
        </div>
              
         {/* header  */}
         <div className='p-4 md:px-8 xl:px-16 gap-[16px] flex items-center justify-between '>
            <div className='flex gap-2 items-center '>
                <img src={Logo} alt='Logo' className='w-[32px] h-[32px] md:w-[48px] md:h-[48px] lg:w-[56px] lg:h-[56px]'/><span className=' italic font-[playfair]  text-[24px] md:text-[28px] lg:text-[42px] text-[#474747]'>Bistro Bliss</span>
                {/* hamberger */}
               
            </div>
            <button onClick={toggleMenu} className='md:hidden'>
                   {menuOpen?<HiX size={30}/> : <HiMenu size={30}/>}
                </button>
             <div className='hidden md:flex gap-1 text-[#2C2F24] font-medium'>
          {['/', '/about', '/menu', '/blog', '/contact'].map((path, idx) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                isActive
                  ? 'bg-[#DBDFD0] text-[#2C2F24] rounded-full px-2 py-1 '
                  : 'px-2 py-1'
              }
            >
              {['Home', 'About', 'Menu', 'Blog', 'Contact'][idx]}
            </NavLink>
          ))}
             </div>
            <div className='hidden md:flex'>
          <NavLink
            to='/book'
            className={({ isActive }) =>
              isActive
                ? 'bg-[#AD343E] text-white px-4 py-2 rounded-full'
                : 'border border-[#2C2F24] px-4 py-2 rounded-full'
            }
          >
            Book A Table
          </NavLink>
            </div>

            
           
        </div>
          
        {/* Mobile Menu */}
        {menuOpen && (
            <div className='md:hidden bg-[#474747] px-4 py-6 space-y-4 text-center text-[16px]'>
            {['/', '/about', '/menu', '/blog', '/contact'].map((path, idx) => (
                <NavLink
                key={path}
                to={path}
                onClick={closeMenu}
                className={({ isActive }) =>
                    isActive
                    ? 'text-[#AD343E] text-[18px] font-bold block'
                    : 'text-white block'
                }
                >
                {['Home', 'About', 'Menu', 'Blog', 'Contact'][idx]}
                </NavLink>
            ))}
            <div>
                <NavLink to='/book' onClick={closeMenu} className='bg-[#AD343E] text-white px-4 py-2 rounded-full '>
                Book A Table
            </NavLink>

            </div>
            
            <div className=' flex flex-col gap-[12px] items-center text-white text-[14px]'>
                 <div className=' flex  gap-[12px] md:gap-[25px]'>
                <div className='flex items-center gap-1 '>
                <img src={phoneIcon} alt='phoneIcon' className=' w-[16px] h-[16px] md:w-[18px] md:h-[18px]  '/><span className=' '>(414) 857 - 0107</span>
                </div>
                 <div className='flex items-center gap-1 '>
                <img src={mailIcon} alt='mailIcon' className='w-[15px] h-[15px] md:w-[18px] md:h-[18px] '/><span className=' '>yummy@bistrobliss</span>
                </div>
            </div>
            {/* social links */}
            <div className='flex  gap-4 md:gap-2  '>
                <img src={twitterIcon} alt='twitterIcon' className='w-[22px] h-[22px] md:w-[27px] md:h-[27px]'/>
                <img src={fbIcon} alt='fbIcon' className='w-[22px] h-[22px] md:w-[27px] md:h-[27px]'/>
                <img src={instaIcon} alt='instaIcon' className='w-[22px] h-[22px] md:w-[27px] md:h-[27px]'/>
                <img src={gitIcon} alt='gitIcon' className='w-[22px] h-[22px] md:w-[27px] md:h-[27px]'/>

            </div>
            </div>
           
            </div>
            
        )}
        

      
        </>
       
       
        
    );
};

export default Header;