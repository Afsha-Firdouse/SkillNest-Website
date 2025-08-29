import React from 'react';
import CourseCard from '../shared/CourseCard';
import { courses } from '../../data';
import './CoursesPage.css';

const CoursesPage = ({ setCurrentPage, setSelectedCourse }) => (
  <div className="courses-container">
    <section className="courses-section">
      <div className="courses-header">
        <h2 className="courses-title">Explore Our Courses</h2>
        <p className="courses-description">
          Discover world-class courses taught by industry experts. Build skills that matter for your career.
        </p>
      </div>
      <div className="courses-grid">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            setCurrentPage={setCurrentPage}
            setSelectedCourse={setSelectedCourse}
          />
        ))}
      </div>
    </section>
  </div>
);

export default CoursesPage;
