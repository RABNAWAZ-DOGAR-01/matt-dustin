import icEmail from '../assets/images/ic-email.svg';
import icVerified from '../assets/images/ic-verified-round.svg';
import icX from '../assets/images/ic-x.svg';
import icUpwork from '../assets/images/ic-upwork.svg';
import icInstagram from '../assets/images/ic-instagram.svg';
import icLinkedin from '../assets/images/ic-linkedin.svg';
import {
  footerBrand,
  footerQuickLinks,
  footerServiceLinks,
  footerContactInfo,
  socials,
  footerCopy,
  footerWatermark,
} from '../data/footerContent';
import { useReveal } from '../hooks/useReveal';

const socialIcons = {
  'ic-x.svg': icX,
  'ic-upwork.svg': icUpwork,
  'ic-instagram.svg': icInstagram,
  'ic-linkedin.svg': icLinkedin,
};

function Footer() {
  const brandRef = useReveal();
  const col1Ref = useReveal();
  const col2Ref = useReveal();
  const col3Ref = useReveal();

  return (
    <footer className="site-footer">
      <span className="footer-glow"></span>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand reveal" ref={brandRef}>
            <span className="flogo">MATT DUSTIN</span>
            <h3>{footerBrand.tagline}</h3>
            <p>{footerBrand.description}</p>
            <div className="socials">
              {socials.map((social) => (
                <a href={social.href} aria-label={social.label} key={social.label}>
                  <img src={socialIcons[social.icon]} alt="" />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-cols">
            <div className="footer-col reveal d1" ref={col1Ref}>
              <h4>Quick links</h4>
              <ul>
                {footerQuickLinks.map((link) => (
                  <li className={link.active ? 'is-active' : ''} key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer-col reveal d2" ref={col2Ref}>
              <h4>Services</h4>
              <ul>
                {footerServiceLinks.map((label) => (
                  <li key={label}>
                    <a href="#services">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer-col reveal d3" ref={col3Ref}>
              <h4>Contact Us</h4>
              <div className="contact-line">
                <img src={icEmail} alt="" />
                <span>{footerContactInfo.email}</span>
              </div>
              <div className="contact-line">
                <img src={icVerified} alt="" />
                <span>{footerContactInfo.credential}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="line"></span>
          <p className="copy">{footerCopy}</p>
        </div>

        <div className="footer-watermark" aria-hidden="true">
          {footerWatermark}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
