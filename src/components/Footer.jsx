import React from 'react';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import '../components/pages/colors.css';
import './Footer.css';

const Footer = ({ setCurrentPage }) => (
  <footer className="footer">
    <div className="footer-container">
      <div>
        <h3 className="footer-title">SkillNest</h3>
        <p className="footer-desc">
          Empowering learners worldwide with quality education and innovative courses designed for the future.
        </p>
        <div className="social-icons ml-5">
          <a href="#"><Facebook className="icon" /></a>
          <a href="#"><Twitter className="icon" /></a>
          <a href="#"><Instagram className="icon" /></a>
        </div>
      </div>

    
      <div>
        <h4 className="footer-heading">Quick Links</h4>
        <ul className="footer-list">
          <li><span onClick={() => setCurrentPage('home')}>Home</span></li>
          <li><span onClick={() => setCurrentPage('courses')}>Courses</span></li>
          <li><span onClick={() => setCurrentPage('resources')}>Resources</span></li>
          <li><span onClick={() => setCurrentPage('teach')}>Teach with Us</span></li>
        </ul>
      </div>

      <div>
        <h4 className="footer-heading">Popular Courses</h4>
        <ul className="footer-list">
          <li><a href="#">Web Development</a></li>
          <li><a href="#">Data Science</a></li>
          <li><a href="#">Digital Marketing</a></li>
          <li><a href="#">UI/UX Design</a></li>
        </ul>
      </div>

      
      <div>
        <h4 className="footer-heading">Contact Info</h4>
        <p className="footer-contact">
          <svg className="contact-icon" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
          </svg>
          <span>contact@skillnest.com</span>
        </p>
        <p className="footer-contact">
          <svg className="contact-icon" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.373 18 3 13.627 3 8V6a1 1 0 011-1h1zm7.5 11a.5.5 0 00-1 0v.5a.5.5 0 001 0V14z"/>
          </svg>
          <span>+1 (555) 123-4567</span>
        </p>
        <p className="footer-contact">
          <svg className="contact-icon" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
          </svg>
          <span className='mt-3'>123 Education St, Learning City</span>
        </p>
      </div>
    </div>

    <div className="footer-bottom">
      <p>&copy; 2025 SkillNest. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
