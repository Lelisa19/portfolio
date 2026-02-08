import React, { useState } from 'react';
import './Contact.css';

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'lalootam@gmail.com',
      link: 'mailto:lalootam@gmail.com'
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '(+251)919932689',
      link: 'tel:+251919932689'
    },
    {
      icon: '📍',
      title: 'Location',
      value: 'DIRE DAWA, DD',
      link: '#'
    }
  ];

  // FIX: Use JSX elements for icons instead of strings
  const socialLinks = [
    { 
      name: 'GitHub', 
      icon: <i className="fa-brands fa-github"></i>, 
      url: 'https://github.com/Lelisa19' 
    },
    { 
      name: 'Facebook', 
      icon: <i className="fa-brands fa-facebook"></i>, 
      url: '#' 
    },
    { 
      name: 'Telegram', 
      icon: <i className="fa-brands fa-telegram"></i>, 
      url: '#' 
    },
    { 
      name: 'Instagram', 
      icon: <i className="fa-brands fa-instagram"></i>, 
      url: '#' 
    }
  ];

  return (
    <section className="contacts">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Let's work together on your next project!</p>
        
        <div className="contacts-content">
          <div className="contacts-info">
            <h3 className="contacts-subtitle">Let's Connect</h3>
            <p className="contacts-description">
              I'm always interested in new opportunities and exciting projects. 
              Whether you have a question or just want to say hi, I'll get back to you!
            </p>
            
            <div className="contacts-methods">
              {contactInfo.map((item, index) => (
                <a 
                  key={index} 
                  href={item.link} 
                  className="contacts-method"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="contacts-icon">{item.icon}</div>
                  <div className="contacts-details">
                    <h4>{item.title}</h4>
                    <p>{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="social-links">
              <h4>Follow Me</h4>
              <div className="social-icons">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index} 
                    href={social.url} 
                    className="social-icon"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="contacts-form-container">
            <form className="contacts-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="form-textarea"
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn">
                Send Message 🚀
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;