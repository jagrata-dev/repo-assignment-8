import React from 'react';
import notFound from '../assets/App-Error.png'
import { Link } from 'react-router';

const AppsNotFound = () => {
    return (
        <div className='flex flex-col items-center pt-[30%] md:pt-[3%]'>
            <img className='w-[500px]' src={notFound} alt="" />
            <p className='text-4xl mt-10 mb-3 font-bold'>OPPS!! APP NOT FOUND</p>
            <p>The App you are requesting is not found on our system.  please try another apps</p>
            <Link to="/" className='btn mt-3 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white font-bold'>Go Back!</Link>
        </div>
    );
};

export default AppsNotFound;