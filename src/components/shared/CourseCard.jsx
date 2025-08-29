import React from 'react';
import './CourseCard.css';

const CourseCard = ({ course, setCurrentPage, setSelectedCourse }) => {
  const handleViewMore = () => {
    setSelectedCourse(course);
    setCurrentPage('course-details');
  };

  const handleBuyNow = async () => {
    setSelectedCourse(course);

    // Load Razorpay SDK
    const res = await loadRazorpayScript("https://checkout.razorpay.com/v1/checkout.js");
    if (!res) {
      alert("Failed to load Razorpay SDK");
      return;
    }

    // 1. Create order by calling backend
    const orderResponse = await fetch("http://localhost:5000/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: course.price }),
    });

    const order = await orderResponse.json();

    // 2. Razorpay Checkout
    const options = {
      key: "rzp_test_Q85p45P6YBdZZu", // Only Key ID goes in frontend
      amount: order.amount,
      currency: order.currency,
      name: "EduTech Portal",
      description: `Payment for ${course.title}`,
      order_id: order.id,
      handler: function (response) {
        alert(`Payment Successful!\nPayment ID: ${response.razorpay_payment_id}`);
        setCurrentPage("payment-success");
      },
      prefill: {
        name: "Afsha Firdouse",
        email: "afsha@example.com",
        contact: "9876543210",
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  // Helper to load Razorpay SDK
  function loadRazorpayScript(src) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  return (
    <div className="course-card">
      <img src={course.image} alt={course.title} className="course-image" />
      <h3 className="course-title">{course.title}</h3>
      <p className="course-description">{course.description}</p>
      <div className="course-actions">
        <button onClick={handleViewMore} className="course-btn view-more-btn">
          View More
        </button>
        <button onClick={handleBuyNow} className="course-btn buy-now-btn">
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
