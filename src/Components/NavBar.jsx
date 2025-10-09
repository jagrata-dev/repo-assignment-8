import React from 'react';
import logo from '../assets/logo.png'
import { Link } from 'react-router';
import gitHubLogo from '../assets/fi_2111432.png'

const NavBar = () => {
    return (
        <div className='flex items-center max-w-[1600px] mx-auto flex-col md:flex-row justify-between py-3'>
           <div className='flex mx-auto md:mx-0 items-center gap-1'>
            <img className='w-[40px] h-[40px]' src={logo} alt="" />
            <Link to="/" className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent font-bold'>HERO.IO</Link>
            </div> 
            <div className='flex mx-auto space-y-2 md:space-y-0 md:mx-0 gap-5 font-medium'>
                <Link to='/'>Home</Link>
                <Link to='/apps'>Apps</Link>
                <Link to='/installation'>Installation</Link>
            </div>
            <div className='flex w-35 mx-auto md:mx-0 rounded-[5px] gap-2 p-2 bg-gradient-to-r from-[#632EE3] to-[#9F62F2]'>
                <img src={gitHubLogo} alt="" />
                <a target="_blank" href='https://github.com/jagrata-dev' className=' cursor-pointer text-white font-medium'>Contribute</a>
            </div>
        </div>
    );
};

export default NavBar;