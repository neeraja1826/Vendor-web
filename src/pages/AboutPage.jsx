import "./AboutPage.css";

import {
  ArrowRight,
  BarChart3,
  Binoculars,
  Boxes,
  ClipboardCheck,
  Coins,
  Headset,
  Layers,
  Package,
  PackagePlus,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Target,
  TrendingUp,
  Truck,
  Wallet,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const ECOSYSTEM_STEPS = [
  {
    label: "List Your Products",
    icon: PackagePlus,
  },
  {
    label: "Receive Orders",
    icon: ShoppingBag,
  },
  {
    label: "Manage Inventory",
    icon: Boxes,
  },
  {
    label: "Ship to Customers",
    icon: Truck,
  },
  {
    label: "Get Payouts",
    icon: Coins,
  },
  {
    label: "Grow Your Business",
    icon: TrendingUp,
  },
];

const VENDOR_OFFERINGS = [
  {
    title: "Product Management",
    description: "List, update and manage your products easily.",
    icon: Package,
  },
  {
    title: "Order Management",
    description: "Process, ship and track orders in real time.",
    icon: ClipboardCheck,
  },
  {
    title: "Inventory Control",
    description: "Monitor stock and avoid out of stock.",
    icon: Layers,
  },
  {
    title: "Payouts & Ledgers",
    description: "Track earnings, settlements and payouts securely.",
    icon: Wallet,
  },
  {
    title: "Business Analytics",
    description: "Get insights to measure and grow your performance.",
    icon: BarChart3,
  },
  {
    title: "Dedicated Support",
    description: "Get timely assistance for your business needs.",
    icon: Headset,
  },
];

const PARTNER_REASONS = [
  {
    title: "Expand Your Reach",
    description: "Connect with a wide and growing customer base.",
    icon: Rocket,
  },
  {
    title: "Simplified Operations",
    description: "Manage your business with easy-to-use tools.",
    icon: SlidersHorizontal,
  },
  {
    title: "End-to-End Support",
    description: "Get assistance at every step of your journey.",
    icon: Layers,
  },
  {
    title: "Grow with Confidence",
    description: "A transparent, secure and seller-friendly platform.",
    icon: ShieldCheck,
  },
];

function SectionHeading({ title, subtitle }) {
  return (
    <div className="av-about-heading">
      <div className="av-about-heading-row">
        <h2>{title}</h2>
        <i aria-hidden="true" />
      </div>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export default function AboutPage() {
  const { canAccess, homePath } = useAuth();

  const startSellingPath = canAccess("productCreate")
    ? "/products/new"
    : canAccess("products")
      ? "/products"
      : homePath || "/dashboard";

  return (
    <div className="av-about-page">
      {/* =====================================================
          HERO BANNER
      ===================================================== */}
      <section className="av-about-hero">
        <div
          className="av-about-hero__backdrop"
          style={{ backgroundImage: 'url("/images/about/about-hero.jpg")' }}
          aria-hidden="true"
        />
        <div className="av-about-hero__scrim" aria-hidden="true" />

        <div className="av-about-hero__copy">
          <div className="av-about-eyebrow">
            <span>ABOUT AUMVEDA</span>
            <i aria-hidden="true" />
          </div>

          <h1>
            Your Business. Our Marketplace.
            <br />
            <span>Shared Growth.</span>
          </h1>

          <p>
            AUMVEDA is a multi-vendor e-commerce platform that empowers
            businesses, brands and entrepreneurs to reach more customers, manage
            operations efficiently and grow online.
          </p>

          <Link to={startSellingPath} className="av-about-cta">
            <span>Start Selling on AUMVEDA</span>
            <ArrowRight size={17} strokeWidth={2} />
          </Link>
        </div>
      </section>

      {/* =====================================================
          OUR MARKETPLACE ECOSYSTEM
      ===================================================== */}
      <section className="av-about-ecosystem">
        <SectionHeading
          title="Our Marketplace Ecosystem"
          subtitle="A complete platform for vendors to showcase products, manage orders, handle operations and scale their business with ease."
        />

        <div className="av-about-ecosystem-flow">
          {ECOSYSTEM_STEPS.map(({ label, icon: Icon }, index) => (
            <div key={label} className="av-about-ecosystem-node">
              <div className="av-about-step">
                <div className="av-about-step__tile">
                  <Icon size={28} strokeWidth={1.75} />
                </div>
                <span>{label}</span>
              </div>

              {index < ECOSYSTEM_STEPS.length - 1 && (
                <span className="av-about-step__arrow" aria-hidden="true">
                  <ArrowRight size={18} strokeWidth={1.85} />
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          WHAT WE OFFER VENDORS
      ===================================================== */}
      <section className="av-about-section">
        <SectionHeading
          title="What We Offer Vendors"
          subtitle="Powerful tools to run and grow your business on AUMVEDA."
        />

        <div className="av-about-offers-grid">
          {VENDOR_OFFERINGS.map(({ title, description, icon: Icon }) => (
            <article key={title} className="av-about-offer-card">
              <div className="av-about-offer-card__icon">
                <Icon size={24} strokeWidth={1.8} />
              </div>
              <div className="av-about-offer-card__text">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================
          OUR MISSION & OUR VISION
      ===================================================== */}
      <section className="av-about-mv-grid">
        <article
          className="av-about-mv-card av-about-mv-card--mission"
          style={{ backgroundImage: 'url("/images/about/about-mission.jpg")' }}
        >
          <div className="av-about-mv-card__body">
            <div className="av-about-mv-card__header">
              <div className="av-about-mv-card__badge">
                <Target size={25} strokeWidth={1.85} />
              </div>
              <h2>Our Mission</h2>
            </div>

            <p>
              To empower businesses with a trusted, accessible and efficient
              marketplace to reach more customers and grow sustainably.
            </p>
          </div>
        </article>

        <article
          className="av-about-mv-card av-about-mv-card--vision"
          style={{ backgroundImage: 'url("/images/about/about-vision.jpg")' }}
        >
          <div className="av-about-mv-card__body">
            <div className="av-about-mv-card__header">
              <div className="av-about-mv-card__badge">
                <Binoculars size={25} strokeWidth={1.85} />
              </div>
              <h2>Our Vision</h2>
            </div>

            <p>
              To become a leading wellness and lifestyle marketplace that
              enables businesses of all sizes to build lasting customer
              relationships and scale online.
            </p>
          </div>
        </article>
      </section>

      {/* =====================================================
          WHY PARTNER WITH AUMVEDA?
      ===================================================== */}
      <section className="av-about-section">
        <SectionHeading title="Why Partner with AUMVEDA?" />

        <div className="av-about-partner-grid">
          {PARTNER_REASONS.map(({ title, description, icon: Icon }) => (
            <article key={title} className="av-about-partner-card">
              <div className="av-about-partner-card__icon">
                <Icon size={32} strokeWidth={1.75} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
