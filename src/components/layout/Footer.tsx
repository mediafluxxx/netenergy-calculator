/**
 * Footer Component
 * App footer with links and disclaimer
 */

import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__section">
          <h4 className="footer__heading">About</h4>
          <p className="footer__text">
            NetEnergy Calculator helps homeowners plan their electrification journey
            and maximize energy savings.
          </p>
        </div>

        <div className="footer__section">
          <h4 className="footer__heading">Resources</h4>
          <ul className="footer__links">
            <li><a href="#" className="footer__link">How It Works</a></li>
            <li><a href="#" className="footer__link">Equipment Guide</a></li>
            <li><a href="#" className="footer__link">Rebate Finder</a></li>
            <li><a href="#" className="footer__link">FAQ</a></li>
          </ul>
        </div>

        <div className="footer__section">
          <h4 className="footer__heading">Support</h4>
          <ul className="footer__links">
            <li><a href="#" className="footer__link">Contact Us</a></li>
            <li><a href="#" className="footer__link">Find a Contractor</a></li>
            <li><a href="#" className="footer__link">Privacy Policy</a></li>
            <li><a href="#" className="footer__link">Terms of Service</a></li>
          </ul>
        </div>

        <div className="footer__section">
          <h4 className="footer__heading">Connect</h4>
          <div className="footer__social">
            <a href="#" className="footer__social-link" aria-label="Twitter">Twitter</a>
            <a href="#" className="footer__social-link" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" className="footer__social-link" aria-label="GitHub">GitHub</a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__container">
          <p className="footer__copyright">
            &copy; {currentYear} NetEnergy Calculator. All rights reserved.
          </p>
          <p className="footer__disclaimer">
            This calculator provides estimates only. Actual results may vary based on usage,
            climate, installation quality, and other factors. Consult with qualified professionals
            before making equipment decisions.
          </p>
        </div>
      </div>
    </footer>
  );
};
