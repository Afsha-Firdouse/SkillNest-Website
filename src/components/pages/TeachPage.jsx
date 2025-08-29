import React from 'react';
import { ChevronRight, Users, Globe, BookOpen } from 'lucide-react';
import './TeachPage.css';

const TeachPage = ({ setCurrentPage }) => (
  <div className="teach-container">
    
    <section className="teach-section">
      <div className="teach-header">
        <h2 className="teach-title">Become an Instructor</h2>
        <p className="teach-subtitle">
          Share your knowledge, inspire learners, and grow your professional brand.
        </p>
      </div>

      
      <div className="teach-who">
        <h3 className="teach-subheading">Who Can Teach?</h3>
        <p className="teach-text">
          Whether you’re an industry expert, academic professional, or passionate hobbyist, you can create impactful courses. All you need is expertise and the desire to share it.
        </p>
      </div>

      
      <div className="teach-impact">
        <h3 className="teach-subheading1">Your Impact</h3>
        <div className="impact-cards">
          <div className="impact-card">
            <Users className="impact-icon" />
            <h4 className='teach-subheading1 mb-5'>Reach Thousands</h4>
            <p>Teach students globally and make a difference in their learning journey.</p>
          </div>
          <div className="impact-card">
            <Globe className="impact-icon" />
            <h4 className='teach-subheading1 mb-5'>Global Recognition</h4>
            <p>Build credibility as a recognized instructor in your field.</p>
          </div>
          <div className="impact-card">
            <BookOpen className="impact-icon" />
            <h4 className='teach-subheading1 mb-5'>Share Knowledge</h4>
            <p>Transform your expertise into structured, engaging courses.</p>
          </div>
        </div>
      </div>

     
      <div className="teach-card">
        <p className="teach-text">
          Our platform gives you all the tools to create, manage, and grow your courses. Focus on teaching while we handle hosting, payments, and technical support.
        </p>
        <p className="teach-text">
          Join a community of educators and inspire learners worldwide. Fill out the contact form to get started, and we’ll guide you every step of the way.
        </p>
        <div className="teach-button-container">
          <button
            onClick={() => {
              setCurrentPage('contact');
              window.scrollTo(0, 0);
            }}
            className="teach-button"
          >
            Get in Touch <ChevronRight className="icon" />
          </button>
        </div>
      </div>
    </section>
  </div>
);

export default TeachPage;
