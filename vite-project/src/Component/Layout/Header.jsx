import React from 'react'
import { Link } from 'react-router'

const Header = () => {
  return (
    <>
   <nav className='flex flex-col justify-around gap-5 py-4 md:px-5 shadow items-center mb-2 w-full flex-wrap
   md:flex-row'>
    <div>
      <ul className='flex justify-center items-center gap-5 flex-wrap p-2 [&_li]:hover:text-orange-400 font-medium'>
        <a href=""><li>Home</li></a>
        <a href=""><li>About Us</li></a>
        <Link to="/content"><li>Content</li></Link>
        <a href=""><li>Pages</li></a>
      </ul>
    </div>
    <div className='flex justify-center items-center'>
<img src="https://wptheme.co.in/organic-html/images/header1/logo.png" alt=""
className='object-cover object-center' />
    </div>
      <div>
      <ul className='flex justify-between items-center gap-5 flex-wrap p-2 [&_li]:hover:text-orange-400 font-medium'>
        <a href=""><li>Gallery</li></a>
        <a href=""><li>Blog</li></a>
        <a href=""><li>Contact Us</li></a>
      </ul>
    </div>
   </nav>
 
    </>
  )
}

export default Header
