import React from 'react';
import { LoggingService } from '../../services/logging.service';
import './AppFooter.css';

interface FooterProps {
  openContact: () => void;
}

const Footer: React.FC<FooterProps> = ({ openContact }) => {

  const handleLinkClick = (linkName: string) => {
    LoggingService(linkName);
  };

  return (
    <footer>
      <img className="footer-logo" src="/assets/images/branding/mark-yellow-on-green.svg" alt="" />
      <div className="footer-links">
        <button
          type="button"
          onClick={() => {
            openContact();
            handleLinkClick('Footer: Contact');
          }}
        >
          Contact
        </button>
        <a
          onClick={() => handleLinkClick('Footer: LinkedIn')}
          href="https://linkedin.com/in/chris-royall"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          onClick={() => handleLinkClick('Footer: GitHub')}
          href="https://github.com/chris-royall"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          onClick={() => handleLinkClick('Privacy Policy')}
          href="https://www.termsfeed.com/live/3d006c21-5cb9-4d69-9433-1fe293dcb5c2"
          target="_blank"
          rel="noopener noreferrer"
        >
          Privacy Policy
        </a>
      </div>
      <p>Christopher Royall</p>
    </footer>
  );
};

export default Footer;
