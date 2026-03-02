"use client";

import React, { useState, useEffect } from "react";
import { 
  FaCampground, 
  FaFire, 
  FaTint, 
  FaHotTub, 
  FaHiking 
} from "react-icons/fa";
import { motion } from "framer-motion";

const Gallery = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animatedOptions, setAnimatedOptions] = useState([]);

  const options = [
    {
      title: "Luxury Tent",
      description: "Cozy glamping under the stars",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      icon: <FaCampground size={24} className="text-white" />
    },
    {
      title: "Campfire Feast",
      description: "Gourmet s'mores & stories",
      image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80",
      icon: <FaFire size={24} className="text-white" />
    },
    {
      title: "Lakeside Retreat",
      description: "Private dock & canoe rides",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      icon: <FaTint size={24} className="text-white" />
    },
    {
      title: "Mountain Spa",
      description: "Outdoor sauna & hot tub",
      image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80",
      icon: <FaHotTub size={24} className="text-white" />
    },
    {
      title: "Guided Adventure",
      description: "Expert-led nature tours",
      image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80",
      icon: <FaHiking size={24} className="text-white" />
    }
  ];

  const handleOptionClick = (index) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  useEffect(() => {
    const timers = [];
    options.forEach((_, i) => {
      const timer = setTimeout(() => {
        setAnimatedOptions((prev) => [...prev, i]);
      }, 180 * i);
      timers.push(timer);
    });
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  return (
    <section id="galeri" className="section-padding bg-background relative overflow-hidden flex flex-col items-center justify-center">
      {/* Header Section */}
      <div className="w-full max-w-4xl px-6 mb-12 text-center" data-aos="fade-up">
        <span className="text-primary font-bold text-lg mb-4 block tracking-widest uppercase">
          📸 Galeri Gencamp
        </span>
        <h2 className="text-4xl md:text-6xl font-black text-foreground leading-[1.1] mb-6 uppercase italic">
          Escape in <span className="text-primary">Style</span>
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
          Temukan pengalaman camping premium di lokasi-lokasi paling menakjubkan bersama Gencamp.
        </p>
      </div>

      {/* Options Container */}
      <div className="options flex w-full max-w-[1200px] h-[500px] md:h-[600px] mx-auto items-stretch overflow-hidden relative rounded-[3rem] shadow-2xl border-4 border-white/50" data-aos="zoom-in">
        {options.map((option, index) => (
          <div
            key={index}
            className={`
              option relative flex flex-col justify-end overflow-hidden transition-all duration-700 ease-in-out
              ${activeIndex === index ? 'active' : ''}
            `}
            style={{
              backgroundImage: `url('${option.image}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backfaceVisibility: 'hidden',
              opacity: animatedOptions.includes(index) ? 1 : 0,
              transform: animatedOptions.includes(index) ? 'translateX(0)' : 'translateX(-60px)',
              cursor: 'pointer',
              flex: activeIndex === index ? '8 1 0%' : '1 1 0%',
              zIndex: activeIndex === index ? 10 : 1,
              position: 'relative',
              willChange: 'flex-grow, background-size',
              borderRight: index !== options.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none'
            }}
            onClick={() => handleOptionClick(index)}
          >
            {/* Overlay Shadow */}
            <div 
              className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none transition-opacity duration-700"
              style={{
                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
                opacity: activeIndex === index ? 1 : 0.4
              }}
            ></div>
            
            {/* Label with icon and info */}
            <div className="label absolute left-0 right-0 bottom-8 flex items-center justify-start h-20 z-2 pointer-events-none px-6 gap-4 w-full">
              <div className={`icon min-w-[56px] h-[56px] flex items-center justify-center rounded-full bg-black/40 backdrop-blur-xl border-2 border-white/20 shadow-lg flex-shrink-0 transition-transform duration-500 ${activeIndex === index ? 'scale-110' : 'scale-100'}`}>
                {option.icon}
              </div>
              <div className="info text-white overflow-hidden">
                <div 
                  className={`main font-black text-3xl uppercase italic tracking-tight transition-all duration-700 ${activeIndex === index ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}
                >
                  {option.title}
                </div>
                <div 
                  className={`sub text-lg text-white/70 font-bold transition-all duration-700 delay-100 ${activeIndex === index ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}
                >
                  {option.description}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
    </section>
  );
};

export default Gallery;
