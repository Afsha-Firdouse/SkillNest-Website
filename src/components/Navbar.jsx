import React from 'react';
import { Book } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const NavItem = ({ text, page, isExternal, link }) => (
    <span
      onClick={() => {
        if (isExternal && link) {
          window.open(link, "_blank"); // opens in new tab
        } else {
          setCurrentPage(page);
          window.scrollTo(0, 0);
        }
      }}
      className={`nav-item ${currentPage === page ? 'active' : ''}`}
    >
      {text}
    </span>
  );

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div 
          className="brand" 
          onClick={() => {
            setCurrentPage("home");  
          }}
        >
          <Book className="brand-icon" />
          <span className="brand-text">SkillNest</span>
        </div>

        <div className="nav-links">
          <NavItem text="Home" page="home" />
          <NavItem text="Courses" page="courses" />
          <NavItem text="Resources" page="resources" />
          <NavItem text="Teach with Us" page="teach" />
          <NavItem text="Contact Us" page="contact" />
          
          {/* Login goes to external site */}
          <NavItem 
            text="Login" 
            page="login" 
            isExternal={true} 
            link="https://skill-nest-frontend-2.onrender.com/" 
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
