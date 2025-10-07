import React from 'react';
import logo from '../assets/logo.png'
import { Link } from 'react-router';
import gitHubLogo from '../assets/fi_2111432.png'

const NavBar = () => {
    return (
        <div className='flex justify-between py-3'>
           <div className='flex items-center gap-1'>
            <img className='w-[40px] h-[40px]' src={logo} alt="" />
            <Link to="/" className='text-[#632EE3] font-bold'>HERO.IO</Link>
            </div> 
            <div className='flex gap-5 font-medium'>
                <Link to='/'>Home</Link>
                <Link to='/apps'>Apps</Link>
                <Link to='/installation'>Installation</Link>
            </div>
            <div className='flex rounded-[5px] gap-2 p-2 bg-gradient-to-r from-[#632EE3] to-[#9F62F2]'>
                <img src={gitHubLogo} alt="" />
                <a target="_blank" href='https://github.com/jagrata-dev' className='mr-3 cursor-pointer text-white font-medium'>Contribute</a>
            </div>
        </div>
    );
};

export default NavBar;