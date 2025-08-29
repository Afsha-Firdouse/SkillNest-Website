import React from 'react';
import './PaymentPage.css';

const PaymentPage = ({ selectedCourse, setCurrentPage }) => (
  <div className="payment-container">
    <div className="payment-card">
      <h2 className="payment-title">Payment Page</h2>
      <p className="payment-text">
        Thank you for your purchase! We have received your request to buy <span className="highlight">"{selectedCourse?.title}"</span>.
      </p>
      <p className="payment-text">
        This is a simulated payment page. In a real application, you would be redirected to a payment gateway.
      </p>
      <p className="payment-text">
        Once the payment is successful, you will receive a confirmation email with all the course access details.
      </p>
      <button
        onClick={() => setCurrentPage('home')}
        className="payment-button"
      >
        Return to Home
      </button>
    </div>
  </div>
);

export default PaymentPage;
