import { useState } from 'react';
import arrowRight from '../assets/images/arrow-right.svg';
import { contactContent } from '../data/contact';
import { useReveal } from '../hooks/useReveal';

const initialForm = { name: '', email: '', phone: '', message: '' };

function Contact() {
  const leftRef = useReveal();
  const rightRef = useReveal();
  const formRef = useReveal();
  const [form, setForm] = useState(initialForm);
  const [submitLabel, setSubmitLabel] = useState('Submit');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formEl = formRef.current;
    if (!formEl.checkValidity()) {
      formEl.reportValidity();
      return;
    }
    setSubmitLabel('Sent ✓');
    setForm(initialForm);
    setTimeout(() => setSubmitLabel('Submit'), 2600);
  };

  return (
    <section className="contact" id="contact">
      <div className="container contact-inner">
        <div className="contact-top">
          <div className="left reveal" ref={leftRef}>
            <p className="eyebrow">{contactContent.eyebrow}</p>
            <h2 className="contact-title">
              {contactContent.titlePlain}{' '}
              <span className="accent">{contactContent.titleAccent}</span>
            </h2>
          </div>
          <div className="right reveal d1" ref={rightRef}>
            <p>{contactContent.description}</p>
            <a href="#contact" className="btn btn-primary">
              <span>{contactContent.ctaText}</span>
              <span className="btn-arrow">
                <img src={arrowRight} alt="" />
              </span>
            </a>
          </div>
        </div>
        <form
          className="contact-form reveal d1"
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
            />
          </div>
          <textarea
            name="message"
            placeholder="Message..."
            value={form.message}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn btn-primary">
            <span>{submitLabel}</span>
            <span className="btn-arrow">
              <img src={arrowRight} alt="" />
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
