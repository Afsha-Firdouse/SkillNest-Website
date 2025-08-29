import React from 'react';
import { FaChevronLeft, FaStar } from 'react-icons/fa'; 
import axios from 'axios';
import './CourseDetailsPage.css';

const CourseDetailsPage = ({ selectedCourse, setCurrentPage }) => {
  if (!selectedCourse) {
    return (
      <div className="course-details-empty">
        <p className="course-details-empty-text">
          Please select a course to view details.
        </p>
      </div>
    );
  }

  // 🔹 Razorpay payment handler
  const handleEnroll = async () => {
    try {
      const { data } = await axios.post("http://localhost:5000/create-order", {
        amount: selectedCourse.price,
      });

      const options = {
        key: "rzp_test_Q85p45P6YBdZZu",
        amount: data.amount,
        currency: data.currency,
        name: "SkillNest Academy",
        description: selectedCourse.title,
        order_id: data.id,
        handler: function (response) {
          alert("✅ Payment Successful! Payment ID: " + response.razorpay_payment_id);
          setCurrentPage("courses");
        },
        prefill: {
          name: "Afsha Firdouse",
          email: "afsha@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#5a67d8",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.error("Payment failed", err);
      alert("❌ Payment Failed. Try again.");
    }
  };

  return (
    <div className="course-details-container">
      <section className="course-details-section">
        <div className="course-details-card">
          <button
            onClick={() => setCurrentPage('courses')}
            className="course-back-button"
          >
            <FaChevronLeft style={{ marginRight: '8px' }} />
            Back to Courses
          </button>

          <div className="course-layout">
            <div className="course-left">
              <div className="course-image-container">
                <img
                  src={selectedCourse.image}
                  alt={selectedCourse.title}
                  className="course-image"
                />
              </div>
              <div className="course-info">
                <h2 className="course-title">{selectedCourse.title}</h2>
                <p className="course-description">{selectedCourse.description}</p>
                <p className="course-long-description">
                  {selectedCourse.longDescription}
                </p>
              </div>

              <div className="requirements-container">
                <h2 className="requirements-title">Requirements</h2>
                <ul className="requirements-list">
                  <li><span className="requirements-dot"></span>No programming experience required</li>
                  <li><span className="requirements-dot"></span>Computer with internet connection</li>
                  <li><span className="requirements-dot"></span>Willingness to learn and practice</li>
                </ul>
              </div>
            </div>

            <div className="course-price-box">
              <div className="price-top">
                <span className="price-current">Rs. {selectedCourse.price}</span>
              </div>

              <button className="course-buy-button" onClick={handleEnroll}>
                Enroll Now
              </button>

              <div className="price-details">
                <p><strong>Duration:</strong> {selectedCourse.duration}</p>
                <p><strong>Students:</strong> {selectedCourse.students}</p>
                <p className="rating flex items-center gap-1 ml-25">
                  <strong>Rating:</strong>
                  <FaStar color="gold" />
                  {selectedCourse.rating}
                </p>
                <p><strong>Level:</strong> {selectedCourse.level}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetailsPage;
