import React, { useEffect } from 'react';
import { Slide } from 'react-slideshow-image';

import 'react-slideshow-image/dist/styles.css'
import './style.css'

export function ImageSlider(props) {
  const { imageList, isMobile } = props;

  const buttonStyle = {
    background: 'none',
    border: '0px',
    margin: '0 0.5rem',
    padding: '0',
  };

  const settings = {
    indicators: imageList.length > 1,
    arrows: !isMobile && imageList.length > 1,
    transitionDuration: 300,
    autoplay: false,
    infinite: false,
    prevArrow: 
    <button style={{ ...buttonStyle }}>
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className='icon-arrows'>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
      </svg>
    </button>,
    nextArrow: 
    <button style={{ ...buttonStyle }}>
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className='icon-arrows'>
        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
      </svg>
    </button>
  }

  return(
    <Slide {...settings}>
      {imageList.map((image, index) => 
        <div key={index}>
          <img style={{ width: '100%', height: 'auto' }} src={image} alt={`slider`} />
        </div>
      )}
    </Slide>
  )
}