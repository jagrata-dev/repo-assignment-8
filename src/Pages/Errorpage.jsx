import React from 'react';
import error from '../assets/error-404.png'
import { Link } from 'react-router';

const Errorpage = () => {
    return (
        <div className='flex flex-col items-center pt-[30%] md:pt-[3%]'>
            <img className='w-[500px]' src={error} alt="" />
            <p className='text-4xl mt-10 mb-3 font-bold'>Oops, page not found!</p>
            <p>The page you are looking for is not available.</p>
            <Link to="/" className='btn mt-3 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white font-bold'>Go Back!</Link>
        </div>
    );
};

export default Errorpage;