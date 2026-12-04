import "./ContactPage.css";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Headphones,
  Mail,
  MessageSquare,
  Package,
  Phone,
  Send,
  UserCog,
  Wallet,
  X,
} from "lucide-react";

const VENDOR_SUPPORT_EMAIL = "vendor-support@aumveda.com";
const VENDOR_SUPPORT_PHONE = "+919876543210";
const VENDOR_SUPPORT_PHONE_DISPLAY = "+91 98765 43210";
const VENDOR_WHATSAPP_URL = "https://wa.me/919876543210";

const SUPPORT_OPTIONS = [
  {
    title: "Product Support",
    description: "Listings, approvals, product updates and inventory.",
    topic: "Product Support",
    icon: Package,
  },
  {
    title: "Order Support",
    description: "Order processing, cancellations and returns.",
    topic: "Order Support",
    icon: ClipboardCheck,
  },
  {
    title: "Payment & Payout Support",
    description: "Settlements, ledgers and payout queries.",
    topic: "Payment & Payout Support",
    icon: Wallet,
  },
  {
    title: "Account Support",
    description: "Profile, business details, verification and team access.",
    topic: "Account Support",
    icon: UserCog,
  },
];

const ENQUIRY_TOPICS = [
  "Product Support",
  "Order Support",
  "Payment & Payout Support",
  "Account Support",
  "Technical Issue",
  "General Enquiry",
];

const QUICK_HELP_ARTICLES = {
  faqs: {
    title: "Vendor FAQs",
    enquiryTopic: "Product Support",
    items: [
      {
        heading: "How long does product approval take?",
        body: "Submitted listings and catalog updates are typically reviewed within 24 to 48 business hours. You will receive a portal notification as soon as a listing is approved or needs changes.",
      },
      {
        heading: "When are vendor payouts settled?",
        body: "Eligible delivered orders move into your Earnings ledger and are settled to your verified bank account according to your payout schedule visible under Earnings & Payouts.",
      },
      {
        heading: "How do I invite or update team members?",
        body: "Vendor Owners can manage staff permissions, send invites, and reset employee passwords directly from the Team section in Business Management.",
      },
    ],
  },
  policies: {
    title: "Policies & Guidelines",
    enquiryTopic: "Account Support",
    items: [
      {
        heading: "Product Listing Standards",
        body: "Ensure clear product titles, accurate ingredient lists, authentic brand imagery, and valid pricing/inventory details so customer trust remains high.",
      },
      {
        heading: "Order Fulfilment & Packaging",
        body: "Orders should be packed securely and marked ready for dispatch within the SLA window shown on your Orders & Shipping screens.",
      },
      {
        heading: "Returns & Replacement Handling",
        body: "Damaged, expired, or mismatched items follow AUMVEDA's return and exchange review workflow accessible in Returns & Exchanges.",
      },
    ],
  },
  escalation: {
    title: "Contact Escalation",
    enquiryTopic: "Payment & Payout Support",
    items: [
      {
        heading: "Level 1 — Vendor Support Desk",
        body: "For day-to-day catalog, order, or payout questions, call +91 98765 43210 or email vendor-support@aumveda.com during support hours.",
      },
      {
        heading: "Level 2 — Urgent Settlement / Account Review",
        body: "If an urgent settlement, suspension review, or time-sensitive fulfilment issue remains unresolved beyond 24 hours, send a message via the form with your Store Name and reference ID.",
      },
      {
        heading: "Immediate Live Assistance",
        body: "Use the Chat with Support option at the bottom of this page for priority urgent partner assistance.",
      },
    ],
  },
};

function SectionHeading({ title, subtitle }) {
  return (
    <div className="av-contact-heading">
      <div className="av-contact-heading-row">
        <h2>{title}</h2>
        <i aria-hidden="true" />
      </div>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export default function ContactPage() {
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    storeName: "",
    enquiryType: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [activeHelpKey, setActiveHelpKey] = useState(null);

  useEffect(() => {
    if (!activeHelpKey) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setActiveHelpKey(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeHelpKey]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (submitted) {
      setSubmitted(false);
    }
  }

  function handleSelectSupportTopic(topic) {
    setFormData((previous) => ({
      ...previous,
      enquiryType: topic,
    }));
    setSubmitted(false);

    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const topic = formData.enquiryType || "General Enquiry";
    const storeLabel = formData.storeName.trim();
    const subject = storeLabel
      ? `[${topic}] ${storeLabel} - AUMVEDA Vendor Support`
      : `[${topic}] AUMVEDA Vendor Support`;

    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Business / Store Name: ${formData.storeName}`,
      `Enquiry Type: ${topic}`,
      "",
      "Message:",
      formData.message,
    ].join("\n");

    const mailto = `mailto:${VENDOR_SUPPORT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
    window.location.href = mailto;
  }

  const activeArticle = activeHelpKey
    ? QUICK_HELP_ARTICLES[activeHelpKey]
    : null;

  return (
    <div className="av-contact-page">
      {/* =====================================================
          HERO BANNER
      ===================================================== */}
      <section className="av-contact-hero">
        <div
          className="av-contact-hero__backdrop"
          style={{ backgroundImage: 'url("/images/contact/contact-hero.jpg")' }}
          aria-hidden="true"
        />
        <div className="av-contact-hero__scrim" aria-hidden="true" />

        <div className="av-contact-hero__copy">
          <div className="av-contact-eyebrow">
            <span>GET IN TOUCH</span>
            <i aria-hidden="true" />
          </div>

          <h1>
            We&apos;re Here to
            <br />
            <span>Support Your Business.</span>
          </h1>

          <p>
            Have a question, need assistance, or facing an issue? Our vendor
            support team is here to help you manage and grow your business on
            AUMVEDA.
          </p>
        </div>
      </section>

      {/* =====================================================
          HOW CAN WE HELP YOU?
      ===================================================== */}
      <section className="av-contact-section">
        <SectionHeading
          title="How Can We Help You?"
          subtitle="Choose the right support option for faster assistance."
        />

        <div className="av-contact-options-grid">
          {SUPPORT_OPTIONS.map(({ title, description, topic, icon: Icon }) => (
            <button
              key={title}
              type="button"
              className={`av-contact-option-card ${
                formData.enquiryType === topic ? "is-selected" : ""
              }`}
              onClick={() => handleSelectSupportTopic(topic)}
            >
              <div className="av-contact-option-card__top">
                <div className="av-contact-option-card__icon">
                  <Icon size={23} strokeWidth={1.8} />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>

              <div className="av-contact-option-card__footer">
                <span className="av-contact-option-card__arrow">
                  <ArrowRight size={14} strokeWidth={2.2} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* =====================================================
          MAIN GRID: SEND US A MESSAGE + SIDE CARDS
      ===================================================== */}
      <section className="av-contact-main-grid" ref={formRef} id="vendor-contact-form">
        {/* LEFT: MESSAGE FORM */}
        <div className="av-contact-form-card">
          <SectionHeading
            title="Send Us a Message"
            subtitle="Share your query or issue and our team will get back to you soon."
          />

          <form onSubmit={handleSubmit} className="av-contact-form">
            <div className="av-contact-form__row">
              <label className="av-contact-field">
                <span>
                  Your Name <em>*</em>
                </span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                />
              </label>

              <label className="av-contact-field">
                <span>
                  Email Address <em>*</em>
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </label>
            </div>

            <div className="av-contact-form__row">
              <label className="av-contact-field">
                <span>
                  Business / Store Name <em>*</em>
                </span>
                <input
                  type="text"
                  name="storeName"
                  value={formData.storeName}
                  onChange={handleChange}
                  placeholder="Enter your store name"
                  autoComplete="organization"
                  required
                />
              </label>

              <label className="av-contact-field">
                <span>
                  Enquiry Type <em>*</em>
                </span>
                <select
                  name="enquiryType"
                  value={formData.enquiryType}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Select a topic
                  </option>
                  {ENQUIRY_TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="av-contact-field">
              <span>
                Your Message <em>*</em>
              </span>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Type your message here..."
                rows={5}
                required
              />
            </label>

            <button type="submit" className="av-contact-submit">
              <Send size={16} strokeWidth={2} />
              <span>Send Message</span>
            </button>

            {submitted && (
              <div className="av-contact-success" role="status">
                <CheckCircle2 size={16} />
                <span>
                  Your email client should open shortly addressed to{" "}
                  {VENDOR_SUPPORT_EMAIL}.
                </span>
              </div>
            )}
          </form>
        </div>

        {/* RIGHT: DETAILS, HOURS, QUICK HELP */}
        <aside className="av-contact-side">
          <div className="av-contact-side-card">
            <h3>Contact Details</h3>

            <div className="av-contact-detail-list">
              <a
                href={`tel:${VENDOR_SUPPORT_PHONE}`}
                className="av-contact-detail-item"
              >
                <span className="av-contact-side-icon">
                  <Phone size={18} strokeWidth={1.85} />
                </span>
                <div>
                  <strong>Vendor Support</strong>
                  <span>{VENDOR_SUPPORT_PHONE_DISPLAY}</span>
                </div>
              </a>

              <a
                href={`mailto:${VENDOR_SUPPORT_EMAIL}`}
                className="av-contact-detail-item"
              >
                <span className="av-contact-side-icon">
                  <Mail size={18} strokeWidth={1.85} />
                </span>
                <div>
                  <strong>Email Support</strong>
                  <span>{VENDOR_SUPPORT_EMAIL}</span>
                </div>
              </a>
            </div>
          </div>

          <div className="av-contact-side-card">
            <h3>Support Hours</h3>

            <div className="av-contact-hours-box">
              <span className="av-contact-side-icon">
                <Clock size={18} strokeWidth={1.85} />
              </span>

              <div className="av-contact-hours-copy">
                <div>
                  <strong>Monday – Saturday</strong>
                  <span>9:00 AM – 7:00 PM (IST)</span>
                </div>
                <div>
                  <strong>Sunday</strong>
                  <span>10:00 AM – 5:00 PM (IST)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="av-contact-side-card">
            <div className="av-contact-quick-header">
              <BookOpen size={18} strokeWidth={1.85} />
              <h3>Quick Help</h3>
            </div>

            <div className="av-contact-quick-list">
              <button
                type="button"
                className="av-contact-quick-item"
                onClick={() => setActiveHelpKey("faqs")}
              >
                <span>Vendor FAQs</span>
                <ChevronRight size={16} strokeWidth={2} />
              </button>

              <button
                type="button"
                className="av-contact-quick-item"
                onClick={() => setActiveHelpKey("policies")}
              >
                <span>Policies &amp; Guidelines</span>
                <ChevronRight size={16} strokeWidth={2} />
              </button>

              <button
                type="button"
                className="av-contact-quick-item"
                onClick={() => setActiveHelpKey("escalation")}
              >
                <span>Contact Escalation</span>
                <ChevronRight size={16} strokeWidth={2} />
              </button>
            </div>
          </div>
        </aside>
      </section>

      {/* =====================================================
          BOTTOM IMMEDIATE ASSISTANCE BANNER
      ===================================================== */}
      <section className="av-contact-banner">
        <div
          className="av-contact-banner__leaves"
          style={{
            backgroundImage: 'url("/images/contact/contact-banner-leaves.jpg")',
          }}
          aria-hidden="true"
        />
        <div className="av-contact-banner__scrim" aria-hidden="true" />

        <div className="av-contact-banner__left">
          <div className="av-contact-banner__icon">
            <Headphones size={24} strokeWidth={1.85} />
          </div>

          <div className="av-contact-banner__divider" aria-hidden="true" />

          <div className="av-contact-banner__copy">
            <h3>Need Immediate Assistance?</h3>
            <p>
              For urgent business or payout issues, reach out to our vendor
              support team.
            </p>
          </div>
        </div>

        <a
          href={VENDOR_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="av-contact-banner__cta"
        >
          <MessageSquare size={16} strokeWidth={2} />
          <span>Chat with Support</span>
        </a>
      </section>

      {/* =====================================================
          QUICK HELP MODAL
      ===================================================== */}
      {activeArticle && (
        <div
          className="av-contact-modal-backdrop"
          onClick={() => setActiveHelpKey(null)}
        >
          <div
            className="av-contact-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="av-contact-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="av-contact-modal__header">
              <h3 id="av-contact-modal-title">{activeArticle.title}</h3>
              <button
                type="button"
                className="av-contact-modal__close"
                aria-label="Close"
                onClick={() => setActiveHelpKey(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="av-contact-modal__body">
              {activeArticle.items.map((item) => (
                <div key={item.heading} className="av-contact-modal__item">
                  <h4>{item.heading}</h4>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>

            <div className="av-contact-modal__footer">
              <button
                type="button"
                className="av-contact-modal__cta"
                onClick={() => {
                  const topic = activeArticle.enquiryTopic;
                  setActiveHelpKey(null);
                  handleSelectSupportTopic(topic);
                }}
              >
                Ask About This Topic
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
