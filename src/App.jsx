import React from 'react';
import Header from './components/header/Header';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/home/Home';
import About from './pages/about/About';
import Menu from './pages/menu/Menu';
import Blog from './pages/blog/Blog';
import Contact from './pages/contact/Contact';
import Footer from './components/footer/footer';
import './index.css'
import Book from './pages/book/Book';
import BlogDetails from './pages/blog/BlogDetails';
import ScrollToTop from './components/scroller/ScrollToTop';


const App = () => {
  

  return (
   
     
      <div className="overflow-x-hidden">
        <Header/>
        <ScrollToTop/>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/menu' element={<Menu />} />
          <Route path='/blog' element={<Blog />} />
          <Route path= '/blog/:id' element={<BlogDetails/>}/>
          <Route path='/contact' element={<Contact />} />
           <Route path='/book' element={<Book />} />
        </Routes>

        <Footer/>
      </div>
    
  );
};

export default App;


