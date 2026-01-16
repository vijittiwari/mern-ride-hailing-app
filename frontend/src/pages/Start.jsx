import React, { useState } from 'react'

import { Link } from 'react-router-dom'

import Lottie from 'lottie-react'

import './Start.css'



// Import animations

import carAnim from '../assets/car.json'

import mapAnim from '../assets/map.json'

import ecoAnim from '../assets/eco.json'



const slides = [

  { id: 1, title: "Book Your Ride Instantly", desc: "Get a ride in just a few taps, anytime & anywhere.", anim: carAnim },

  { id: 2, title: "Track in Real-Time", desc: "Stay updated with live location & arrival time.", anim: mapAnim },

  { id: 3, title: "Eco-Friendly Mobility", desc: "Choose smarter, safer and greener rides.", anim: ecoAnim }

]



const Start = () => {

  const [current, setCurrent] = useState(0)



  const nextSlide = () => current < slides.length - 1 && setCurrent(current + 1)

  const prevSlide = () => current > 0 && setCurrent(current - 1)



  return (

    <div className="h-screen w-full flex flex-col justify-between text-white relative overflow-hidden animated-gradient">

     

      {/* Glowing Blur Layers */}

      <div className="blur-layer" style={{ background: 'radial-gradient(circle, #06b6d4, transparent)', top: '20%', left: '10%' }}></div>

      <div className="blur-layer" style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)', top: '50%', left: '70%' }}></div>



      {/* Slide Content */}

      <div className="flex flex-col justify-center items-center flex-1 text-center px-6 relative z-10">

        <div className="w-60 h-60 mb-6">

          <Lottie animationData={slides[current].anim} loop={true} />

        </div>

        <h2 className="text-3xl md:text-4xl font-bold drop-shadow-lg">{slides[current].title}</h2>

        <p className="text-gray-200 mt-3 text-lg md:text-xl drop-shadow-md">{slides[current].desc}</p>

      </div>



      {/* Navigation */}

      <div className="flex justify-between items-center px-8 pb-8 relative z-10">

        {current > 0 ? (

          <button onClick={prevSlide} className="px-4 py-2 text-white hover:text-gray-300 transition font-medium">← Back</button>

        ) : <span></span>}



        {/* Dots Indicator */}

        <div className="flex space-x-2">

          {slides.map((_, idx) => (

            <span key={idx} className={`h-3 w-3 rounded-full transition-all ${current === idx ? 'bg-white scale-125' : 'bg-white/50'}`}></span>

          ))}

        </div>



        {current < slides.length - 1 ? (

          <button onClick={nextSlide} className="px-4 py-2 text-white hover:text-gray-300 transition font-medium">Next →</button>

        ) : (

          <Link to="/login" className="bg-gradient-to-r from-teal-400 to-blue-500 px-6 py-2 rounded-full font-semibold text-lg hover:scale-105 transition-all shadow-lg shadow-teal-500/50">

            Get Started →

          </Link>

        )}

      </div>

    </div>

  )

}

export default Start

