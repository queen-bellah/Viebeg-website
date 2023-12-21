
import React, { useState, useEffect } from 'react';
// import { Button } from 'primereact/button';
import { AiOutlineArrowLeft, AiOutlineArrowRight } from 'react-icons/ai';
import sliderData from './slider_data';
import Right from './Right';
import { TypeAnimation } from 'react-type-animation';
import './section1.css'
import video_bg from "../images/image_bg.mp4"

const Section1 = () => {
    const [currentImage, setCurrentImage] = useState(1);

    useEffect(() => {
        // Set up a timer to change the current image every 2 seconds
        const intervalId = setInterval(() => {
          setCurrentImage((prevImage) => (prevImage % 5) + 1);
        }, 2000);
    
        // Clear the interval when the component is unmounted
        return () => clearInterval(intervalId);
      }, []);
  return (
    <section className="section-header">
    <div className="bg-video">
        <video className="bg-video__content" autoPlay muted loop>
            <source src={video_bg} type="video/mp4" />
            Your browser is not supported!
        </video>
    </div>
    <div className="h__container">
        <div className="left sm:mb-8">
            <div className="upper_section">
                <h1 className="main_header">Transforming the future</h1>
                <div className="text__container">
                <div className="typed-out">
                    <TypeAnimation
                        sequence={[
                            'of',
                            500,
                            'of healthcare',
                            500,
                            'of healthcare in Africa',
                            500,
                            'of healthcare',
                            500,
                            'of',
                            500,
                            '',
                            500,
                        ]}
                        style={{
                        fontSize: '1.5em',
                        '@media (max-width: 770px)': {
                        fontSize: '1em',
                        },
                         }}
                        repeat={Infinity}
                        />
                   
                </div>
                </div>
                <button
                      type="button"
                      className="py-2.5 px-5 me-2 mb-2 text-sm font-medium text-white focus:outline-none bg-secondary rounded-full border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700 mr-4 mt-4 sm:mb-4"
                    >
                    About
                    </button>
            </div>
        </div>
        <div className="right"> 
        <Right />
        </div>
    </div>
    
</section>
  );
};
export default Section1;