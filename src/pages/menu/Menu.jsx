
import React, { useState } from 'react';
import FriedEggs from '../../assets/menuImages/friedeggs.png'
import  HawaiianPizza from '../../assets/menuImages/hawaiian-pizza.png'
import MartinezCocktail from '../../assets/menuImages/Martinez Cocktail.png'
import ButterscotchCake from '../../assets/menuImages/Butterscotch Cake.png'
import MintLemonade from '../../assets/menuImages/Mint Lemonade.png'
import  ChocolateIceCream from '../../assets/menuImages/Chocolate Icecream.png'
import CheeseBurger from '../../assets/menuImages/Cheese Burger.png'
import ClassicWaffles from '../../assets/menuImages/Classic Waffles.png'
import AvocadoToast from '../../assets/menuImages/avocado-toast.png'
import PancakeStack from '../../assets/menuImages/pancake-stack.png'
import  GrilledChicken from '../../assets/menuImages/grilled-chicken.png'
import SpaghettiBolognese from '../../assets/menuImages/spaghetti-bolognese.png'
import IcedCoffee from '../../assets/menuImages/iced-coffee.png'
import BerrySmoothie from '../../assets/menuImages/berry-smoothie.png'
import StrawberryCheesecake from '../../assets/menuImages/strawberry-cheesecake.png'
import ChocolateLavaCake from '../../assets/menuImages/chocolate-lava-cake.png'
import Ubereats from '../../assets/menuImages/orderAppsSection/ubereats.png'
import Grubhub from '../../assets/menuImages/orderAppsSection/grubhub.png'
import Postmate from '../../assets/menuImages/orderAppsSection/postmates.png'
import Doordash from '../../assets/menuImages/orderAppsSection/doordash.png'
import Foodpanda from '../../assets/menuImages/orderAppsSection/foodpanda.png'
import Deliveroo from '../../assets/menuImages/orderAppsSection/deliveroo.png'
import Instacart from '../../assets/menuImages/orderAppsSection/instacart.png'
import Justeat from '../../assets/menuImages/orderAppsSection/justeat.png'
import DidiFood from '../../assets/menuImages/orderAppsSection/didifood.png'

const Menu = () => {
  const menuItems = [
  {
    id: 1,
    name: "Fried Eggs",
    price: "$9.99",
    image: FriedEggs,
    category: "Breakfast",
    description: "Eggs cooked with lettuce, salt, oil, and savory ingredients."
  },
  {
    id: 2,
    name: "Hawaiian Pizza",
    price: "$15.99",
    image: HawaiianPizza,
    category: "Main Dish",
    description: "Pizza with cheese, pineapple, and tomato sauce."
  },
  {
    id: 3,
    name: "Martinez Cocktail",
    price: "$7.25",
    image: MartinezCocktail,
    category: "Drinks",
    description: "A sweet gin and vermouth cocktail with a citrus twist."
  },
  {
    id: 4,
    name: "Butterscotch Cake",
    price: "$20.99",
    image: ButterscotchCake,
    category: "Desserts",
    description: "Vanilla cake topped with rich butterscotch cream."
  },
  {
    id: 5,
    name: "Mint Lemonade",
    price: "$5.50",
    image: MintLemonade,
    category: "Drinks",
    description: "Fresh lemon juice mixed with mint leaves and ice."
  },
  {
    id: 6,
    name: "Chocolate Ice Cream",
    price: "$4.75",
    image: ChocolateIceCream,
    category: "Desserts",
    description: "Creamy chocolate ice cream with premium cocoa."
  },
  {
    id: 7,
    name: "Cheese Burger",
    price: "$11.50",
    image: CheeseBurger,
    category: "Main Dish",
    description: "Grilled beef patty with cheese and fresh toppings."
  },
  {
    id: 8,
    name: "Classic Waffles",
    price: "$6.25",
    image: ClassicWaffles,
    category: "Breakfast",
    description: "Crispy waffles served with butter and syrup."
  },
  {
    id: 9,
    name: "Avocado Toast",
    price: "$8.25",
    image: AvocadoToast,
    category: "Breakfast",
    description: "Toasted bread topped with avocado and tomatoes."
  },
  {
    id: 10,
    name: "Pancake Stack",
    price: "$7.99",
    image: PancakeStack,
    category: "Breakfast",
    description: "Fluffy pancakes with syrup and butter."
  },
  {
    id: 11,
    name: "Grilled Chicken Plate",
    price: "$13.75",
    image: GrilledChicken,
    category: "Main Dish",
    description: "Grilled chicken served with vegetables."
  },
  {
    id: 12,
    name: "Spaghetti Bolognese",
    price: "$14.50",
    image: SpaghettiBolognese,
    category: "Main Dish",
    description: "Pasta in a rich tomato and meat sauce."
  },
  {
    id: 13,
    name: "Iced Coffee",
    price: "$4.50",
    image: IcedCoffee,
    category: "Drinks",
    description: "Cold coffee with ice and milk or sweetener."
  },
  {
    id: 14,
    name: "Berry Smoothie",
    price: "$6.00",
    image: BerrySmoothie,
    category: "Drinks",
    description: "Blend of berries and yogurt for a cool drink."
  },
  {
    id: 15,
    name: "Strawberry Cheesecake",
    price: "$6.75",
    image: StrawberryCheesecake,
    category: "Desserts",
    description: "Cheesecake topped with fresh strawberries."
  },
  {
    id: 16,
    name: "Chocolate Lava Cake",
    price: "$7.25",
    image: ChocolateLavaCake,
    category: "Desserts",
    description: "Warm cake with a gooey chocolate center."
  }
];
const deliveryApps = [
  { name: "Uber Eats", logo: Ubereats },
  { name: "GRUBHUB", logo: Grubhub },
  { name: "Postmate", logo: Postmate },
  { name: "DOORDASH", logo: Doordash },
  { name: "foodpanda", logo: Foodpanda },
  { name: "deliveroo", logo: Deliveroo },
  { name: "instacart", logo: Instacart },
  { name: "JUSTEAT", logo: Justeat },
  { name: "DiDi Food", logo: DidiFood },
];




    const categories = ["All", "Breakfast", "Main Dish", "Drinks", "Desserts"];

    const [category, setCategory] = useState("All");

  const filteredItems = category === "All"
    ? menuItems
    : menuItems.filter(item => item.category === category);

    return (
        <div >
            {/* Our Menu */}
            <div id='menuSection' className='space-y-[40px] p-4 md:p-8 xl:p-16'>
                <div className='text-center flex flex-col gap-[20px]'>
                  <h1 className='text-[32px] md:text-[55px] md:leading-[60px]'>Our Menu</h1>
                  <p className=' text-[18px] md:text-[20px] text-[#495460] md:leading-[28px]'>
                    <span className='hidden md:inline'>We consider all the drivers of change gives you the components <br/> you need to change to create a truly happens.</span>
                    <span className='inline md:hidden'>We consider all the drivers of change gives you the components  you need to change to create a truly happens.</span>
                    </p>
               </div>
                <div className="flex justify-center flex-wrap  gap-[15px] ">
                {categories.map(cat => (
                <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-5 py-2 rounded-full transition ${
                category === cat
                    ? "bg-[#AD343E] text-white"
                    : "bg-white border border-[1px] border-[#DBDFD0] text-black"
                }`}
               >
                {cat}
                </button>
                ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  items-center justify-center gap-6 p-4 md:p-8 xl:p-16  items-stretch">
                    {filteredItems.map(item => (
                    <div key={item.id} className="bg-white shadow rounded-[12px]">
                        <img
                        src={item.image}
                        alt={item.name}
                        className="rounded-t-[12px] w-full  md:h-[239px] object-cover"
                        />
                        <div className=' flex flex-col justify-center items-center p-2 md:p-[20px] gap-[10px]'>
                        <h3 className="text-[18px] md:text-[20px] text-[#AD343E] font-bold leading-[30px]">{item.price}</h3>
                        <h2 className=" text-[16px] md:text-[18px] font-bold leading-[26px]">{item.name}</h2>
                        <p className=" text-[14px] md:text-[16px] text-[#414536]  leading-[24px] text-center ">{item.description}</p>
                        </div>

                        
                    </div>
                    ))}
                </div>
               
            </div>
            {/* You can order through apps */}
            <div className='bg-[#F9F9F7] p-4 md:p-8 xl:p-16 grid  grid-cols-1 lg:grid-cols-12 gap-[40px]'>
                <div className='lg:col-span-4 flex flex-col gap-[15px] md:gap-[30px] justify-center'>
                    <h1 className='text-[32px] md:text-[55px] md:leading-[60px] '>You can order through apps</h1>
                    <p className=' text-[16px] md:text-[18px] text-[#414536] leading-[24px]'>Lorem ipsum dolor sit amet consectetur adipiscing elit enim bibendum sed et aliquet aliquet risus tempor semper.</p>
                </div>
                <div className='lg:col-span-8 grid grid-cols-3 '>
                    {deliveryApps.map((item)=>(
                        <div className=''> 
                            <img src={item.logo} alt={item.name} className=' w-full h-[70px]  md:h-[90px] object-cover'/>
                        </div>
                    ))}


                </div>
               


            </div>

            
        </div>
    );
};

export default Menu;