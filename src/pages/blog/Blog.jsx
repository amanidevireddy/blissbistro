
import React from 'react';
import Image1 from '../../assets/blogImages/Image1.png';
import Image2 from '../../assets/blogImages/Image2.png';
import Image3 from '../../assets/blogImages/Image3.png';
import Image4 from '../../assets/blogImages/Image4.png';
import Image5 from '../../assets/blogImages/Image5.png';
import Image6 from '../../assets/blogImages/Image6.png';
import Image7 from '../../assets/blogImages/Image7.png';
import Image8 from '../../assets/blogImages/Image8.png';
import Image9 from '../../assets/blogImages/Image9.png';
import Image10 from '../../assets/blogImages/Image10.png';
import Image11 from '../../assets/blogImages/Image11.png';
import Image12 from '../../assets/blogImages/Image12.png';
import { useNavigate } from 'react-router-dom';


const Blog = () => {
    const navigate =useNavigate();
const blogData = [
  { id: 1, image: Image1, description: "How to prepare a delicious gluten-free sushi", date: "January 1, 2023" },
  { id: 2, image: Image2, description: "Exclusive baking lessons from the pastry king", date: "January 1, 2023" },
  { id: 3, image: Image3, description: "How to prepare the perfect fries in an air fryer", date: "January 1, 2023" },
  { id: 4, image: Image4, description: "How to prepare delicious chicken tenders", date: "January 1, 2023" },
  { id: 5, image: Image5, description: "5 great cooking gadgets you can buy to save time", date: "January 1, 2023" },
  { id: 6, image: Image6, description: "The secret tips & tricks to prepare a perfect burger", date: "January 1, 2023" },
  { id: 7, image: Image7, description: "7 delicious cheesecake recipes you can prepare", date: "January 1, 2023" },
  { id: 8, image: Image8, description: "Top 5 pizza restaurants you should visit this city", date: "January 1, 2023" },
  { id: 9, image: Image9, description: "5 great cooking gadgets you can buy to save time", date: "January 1, 2023" },
  { id: 10, image: Image10, description: "How to prepare a delicious gluten free sushi", date: "January 1, 2023" },
  { id: 11, image: Image11, description: "Top 20 simple and quick desserts for kids", date: "January 1, 2023" },
  { id: 12, image: Image12, description: "Top 20 simple and quick desserts for kids", date: "January 1, 2023" },
];


    return (
        <div id='articleSection' className='space-y-[40px] bg-[#F9F9F7] p-4 md:p-8 xl:p-16 '>
             <div className=' text-center flex flex-col gap-[15px] '>
                <h1 className='text-[32px] md:text-[55px] md:leading-[60px]'>Our Blog & Articles</h1>
                 <p className='text-[18px] md:text-[20px] text-[#495460]'>
                    <span className='hidden md:inline'> We consider all the drivers of change gives you the components  <br/>you need to change to create a truly happens.</span>
                    <span className='inline md:hidden'> We consider all the drivers of change gives you the components you need to change to create a truly happens.</span>
                </p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[25px] items-stretch'>
                {blogData.map((item)=>(
                    <div key={item.id} className='bg-white [box-shadow:0px_2.979px_59.574px_0px_rgba(0,0,0,0.08)] rounded-[12px]' onClick={()=>navigate(`/blog/${item.id}`)}>
                        <img src={item.image} alt='blog image' className='w-full h-[200px] object-cover rounded-t-[12px]' />
                        <div className=' p-4 flex flex-col gap-[10px] '>
                            <h2 className='text-[12px] md:text-[14px] text-[#737865] font-medium '>{item.date}</h2>
                            <p className=' text-[16px] md:text-[18px] text-[#2C2F24]  font-medium'>{item.description}</p>
                        </div>
                       

                    </div>
                ))}
            </div>
            
        </div>
    );
};

export default Blog;