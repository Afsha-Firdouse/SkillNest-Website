import React from 'react';
import { GraduationCap, Users, ArrowRight, Rocket, Lightbulb, Puzzle } from 'lucide-react';
import ServiceCard from '../shared/ServiceCard';
import { companies } from '../../data';
import team from "../../images/team.jpg";
import './HomePage.css';
import { IoBookOutline } from "react-icons/io5";
import { GoTrophy } from "react-icons/go";
import { IoTimeOutline } from "react-icons/io5";
import { LiaRupeeSignSolid } from "react-icons/lia";
import { BsPeople } from "react-icons/bs";
import { CiStar } from "react-icons/ci";

const HomePage = ({ setCurrentPage }) => (
  <div className="homepage">
    <section className="hero">
      <h1 className="hero-title">
        Unlock Your Potential with Our E-learning Platform
      </h1>
      <p className="hero-subtitle">
        Dive into a world of knowledge and connect with expert instructors from around the globe. Your learning journey starts here.
      </p>
      <div className="hero-buttons">
        <button
          onClick={() => setCurrentPage('courses')}
          className="btn btn-primary"
        >
          Explore Courses
        </button>
        <button
          onClick={() => setCurrentPage('contact')}
          className="btn btn-secondary"
        >
          Contact Us
        </button>
      </div>
    </section>
    <h1 className='choose-title'>Choose your Path</h1>
    <p className='hero-subtitle'>Whether you're looking to learn new skills or share your expertise, we have the perfect platform for you.</p>

    <section className="role-section">
  <div className="role-card">
    <div className="role-content">
      <GraduationCap className="role-icon indigo" />
      <h3 className="role-title">For Students</h3>
      <p className="role-text">
        Access premium courses, earn certificates, and learn at your own pace with expert guidance.
      </p>

      <ul className="role-list">
        <li><IoBookOutline size={28} color="#14B8A6" className="mr-2"/>Access 1000+ Premium Courses</li>
        <li> <GoTrophy size={28} color="#14B8A6" className="mr-2"/>Get Industry Certificates</li>
        <li><IoTimeOutline size={28} color="#14B8A6" className="mr-2"/>Learn at Your Own Pace</li>
      </ul>

      <h4 className="role-subtitle">What You'll Get:</h4>
      <ul className="role-list1">
        <li>Lifetime access to courses</li>
        <li>Industry-recognized certificates</li>
        <li>24/7 expert support</li>
        <li>Career guidance & mentorship</li>
      </ul>

      <button
        onClick={() => {
          setCurrentPage('know-more-student');
          window.scrollTo(0, 0);
        }}
        className="btn btn-primary"
      >
        Know More <ArrowRight className="btn-icon" />
      </button>
    </div>
  </div>


  <div className="role-card">
    <div className="role-content">
      <Users className="role-icon emerald" />
      <h3 className="role-title">For Trainers</h3>
      <p className="role-text">
        Teach globally, build your reputation, and earn income while empowering students worldwide.
      </p>

      <ul className="role-list">
        <li><LiaRupeeSignSolid size={28} color="#14B8A6" className="mr-2"/>Earn up to Rs.25000/Month</li>
        <li><BsPeople size={28} color="#14B8A6" className="mr-2"/>Reach a Global Audience</li>
        <li><CiStar size={28} color="#14B8A6" className="mr-2"/>Build Your Reputation</li>
      </ul>

      <h4 className="role-subtitle">Teaching Benefits:</h4>
      <ul className="role-list1 ">
        <li>Flexible teaching schedule</li>
        <li>Complete course creation tools</li>
        <li>Marketing & promotion support</li>
        <li>Revenue sharing up to 70%</li>
      </ul>

      <button
        onClick={() => {
          setCurrentPage('know-more-trainer');
          window.scrollTo(0, 0);
        }}
        className="btn btn-emerald"
      >
        Know More <ArrowRight className="btn-icon" />
      </button>
    </div>
  </div>
</section>



    <section className="what-we-do">
      <div className="section-header">
        <h2 className="section-title">What We Do</h2>
        <p className="section-text">
          We are dedicated to creating a seamless and enriching learning experience for everyone.
        </p>
      </div>
      <div className="service-grid">
        <ServiceCard
          icon={<Rocket className="service-icon indigo" />}
          title="Accelerated Learning"
          description="Our courses are designed to get you from beginner to expert in record time with practical, hands-on projects."
        />
        <ServiceCard
          icon={<Lightbulb className="service-icon blue" />}
          title="Expert-Led Content"
          description="Learn from industry professionals and thought leaders who are passionate about sharing their knowledge."
        />
        <ServiceCard
          icon={<Puzzle className="service-icon purple" />}
          title="Interactive Community"
          description="Engage with a vibrant community of fellow learners to collaborate, solve problems, and grow together."
        />
      </div>
    </section>

    <section className="about">
      <h2 className="section-title">About Us</h2>
      <div className="about-grid">
        <div>
          <p className="about-text">
            Founded on the belief that knowledge should be accessible to all, our platform aims to democratize education. We empower individuals to pursue their passions, develop new skills, and advance their careers by connecting them with world-class instructors. Our mission is to build a global community of lifelong learners and educators.
          </p>
          <p className="about-text">
            We are a team of educators, technologists, and designers committed to building a beautiful, intuitive, and effective learning environment. We believe that technology can break down barriers and make high-quality education a reality for everyone, everywhere. Our curated curriculum, interactive tools, and robust support system are designed to help you succeed.
          </p>
        </div>
        <div className="about-image">
          <img src={team} alt="About Us" />
        </div>
      </div>
    </section>

    <section className="partners">
      <div className="section-header">
        <h2 className="section-title">Trusted by Leading Companies</h2>
        <p className='hero-subtitle'>Our graduates work at top companies worldwide</p>
      </div>
      <div className="partners-grid">
  {companies.slice(0, 30).map((company) => (
    <div key={company.id} className="partner-card">
      <img
        src={company.logo}
        alt={company.name}
        className="partner-logo"
      />
    </div>
  ))}


      </div>
      <div className="partner-buttons">
        <button
          onClick={() => setCurrentPage('contact')}
          className="btn btn-primary"
        >
          Request a Callback
        </button>
        <button
          onClick={() => setCurrentPage('all-companies')}
          className="btn btn-outline"
        >
          View All Companies
        </button>
      </div>
    </section>
  </div>
);

export default HomePage;
