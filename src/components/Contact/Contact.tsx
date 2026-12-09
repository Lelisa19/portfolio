import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRightSmallIcon,
  AvailabilityClockIcon,
  ChatBubbleIcon,
  FacebookSocialIcon,
  InstagramSocialIcon,
  LocationPinIcon,
  MailContactIcon,
  PaperPlaneIcon,
  TelegramSocialIcon,
} from "./ContactIcons";
import "./Contact.css";

interface ContactInfoItem {
  label: string;
  value: string;
  href?: string;
  icon: React.ReactNode;
}

interface ContactSocialItem {
  name: string;
  url?: string;
  icon: React.ReactNode;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormFeedback {
  type: "success" | "error" | "info";
  message: string;
}

// Configure REACT_APP_CONTACT_ENDPOINT in .env when connecting a real email backend or form endpoint
const CONTACT_ENDPOINT = process.env.REACT_APP_CONTACT_ENDPOINT || "";

const contactItems: ContactInfoItem[] = [
  {
    label: "Email",
    value: "lalootam@gmail.com",
    href: "mailto:lalootam@gmail.com",
    icon: <MailContactIcon />,
  },
  {
    label: "Location",
    value: "Dire Dawa, DD",
    icon: <LocationPinIcon />,
  },
  {
    label: "Availability",
    value: "Open to opportunities",
    icon: <AvailabilityClockIcon />,
  },
];

// Strictly Telegram, Facebook, and Instagram only (GitHub, LinkedIn, YouTube live in Footer)
const contactSocials: ContactSocialItem[] = [
  {
    name: "Telegram",
    url: "https://t.me/Laloo19",
    icon: <TelegramSocialIcon />,
  },
  {
    name: "Facebook",
    url: "https://web.facebook.com/lalootamlali",
    icon: <FacebookSocialIcon />,
  },
  {
    name: "Instagram",
    // URL not yet provided in existing project; rendered unlinked without inventing a handle
    icon: <InstagramSocialIcon />,
  },
];

const ContactInfoRow: React.FC<{ item: ContactInfoItem }> = ({ item }) => {
  const inner = (
    <>
      <span className="contact-info-icon" aria-hidden="true">
        {item.icon}
      </span>
      <span className="contact-info-text">
        <span className="contact-info-label">{item.label}</span>
        <span className="contact-info-value">{item.value}</span>
      </span>
      <span className="contact-info-arrow" aria-hidden="true">
        <ArrowRightSmallIcon />
      </span>
    </>
  );

  if (item.href) {
    return (
      <a href={item.href} className="contact-info-row">
        {inner}
      </a>
    );
  }

  return <div className="contact-info-row contact-info-static">{inner}</div>;
};

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);

  useEffect(() => {
    if (isVisible) return undefined;

    const target = sectionRef.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [isVisible]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (feedback) {
      setFeedback(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFeedback({
        type: "error",
        message: "Please fill in your name, email address, and message.",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFeedback({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (!CONTACT_ENDPOINT) {
      setFeedback({
        type: "info",
        message:
          "Message sending is not yet connected to an email backend or form endpoint. Please email lalootam@gmail.com directly until integration is configured.",
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: formData.subject.trim(),
          message: trimmedMessage,
        }),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setFeedback({
        type: "success",
        message: "Thank you for your message! I will get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setFeedback({
        type: "error",
        message:
          "Unable to send message right now. Please try again or email lalootam@gmail.com directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      ref={sectionRef}
      className={`contact-section ${isVisible ? "is-visible" : ""}`}
    >
      {/* Decorative Background Elements */}
      <div className="contact-bg-effects" aria-hidden="true">
        <div className="contact-orb contact-orb-cyan"></div>
        <div className="contact-orb contact-orb-blue"></div>
        <div className="contact-orb contact-orb-lavender"></div>
        <div className="contact-dot-grid contact-dot-grid-1"></div>
        <div className="contact-dot-grid contact-dot-grid-2"></div>
      </div>

      <div className="contact-shell">
        <header className="contact-header">
          <div className="contact-badge">GET IN TOUCH</div>

          <h2 className="contact-heading">
            <span className="contact-heading-dark">Contact </span>
            <span className="contact-heading-gradient">Me</span>
          </h2>

          <p className="contact-subtitle">
            Let&apos;s work together and bring your ideas to life
          </p>
        </header>

        <div className="contact-grid">
          {/* Left Card: Let's Talk */}
          <article className="contact-card contact-info-card">
            <h3 className="contact-card-title">Let&apos;s Talk</h3>
            <p className="contact-card-desc">
              I&apos;m always open to discussing new projects, opportunities, or
              just chatting about tech. Feel free to reach out!
            </p>

            <div className="contact-info-list">
              {contactItems.map((item) => (
                <ContactInfoRow key={item.label} item={item} />
              ))}
            </div>

            <div className="contact-socials-wrap">
              <p className="contact-socials-label">Connect with me</p>
              <div className="contact-socials-list">
                {contactSocials.map((social) =>
                  social.url ? (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-btn"
                      aria-label={social.name}
                      title={social.name}
                    >
                      {social.icon}
                    </a>
                  ) : (
                    <span
                      key={social.name}
                      className="contact-social-btn is-unlinked"
                      aria-label={`${social.name} link not added yet`}
                      title={`${social.name} URL not added yet`}
                    >
                      {social.icon}
                    </span>
                  )
                )}
              </div>
            </div>
          </article>

          {/* Right Card: Send a Message */}
          <article className="contact-card contact-form-card">
            <div className="contact-form-head">
              <span className="contact-form-head-icon" aria-hidden="true">
                <ChatBubbleIcon />
              </span>
              <h3 className="contact-card-title">Send a Message</h3>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-field-group">
                <label htmlFor="contact-name" className="contact-label">
                  Your Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="contact-input"
                />
              </div>

              <div className="contact-field-group">
                <label htmlFor="contact-email" className="contact-label">
                  Your Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="contact-input"
                />
              </div>

              <div className="contact-field-group">
                <label htmlFor="contact-subject" className="contact-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Project inquiry or question"
                  value={formData.subject}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="contact-input"
                />
              </div>

              <div className="contact-field-group">
                <label htmlFor="contact-message" className="contact-label">
                  Your Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your project or idea..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="contact-textarea"
                ></textarea>
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`contact-feedback contact-feedback-${feedback.type}`}
                >
                  {feedback.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="contact-submit-btn"
              >
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                <span className="contact-submit-icon" aria-hidden="true">
                  <PaperPlaneIcon />
                </span>
              </button>
            </form>
          </article>
        </div>
      </div>
    </div>
  );
};

export default Contact;
