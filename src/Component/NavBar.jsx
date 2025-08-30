import {React, useState } from 'react';
import logo from '../assets/attachment_131244073.png'
import pic from '../assets/493346936_29247951978182357_2912567009285511545_n.jpg'

const NavBar = () => {

  const [state, setState] = useState(false);

  const [color, setColor] = useState("bg-red-500");


  const handleClick = () => {
    setState(!state);
  }


  const colorChange = () => {
    color == "bg-red-500" ? setColor("bg-amber-500") : setColor("bg-red-500");
  }
  
  
  return (
<>
  <nav className="lg:bg-black w-full">
    <div className="container">   
      <div className="navbar flex justify-between items-center h-[128px] font-figma">
        <div className="logo mx-auto lg:mx-0">
          <img src={logo} alt="" className="mx-auto w-50 h-25 rounded-3xl" />
        </div>
        <div className="menu hidden lg:block">
          <ul className="flex gap-x-[24px] text-white cursor-pointer">
            <li><a className=" hover:text-sky-500" href>Welcome</a></li>
            <li><a className=" hover:text-sky-500" href>Profile</a></li>
            <li><a className=" hover:text-sky-500" href>Projects</a></li>
            <li><a className=" hover:text-sky-500" href>Contact</a></li>
            
          </ul>
        </div>
        <div>
          <button onClick = {handleClick} className='bg-blue-500 hover:bg-white text-white hover:text-black font-bold py-3 px-4 rounded-3xl cursor-pointer'>Click Here</button>
        </div>
      </div>
    </div>
  </nav>
    {
      state ?
      <div className= {`flex justify-between items-center pt-20 pb-20 px-50 ${color}`}>
        <div className='text-center'>
          <h1 className='text-6xl text-black'>Aktarul Haque Sumon</h1>
          <h2 className='text-5xl text-black mt-4'>Digital Marketer</h2>
          <button className='bg-blue-500 hover:bg-white text-white hover:text-black font-bold py-3 px-4 mt-7 rounded-3xl cursor-pointer' onClick = {colorChange}>Click Here</button>
        </div>
        <div className='text-center'>
          <img src={pic} alt="" className='h-100 w-100 rounded-full'/>
        </div>
      </div> : null
    }
</>
  )
}

export default NavBar