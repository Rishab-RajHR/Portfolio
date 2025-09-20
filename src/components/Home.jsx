import React from 'react'

import pic from "../../public/photo.avif"

import { FaSquareFacebook } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { SiExpress } from "react-icons/si";

import { ReactTyped } from 'react-typed';

function Home()  {
  return (
    <>
     <div 
     name="Home"
     className='max-w-screen-2xl container mx-auto px-4 md:px-20 my-20'>
       <div className='flex flex-col md:flex-row'>
             <div className='md:w-1/2 mt-12 md:mt-24 space-y-2 order-2 md:order-1'>
                <span className='text-xl'>Welcome In My Feed</span>
                 <div className='flex space-x-1 text-2xl md:text-4xl'>
                   <h1>Hello, I'm a</h1>
                   {/* <span className='text-red-700 font-bold'>Developer</span> */}
                   <ReactTyped
                      className='text-red-700 font-bold'
                     strings={["Developer","Programmer", "Coder"]}
                     typeSpeed={40}
                     backSpeed={50}
                     loop={true}
                     />
                 </div>
                 <br/>
                <p className='text-sm md:text-md text-justify'>
                My name is Rishab Raj, and I am a B.Tech graduate in Computer Science from Galgotias University. I have a strong passion for full-stack development and mobile application development, with expertise in the MERN stack (MongoDB, Express.js, React, and Node.js). During my academic journey, I worked on several projects that enhanced my skills in building dynamic web applications and user-friendly mobile apps. I am driven by the goal of creating efficient, scalable, and innovative solutions that solve real-world problems. I look forward to contributing to impactful projects while continuously improving my technical and problem-solving abilities.
                </p>
                <br/>
               <div className='flex flex-col items-center md:flex-row justify-between space-y-6 md:space-y-0'>
                   {/* Social Media Icons */}
                <div className='space-y-1'>
                   <h1 className='font-bold ' >Available on</h1>
                    <ul className='flex space-x-5'>
                    <li> 
                       <a href="https://www.facebook.com/" target="_blank">
                        <FaSquareFacebook className='text-2xl cursor-pointer'/>
                      </a>
                      </li>
                     <li>
                         <a href="https://www.linkedin.com/feed/?trk=sem-ga_campid.22935434840_asid._crid._kw._d.c_tid._n.x_mt._geo.9300836" target="_blank">
                         <FaLinkedin className='text-2xl cursor-pointer'/>
                         </a>
                    </li>
                      <li>
                         <a href="https://www.instagram.com/" target="_blank">
                         <FaInstagram className='text-2xl cursor-pointer'/>
                         </a>
                      </li>
                      <li>
                           <a href="https://www.twitter.com/" target="_blank">
                          <FaTwitter className='text-2xl cursor-pointer'/>
                          </a>
                      </li>
                    </ul>
                </div>

                {/*  Skills master in */}
                <div className='space-y-2'>
                   <h1 className='font-bold'>Currently working on</h1>
                    <div className='flex space-x-5'>
                    
                        <FaReact className='text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]'/>
                        <SiMongodb className='text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]'/>
                        <FaNodeJs className='text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]'/>
                        <SiExpress className='text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]'/>
                      
                    </div>
                </div>
               </div>

              </div>
              <div className='md:w-1/2 md:ml-48 md:mt-20 mt-8 order-1'>
                <img 
                  src={pic}
                   className='rounded-full md:w-[450px] md:h-[450px]'
                   alt=""
                   />
              </div>
       </div>
     </div>
     <hr/>
    </>
  )
}

export default Home