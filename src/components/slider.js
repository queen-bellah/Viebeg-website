import React, { useState, useEffect } from 'react';
// import { Button } from 'primereact/button';
import { AiOutlineArrowLeft, AiOutlineArrowRight } from 'react-icons/ai';
import sliderData from './slider_data';
import './slider.css'

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideLength = sliderData.length;

  const nextSlide = () => {
    setCurrentSlide(currentSlide === slideLength - 1 ? 0 : currentSlide + 1);
  };

  const autoScroll = true;
  let dataInterval;
  const intervalTime = 5000000;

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
        <AiOutlineArrowLeft className="arrow prev" onClick={prevSlide} />
        <AiOutlineArrowRight className="arrow next" onClick={nextSlide} />
        {sliderData.map((data, index) => (
          <div className={index === currentSlide ? 'slide current' : 'slide'} key={data.id}>
            {index === currentSlide
                  && (
                  <div className="image_container">
                    <img src={data.image} alt="Current slide" />
                    <div className="content">
                      <button type="button" class="text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">{data.description}</button>
                    </div>
                  </div>
                  )}
          </div>
        ))}
      </div>
    </section>
  );
};
export default Slider;