import React from 'react';
import { ChevronRight, BookOpen, Award, Clock, Users, Headphones, Smartphone, TrendingUp, Star } from 'lucide-react';
import './KnowMoreStudentPage.css';
import { IoMdHammer } from "react-icons/io";
import { PiCertificateLight } from "react-icons/pi";

const KnowMoreStudentPage = ({ setCurrentPage }) => (
  <div className="know-container">
    <section className="know-section">
      <div className="know-card">
        <button
          onClick={() => setCurrentPage('home')}
          className="know-back-btn"
        >
          <ChevronRight className="know-back-icon" /> Back to Home
        </button>

        <h2 className="know-title">Transform Your Future</h2>
        <p className="know-text">
          Unlock unlimited learning potential with our comprehensive platform designed to accelerate your career growth and help you achieve your professional goals.
        </p>

        
        <div className="hero-buttons">
          <button
            onClick={() => setCurrentPage('courses')}
            className="btn btn-primary"
          >
            Start Learning Now
          </button>
          <button
            onClick={() => setCurrentPage('contact')}
            className="btn btn-secondary"
          >
            Get Free Consultation
          </button>
        </div>

       
        <div className="benefits-section">
          <h2 className="benefits-title">What You Get as a Student</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="icon-wrapper">
                <BookOpen className="benefit-icon" />
              </div>
              <h3 className='text'>1000+ Premium Courses</h3>
              <p>Latest industry content, expert-curated curriculum, and regular updates.</p>
            </div>
            <div className="benefit-card">
              <div className="icon-wrapper">
                <Award className="benefit-icon" />
              </div>
              <h3 className='text'>Industry Certificates</h3>
              <p>Get recognized certificates with LinkedIn integration and industry recognition.</p>
            </div>
            <div className="benefit-card">
              <div className="icon-wrapper">
                <Clock className="benefit-icon" />
              </div>
              <h3 className='text'>Learn at Your Pace</h3>
              <p>Study anytime, anywhere with lifetime access and flexible scheduling.</p>
            </div>
            <div className="benefit-card">
              <div className="icon-wrapper">
                <Users className="benefit-icon" />
              </div>
              <h3 className='text'>Global Community</h3>
              <p>Connect with learners worldwide and grow together.</p>
            </div>
            <div className="benefit-card">
              <div className="icon-wrapper">
                <Headphones className="benefit-icon" />
              </div>
              <h3 className='text'>24/7 Expert Support</h3>
              <p>Our experts are always available to help you succeed.</p>
            </div>

            <div className="benefit-card">
              <div className="icon-wrapper">
                <Smartphone className="benefit-icon" />
              </div>
              <h3 className='text'>Mobile Learning</h3>
              <p>Access your courses on any device, anytime you want.</p>
            </div>

            <div className="benefit-card">
              <div className="icon-wrapper">
                <IoMdHammer className="benefit-icon" />
              </div>
              <h3 className='text'>Hands-on Projects</h3>
              <p>Learn by building real-world projects that strengthen your portfolio.</p>
            </div>

            <div className="benefit-card">
              <div className="icon-wrapper">
                <PiCertificateLight className="benefit-icon" />
              </div>
              <h3 className='text'>Certificate of Completion</h3>
              <p>Earn industry-recognized certificates to boost your resume.</p>
            </div>

          </div>
        </div>

        <div className="career-outcomes">
          <h2 className="outcomes-title">Proven Career Outcomes</h2>
          <div className="outcomes-grid">
            <div className="outcome-card">
              <div className="icon-wrapper">
                <TrendingUp className="outcome-icon" />
              </div>
              <h3 className='text'>95% Job Placement Rate</h3>
              <p>Our students land jobs within 6 months of completion</p>
            </div>

            <div className="outcome-card">
              <div className="icon-wrapper">
                <TrendingUp className="outcome-icon" />
              </div>
              <h3 className='text'>Average 40% Salary Increase</h3>
              <p>Students see significant salary improvements after certification</p>
            </div>

            <div className="outcome-card">
              <div className="icon-wrapper">
                 <Star className="outcome-icon" />
              </div>
              <h3 className='text'>4.8/5 Student Satisfaction</h3>
              <p>Consistently high ratings from our learning community</p>
            </div>
          </div>
        </div>

      
        <div className="transform-section">
          <h2 className="transform-title">Ready to Transform Your Career?</h2>
          <p className="transform-text">
            Join over 100,000 students who have already advanced their careers with EduLearn. Your success story starts today.
          </p>

          <div className="transform-buttons flex justify-center items-center space-x-4 mt-6">
            <button
              onClick={() => setCurrentPage('courses')}
              className="btn btn-primary"
            >
              Browse All Courses
            </button>
            <button
              onClick={() => setCurrentPage('contact')}
              className="btn btn-secondary"
            >
              Talk to an Advisor
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default KnowMoreStudentPage;
