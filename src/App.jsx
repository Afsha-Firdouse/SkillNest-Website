
import './App.css'
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/pages/HomePage';
import CoursesPage from './components/pages/CoursesPage';
import CourseDetailsPage from './components/pages/CourseDetailsPage';
import ResourcesPage from './components/pages/ResourcesPage';
import TeachPage from './components/pages/TeachPage';
import ContactPage from './components/pages/ContactPage';
import PaymentPage from './components/pages/PaymentPage';
import KnowMoreStudentPage from './components/pages/KnowMoreStudentPage';
import KnowMoreTrainerPage from './components/pages/KnowMoreTrainerPage';
import AllCompaniesPage from './components/pages/AllCompaniesPage';
import CallbackFormPage from './components/pages/CallbackFormPage';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'courses':
        return <CoursesPage setCurrentPage={setCurrentPage} setSelectedCourse={setSelectedCourse} />;
      case 'resources':
        return <ResourcesPage />;
      case 'teach':
        return <TeachPage setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <ContactPage />;
      case 'course-details':
        return <CourseDetailsPage selectedCourse={selectedCourse} setCurrentPage={setCurrentPage} />;
      case 'payment':
        return <PaymentPage selectedCourse={selectedCourse} setCurrentPage={setCurrentPage} />;
      case 'know-more-student':
        return <KnowMoreStudentPage setCurrentPage={setCurrentPage} />;
      case 'know-more-trainer':
        return <KnowMoreTrainerPage setCurrentPage={setCurrentPage} />;
      case 'all-companies':
        return <AllCompaniesPage />;
      case 'callback-form':
        return <CallbackFormPage setCurrentPage={setCurrentPage} />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="font-sans text-gray-800">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
          body { font-family: 'Inter', sans-serif; }
          .animate-fade-in { animation: fadeIn 0.5s ease-in-out; }
          .animate-fade-in-up { animation: fadeInUp 0.6s ease-in-out; }
          .animate-slide-up-1 { animation: slideUp 0.8s ease-out 0s backwards; }
          .animate-slide-up-2 { animation: slideUp 0.8s ease-out 0.2s backwards; }
          .animate-slide-up-3 { animation: slideUp 0.8s ease-out 0.4s backwards; }
          .animate-pulse-slow { animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes slideUp { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
        `}
      </style>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <main>
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
      
      <a
        href="https://wa.me/918919724527?text=Hi%20I%20am%20interested%20in%20your%20courses" 
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-5 rounded-full shadow-lg transform transition-all duration-300 hover:scale-110 z-50 flex items-center justify-center animate-pulse-slow"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="currentColor" stroke="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square-more">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          <path d="M8 12h.01"/>
          <path d="M12 12h.01"/>
          <path d="M16 12h.01"/>
        </svg>
      </a>

    </div>
  );
};

export default App;