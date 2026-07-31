import { useState } from 'react';
import arrowRight from '../assets/images/arrow-right.svg';
import { newsletterContent } from '../data/newsletter';
import { useReveal } from '../hooks/useReveal';

function Newsletter() {
  const [email, setEmail] = useState('');
  const wrapRef = useReveal();

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section className="newsletter">
      <div className="container">
        <div className="newsletter-inner reveal" ref={wrapRef}>
          <div className="newsletter-left">
            <h3>{newsletterContent.heading}</h3>
            <p>{newsletterContent.subheading}</p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder={newsletterContent.placeholder}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary">
              <span>{newsletterContent.ctaText}</span>
              <span className="btn-arrow">
                <img src={arrowRight} alt="" />
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
