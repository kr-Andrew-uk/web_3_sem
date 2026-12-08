import React from 'react';
import './Hero.css';
import heroImg from '../../assets/hero-books.jpg';

const Hero = () => {
  return (
    <section className="hero-banner">
      <div className="hero-media">
        <img src={heroImg} alt="Полиці з книгами" />
      </div>
      <div className="hero-text">
        <h1>Книгарня технічної та художньої літератури</h1>
        <p>
          Зібрали класику програмування, алгоритми, системну інженерію та сучасну 
          художню прозу. Зручний пошук за автором, обсягом сторінок і актуальними 
          цінами у гривнях.
        </p>
      </div>
    </section>
  );
};

export default Hero;