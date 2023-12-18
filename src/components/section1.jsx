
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
        <video className="bg-video__content" autoplay muted loop>
            <source src={video_bg} type="video/mp4" />
            Your browser is not supported!
        </video>
    </div>
    <div className="h__container">
        <div className="left">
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
                    style={{ fontSize: '1.5em' }}
                    repeat={Infinity}
                    />
                </div>
                </div>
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