import React from 'react';
import { resources } from '../../data';
import './ResourcesPage.css';

const ResourcesPage = () => (
  <div className="resources-container">
    <section className="resources-section">
      <div className="resources-header">
        <h2 className="resources-title">Downloadable Resources</h2>
        <p className="resources-subtitle">
          Access free learning materials, guides, and e-books to boost your skills.
        </p>
      </div>
      <div className="resources-grid">
        {resources.map((resource) => (
          <div key={resource.id} className="resource-card">
            <h3 className="resource-title">{resource.title}</h3>
            <p className="resource-description">{resource.description}</p>
            <a
              href={resource.fileUrl}
              download
              className="download-btn"
            >
              Download PDF
            </a>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default ResourcesPage;
