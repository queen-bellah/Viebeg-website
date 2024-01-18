import React, { useState, useEffect } from 'react';
// import { Button } from 'primereact/button';
import { AiOutlineArrowLeft, AiOutlineArrowRight } from 'react-icons/ai';
import sliderData from './slider_data';
import './right.css'

const Right = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideLength = sliderData.length;

  const nextSlide = () => {
    setCurrentSlide(currentSlide === slideLength - 1 ? 0 : currentSlide + 1);
  };

  const autoScroll = true;
  let dataInterval;
  const intervalTime = 50000000;

  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? slideLength - 1 : currentSlide - 1);
  };

  function auto() {
    dataInterval = setInterval(nextSlide, intervalTime);
  }

  useEffect(() => {
    setCurrentSlide(0);
  }, []);

  useEffect(() => {
    if (autoScroll) {
      auto();
    }
    return () => clearInterval(dataInterval);
  }, [currentSlide]);

  return (
    <section className="slider_container">
    <div className="slider">
        {sliderData.map((data, index) => {
          return <div className={index === currentSlide ? 'slide current' : 'slide'} key={data.id}>
            {index === currentSlide
                  && (
                  <div className="image_container">
                    <img src={data.image} alt="Current slide" className="radius" />
                    <div className="content">
                     <p id="pop" className="text-lg md:text-xl bg-gray-100 p-2 rounded-full">{data.description}</p>
                    </div>
                  </div>
                  )}
          </div>
                  })}
      </div>
    </section>
  );
};
export default Right;