import React from 'react';

import cssLogo from "../../public/css.jpg";
import html from "../../public/html.png";
import mongoDB from "../../public/mongodb.jpg";
import nodeJS from "../../public/node.png";
import reactjs from "../../public/reactjs.png";
import js from "../../public/javascript.png";
import python from "../../public/python.webp";
import cpp from "../../public/cpp.svg";
import genai from "../../public/genAi.webp";
import express from "../../public/express.png";

function Experience() {
  const cardItem = [
    { id: 1, logo: mongoDB, name: "MongoDB" },
    { id: 2, logo: express, name: "ExpressJS" },
    { id: 3, logo: reactjs, name: "ReactJS" },
    { id: 4, logo: nodeJS, name: "NodeJS" },
    { id: 5, logo: python, name: "Python" },
    { id: 6, logo: cpp, name: "C++" },
    { id: 7, logo: genai, name: "GenAI" },
    { id: 8, logo: js, name: "JavaScript" },
    { id: 9, logo: html, name: "HTML" },
    { id: 10, logo: cssLogo, name: "CSS" } // FIXED
  ];

  return (
    <div 
     name="Experience"
    className='max-w-screen-2xl container mx-auto px-4 md:px-20 my-16'>
      <div>
        <h1 className='text-3xl font-bold mb-5'>Experience</h1>
        <p >"Proficient in multiple programming languages with strong problem-solving skills."</p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-7 my-4">
          {cardItem.map(({ id, logo, name }) => (
            <div
              key={id}
              className="flex flex-col items-center justify-center bg-green-100 md:w-[200px] md:h-[200px] border-[2px] rounded-full  p-1 cursor-pointer hover:scale-110 duration-300"
            >
              <img src={logo} alt={name} className="w-[150px] p-1 rounded-full border-[2px]" />
              <div>{name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Experience;
