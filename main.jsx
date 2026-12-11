import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, NavLink, Link, Navigate, useLocation } from "react-router-dom";
import "./style.css";

const nav = [["Home", "/"], ["Resources", "#resources"], ["Services", "#services"], ["Solutions", "#solutions"], ["Products", "#products"], ["Industries", "#industries"], ["About Us", "/about"]];

function Logo() {
  return <Link className="logo" to="/" aria-label="DataNex Intelligence home">
    <span className="logo-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M6 22.5 13.1 8l5.1 10.1L22 11l4 11.5H6Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round"/><path d="M9 25h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/></svg></span>
    <span className="logo-type"><b>DataNex</b><small>INTELLIGENCE</small></span>
  </Link>;
}

function ScrollToLocation() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

function RevealSection({ id, children }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -32px 0px" });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return <section ref={sectionRef} id={id} className={`home-page-section${visible ? " is-visible" : ""}`}>{children}</section>;
}

function Header() {
  return <header className="site-header"><div className="header-inner"><Logo/><span className="header-divider"/><nav className="main-nav">{nav.map(([label, href]) => {
    const contents = label;
    if (href.startsWith("#")) {
      const sectionId = href.slice(1);
      return <Link key={href} to={`/#${sectionId}`} onClick={(event) => {
        if (window.location.pathname === "/") {
          event.preventDefault();
          document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }}>{contents}</Link>;
    }
    return <NavLink key={href} to={href} end={href === "/"}>{contents}</NavLink>;
  })}</nav><div className="header-actions"><Link className="button button-quiet" to="/contact">Contact Us</Link><Link className="button button-primary" to="/book-a-demo">Book a Demo <span>→</span></Link></div></div></header>;
}

function Button({ children, outline = false, to = "/contact" }) { return <Link className={`button ${outline ? "button-outline" : "button-primary"}`} to={to}>{children}</Link>; }

function Wave({ className = "" }) { return <div className={`wave-bg ${className}`} aria-hidden="true"><svg viewBox="0 0 900 280" preserveAspectRatio="none"><defs><pattern id="dotGrid" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.15" fill="#078dff"/></pattern><linearGradient id="waveFade" x1="0" x2="1"><stop stopColor="#0564ed" stopOpacity="0"/><stop offset=".45" stopColor="#00b8ff" stopOpacity=".8"/><stop offset="1" stopColor="#0b67ef" stopOpacity=".4"/></linearGradient></defs><path d="M0 205 C130 188 195 247 318 183 S510 220 629 137 781 171 900 93 V280 H0Z" fill="url(#dotGrid)" opacity=".52"/><path d="M0 200 C130 183 195 242 318 178 S510 215 629 132 781 166 900 88" fill="none" stroke="url(#waveFade)" strokeWidth="2"/><path d="M0 224 C125 207 208 262 327 201 S523 238 647 158 792 192 900 116" fill="none" stroke="#087bff" strokeOpacity=".3"/></svg></div>; }

function Globe() { return <div className="globe-art" aria-hidden="true"><div className="globe-latitudes"/><div className="globe-dots"/></div>; }

function DashboardPreview() { return <div className="dashboard-preview"><div className="dash-head"><div className="dash-brand"><Logo/> <span>Market Intelligence Dashboard</span></div><span className="date-pill">▣ &nbsp;Last 30 Days&nbsp;⌄</span></div><div className="metric-cards">{[["▧", "Products Tracked", "1.25M"], ["◆", "Price Changes", "48.4K"], ["✓", "Availability Rate", "97.3%"], ["♙", "Competitors", "15"]].map(([icon, label, value]) => <div className="metric-card" key={label}><i>{icon}</i><span>{label}<b>{value}</b></span></div>)}</div><div className="dash-bottom"><div className="signal-card"><b>Recent market signals</b>{[["Price updated", "Organic Oats · Store A", "−8%"], ["New listing", "Vitamin C · Store B", "NEW"], ["Low availability", "Cold Brew · 3 cities", "ALERT"]].map(([title, detail, tag])=><div className="signal-row" key={title}><i>✦</i><span><b>{title}</b><small>{detail}</small></span><em>{tag}</em></div>)}</div><div className="city-card"><b>Availability by City</b>{[["Bangalore",98],["Delhi",97],["Mumbai",96],["Hyderabad",95],["Chennai",94]].map(([c,v])=><div className="city-row" key={c}><span>{c}</span><i><em style={{width:`${v}%`}}/></i><b>{v}%</b></div>)}</div></div></div>; }



const offeringData = [["⌑", "Competitor Price Monitoring", "Track prices across platforms and stay ahead of the competition."], ["⬡", "Product & Catalog Intelligence", "Collect and standardize product data at scale."], ["▥", "Product Availability Tracking", "Monitor stock and availability across locations."], ["▱", "Data Analytics & Dashboards", "Turn web data into actionable business insights."]];
const serviceData = [["◇", "Competitor Price Monitoring", "Track and compare product prices across multiple platforms in real time."], ["🛒", "E-commerce Data Collection", "Collect large-scale, structured product data from commerce platforms."], ["⬡", "Product Availability Tracking", "Monitor product availability, stock status, and location-wise listings."], ["⬡", "Data Quality & Validation", "Keep product data accurate, complete, and reliable."], ["▥", "Business Intelligence & Analytics", "Turn market and pricing data into actionable dashboards."], ["⌘", "Data Automation & Engineering", "Build reliable data pipelines and automation workflows."]];
const solutionData = [["◇", "Pricing Intelligence", "Track real-time prices, price changes, and discount trends across platforms."], ["♜", "Competitive Intelligence", "Monitor competitors’ assortment, pricing, promotions, and market moves."], ["▱", "Product & Catalog Intelligence", "Build a clean, standardized, and enriched product catalog."], ["▥", "Market Intelligence", "Uncover market trends and category performance."], ["⌖", "Location-based Availability Intelligence", "Track product availability and stock status across cities."], ["⌘", "Custom Data Solutions", "Tailored data collection, processing, and analytics for your needs."]];

function CardGrid({ items, className = "" }) { return <div className={`card-grid ${className}`}>{items.map(([icon, title, copy])=><article className="feature-card" key={title}><i className="feature-icon">{icon}</i><div className="feature-copy"><h3>{title}</h3><p>{copy}</p></div><span className="card-arrow">→</span></article>)}</div>; }

function Home() { return <><section className="home-hero"><div className="hero-copy"><span className="eyebrow"><i>▥</i> Data Intelligence &amp; Analytics Platform</span><h1>Turning Web Data into<br/><strong>Business Intelligence</strong></h1><p>We help businesses collect, process, and analyze web data at scale to track competitors, monitor prices, ensure product availability, and make faster, data-driven decisions.</p><div className="hero-actions"><Button to="/book-a-demo">Book a Demo <span>→</span></Button><Button outline>▷ &nbsp;Watch Overview</Button></div><div className="proof-points"><div><i>ϟ</i><span><b>Real-time Data</b><small>Fresh &amp; Reliable</small></span></div><div><i>▱</i><span><b>Scalable Platform</b><small>From POC to Enterprise</small></span></div><div><i>⬡</i><span><b>High Data Quality</b><small>Validated &amp; Structured</small></span></div><div><i>⌘</i><span><b>Flexible Integration</b><small>APIs, Dashboards &amp; More</small></span></div></div></div><div className="hero-art"><Globe/><DashboardPreview/></div></section><div className="trusted-strip"><b>Trusted by<br/>Leading Businesses</b>{["eCommerce","Quick Commerce","Retail","FMCG","D2C Brands","Market Research"].map((x,i)=><span key={x}><i>{["🛒","ϟ","▣","⬡","◇","▱"][i]}</i>{x}</span>)}</div><section className="offerings-section"><div className="section-title"><h2>Our Core Offerings</h2><p>End-to-end data intelligence services and SaaS products for modern businesses</p></div><CardGrid items={offeringData} className="offering-grid"/></section><section className="home-follow section-shell"><div><span className="eyebrow">WHY DATANEX</span><h2>From scattered web data to confident decisions.</h2><p>Bring collection, validation, and analytics into one clear workflow. Start with a focused pilot and expand when the value is proven.</p><Button to="/about">Discover DataNex <span>→</span></Button></div><div className="workflow">{[["01","Collect","Gather agreed product and pricing observations."],["02","Validate","Check completeness, consistency, and anomalies."],["03","Understand","Turn structured data into useful reporting."]].map(([n,t,c])=><div key={n}><i>{n}</i><b>{t}</b><small>{c}</small></div>)}</div></section></>; }

function MarketStory() {
  return <div className="market-story">
    <div className="market-story-visual">
      <img src="/images/loading-dock.jpg" alt="A distribution team preparing orders for delivery." loading="lazy" />
      <div className="market-photo-caption"><span>MARKET INTELLIGENCE</span><b>See the signals behind every shelf.</b></div>
    </div>
    <div className="market-story-copy">
      <span className="eyebrow">THE CHALLENGE</span>
      <h2>Market signals are spread across too many places.</h2>
      <p>Price changes, assortment shifts, and availability gaps become easier to act on when they come together in one clear view.</p>
      <div className="market-story-steps">
        <div><i>01</i><span><b>Connect the signals</b><small>Bring product and price observations together.</small></span></div>
        <div><i>02</i><span><b>See what changed</b><small>Surface movement across products and markets.</small></span></div>
        <div><i>03</i><span><b>Decide with context</b><small>Share useful insights with the people who act.</small></span></div>
      </div>
    </div>
  </div>;
}

function Breadcrumb({ name }) { return <div className="breadcrumb"><Link to="/">Home</Link><span>›</span>{name}</div>; }
function PageHero({ eyebrow, title, accent, copy, children, art = "wave", compact = false, photo = "/images/factory-operations.jpg", photoAlt = "DataNex industry operations" }) { return <section className={`page-hero ${compact ? "compact" : ""} art-${art}`}><div className="page-hero-copy"><span className="eyebrow"><i>▱</i>{eyebrow}</span><h1>{title}<br/><strong>{accent}</strong></h1><p>{copy}</p><div className="hero-actions">{children}</div></div><div className="page-hero-art page-art-photo"><div className={`page-photo-frame photo-${art}`}><img src={photo} alt={photoAlt} loading="lazy"/><span className="photo-kicker">DATANEX INTELLIGENCE</span></div></div></section>; }

function Services() { return <><PageHero compact eyebrow="Services" title="Data Solutions Built for" accent="Smarter Decisions" photo="/images/factory-operations.jpg" photoAlt="Workers coordinating activity on a factory production line" copy="End-to-end data intelligence services to help businesses monitor markets, track competitors, optimize pricing, and drive growth with reliable, actionable data."><Button>Get a Custom Solution <span>→</span></Button><Button outline>▢ &nbsp;Talk to Our Experts</Button></PageHero><section className="content-section service-content"><CardGrid items={serviceData} className="service-feature-grid"/></section><div className="metric-band">{[["5M+","Products Monitored Daily"],["25+","Platforms & Marketplaces"],["100+","Business Clients"],["99.5%","Data Accuracy"],["Real-time","Data Updates"]].map(x=><div key={x[0]}><b>{x[0]}</b><span>{x[1]}</span></div>)}</div></>; }

function Solutions() { return <><PageHero eyebrow="Our Solutions" title="Intelligence for" accent="Every Market" photo="/images/solutions-data-sources.png" photoAlt="Connected retail, marketplace, and product data sources flowing into a central analytics dashboard" copy="End-to-end data intelligence solutions that help businesses monitor markets, track competitors, optimize assortments, and make faster, data-driven decisions." art="solution"><Button to="/book-a-demo">Book a Demo <span>→</span></Button><Button outline>▷ &nbsp;See Solutions in Action</Button></PageHero><section className="content-section"><CardGrid items={solutionData}/></section></>; }

const productData = [["⌑", "Market Intelligence Dashboard", "See product, pricing, and availability signals together in one clear workspace."], ["◇", "Price Monitoring", "Track product prices, promotions, and changes across selected marketplaces."], ["⬡", "Product & Catalog Intelligence", "Build and maintain a standardized catalog with enriched product attributes."], ["⌖", "Availability Tracker", "Monitor stock status and product availability across locations."], ["▥", "Analytics & Reporting", "Explore trends and share business-ready reports with your team."], ["⌘", "Data API & Integrations", "Connect structured product and market data to your existing workflows."]];
function Products() { return <><PageHero eyebrow="Our Products" title="One Platform for" accent="Market Intelligence" photo="/images/inventory-warehouse.jpg" photoAlt="Organized inventory ready for digital catalog and availability tracking" copy="A connected set of data products to help teams monitor prices, understand product assortments, and track availability across digital markets."><Button to="/book-a-demo">Book a Product Demo <span>→</span></Button><Button outline>Explore the Platform</Button></PageHero><section className="content-section products-content"><div className="products-heading"><span className="section-label">THE DATANEX PLATFORM</span><h2>Everything you need to understand your market</h2><p>Choose the capabilities that fit your workflow and bring them together as your needs grow.</p></div><CardGrid items={productData} className="product-feature-grid"/></section></>; }

function About() {
  const leaders = [
    { initials: "GK", name: "Gautam Kumar", role: "Co-Founder & CDO", focus: "Data intelligence, analytics, and data quality.", tone: "amber" },
    { initials: "TK", name: "Tushar Kumar", role: "Founder & CEO", focus: "Business strategy, growth, and client relationships.", tone: "rose" },
    { initials: "MK", name: "Manoj Kumar", role: "Co-Founder & CTO", focus: "Product development, software engineering, and technology.", tone: "sand" },
  ];

  return <>
    <section className="about-hero">
      <div className="about-hero-copy"><Breadcrumb name="About Us"/><h1>Building Intelligence<br/>from <strong>Data.</strong></h1><p>We are a data intelligence and technology company that helps businesses make smarter, faster and more competitive decisions through reliable data, analytics and scalable software solutions.</p></div>
      <div className="about-hero-visual about-photo-visual"><img src="/images/office-team.jpg" alt="Colleagues working together in a modern office"/></div>
    </section>
    <section className="about-intro about-redesign-intro">
      <div className="about-who"><span className="section-label">WHO WE ARE</span><h2>We make complex data easier to act on.</h2><p>DataNex Intelligence brings web data, analytics, and automation together so businesses can see what is changing and decide what to do next.</p><Link to="/solutions" className="text-link">Explore our solutions&nbsp; →</Link></div>
      <div className="about-principles">
        <article className="about-principle"><span>01</span><div><h3>Our mission</h3><p>Help businesses make smarter decisions with accurate, scalable, and useful data intelligence.</p></div><i aria-hidden="true">◎</i></article>
        <article className="about-principle"><span>02</span><div><h3>Our vision</h3><p>Build a trusted data intelligence ecosystem that empowers businesses across industries.</p></div><i aria-hidden="true">↗</i></article>
      </div>
    </section>
    <section className="about-story-redesign">
      <div className="about-story-heading"><span className="section-label">OUR STORY</span><h2>Good decisions start with a clearer view.</h2></div>
      <div className="about-story-content"><p>DataNex began with a simple belief: high-quality, timely data can create a real advantage for every business.</p><p>That focus on practical data collection and pricing intelligence grew into a broader ambition—to help teams bring scattered signals together, trust what they see, and move forward with confidence.</p><div className="story-pillars"><div><i>01</i><span><b>Collect</b><small>Bring useful signals together.</small></span></div><div><i>02</i><span><b>Understand</b><small>See what changed and why.</small></span></div><div><i>03</i><span><b>Act</b><small>Put insight to work.</small></span></div></div></div>
    </section>
    <section className="leadership-section">
      <div className="leadership-heading"><span className="section-label">OUR PEOPLE</span><h2>Meet the team behind DataNex.</h2><p>Three distinct perspectives, building toward one clear goal: better decisions through better data.</p></div>
      <div className="leader-grid">{leaders.map((leader) => <article className="leader-profile" key={leader.name}><div className={`leader-monogram tone-${leader.tone}`} aria-hidden="true"><span>{leader.initials}</span><i>DATANEX</i></div><div className="leader-profile-copy"><span className="leader-role">{leader.role}</span><h3>{leader.name}</h3><p>{leader.focus}</p></div><span className="leader-profile-mark" aria-hidden="true">↗</span></article>)}</div>
    </section>
    <section className="values-section"><div><span className="section-label">WHAT GUIDES US</span><h2>Our Values</h2><p>The principles that guide how we build solutions, work with clients, and grow as a company.</p></div>{[["▱","Data Integrity","Accurate, reliable and consistent data."],["ϟ","Customer Focus","Solving real business problems with impact."],["⌘","Innovation","Using technology to create better solutions."],["♧","Collaboration","A team-first, transparent culture."],["⛨","Trust & Compliance","Ethical, secure, and responsible data practices."]].map(x=><article className="value-card" key={x[1]}><i>{x[0]}</i><div><h3>{x[1]}</h3><p>{x[2]}</p></div></article>)}</section>
  </>;
}

function BengaluruLocationPhoto() {
  return <figure className="bengaluru-location-photo">
    <img src="/images/bengaluru-cityscape.jpg" alt="Bengaluru skyline with modern commercial buildings" loading="lazy"/>
    <div className="location-photo-shade"/>
    <figcaption><span>DATANEX INTELLIGENCE · INDIA</span><b>Bengaluru</b><small>Karnataka, India</small></figcaption>
    <a href="https://www.google.com/maps/search/?api=1&query=Bengaluru%2C%20Karnataka%2C%20India" target="_blank" rel="noreferrer">View Bengaluru on Google Maps <i>↗</i></a>
  </figure>;
}

function sendFormByEmail(event, subject) { event.preventDefault(); const data = [...new FormData(event.currentTarget).entries()]; const body = data.map(([label, value]) => `${label}: ${value}`).join("\n"); window.location.href = `mailto:contact@datanexintelligence.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; }

function Contact() { return <section className="contact-page"><div className="contact-copy"><span className="eyebrow">CONTACT US</span><h1>Let’s Turn Your Data<br/>into <strong>Intelligence.</strong></h1><p>Have a project, partnership, or custom data requirement? Our team is here to help you build the right data intelligence solution for your business.</p><div className="contact-benefits"><div><i>ϟ</i><span><b>Quick Response</b><small>(Within 24 Hours)</small></span></div><div><i>▱</i><span><b>Custom Solutions</b><small>(Tailored to Your Needs)</small></span></div><div><i>⛨</i><span><b>Enterprise-Grade</b><small>(Secure &amp; Scalable)</small></span></div></div><div className="contact-details"><div><b>✉ &nbsp; Email Us</b><span>contact@datanexintelligence.com</span><b>♧ &nbsp; Call Us</b><span>+91 88009 45678</span><b>⌖ &nbsp; Our Location</b><span>Bengaluru, Karnataka, India</span></div><BengaluruLocationPhoto/></div><div className="demo-callout"><div><b>▦ &nbsp; Book a Personalized Demo</b><p>See how DataNex can solve your data and analytics needs.</p></div><Button to="/book-a-demo">Book a Demo&nbsp; →</Button></div></div><form className="enquiry-form" onSubmit={e=>sendFormByEmail(e,"DataNex business enquiry")}><h2>➤ &nbsp; Send Us a Business Enquiry</h2><p>For general questions, partnerships, or custom project enquiries.</p><div className="form-grid"><label>Full Name <em>*</em><input name="Full name" required placeholder="Enter your name"/></label><label>Work Email <em>*</em><input name="Work email" required type="email" placeholder="Enter your work email"/></label><label>Company Name <em>*</em><input name="Company" required placeholder="Enter your company name"/></label><label>Phone Number<input name="Phone" placeholder="Enter your phone number"/></label></div><label>Enquiry Type <em>*</em><select name="Enquiry type" required defaultValue=""><option value="" disabled>Select an enquiry type</option><option>Data Collection</option><option>Price Monitoring</option><option>Analytics &amp; Dashboards</option><option>Partnership</option><option>Other</option></select></label><label>Your Message <em>*</em><textarea name="Message" required maxLength={500} placeholder="How can our team help?"/></label><button className="button button-primary submit-button">Send Enquiry&nbsp; →</button><p className="form-note">Your email app will open with the enquiry details ready to send.</p></form><Wave className="contact-wave"/></section>; }

function BookDemo() { return <section className="demo-page"><div className="demo-intro"><span className="eyebrow">PERSONALIZED PRODUCT WALKTHROUGH</span><h1>See DataNex<br/>in <strong>action.</strong></h1><p>Tell us what your team is working on. We’ll shape a focused walkthrough around your data, workflows, and questions.</p><div className="demo-promise"><i>30</i><span><b>Minutes, focused on you</b><small>Explore the workflows that matter to your team.</small></span></div><div className="demo-agenda"><span className="section-label">YOUR WALKTHROUGH</span>{[["01","Your goals & current workflow"],["02","A tailored platform tour"],["03","Questions and next steps"]].map(([n,t])=><div key={n}><i>{n}</i><b>{t}</b></div>)}</div><p className="demo-contact-link">Need something else? <Link to="/contact">Send a general enquiry →</Link></p></div><form className="demo-form" onSubmit={e=>sendFormByEmail(e,"Request a DataNex product demo")}><div className="demo-form-heading"><span>LET’S FIND THE RIGHT FIT</span><h2>Request your demo</h2><p>Share a few details so we can prepare a useful walkthrough.</p></div><div className="form-grid"><label>Full Name <em>*</em><input name="Full name" required autoComplete="name" placeholder="Your name"/></label><label>Work Email <em>*</em><input name="Work email" required type="email" autoComplete="email" placeholder="you@company.com"/></label><label>Company <em>*</em><input name="Company" required autoComplete="organization" placeholder="Company name"/></label><label>Your Role<input name="Role" placeholder="e.g. Data leader"/></label></div><label>Team Size<select name="Team size" defaultValue=""><option value="" disabled>Select team size</option><option>Just me</option><option>2–10</option><option>11–50</option><option>51–200</option><option>201+</option></select></label><label>What would you like to explore? <em>*</em><select name="Demo focus" required defaultValue=""><option value="" disabled>Choose a focus area</option><option>Market and pricing intelligence</option><option>Data quality and analytics</option><option>Data automation and integrations</option><option>AI data analyst</option><option>Something else</option></select></label><label>What should we prepare for? <textarea name="Goals" maxLength={500} placeholder="A data challenge, workflow, or question you want to cover"/></label><button className="button button-primary submit-button">Request My Walkthrough&nbsp; →</button><p className="form-note">Your email app will open with the demo request ready to send.</p></form></section>; }

function Industries() { return <section className="industries-section"><div className="industries-copy"><span className="eyebrow">INDUSTRIES WE SUPPORT</span><h2>Market context for the way <strong>you do business.</strong></h2><p>Every category has its own signals. DataNex helps teams focus on the products, competitors, and locations that matter to them.</p><Button to="/contact">Discuss your industry&nbsp; →</Button><div className="industry-list">{[["01","Retail & eCommerce","Assortment, price, and availability monitoring."],["02","Consumer brands","Promotion tracking and competitor context."],["03","Marketplaces","Catalog visibility across sellers and locations."]].map(([n,t,d])=><article key={n}><i>{n}</i><span><b>{t}</b><small>{d}</small></span><em>↗</em></article>)}</div></div><figure className="industry-visual"><img src="/images/retail-grocery.jpg" alt="Retail shelves representing the categories DataNex monitors" loading="lazy"/><figcaption><span>CONNECTED CATEGORY VIEW</span><b>From shelf-level signals<br/>to market-wide context.</b></figcaption></figure></section>; }

function Simple({ name }) {
  const pages = {
    Resources: {
      title: "Knowledge for",
      accent: "Better Decisions",
      copy: "Explore practical perspectives on market intelligence, product data, and analytics workflows.",
      photo: "/images/resources-data-insights.png",
      photoAlt: "A dark research workspace with an analytics dashboard and data charts",
      art: "resources",
      sectionCopy: "Guides and ideas for making better use of business data.",
    },
    Pricing: {
      title: "A plan shaped",
      accent: "Around Your Needs",
      copy: "Start with the data sources and coverage that matter to your team, then grow your scope over time.",
      photo: "/images/pricing-intelligence.png",
      photoAlt: "A laptop showing abstract retail pricing and market analytics",
      art: "pricing",
      sectionCopy: "Talk with our team to scope a solution around your products, markets, and update needs.",
    },
    Careers: {
      title: "Build what’s",
      accent: "Next in Data",
      copy: "Work with a team bringing data, analytics, and software together to solve practical business problems.",
      photo: "/images/careers-team.jpg",
      photoAlt: "Colleagues sharing ideas around a meeting table",
      sectionCopy: "Interested in working with DataNex? Get in touch and tell us about your experience.",
    },
  };
  const page = pages[name] ?? {
    title: `${name} for`, accent: "Modern Business",
    copy: "Explore DataNex capabilities for product intelligence, market visibility, and better business decisions.",
    photo: "/images/factory-operations.jpg", photoAlt: "DataNex industry operations", sectionCopy: "More details coming soon.",
  };
  return <><PageHero eyebrow={name} title={page.title} accent={page.accent} copy={page.copy} photo={page.photo} photoAlt={page.photoAlt} art={page.art || "wave"}><Button to={name === "Pricing" ? "/book-a-demo" : "/contact"}>{name === "Pricing" ? "Discuss Your Plan" : "Talk to Our Team"}</Button></PageHero><section className="content-section simple-section"><h2>{name}</h2><p>{page.sectionCopy}</p></section></>;
}
function Footer() { return <footer className="site-footer"><div><Logo/><p>Turning Web Data into Business Intelligence.</p></div><div><b>Explore</b><Link to="/services">Services</Link><Link to="/solutions">Solutions</Link><Link to="/about">About Us</Link></div><div><b>Company</b><Link to="/contact">Contact</Link><Link to="/careers">Careers</Link><Link to="/resources">Resources</Link></div><div><b>Get in touch</b><a href="mailto:contact@datanexintelligence.com">Business enquiries</a><span>Bengaluru, India</span></div><small>© {new Date().getFullYear()} DataNex Intelligence. All rights reserved.</small></footer>; }

function HomePage() {
  return <>
    <Home />
    <RevealSection id="market-story"><MarketStory /></RevealSection>
    <RevealSection id="services"><Services /></RevealSection>
    <RevealSection id="solutions"><Solutions /></RevealSection>
    <RevealSection id="products"><Products /></RevealSection>
    <RevealSection id="industries"><Industries /></RevealSection>
    <RevealSection id="resources"><Simple name="Resources" /></RevealSection>
    <RevealSection id="pricing"><Simple name="Pricing" /></RevealSection>
    <RevealSection id="careers"><Simple name="Careers" /></RevealSection>
  </>;
}

function App() {
  return <BrowserRouter>
    <ScrollToLocation />
    <Header />
    <main>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book-a-demo" element={<BookDemo />} />
        <Route path="/services" element={<Navigate to="/#services" replace />} />
        <Route path="/solutions" element={<Navigate to="/#solutions" replace />} />
        <Route path="/products" element={<Navigate to="/#products" replace />} />
        <Route path="/industries" element={<Navigate to="/#industries" replace />} />
        <Route path="/resources" element={<Navigate to="/#resources" replace />} />
        <Route path="/pricing" element={<Navigate to="/#pricing" replace />} />
        <Route path="/careers" element={<Navigate to="/#careers" replace />} />
      </Routes>
    </main>
    <Footer />
  </BrowserRouter>;
}

const root = window.__DATANEX_ROOT__ ?? createRoot(document.getElementById("root"));
window.__DATANEX_ROOT__ = root;
root.render(<App/>);


