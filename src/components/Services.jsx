import { useState } from 'react';
import arrowRight from '../assets/images/arrow-right.svg';
import { servicesHead, services } from '../data/services';
import { useReveal } from '../hooks/useReveal';

function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const headRef = useReveal();

  return (
    <section className="services" id="services">
      <span className="glow glow-1"></span>
      <span className="glow glow-2"></span>
      <div className="container services-inner">
        <div className="section-head reveal" ref={headRef}>
          <p className="eyebrow">{servicesHead.eyebrow}</p>
          <h2 className="section-title">
            <span className="accent" style={{ color: '#fff' }}>
              {servicesHead.titlePlain}
            </span>{' '}
            <span className="accent">{servicesHead.titleAccent}</span>
          </h2>
          <p className="section-sub">{servicesHead.subtitle}</p>
        </div>
        <div className="service-list">
          {services.map((service, index) => (
            <ServiceRow
              key={service.num}
              service={service}
              active={activeIndex === index}
              onHover={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceRow({ service, active, onHover }) {
  const rowRef = useReveal();

  return (
    <div
      className={`service-row reveal${active ? ' active' : ''}`}
      ref={rowRef}
      onMouseEnter={onHover}
    >
      <span className="num">{service.num}</span>
      <div className="service-body">
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>
      <span className="service-arrow">
        <img src={arrowRight} alt="" />
      </span>
    </div>
  );
}

export default Services;
