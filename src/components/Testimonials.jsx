import { testimonialsHead, testimonials } from '../data/testimonials';
import { useReveal } from '../hooks/useReveal';

function Testimonials() {
  const headRef = useReveal();

  return (
    <section className="testimonials" id="testimonials">
      <div className="container testimonials-inner">
        <div className="section-head reveal" ref={headRef}>
          <p className="eyebrow">{testimonialsHead.eyebrow}</p>
          <h2 className="section-title">
            <span className="accent" style={{ color: '#fff' }}>
              {testimonialsHead.titlePlain}
            </span>{' '}
            <span className="accent">{testimonialsHead.titleAccent}</span>
          </h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.who}
              testimonial={testimonial}
              delay={index + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial, delay }) {
  const cardRef = useReveal();
  const delayClass = delay <= 4 ? ` d${delay}` : '';

  return (
    <div className={`testimonial-card reveal${delayClass}`} ref={cardRef}>
      <p>&quot;{testimonial.quote}&quot;</p>
      <div className="who">{testimonial.who}</div>
    </div>
  );
}

export default Testimonials;
