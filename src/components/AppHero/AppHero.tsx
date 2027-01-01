import React from 'react';
import { LoggingService } from '../../services/logging.service';
import './AppHero.css';

interface HeroProps {
  openContact: () => void;
}

const Hero: React.FC<HeroProps> = ({ openContact }) => {
  return (
    <header className="hero">
      <h1>
        <img className="hero-name" src="/assets/images/branding/wordmark-yellow-transparent.svg" alt="Chris Royall" />
      </h1>
      <p className="hero-role">Operations Engineer</p>
      <div className="hero-actions">
        <a className="hero-btn" href="#projects" onClick={() => LoggingService('Hero: View Projects')}>
          <i className="fa-solid fa-folder-open" aria-hidden="true"></i>
          View projects
        </a>
        <button
          type="button"
          className="hero-btn"
          onClick={() => {
            openContact();
            LoggingService('Contact');
          }}
        >
          <i className="fa-solid fa-envelope" aria-hidden="true"></i>
          Contact
        </button>
        <a
          className="hero-btn"
          href="https://linkedin.com/in/chris-royall"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => LoggingService('Hero: LinkedIn')}
        >
          <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
          LinkedIn
        </a>
        <a
          className="hero-btn"
          href="https://github.com/chris-royall"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => LoggingService('Hero: GitHub')}
        >
          <i className="fa-brands fa-square-github" aria-hidden="true"></i>
          GitHub
        </a>
      </div>
    </header>
  );
};

export default Hero;
