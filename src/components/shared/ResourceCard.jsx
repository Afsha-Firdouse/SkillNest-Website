import React from 'react';
import { Download, ArrowRight } from 'lucide-react';
import './ResourceCard.css'; 

const ResourceCard = ({ resource }) => (
  <div className="resource-card">
    <div className="resource-card-content">
      <Download className="resource-icon" />
      <div>
        <h3 className="resource-title">{resource.title}</h3>
        <p className="resource-description">{resource.description}</p>
        <a
          href={resource.fileUrl}
          download
          className="resource-download"
        >
          Download PDF <ArrowRight className="arrow-icon" />
        </a>
      </div>
    </div>
  </div>
);

export default ResourceCard;
