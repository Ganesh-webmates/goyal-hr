"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EffectCoverflow, A11y, Autoplay, Keyboard, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import Image from "next/image";
import logo from '@/public/images/logo.png';
import dropdownArrow from '@/public/images/icon/dropdown-arrow.png';
import businesses from '@/public/images/businesses01.jpg';
import businesses01 from '@/public/images/businesses01.jpg';
import businesses02 from '@/public/images/businesses01.jpg';
import Link from "next/link";

const services = [
  {
    tag: "RECRUITMENT",
    title: "IT Recruitment",
    image: businesses02,
    text: "Developers, testers, cloud, data and support engineers, technically screened before they reach you."
  },
  {
    tag: "RECRUITMENT",
    title: "Non-IT Recruitment",
    image: businesses01,
    text: "Sales, finance, operations, admin and customer-service roles, filled with people ready from day one."
  },
  {
    tag: "STAFFING",
    title: "IT Contract Staffing",
    image: businesses02,
    text: "Contract and project-based IT talent, onsite or offsite. We handle payroll and paperwork."
  },
  {
    tag: "FLEXIBLE",
    title: "Pay-as-you-go HR",
    image: businesses01,
    text: "Dedicated HR staff for ongoing hiring, billed monthly after the work is done. Scale any month."
  },
];

const steps = [
  ["▤", "Understand your needs", "We map the role, skills, salary range and timeline with you."],
  ["⌕", "Search for talent", "Job portals, social media, referrals and our own talent database."],
  ["▽", "Screen & shortlist", "Every profile checked for skills and fit before it reaches you."],
  ["▦", "Interview coordination", "Interviews scheduled around your calendar, with follow-ups."],
  ["♧", "Offer & onboarding", "Offer, documents and joining date handled end to end."],
  ["◌", "Feedback & improvement", "Feedback from you and the new hire makes every next search sharper."],
];

const testimonials = [
  ["RM", "Rohan Mehta", "HR Head, Fintech Startup"],
  ["PN", "Priya Nair", "Talent Lead, IT Services Firm"],
  ["AJ", "Amit Joshi", "Founder, Retail Business"],
  ["SK", "Sneha Kulkarni", "Operations Manager"],
  ["AS", "Aarav Shah", "Business Director"],
  ["NK", "Neha Kapoor", "HR Manager"],
];

const heroPhotos = [
  {
    id: 1,
    src: "/images/swiper-img01.jpg",
    alt: "Professional team",
  },
  {
    id: 2,
    src: "/images/swiper-img02.jpg",
    alt: "Professional meeting",
  },
  {
    id: 3,
    src: "/images/swiper-img03.jpg",
    alt: "Office collaboration",
  },
  {
    id: 4,
    src: "/images/swiper-img01.jpg",
    alt: "Technology team",
  },
  {
    id: 5,
    src: "/images/swiper-img02.jpg",
    alt: "Team discussion",
  },
  {
    id: 6,
    src: "/images/swiper-img03.jpg",
    alt: "Professional teamwork",
  },
];



const articles = [
  {
    id: 1,
    image: "/images/swiper-img01.jpg",
    title: "5 signs it’s time to outsource your hiring",
    copy: "Roles staying open for weeks? Here’s how to tell when an outside recruiter will save you time and money."
  },
  {
    id: 2,
    image: "/images/swiper-img02.jpg",
    title: "Contract staff or full-time hire: which fits your project?",
    copy: "A plain look at cost, speed and flexibility to help you pick the right model for your next IT project."
  },
  {
    id: 3,
    image: "/images/swiper-img03.jpg",
    title: "How a monthly HR plan keeps hiring costs in control",
    copy: "Why growing companies are moving from per-hire fees to a fixed monthly model, and what to look for."
  },
  {
    id: 4,
    image: "/images/swiper-img03.jpg",
    title: "How a monthly HR plan keeps hiring costs in control",
    copy: "Why growing companies are moving from per-hire fees to a fixed monthly model, and what to look for."
  }
];


function Badge({ children }: { children: React.ReactNode }) { return <span className="badge"><b>✦</b> {children}</span>; }
function Star() { return <span className="star">✦</span>; }

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reducedMotion;
}

function ActionButton({ href, children, variant = "primary", className = "", onClick }: { href: string; children: React.ReactNode; variant?: "primary" | "dark" | "white"; className?: string; onClick?: () => void }) {
  return <Link className={`button ${variant === "dark" ? "button-dark" : variant === "white" ? "button-white" : ""} ${className}`.trim()} href={href} onClick={onClick}>{children}</Link>;
}

function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return <nav className="breadcrumb" aria-label="Breadcrumb"><ol>{items.map((item, index) => <li key={item.label}>{index > 0 && <span aria-hidden="true">/</span>}{item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</li>)}</ol></nav>;
}

function SiteHeader({ activeSection, scrolled }: { activeSection: string; scrolled: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesTrigger = useRef<HTMLButtonElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (mobileOpen) {
          setMobileOpen(false);
          setServicesOpen(false);
          mobileTrigger.current?.focus();
        } else if (servicesOpen) {
          setServicesOpen(false);
          servicesTrigger.current?.focus();
        }
      }
      if (event.key === "Tab" && mobileOpen && navRef.current) {
        const focusable = Array.from(navRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).filter((item) => item.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, servicesOpen]);

  const closeMenus = () => { setMobileOpen(false); setServicesOpen(false); };
  const active = (id: string) => activeSection === id ? { "aria-current": "location" as const } : {};

  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
    <nav className="nav container" aria-label="Main navigation" ref={navRef}>
      <Link className="logo" href="#home" onClick={closeMenus} aria-label="Goyal Infotech home">
        <Image className="logo-image" src={logo} alt="Goyal Infotech logo" />
      </Link>
      <div className="nav-links">
        <Link href="#home" className="nav-link" onClick={closeMenus} {...active("home")}>Home</Link>
        <Link href="#about" className="nav-link" onClick={closeMenus} {...active("about")}>About us</Link>
        <div className="nav-dropdown">
          <button className="nav-dropdown-trigger nav-link" type="button" ref={servicesTrigger} aria-expanded={servicesOpen} aria-controls="services-menu" onClick={() => setServicesOpen((open) => !open)} onKeyDown={(event) => { if (event.key === "ArrowDown") { event.preventDefault(); setServicesOpen(true); requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>("#services-menu a")?.focus()); } }} {...active("services")}>Services <span aria-hidden="true"><Image className="dropdown-icon" src={dropdownArrow} alt="Dropdown Arrow" /></span></button>
          {servicesOpen && <div className="services-menu" id="services-menu" aria-label="Services"><Link href="#services" onClick={closeMenus}>IT Recruitment</Link><Link href="#services" onClick={closeMenus}>Non-IT Recruitment</Link><Link href="#services" onClick={closeMenus}>IT Contract Staffing</Link><Link href="#services" onClick={closeMenus}>Pay-as-you-go HR</Link></div>}
        </div>
        <Link href="#contact" className="nav-link" onClick={closeMenus} {...active("contact")}>Contact</Link>
      </div>
      <ActionButton className="header-cta" href="#contact">Hire Talent</ActionButton>
      <button ref={mobileTrigger} className="mobile-toggle" type="button" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen} aria-controls="mobile-menu" onClick={() => setMobileOpen((open) => !open)}><span /><span /></button>
      <div className={`mobile-menu ${mobileOpen ? "is-open" : ""}`} id="mobile-menu" aria-hidden={!mobileOpen}>
        <Link href="#home" className="nav-link" onClick={closeMenus} {...active("home")}>Home</Link>
        <Link href="#about" className="nav-link" onClick={closeMenus} {...active("about")}>About us</Link>
        <button type="button" className="mobile-services-trigger" aria-expanded={servicesOpen} aria-controls="mobile-services-menu" onClick={() => setServicesOpen((open) => !open)}>Services <span aria-hidden="true"><Image className="logo-image" src={dropdownArrow} alt="Dropdown Arrow" /></span></button>
        {servicesOpen && <div className="mobile-services" id="mobile-services-menu"><Link href="#services" className="nav-link" onClick={closeMenus}>IT Recruitment</Link><Link href="#services" className="nav-link" onClick={closeMenus}>Non-IT Recruitment</Link><Link href="#services" className="nav-link" onClick={closeMenus}>IT Contract Staffing</Link><Link href="#services" className="nav-link" onClick={closeMenus}>Pay-as-you-go HR</Link></div>}
        <Link href="#contact" className="nav-link" onClick={closeMenus} {...active("contact")}>Contact</Link>
        <ActionButton href="#contact" onClick={closeMenus}>Hire Talent</ActionButton>
      </div>
    </nav>
  </header>;
}

function TestimonialCarousel() {
  const reducedMotion = usePrefersReducedMotion();
  // const previousButton = useRef<HTMLButtonElement>(null);
  // const nextButton = useRef<HTMLButtonElement>(null);
  // const pagination = useRef<HTMLDivElement>(null);

  return <div className="testimonial-carousel reveal">
    <div className="testimonial-controls" aria-label="Testimonial carousel controls">
      {/* <button ref={previousButton} className="testimonial-arrow" type="button" aria-label="Previous testimonials">←</button> */}
      {/* <div ref={pagination} className="testimonial-pagination" /> */}
      {/* <button ref={nextButton} className="testimonial-arrow" type="button" aria-label="Next testimonials">→</button> */}
    </div>
    
<Swiper
  className="testimonial-swiper"
  modules={[Autoplay, Keyboard, Navigation, Pagination]}
  slidesPerView={1}
  slidesPerGroup={1}
  spaceBetween={16}
  speed={550}
  loop={true}
  loopAdditionalSlides={1}
  autoplay={
    reducedMotion
      ? false
      : {
          delay: 3500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }
  }
  keyboard={{
    enabled: true,
    onlyInViewport: true,
  }}
  breakpoints={{
    640: {
      slidesPerView: 2,
      slidesPerGroup: 1,
    },
    1280: {
      slidesPerView: 2,
      slidesPerGroup: 1,
    },
    1366: {
      slidesPerView: 4,
      slidesPerGroup: 1,
    },
  }}
>
  {testimonials.map(([initials, name, role]) => (
    <SwiperSlide key={name}>
      <article className="quote-card">
        <span className="avatar">{initials}</span>
        <span className="sample">SAMPLE</span>
        <b className="quote-mark">“</b>

        <p>
          Goyal Infotech made hiring simple for us.
          Every profile they shared was already screened,
          so we only met candidates worth our time.
          The whole process was smooth, quick and well managed.
        </p>

        <strong>{name}</strong>
        <small>{role}</small>
        <i>{name}</i>
      </article>
    </SwiperSlide>
  ))}
</Swiper>

  </div>;
}


function HeroCarousel() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="hero-gallery">
      <Swiper
        className="hero-image-slider"
        modules={[EffectCoverflow, A11y, Autoplay]}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={2.5}
        slidesPerGroup={1}
        spaceBetween={-50}
        loop={true}
        speed={850}
        coverflowEffect={{
          rotate: 25,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        autoplay={
          reducedMotion
            ? false
            : {
                delay: 2600,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
        }
        breakpoints={{
          0: {
            slidesPerView: 1,
            slidesPerGroup: 1,
            spaceBetween: 0,
          },
          768: {
            slidesPerView: 2.5,
            slidesPerGroup: 1,
            spaceBetween: 0,
          },
        }}
        a11y={{
          containerMessage: "Featured people and teams",
          itemRoleDescriptionMessage: "photo",
        }}
      >
        {heroPhotos.map((item) => (
          <SwiperSlide
            className="hero-image-slide"
            key={item.id}
          >
            <div className="hero-photo hero-carousel-photo">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 700px) 100vw, 33vw"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}


export default function Home() {
  const page = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [openFooterColumn, setOpenFooterColumn] = useState<number | null>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    const ctx = gsap.context(() => {
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-copy > *", { y: 28, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.15 });
        gsap.from(".hero-photo", { y: 70, opacity: 0, rotate: 0, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.55 });
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => gsap.from(el, { y: 38, opacity: 0, duration: 0.85, ease: "power2.out", clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 86%", once: true } }));
        gsap.utils.toArray<HTMLImageElement>(".service-card img, .article-card img").forEach((img) => {
          gsap.from(img, {
            autoAlpha: 0,
            clipPath: "inset(7% 0 0)",
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: { trigger: img, start: "top 90%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>(".float-card").forEach((el, i) => gsap.to(el, { y: i % 2 ? -11 : 10, duration: 2.5 + i * 0.2, yoyo: true, repeat: -1, ease: "sine.inOut" }));
        const aboutTimeline = gsap.timeline({
          scrollTrigger: { trigger: ".about", start: "top 76%", once: true },
        });
        aboutTimeline
          .from(".about .section-intro > *", { y: 24, opacity: 0, duration: 0.75, stagger: 0.12, ease: "power3.out" })
          .from(".about-image-card", { scale: 0.96, opacity: 0, duration: 0.85, stagger: 0.15, ease: "power3.out" }, "-=0.25");
        const metricsTimeline = gsap.timeline({
          scrollTrigger: { trigger: ".metrics", start: "top 86%", once: true },
        });
        metricsTimeline
          .from(".metrics .metric strong, .metrics .metric > span", { y: 18, opacity: 0, duration: 0.65, stagger: 0.12, ease: "power3.out" })
          .from(".metrics .metric-value", { textContent: 0, duration: 1.6, snap: { textContent: 1 }, ease: "power1.out" }, "-=0.25");
      });
    }, page);
    return () => {
      ctx.revert();
      motion.revert();
    };
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 24);
      const ids = ["home", "about", "services", "contact"];
      const current = ids.reduce((last, id) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= 150 ? id : last;
      }, "home");
      setActiveSection(current);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return <main ref={page}>
    <SiteHeader activeSection={activeSection} scrolled={scrolled} />
    <section className="hero-frame" id="home">
      <div className="hero-bg" />
        <div className="container">
          <div className="hero-copy">
            <Badge>FROM REQUIREMENT TO JOINING</Badge>
            <h1>Hire Smarter and <i>Grow</i> with<br className="desktop" /> the Right People</h1>
            <p>We find, screen and onboard the talent your business needs, so your team<br className="desktop" /> grows without the hiring headache.</p>
            <div className="hero-actions"><ActionButton href="#contact">Get Started</ActionButton><ActionButton href="#about" variant="dark">Explore More</ActionButton></div>
          </div>
      </div>
      <HeroCarousel />
    </section>

    <section className="about section" id="about">
        <div className="section-intro">
        <span className="testimonial-badge"><b>✦</b> Businesses</span>
        <h2>We help businesses of every size build strong teams, by matching them with people who fit the role, the culture and the budget.</h2>
      </div>
      <div className="about-collage">
        <div className="dot-globe" />
          <div className="float-card about-image-card about-small one">
            <div className="about-image-frame">
              <Image className="about-card-image" src={businesses} alt="Businesses" />
            </div>
          </div>
          <div className="float-card about-image-card about-main">
            <div className="about-image-frame">
              <Image className="about-card-image" src={businesses01} alt="A team discussing their next hire" />
            </div>
          </div>
          <div className="float-card about-image-card about-small two">
            <div className="about-image-frame">
              <Image className="about-card-image" src={businesses02} alt="Colleagues meeting in an office" />
            </div>
          </div>
        </div>
      <div className="metrics">
        <div className="metric"><strong><span className="metric-value">98</span> +</strong><span>Successful<br />placements</span></div>
        <div className="metric"><strong><span className="metric-value">98</span> +</strong><span>Client companies<br />served</span></div>
        <div className="metric"><strong><span className="metric-value">98</span> +</strong><span>Days to a ready<br />shortlist</span></div>
      </div>
    </section>

    <section className="why panel-sky section" id="why">
      <div className="why-contener">
          <div className="section-intro reveal"><Badge>WHY CHOOSE US</Badge><h2>Make hiring easy, <i>simplify</i> your HR</h2><p>No long contracts, no hidden charges and no pile of irrelevant CVs.<br />Just a team that delivers.</p></div>
          <div className="benefits">{[["◎", "One fixed monthly fee", "Unlimited hiring requirements under one predictable monthly bill. No cost surprises."], ["◉", "Focused on your ROI", "We measure success by quality of hire and time saved, not by how many resumes we send."], ["▥", "Plans for every size", "From a ten-person startup to a large enterprise, your hiring plan is built around your team."], ["♧", "A dedicated team", "Your own HR executive and account manager, reachable whenever an urgent need comes up."]].map(([icon, title, copy]) => <article className="benefit reveal" key={title}><span className="icon">{icon}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
          <Link className="button reveal" href="#contact">Get Started</Link>
      </div>
      
    </section>

    <section className="services section" id="services">
      <div className="why-contener">
        <div className="section-intro reveal"><span className="testimonial-badge"><b>✦</b> Hiring Services</span>
        <h2>Hiring services that <i>strengthen</i><br /> your business</h2>
        <p>One permanent hire or a full contract team for a new project, we have<br className="desktop" /> a model that fits.</p>
        <ActionButton href="#contact">Learn More</ActionButton>
        </div>
        <div className="service-grid">{services.map((item) => <article className="service-card reveal" key={item.title}><small>{item.tag}</small><h3>{item.title}</h3><Image src={item.image} alt={item.title} /><p>{item.text}</p></article>)}</div>
      </div>
    </section>

    <section className="process panel-dark section">
      <div className="why-contener">
        <div className="section-intro reveal"><span className="testimonial-badge"><b>✦</b> Hiring Proces</span>
        <h2>A simple hiring process, step<br /> by <i>step</i></h2>
        <p>Six clear stages, so you always know where your hiring stands.</p>
        </div>
        <div className="process-grid">{steps.map(([icon, title, copy], i) => <article className="step reveal" key={title}><div className="step-head"><span className="icon">{icon}</span><small>STEP 0{i + 1}</small></div><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div>
    </section>

    <section className="testimonials section">
      <div className="why-contener">
        <div className="section-intro reveal"><span className="testimonial-badge"><b>✦</b> Testimonials</span>
        <h2>What our <i>clients</i> are saying</h2>
        <p>Businesses that trust us with their hiring.</p>
        </div>
        <TestimonialCarousel />
      </div>
    </section>

  <section className="insights section">
    <div className="why-contener">
      <div className="section-intro reveal">
        <Badge>BLOG AND ARTICLES</Badge>
        <h2>Discover the latest <i>insights</i></h2>
        <p>Practical hiring tips for founders, managers and HR teams.</p>
      </div>
      <div className="article-grid">
        {articles.map((item) => (
          <article className="article-card reveal" key={item.id}>
            <Image
              src={item.image}
              alt={item.title}
              width={800}
              height={500}
            />

            <h3>{item.title}</h3>
            <p>{item.copy}</p>

            <Link className="button" href="#contact">
              Read more
            </Link>
          </article>
        ))}
      </div>
    </div>
  </section>


    
<section className="section contact-section" id="contact">
  <div className="why-contener">
    <div className="contact">

      {/* Left Contact Information */}
      <div className="contact-info reveal">
        <Badge>✦ CONTACT US</Badge>

        <h2>
          Let’s talk about your <i>hiring</i>
        </h2>

        <p>
          Share your requirement and we’ll get back within one
          working day.
        </p>

        <div className="contact-details">
          <div>
            <strong>Office</strong>
            <p>[Office address], Mumbai, Maharashtra</p>
          </div>

          <div>
            <strong>Phone</strong>
            <p>+91 XXXXXX XXXXX</p>
          </div>

          <div>
            <strong>Email</strong>
            <p>info@yourdomain.com · hello@yourdomain.com</p>
          </div>

          <div>
            <strong>Looking for a job?</strong>
            <p>Send your CV to careers@yourdomain.com</p>
          </div>
        </div>
      </div>

      {/* Right Contact Form */}
      <form className="contact-form reveal" id="enquiry" action="#contact">

        <div className="form-row">
          <label>
            Full name
            <input type="text" placeholder="Your name" autoComplete="name" required />
          </label>

          <label>
            Email
            <input type="email" placeholder="you@company.com" autoComplete="email" required />
          </label>
        </div>

        <div className="form-row">
          <label>
            Contact number
            <input type="tel" placeholder="+91" autoComplete="tel" required />
          </label>

          <label>
            Subject
            <input type="text" placeholder="e.g. Hiring 3 developers" />
          </label>
        </div>

        <label>
          Message
          <textarea placeholder="Roles, team size and timeline" rows={5} required />
        </label>

        <button className="button contact-submit" type="submit">
          Send Enquiry
        </button>

      </form>

    </div>
  </div>
</section>


    <section className="cta panel-cta section"><div className="cta-content reveal"><Badge>JOIN US</Badge><h2>Build your dream team with<br /><i>Goyal Infotech</i></h2><p>Tell us who you need. We’ll take care of the search, screening and<br className="desktop" /> joining.</p><ActionButton href="#contact" variant="white">Get Started</ActionButton></div></section>


    <footer className="site-footer">
      <div className="footer-container reveal">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link href="http://localhost:3000/" className="footer-logo">
              <Image src={logo} alt="Goyal Infotech logo" />
            </Link>
          <div className="newsletter">
            <label htmlFor="newsletter-email">
              Subscribe to our newsletter
            </label>

            <form onSubmit={(e) => e.preventDefault()}>
              <div>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Enter your email"
                  required
                />
                <button type="submit">Subscribe</button>
              </div>
            </form>
          </div>
          </div>

          <div className="footer-columns">
            <div className={`footer-col${openFooterColumn === 0 ? " is-open" : ""}`}>
              <h3 className="footer-col-heading">Quick Click</h3>
              <button
                className="footer-col-toggle"
                type="button"
                aria-expanded={openFooterColumn === 0}
                aria-controls="footer-links-quick-click"
                onClick={() => setOpenFooterColumn(openFooterColumn === 0 ? null : 0)}
              >
                Quick Click
              </button>
              <ul id="footer-links-quick-click">
                <li>
                  <Link href="http://localhost:3000/#about">About us</Link>
                </li>
                <li>
                  <Link href="http://localhost:3000/#process">Our process</Link>
                </li>
                <li>
                  <Link href="http://localhost:3000/#careers">Careers</Link>
                </li>
                <li>
                  <Link href="http://localhost:3000/#contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div className={`footer-col${openFooterColumn === 1 ? " is-open" : ""}`}>
              <h3 className="footer-col-heading">Services</h3>
              <button
                className="footer-col-toggle"
                type="button"
                aria-expanded={openFooterColumn === 1}
                aria-controls="footer-links-services"
                onClick={() => setOpenFooterColumn(openFooterColumn === 1 ? null : 1)}
              >
                Services
              </button>
              <ul id="footer-links-services">
                <li>
                  <Link href="http://localhost:3000/#services">IT Recruitment</Link>
                </li>
                <li>
                  <Link href="http://localhost:3000/#services">Non-IT Recruitment</Link>
                </li>
                <li>
                  <Link href="http://localhost:3000/#services">Contract Staffing</Link>
                </li>
                <li>
                  <Link href="http://localhost:3000/#services">Pay-as-you-go HR</Link>
                </li>
              </ul>
            </div>

            <div className={`footer-col${openFooterColumn === 2 ? " is-open" : ""}`}>
              <h3 className="footer-col-heading">Follow us</h3>
              <button
                className="footer-col-toggle"
                type="button"
                aria-expanded={openFooterColumn === 2}
                aria-controls="footer-links-follow-us"
                onClick={() => setOpenFooterColumn(openFooterColumn === 2 ? null : 2)}
              >
                Follow us
              </button>
              <ul id="footer-links-follow-us">
                <li>
                  <Link href="http://localhost:3000/#">LinkedIn</Link>
                </li>
                <li>
                  <Link href="http://localhost:3000/#">Facebook</Link>
                </li>
                <li>
                  <Link href="http://localhost:3000/#">Instagram</Link>
                </li>
                <li>
                  <Link href="http://localhost:3000/privacy-policy">Terms &amp; Privacy</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          Hire Better.
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2026 Goyal Infotech. All rights reserved.
          </p>
          <div className="footer-credits">
            <Link className="footer-location" href="" target="_blank" rel="noopener noreferrer">Malad</Link>
            <Link className="footer-location" href="" target="_blank" rel="noopener noreferrer">Mumbai</Link>
            <Link className="footer-location" href="" target="_blank" rel="noopener noreferrer">India</Link>
          </div>
        </div>
      </div>
    </footer>

    
  </main>;
}
