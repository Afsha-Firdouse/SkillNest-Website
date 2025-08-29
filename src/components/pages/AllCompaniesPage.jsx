import React from 'react';
import { companies } from '../../data';
import './AllCompaniesPage.css';

const AllCompaniesPage = () => (
  <div className="all-companies-container">
    <section className="all-companies-section">
      <div className="all-companies-header">
        <h2 className="all-companies-title">Our Valued Partners</h2>
        <p className="all-companies-subtitle">
          We collaborate with over 40 top-tier companies to bring you the best learning and career opportunities.
        </p>
      </div>
      <div className="all-companies-grid">
        {companies.map((company) => (
          <div key={company.id} className="company-card">
            <img src={company.logo} alt={company.name} className="company-logo" />
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default AllCompaniesPage;
