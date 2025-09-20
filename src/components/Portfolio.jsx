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

function Portfolio() {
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
    name="Portfolio"
    className='max-w-screen-2xl container mx-auto px-4 md:px-20 mt-10'>
      <div>
        <h1 className='text-3xl font-bold mb-5'>Portfolio</h1>
        <span className='underline font-semibold'>Featured Projects</span>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 my-6">
          {cardItem.map(({ id, logo, name }) => (
            <div
              key={id}
              className="md:w-[300px] md:h-[300px] border-[2px] rounded-lg shadow-lg p-1 cursor-pointer hover:scale-110 duration-300"
            >
              <img src={logo} alt={name} className="w-[120px] h-[120px] p-1 rounded-full border-[2px]" />
              <div className="text-center justify-around">
                <h2 className="font-bold text-lg mb-2">{name}</h2>
                <p className="text-gray-700 text-sm mt-2">
                  Technologies enable web development, backend services, AI, and performance.
                </p>
                <button className="mt-4 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700">
                  Source Code
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
