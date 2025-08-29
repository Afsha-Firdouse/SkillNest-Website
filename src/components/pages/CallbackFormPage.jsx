import React, { useState } from 'react';
import './CallbackFormPage.css';

const CallbackFormPage = ({ setCurrentPage }) => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    otp: '',
    qualification: '',
    state: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleGetOTP = () => {
    console.log(`Sending OTP to mobile number: ${formData.mobile}`);
    alert('A simulated OTP has been sent to your mobile number.');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Callback form submitted:', formData);
    alert('Thank you! A career expert will call you back shortly.');
    setFormData({
      name: '',
      mobile: '',
      otp: '',
      qualification: '',
      state: '',
    });
    setCurrentPage('home');
  };

  return (
    <div className="callback-container">
      <div className="callback-card">
        <div className="callback-header">
          <h2 className="callback-title">Talk to Our Career Expert</h2>
        </div>
        <form onSubmit={handleSubmit} className="callback-form">
          <div>
            <label htmlFor="name" className="callback-label">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="callback-input"
              required
            />
          </div>
          <div>
            <label htmlFor="mobile" className="callback-label">Mobile number</label>
            <div className="mobile-input-group">
              <span className="mobile-prefix">IN +91</span>
              <input
                type="tel"
                id="mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                className="mobile-input"
                pattern="[0-9]{10}"
                required
              />
              <button
                type="button"
                onClick={handleGetOTP}
                className="otp-button"
              >
                GET OTP
              </button>
            </div>
          </div>
          <div>
            <label htmlFor="qualification" className="callback-label">Highest Qualification</label>
            <select
              id="qualification"
              name="qualification"
              value={formData.qualification}
              onChange={handleChange}
              className="callback-select"
              required
            >
              <option value="">---Select---</option>
              <option value="highschool">High School</option>
              <option value="undergraduate">Undergraduate</option>
              <option value="postgraduate">Postgraduate</option>
            </select>
          </div>
          <div>
            <label htmlFor="state" className="callback-label">Native State</label>
            <input
              type="text"
              id="state"
              name="state"
              value={formData.state}
              onChange={handleChange}
              className="callback-input"
              required
            />
          </div>
          <div className="callback-checkbox-group">
            <input type="checkbox" id="terms" required className="callback-checkbox" />
            <label htmlFor="terms" className="callback-checkbox-label">
              By proceeding further, I agree to the <a href="#">Terms & Conditions</a> and <a href="#">Privacy Policy</a>.
            </label>
          </div>
          <div className="submit-container">
            <button type="submit" className="submit-button">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CallbackFormPage;
