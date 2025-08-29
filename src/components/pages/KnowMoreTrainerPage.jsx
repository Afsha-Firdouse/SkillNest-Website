import React from 'react';
import { BicepsFlexedIcon, ChevronRight } from 'lucide-react';
import './KnowMoreTrainerPage.css';
import { LiaRupeeSignSolid } from "react-icons/lia";
import { BsFillPeopleFill, BsPeopleFill } from "react-icons/bs";
import { CiStar } from "react-icons/ci";
import { FaArrowTrendUp } from "react-icons/fa6";
import { IoMdTime } from "react-icons/io";
import { BiSupport } from "react-icons/bi";
import { CiVideoOn } from "react-icons/ci";
import { LuChartNoAxesColumnIncreasing } from "react-icons/lu";
import { VscTools } from "react-icons/vsc";


const KnowMoreTrainerPage = ({ setCurrentPage }) => (
  <div className="trainer-container">
    <section className="trainer-section">
      <div className="trainer-card">
        <button
          onClick={() => setCurrentPage('home')}
          className="trainer-back-btn"
        >
          <ChevronRight className="trainer-back-icon" /> Back to Home
        </button>
        <h2 className="trainer-title">Share Knowledge, Build Wealth</h2>
        <p className="trainer-text">
          Transform your expertise into a thriving online education business. Join thousands of instructors who are earning substantial income while 
          making a global impact.
        </p>
        
        <div className="hero-buttons">
          <button
            onClick={() => setCurrentPage('teach')}
            className="btn btn-primary"
          >
            Start Teaching Today
          </button>
          <button
            onClick={() => setCurrentPage('contact')}
            className="btn btn-secondary"
          >
            Schedule a Call
          </button>
        </div>

         <div className="benefits-section">
          <h2 className="benefits-title">Why Choose SkillNest as Your Platform</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="icon-wrapper">
                <LiaRupeeSignSolid className="benefit-icon" />
              </div>
              <h3 className='text'>Earn Up to Rs.25,000/Month</h3>
              <p>Top instructors generate substantial income through our generous revenue sharing model.</p>
            </div>

            <div className="benefit-card">
              <div className="icon-wrapper">
                <BsPeopleFill className="benefit-icon" />
              </div>
              <h3 className='text'>Reach Global Audience</h3>
              <p>Connect with millions of learners across 190+ countries worldwide.</p>
            </div>

            <div className="benefit-card">
              <div className="icon-wrapper">
                <CiStar className="benefit-icon" />
              </div>
              <h3 className='text'>Build Your Reputation</h3>
              <p>Establish yourself as an industry expert and thought leader in your field.</p>
            </div>

            <div className="benefit-card">
              <div className="icon-wrapper">
                <FaArrowTrendUp className="benefit-icon" />
              </div>
              <h3 className='text'>Grow Your Business</h3>
              <p>Expand your professional network and create new business opportunities.</p>
            </div>

            <div className="benefit-card">
              <div className="icon-wrapper">
                <IoMdTime className="benefit-icon" />
              </div>
              <h3 className='text'>Flexible Teaching</h3>
              <p>Teach on your own terms with complete control over your schedule and content.</p>
            </div>

            <div className="benefit-card">
              <div className="icon-wrapper">
                <BiSupport className="benefit-icon" />
              </div>
              <h3 className='text'>Full Support System</h3>
              <p>Get comprehensive support for course creation, marketing, and student engagement.</p>
            </div>
            
            

            

          </div>
        </div>
         
         <div className="career-outcomes">
          <h2 className="outcomes-title">Professional Teaching Tools</h2>
          <div className="outcomes-grid">
            <div className="outcome-card">
              <div className="icon-wrapper">
                <CiVideoOn className="outcome-icon" />
              </div>
              <h3 className='text'>Video Creation Suite</h3>
              <p>Professional recording tools with editing capabilities and HD quality output.</p>
            </div>

            <div className="outcome-card">
              <div className="icon-wrapper">
                <LuChartNoAxesColumnIncreasing className="outcome-icon" />
              </div>
              <h3 className='text'>Advanced Analytics</h3>
              <p>Track student engagement, completion rates, and optimize your content for better results.</p>
            </div>

            <div className="outcome-card">
              <div className="icon-wrapper">
                 <VscTools className="outcome-icon" />
              </div>
              <h3 className='text'>Marketing Tools</h3>
              <p>Built-in promotional tools, social media integration, and SEO optimization for your courses.</p>
            </div>
          </div>
        </div>

        <div className="transform-section">
          <h2 className="transform-title">Ready to Start Your Teaching Journey?</h2>
          <p className="transform-text">
            Join our community of successful instructors and start building your online education empire today. Your expertise is valuable – let's help you monetize it.
          </p>

          <div className="transform-buttons flex justify-center items-center space-x-4 mt-6">
            <button
              onClick={() => setCurrentPage('teach')}
              className="btn btn-primary"
            >
              Become an Instructor
            </button>
            <button
              onClick={() => setCurrentPage('contact')}
              className="btn btn-secondary"
            >
              Schedule Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default KnowMoreTrainerPage;
