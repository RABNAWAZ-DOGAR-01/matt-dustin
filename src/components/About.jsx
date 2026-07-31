import aboutPhoto from '../assets/images/hero-photo.png';
import navArrow from '../assets/images/nav-arrow.svg';
import arrowRight from '../assets/images/arrow-right.svg';
import { aboutContent, aboutStats, skillTags } from '../data/aboutContent';
import { useReveal } from '../hooks/useReveal';

const skillsLoop = [...skillTags, ...skillTags];

function About() {
  const photoRef = useReveal();
  const headRef = useReveal();
  const statsRef = useReveal();
  const skillsRef = useReveal();
  const ctaRef = useReveal();

  return (
    <section className="about" id="about">
      <div className="container about-inner">
        <div className="about-photo-wrap reveal" ref={photoRef}>
          <img src={aboutPhoto} alt="Matt Dustin" />
          <div className="years-tag">
            <div className="years-arrow">
              <img src={navArrow} alt="" />
            </div>
            <div className="years-pill">{aboutContent.yearsTag}</div>
          </div>
        </div>
        <div className="about-copy">
          <div className="about-head reveal d1" ref={headRef}>
            <p className="about-hello">{aboutContent.hello}</p>
            <h2 className="about-title">
              <span className="accent">{aboutContent.titleAccent}</span>
              <br />
              {aboutContent.titleLine2}
              <br />
              {aboutContent.titleLine3}
            </h2>
            <p className="about-desc">{aboutContent.description}</p>
          </div>
          <div className="about-stats reveal d2" ref={statsRef}>
            {aboutStats.map((stat) => (
              <div className="stat-card" key={stat.lbl}>
                <div className="num">{stat.num}</div>
                <div className="lbl">{stat.lbl}</div>
              </div>
            ))}
          </div>
          <div className="skills-marquee reveal d3" ref={skillsRef}>
            <div className="skills-track">
              {skillsLoop.map((tag, i) => (
                <span
                  className={`skill-tag${tag.alt ? ' alt' : ''}`}
                  key={`${tag.text}-${i}`}
                >
                  {tag.text}
                </span>
              ))}
            </div>
          </div>
          <a href="#contact" className="btn btn-primary reveal d3" ref={ctaRef}>
            <span>{aboutContent.ctaText}</span>
            <span className="btn-arrow">
              <img src={arrowRight} alt="" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
