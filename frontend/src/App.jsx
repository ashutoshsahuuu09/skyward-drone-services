import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Compass,
  MapPin,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api").replace(/\/$/, "");

const sampleServices = [
  {
    id: "aerial-photography",
    title: "Aerial photography",
    category: "CREATIVE",
    description: "A fresh perspective for places, people, and big ideas.",
    priceFrom: 249,
    duration: "From 2 hours",
    iconKey: "camera",
    featured: true,
  },
  {
    id: "land-survey",
    title: "Land & site survey",
    category: "MAPPING",
    description: "Detailed aerial mapping for planning your next move.",
    priceFrom: 390,
    duration: "From half a day",
    iconKey: "map",
    featured: false,
  },
  {
    id: "property-inspection",
    title: "Property inspection",
    category: "INSPECTION",
    description: "See roofs and structures up close, without the climb.",
    priceFrom: 180,
    duration: "From 90 minutes",
    iconKey: "home",
    featured: false,
  },
];

const serviceIcons = {
  camera: "◉",
  map: "⌖",
  home: "⌂",
};

function App() {
  const [services, setServices] = useState(sampleServices);
  const [demoMode, setDemoMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/services`)
      .then((response) => {
        if (!response.ok) throw new Error("Could not load services");
        return response.json();
      })
      .then((data) => {
        if (active && Array.isArray(data)) {
          setServices(data);
          setDemoMode(false);
        }
      })
      .catch(() => {
        if (active) setDemoMode(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const openBooking = (service = null) => {
    setSelectedService(service || {});
    setMobileMenuOpen(false);
  };

  const saveBooking = async (form) => {
    const booking = {
      ...form,
      serviceId: form.serviceId,
      scheduledDate: form.scheduledDate,
    };

    if (demoMode) {
      const saved = JSON.parse(localStorage.getItem("skyward-demo-bookings") || "[]");
      localStorage.setItem(
        "skyward-demo-bookings",
        JSON.stringify([{ ...booking, id: crypto.randomUUID(), status: "REQUESTED" }, ...saved]),
      );
      setSelectedService(null);
      setToast("Demo request saved on this device. Connect the API to submit a real booking.");
      return;
    }

    const response = await fetch(`${API_BASE}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(booking),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(result.message || "We couldn't submit your request. Please try again.");
    }
    setSelectedService(null);
    setToast("Request received. A Skyward coordinator will be in touch.");
  };

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Skyward home">
          <span className="brand-mark"><Compass size={21} strokeWidth={2.2} /></span>
          <span>skyward<span className="brand-period">.</span></span>
        </a>
        <button
          className="mobile-menu-toggle"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={mobileMenuOpen ? "main-nav is-open" : "main-nav"}>
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>Explore services</a>
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How it works</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>Our promise</a>
          <button className="button button-dark nav-cta" onClick={() => openBooking()}>
            Book a service <ArrowUpRight size={16} />
          </button>
        </nav>
      </header>

      <main>
        {demoMode && (
          <div className="demo-notice" role="status">
            <span className="demo-dot" /> Preview mode — showing sample services. Bookings stay in this browser until the API is connected.
          </div>
        )}

        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> A NEW POINT OF VIEW</div>
            <h1>Big picture.<br /><span>Better perspective.</span></h1>
            <p className="hero-lede">Book trusted drone professionals for the moments, places, and projects that deserve a closer look.</p>
            <div className="hero-actions">
              <button className="button button-green" onClick={() => openBooking()}>
                Find your flight <ArrowRight size={17} />
              </button>
              <a className="text-link" href="#services">Explore services <ArrowDown size={15} /></a>
            </div>
            <div className="hero-trust">
              <div className="avatar-stack" aria-hidden="true">
                <span>J</span><span>M</span><span>A</span><span className="avatar-plus">+</span>
              </div>
              <div><strong>Good people. Great pilots.</strong><small>Vetted professionals, ready to fly.</small></div>
            </div>
          </div>

          <div className="hero-art" aria-label="Illustration of a drone flying over a landscape">
            <div className="art-sun" />
            <div className="art-label"><span className="live-dot" /> YOUR NEXT VIEW, UP THERE</div>
            <svg className="drone-illustration" viewBox="0 0 640 430" role="img" aria-hidden="true">
              <defs>
                <linearGradient id="body" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#f8faf2" />
                  <stop offset="1" stopColor="#d7ddc9" />
                </linearGradient>
                <linearGradient id="hill" x1="0" x2="1">
                  <stop offset="0" stopColor="#91a77e" />
                  <stop offset="1" stopColor="#4d6c59" />
                </linearGradient>
              </defs>
              <path d="M0 316C96 265 160 299 240 258c83-42 151 14 223-9 72-22 115-10 177 15v166H0z" fill="#cad2ba" />
              <path d="M0 350c94-42 165-15 247-47 107-42 165 17 251-7 58-17 101-5 142 6v128H0z" fill="url(#hill)" />
              <path d="M37 430c113-83 187-75 268-89 95-16 171-9 335-60v149z" fill="#344c43" opacity=".58" />
              <path d="M355 290c36-57 71-80 126-107" fill="none" stroke="#edf0df" strokeWidth="2" strokeDasharray="5 8" opacity=".8" />
              <circle cx="482" cy="169" r="4" fill="#e1ed83" />
              <g transform="translate(152 81) rotate(-8 165 90)">
                <path d="M91 82 30 43M226 81l60-40M105 102l-62 47M215 101l63 48" stroke="#465b50" strokeWidth="9" strokeLinecap="round" />
                <path d="M25 42h-31M291 41h31M38 151H7M284 151h31" stroke="#465b50" strokeWidth="5" strokeLinecap="round" />
                <path d="M-13 30c-10 6-10 19 0 25M-23 23c-18 12-18 31 0 43M300 29c10 6 10 19 0 25M310 22c18 12 18 31 0 43M20 139c-10 6-10 19 0 25M10 132c-18 12-18 31 0 43M302 139c10 6 10 19 0 25M312 132c18 12 18 31 0 43" fill="none" stroke="#718474" strokeWidth="3" strokeLinecap="round" />
                <path d="M100 78 216 76l25 24-22 24-118-1-24-22z" fill="url(#body)" stroke="#81907d" strokeWidth="2" />
                <path d="M145 121 171 122l9 23-45-1z" fill="#e5eadc" stroke="#81907d" strokeWidth="2" />
                <rect x="151" y="142" width="17" height="21" rx="5" fill="#dce49d" stroke="#829174" strokeWidth="2" />
                <circle cx="158" cy="107" r="5" fill="#b3c273" />
                <path d="M129 93h30" stroke="#aab4a1" strokeWidth="2" />
              </g>
            </svg>
            <div className="art-coordinate"><MapPin size={13} /> 37°46'49.3"N&nbsp; 122°25'09.7"W</div>
            <div className="art-card">
              <div className="art-card-icon"><ShieldCheck size={18} /></div>
              <div><strong>Flight-ready pros</strong><small>Vetted. Insured. Local.</small></div>
              <CheckCircle2 className="art-card-check" size={18} />
            </div>
            <span className="art-orbit orbit-one" /><span className="art-orbit orbit-two" />
          </div>
          <div className="hero-bottom-note"><span>01 / 03</span><span className="note-rule" /><span>THE SKY ISN'T THE LIMIT</span></div>
        </section>

        <section className="proof-strip" aria-label="Skyward service highlights">
          <div><strong>01</strong><span>Find a service<br />that fits your brief</span></div>
          <div><strong>02</strong><span>Book a vetted<br />local professional</span></div>
          <div><strong>03</strong><span>Get a clear view<br />of what comes next</span></div>
          <div className="proof-tag"><ShieldCheck size={17} /> SAFETY COMES STANDARD</div>
        </section>

        <section className="services-section section-wrap" id="services">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> THE RIGHT FLIGHT FOR THE JOB</div>
              <h2>See what’s possible<span className="green-period">.</span></h2>
            </div>
            <p>From a new angle on your property to the detail behind your next big decision, there’s a pro for that.</p>
          </div>
          {demoMode && <p className="data-caption">SAMPLE SERVICES · CONNECT THE API FOR LIVE LISTINGS</p>}
          <div className="service-grid">
            {services.map((service, index) => (
              <article className={`service-card service-card-${index + 1}`} key={service.id}>
                <div className="service-card-top">
                  <span className="service-icon">{serviceIcons[service.iconKey] || "✳"}</span>
                  <span className="service-category">{service.category}</span>
                  <ArrowUpRight className="service-arrow" size={19} />
                </div>
                <div className="service-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <div className="service-card-bottom">
                  <div><span className="price-label">STARTING AT</span><strong>${Number(service.priceFrom).toLocaleString()}</strong></div>
                  <span className="service-duration"><Clock3 size={14} /> {service.duration}</span>
                </div>
                <button className="card-hit-area" onClick={() => openBooking(service)} aria-label={`Book ${service.title}`} />
              </article>
            ))}
          </div>
          {!loading && services.length === 0 && (
            <div className="empty-services">No services are listed right now. Please check back soon.</div>
          )}
        </section>

        <section className="how-section" id="how-it-works">
          <div className="how-inner section-wrap">
            <div className="how-copy">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> SIMPLE BY DESIGN</div>
              <h2>From “what if?”<br />to <span>“there it is.”</span></h2>
              <p>Getting a new perspective shouldn’t be complicated. Tell us what you need; we’ll help connect you to the right pilot.</p>
              <button className="button button-green" onClick={() => openBooking()}>
                Start a booking <ArrowRight size={17} />
              </button>
            </div>
            <div className="steps">
              <div className="step"><span className="step-number">01</span><div><h3>Tell us the big picture</h3><p>Choose a service and share the location, timing, and details of your project.</p></div><ChevronDown size={17} /></div>
              <div className="step"><span className="step-number">02</span><div><h3>Meet your local pro</h3><p>We’ll follow up to confirm the brief, availability, and any site requirements.</p></div><ChevronDown size={17} /></div>
              <div className="step"><span className="step-number">03</span><div><h3>Make your next move</h3><p>Your provider handles the flight and shares the agreed deliverables with you.</p></div><Check size={18} /></div>
            </div>
          </div>
        </section>

        <section className="promise-section section-wrap" id="about">
          <div className="promise-symbol"><ShieldCheck size={28} /></div>
          <div className="promise-copy"><div className="eyebrow"><span className="eyebrow-line" /> GROUNDED IN GOOD PRACTICE</div><h2>Good work starts<br />with a safe flight.</h2></div>
          <p>We believe the best aerial work is thoughtful, responsible, and right for the place it happens. Providers are expected to follow local rules, respect privacy, and plan every job carefully.</p>
          <button className="text-link dark-link" onClick={() => setToast("Our provider standards are coming soon.")}>Our provider standards <ArrowRight size={16} /></button>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#"><span className="brand-mark"><Compass size={20} /></span><span>skyward<span className="brand-period">.</span></span></a>
        <span>See the bigger picture.</span>
        <span>© {new Date().getFullYear()} Skyward. Fly thoughtfully.</span>
      </footer>

      {selectedService !== null && (
        <BookingModal
          services={services}
          initialService={selectedService}
          onClose={() => setSelectedService(null)}
          onSubmit={saveBooking}
        />
      )}
      {toast && <div className="toast" role="status"><CheckCircle2 size={18} />{toast}</div>}
    </>
  );
}

function BookingModal({ services, initialService, onClose, onSubmit }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    serviceId: initialService?.id || services[0]?.id || "",
    clientName: "",
    email: "",
    location: "",
    scheduledDate: "",
    details: "",
  });
  const localToday = new Date(Date.now() - new Date().getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);

  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError("");
  };

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await onSubmit(form);
    } catch (submissionError) {
      setError(submissionError.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button className="modal-close" aria-label="Close booking form" onClick={onClose}><X size={20} /></button>
        <div className="eyebrow"><span className="eyebrow-line" /> LET’S GET YOU A NEW VIEW</div>
        <h2 id="booking-title">Tell us what you have in mind<span className="green-period">.</span></h2>
        <p className="modal-intro">Share a few details and our team will follow up to plan your flight.</p>
        <form onSubmit={submit}>
          <label>Service
            <select name="serviceId" value={form.serviceId} onChange={update} required>
              {services.map((service) => <option value={service.id} key={service.id}>{service.title}</option>)}
            </select>
          </label>
          <div className="form-row">
            <label>Your name<input name="clientName" value={form.clientName} onChange={update} placeholder="Alex Morgan" autoComplete="name" required maxLength={100} /></label>
            <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="alex@example.com" autoComplete="email" required maxLength={254} /></label>
          </div>
          <div className="form-row">
            <label>Project location<input name="location" value={form.location} onChange={update} placeholder="City, region, or address" required maxLength={250} /></label>
            <label>Preferred date<input name="scheduledDate" type="date" value={form.scheduledDate} onChange={update} min={localToday} required /></label>
          </div>
          <label>What are you looking to do?<textarea name="details" value={form.details} onChange={update} placeholder="A little about your project, timing, and what you need..." rows="3" maxLength={2000} /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-green submit-button" type="submit" disabled={submitting || services.length === 0}>
            {submitting ? "Sending request..." : "Request a booking"} <ArrowRight size={17} />
          </button>
          <p className="form-footnote"><ShieldCheck size={14} /> Your project details are only shared with the team handling your request.</p>
        </form>
      </section>
    </div>
  );
}

export default App;
