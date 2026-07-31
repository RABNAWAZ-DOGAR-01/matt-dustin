import verified from '../assets/images/verified.svg';
import arrowRight from '../assets/images/arrow-right.svg';
import star from '../assets/images/star.svg';
import heroPhoto from '../assets/images/hero-photo.png';
import { heroContent, marqueeWords } from '../data/heroContent';
import { useReveal } from '../hooks/useReveal';

const marqueeLoop = [...marqueeWords, ...marqueeWords];

function MarqueeTrack() {
  return (
    <div className="marquee-track">
      {marqueeLoop.map((word, i) => (
        <span className="marquee-item" key={`${word}-${i}`}>
          <img src={star} alt="" />
          <span>{word}</span>
        </span>
      ))}
    </div>
  );
}

function Hero() {
  const introRef = useReveal();
  const ctaRef = useReveal();
  const photoRef = useReveal();

  return (
    <section className="hero" id="home">
      <span className="hero-glow"></span>
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="hero-intro reveal" ref={introRef}>
            <div className="hero-badge">
              <img src={verified} alt="" />
              <span>{heroContent.badge}</span>
            </div>
            <h1 className="hero-title">{heroContent.name}</h1>
            <div className="hero-roles">
              <span>{heroContent.roles[0]}</span>
              <span className="divider"></span>
              <span>{heroContent.roles[1]}</span>
            </div>
          </div>
          <a href="#contact" className="btn btn-primary reveal d1" ref={ctaRef}>
            <span>{heroContent.ctaText}</span>
            <span className="btn-arrow">
              <img src={arrowRight} alt="" />
            </span>
          </a>
        </div>
        <img
          className="hero-photo reveal d2"
          ref={photoRef}
          src={heroPhoto}
          alt="Matt Dustin"
        />
      </div>

      <div className="marquee">
        <div className="marquee-band green">
          <MarqueeTrack />
        </div>
        <div className="marquee-band dark">
          <MarqueeTrack />
        </div>
      </div>
    </section>
  );
}

export default Hero;
