import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    inquiryType: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        'service_mp4bolh',    
        "template_1i2gw38",   
        {
          name: formData.firstName + " " + formData.lastName,
          email: formData.email,
          phone: formData.phone,
          inquiryType: formData.inquiryType,
          subject: formData.subject,
          message: formData.message,
        },
        "hXC0BN77P0fpXLHCa"     
      )
      .then(
        (result) => {
          console.log(result.text);
          alert("✅ Your message has been sent successfully!");
          setFormData({
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            inquiryType: '',
            subject: '',
            message: ''
          });
        },
        (error) => {
          console.log(error.text);
          alert("❌ Failed to send your message. Please try again later.");
        }
      );
  };

  return (
    <div className="contact-container">
      <section className="contact-section">
        <h2 className="contact-title">Contact Us</h2>

        <div className="contact-layout">
          
          <div className="contact-info">
            <div className="info-box">
              <h3>Email Us</h3>
              <p><strong>General Inquiries:</strong> info@skillnest.com</p>
              <p><strong>Support:</strong> support@skillnest.com</p>
            </div>

            <div className="info-box">
              <h3>Call Us</h3>
              <p><strong>Customer Support:</strong> +1 (555) 123-4567</p>
              <p><strong>Business Inquiries:</strong> +1 (555) 987-6543</p>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <h3 className="form-heading">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div>
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div>
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label>Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label>Inquiry Type</label>
                <select
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleChange}
                >
                  <option value="">Select inquiry type</option>
                  <option value="general">General Inquiry</option>
                  <option value="support">Support</option>
                  <option value="business">Business</option>
                </select>
              </div>

              <div>
                <label>Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Message *</label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="form-button-wrapper">
                <button type="submit" className="form-button">Submit</button>
              </div>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-box">
              <h3>How do I enroll in a course?</h3>
              <p>Simply browse our courses, click "Buy Now" on your chosen course, complete the payment process, and you'll get instant access to all course materials.</p>
            </div>
            <div className="faq-box">
              <h3>Do I get a certificate after completion?</h3>
              <p>Yes! You'll receive an industry-recognized certificate of completion for every course you finish, which you can add to your LinkedIn profile and resume.</p>
            </div>
            <div className="faq-box">
              <h3>What is your refund policy?</h3>
              <p>We offer a 30-day money-back guarantee. If you're not satisfied with your course, contact us within 30 days for a full refund.</p>
            </div>
            <div className="faq-box">
              <h3>Can I access courses on mobile?</h3>
              <p>Absolutely! Our platform is fully responsive and we also have mobile apps for iOS and Android so you can learn anywhere, anytime.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
