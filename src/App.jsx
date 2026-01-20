import React, { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  GraduationCap,
  BookOpen,
  Users,
  Shield,
  Award,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  ChevronRight,
  Calendar,
  CheckCircle,
  Clock,
  Download,
} from "lucide-react";

/* --- STYLES & ANIMATIONS --- */
// We inject custom CSS for animations to avoid external dependencies like Framer Motion in this preview
const GlobalStyles = () => (
  <style>{`
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideInRight {
      from { opacity: 0; transform: translateX(-30px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes scaleUp {
      from { transform: scale(0.95); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    @keyframes zoomInOut {
      0% { transform: scale(1); }
      50% { transform: scale(1.05); }
      100% { transform: scale(1); }
    }
    
    .animate-fade-in-up {
      animation: fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
    }
    .animate-fade-in {
      animation: fadeIn 0.6s ease-out forwards;
    }
    .animate-zoom {
      animation: zoomInOut 20s infinite alternate;
    }
    
    /* Scroll Reveal Classes */
    .reveal-section {
      opacity: 0;
      transform: translateY(30px);
      transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .reveal-section.is-visible {
      opacity: 1;
      transform: translateY(0);
    }
  `}</style>
);

/* --- UTILITY COMPONENTS --- */

// Component to trigger animations when element enters viewport
const ScrollReveal = ({ children, className = "", delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 },
    ); // Trigger when 10% visible

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`reveal-section ${isVisible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const Button = ({ children, variant = "primary", onClick, className = "" }) => {
  const baseStyles =
    "inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-md shadow-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 transform hover:-translate-y-1 active:translate-y-0";
  const variants = {
    primary:
      "bg-green-800 text-white hover:bg-green-900 focus:ring-green-500 shadow-green-900/30",
    secondary:
      "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500 shadow-emerald-900/30",
    outline:
      "bg-transparent text-white border border-white hover:bg-white hover:text-green-900 focus:ring-green-500",
    ghost: "bg-green-50 text-green-800 hover:bg-green-100",
  };
  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

const SectionHeader = ({ title, subtitle }) => (
  <ScrollReveal className="text-center mb-12">
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
      {title}
    </h2>
    <div className="w-24 h-1 bg-green-700 mx-auto mb-4 rounded-full"></div>
    {subtitle && (
      <p className="text-gray-600 max-w-2xl mx-auto text-lg">{subtitle}</p>
    )}
  </ScrollReveal>
);

/* --- LAYOUT COMPONENTS --- */

const Navbar = ({ activePage, setActivePage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "academics", label: "Academics" },
    { id: "facilities", label: "Facilities" },
    { id: "gallery", label: "Gallery" },
    { id: "admission", label: "Admission" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? "bg-white shadow-lg py-2" : "bg-gray-400/90 backdrop-blur-md py-4 border-amber-50"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setActivePage("home")}
          >
            <div
              className={`p-2 rounded-lg transition-colors duration-300 ${scrolled ? "bg-green-50 group-hover:bg-green-100" : "bg-white/10 group-hover:bg-white/20"}`}
            >
              {/* <GraduationCap
                className={`h-8 w-8 transition-colors duration-300 ${scrolled ? "text-green-800" : "text-green-300"}`}
              /> */}
              <img
                className={`h-8 w-8 transition-colors duration-300 ${scrolled ? "text-green-800" : "text-green-900"}`}
                src="https://i.postimg.cc/4yHjB1nX/neea.png"
                alt=""
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-bold text-lg leading-tight transition-colors duration-300 ${scrolled ? "text-gray-900" : "text-white"}`}
              >
                North Eastern
              </span>
              <span
                className={`font-semibold text-xs tracking-wider uppercase transition-colors duration-300 ${scrolled ? "text-green-800" : "text-green-300"}`}
              >
                English Academy
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setActivePage(link.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  activePage === link.id
                    ? scrolled
                      ? "bg-green-50 text-green-800 transform scale-105"
                      : "bg-white/10 text-white transform scale-105"
                    : scrolled
                      ? "text-gray-600 hover:text-green-800 hover:bg-green-50"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => setActivePage("admission")}
              className="ml-4 bg-emerald-600 text-white px-5 py-2 rounded-md text-sm font-bold hover:bg-emerald-700 transition-all duration-300 shadow-md transform hover:-translate-y-0.5"
            >
              Apply Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors ${scrolled ? "text-gray-800 hover:bg-gray-100" : "text-white hover:bg-white/10"}`}
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden bg-white border-t absolute w-full shadow-xl transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActivePage(link.id);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium transition-colors ${
                activePage === link.id
                  ? "bg-green-50 text-green-800"
                  : "text-gray-700 hover:bg-green-50"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Footer = ({ setActivePage }) => (
  <footer className="bg-green-900 text-white pt-16 pb-8 border-t border-green-800">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
      <ScrollReveal className="col-span-1 md:col-span-1">
        <div className="flex items-center space-x-2 mb-6">
          {/* <GraduationCap className="h-8 w-8 text-green-300" /> */}
          <img
            className="h-8 w-8 text-green-300"
            src="https://i.postimg.cc/4yHjB1nX/neea.png"
            alt=""
          />
          <span className="font-bold text-xl text-white">NEEA</span>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed mb-6">
          Nurturing young minds with excellence in education and character
          building since 2010.
        </p>
        <div className="flex space-x-4">
          <div className="w-10 h-10 rounded-full bg-green-800 flex items-center justify-center hover:bg-green-600 transition-all duration-300 cursor-pointer transform hover:scale-110">
            <Facebook size={18} />
          </div>
          <div className="w-10 h-10 rounded-full bg-green-800 flex items-center justify-center hover:bg-pink-600 transition-all duration-300 cursor-pointer transform hover:scale-110">
            <Instagram size={18} />
          </div>
          <div className="w-10 h-10 rounded-full bg-green-800 flex items-center justify-center hover:bg-green-400 transition-all duration-300 cursor-pointer transform hover:scale-110">
            <Twitter size={18} />
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <h4 className="text-lg font-semibold mb-6 text-white border-b border-green-700 pb-2 inline-block">
          Quick Links
        </h4>
        <ul className="space-y-3 text-sm text-gray-300">
          {["About Us", "Academics", "Admission", "Gallery"].map((item) => (
            <li key={item}>
              <button
                onClick={() => setActivePage(item.split(" ")[0].toLowerCase())}
                className="hover:text-green-300 transition flex items-center group"
              >
                <ChevronRight
                  size={14}
                  className="mr-1 transform group-hover:translate-x-1 transition-transform"
                />{" "}
                {item}
              </button>
            </li>
          ))}
        </ul>
      </ScrollReveal>

      <ScrollReveal delay={200}>
        <h4 className="text-lg font-semibold mb-6 text-white border-b border-green-700 pb-2 inline-block">
          Contact Info
        </h4>
        <ul className="space-y-4 text-sm text-gray-300">
          <li className="flex items-start">
            <MapPin
              size={18}
              className="mr-3 mt-1 flex-shrink-0 text-green-400"
            />{" "}
            <span>
              Banshihari,Buniadpur ,D/ Dinajpur,
              <br />
              West Bengal, 733121
            </span>
          </li>
          <li className="flex items-center">
            <Phone size={18} className="mr-3 text-emerald-400" /> +91 8768696548
          </li>
          <li className="flex items-center">
            <Mail size={18} className="mr-3 text-yellow-400" />{" "}
            bestsambad@gmail.com
          </li>
        </ul>
      </ScrollReveal>

      <ScrollReveal delay={300}>
        <h4 className="text-lg font-semibold mb-6 text-white border-b border-green-700 pb-2 inline-block">
          Office Hours
        </h4>
        <ul className="space-y-3 text-sm text-gray-300">
          <li className="flex justify-between border-b border-green-800 pb-2">
            <span>Mon - Fri:</span> <span>8:00 AM - 4:00 PM</span>
          </li>
          <li className="flex justify-between border-b border-green-800 pb-2">
            <span>Saturday:</span> <span>9:00 AM - 1:00 PM</span>
          </li>
          <li className="flex justify-between">
            <span>Sunday:</span> <span className="text-red-400">Closed</span>
          </li>
        </ul>
      </ScrollReveal>
    </div>
    <div className="border-t border-green-800 pt-8 text-center text-sm text-gray-400">
      <p>
        © {new Date().getFullYear()} North Eastern English Academy. All rights
        reserved❤️Developed by{" "}
        <a href="https://jainulislam.netlify.app">
          <img
            className="inline"
            src="https://jainulislam.netlify.app/images/logo.png"
            alt=""
            width={30}
          />
        </a>
      </p>
    </div>
  </footer>
);

/* --- PAGES --- */

const HomePage = ({ setActivePage }) => {
  const [currentImage, setCurrentImage] = useState(0);

  const heroImages = [
    "https://i.postimg.cc/1X49GdLk/neea_(1).jpg",
    "https://i.postimg.cc/xThdR0jp/neea_(2).jpg",
    "https://i.postimg.cc/7YdLVxPQ/neea_(3).jpg",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-green-700" />,
      title: "Modern Curriculum",
      desc: "NCERT based curriculum enriched with digital learning tools.",
    },
    {
      icon: <Users className="h-8 w-8 text-emerald-600" />,
      title: "Expert Faculty",
      desc: "Qualified educators with a passion for student development.",
    },
    {
      icon: <Shield className="h-8 w-8 text-green-800" />,
      title: "Safe Campus",
      desc: "24/7 CCTV surveillance and secured entry points.",
    },
    {
      icon: <Award className="h-8 w-8 text-yellow-600" />,
      title: "Holistic Growth",
      desc: "Equal focus on academics, sports, and arts.",
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative h-screen flex items-center bg-gray-900 overflow-hidden">
        {/* Slider Background */}
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentImage ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Updated Overlay Color to Green OKLCH */}
            <div className="absolute top-0 left-0 w-full h-full bg-[oklch(0.55_0.19_140.78_/_0.40)] z-10"></div>
            <img
              src={img}
              className={`w-full h-full object-cover transform transition-transform duration-[20000ms] ${index === currentImage ? "scale-110" : "scale-100"}`}
              alt={`Hero Slide ${index + 1}`}
            />
          </div>
        ))}

        <div className="relative z-20 max-w-7xl mx-auto px-4 text-center md:text-left">
          <div className="inline-block bg-green-600/30 backdrop-blur-md border border-green-400/30 rounded-full px-4 py-1 mb-6 animate-fade-in-up">
            <span className="text-green-100 font-bold text-sm tracking-wider uppercase flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              Admissions Open 2025-26
            </span>
          </div>

          <div className="overflow-hidden mb-6">
            <h1
              className="text-5xl md:text-7xl font-bold text-white leading-tight animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Shaping Dreams,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-300 to-emerald-200">
                Building Futures
              </span>
            </h1>
          </div>

          <p
            className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl font-light animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            Welcome to North Eastern English Academy. A place where traditional
            values meet modern education.
          </p>

          <div
            className="flex flex-col md:flex-row gap-4 justify-center md:justify-start animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            <Button
              className="bg-slate-500"
              // variant="primary"
              onClick={() => setActivePage("admission")}
            >
              Apply for Admission
            </Button>
            <Button variant="outline" onClick={() => setActivePage("about")}>
              Explore Campus
            </Button>
          </div>

          {/* Slider Indicators */}
          <div
            className="flex space-x-2 mt-12 justify-center md:justify-start animate-fade-in-up"
            style={{ animationDelay: "0.8s" }}
          >
            {heroImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImage(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  idx === currentImage
                    ? "bg-green-400 w-12"
                    : "bg-white/30 w-6 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-15 left-1/2 transform -translate-x-1/2 animate-bounce z-20 text-white/50">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Intro Stats */}
      <ScrollReveal className="relative z-30 -mt-20 mx-4 md:mx-auto max-w-6xl">
        <div className="bg-slate-400/95 backdrop-blur-lg text-white py-12 rounded-2xl shadow-2xl border border-green-700/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-green-700">
            {[
              { num: "15+", label: "Years of Excellence" },
              { num: "1200+", label: "Happy Students" },
              { num: "30+", label: "Qualified Teachers" },
              { num: "100%", label: "Pass Rate" },
            ].map((stat, i) => (
              <div key={i} className="p-4 group">
                <div className="text-3xl md:text-4xl font-bold mb-2 transform group-hover:scale-110 transition-transform duration-300">
                  {stat.num}
                </div>
                <div className="text-green-200 text-sm font-medium uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            title="Why Choose NEEA?"
            subtitle="We provide a comprehensive educational experience that goes beyond textbooks."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 group border border-gray-100 h-full transform hover:-translate-y-2">
                  <div className="mb-6 bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-green-600 transition-all duration-500 rotate-0 group-hover:rotate-6">
                    <div className="group-hover:text-white transition-colors duration-300">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Principal Message */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <ScrollReveal className="order-2 md:order-1">
            <h4 className="text-green-700 font-bold uppercase tracking-widest mb-2 text-sm">
              Principal's Desk
            </h4>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              A Message from the Principal
            </h2>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                "Education is the most powerful weapon which you can use to
                change the world."
              </p>
              <p>
                At North Eastern English Academy, we strive to create an
                environment where every student is encouraged to explore their
                potential. We focus not just on academic excellence, but on
                building character, resilience, and empathy.
              </p>
              <p>
                Our students are prepared not just for exams, but for life. We
                welcome you to join our growing family.
              </p>
            </div>
            <div className="flex items-center mt-8 pt-8 border-t border-gray-100">
              <div className="w-16 h-1 bg-green-800 mr-4 rounded-full"></div>
              <div>
                <span className="block font-bold text-xl text-gray-900 font-serif italic">
                  Mr. Prasanta Debnath
                </span>
                <span className="text-sm text-gray-500 uppercase tracking-wider">
                  Principal, M.ED, PHD(R)
                </span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="relative order-1 md:order-2" delay={200}>
            <div className="absolute top-8 right-8 w-full h-full border-2 border-green-100 rounded-3xl transform translate-x-4 translate-y-4 -z-10 animate-pulse"></div>
            <div className="absolute bottom-8 left-8 w-full h-full bg-green-50 rounded-3xl transform -translate-x-4 -translate-y-4 -z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
              alt="Principal interacting with students"
              className="rounded-3xl shadow-xl w-full object-cover h-[500px] transform hover:scale-[1.02] transition-transform duration-500"
            />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

const AboutPage = () => (
  <div className="pt-20 animate-fade-in">
    <div className="bg-green-900 py-20 text-center text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <h1 className="text-4xl md:text-5xl font-bold mb-4 relative z-10 animate-fade-in-up">
        About Our School
      </h1>
      <p
        className="text-green-200 max-w-2xl mx-auto relative z-10 animate-fade-in-up"
        style={{ animationDelay: "0.2s" }}
      >
        Discover our legacy, our mission, and the values that drive us forward.
      </p>
    </div>

    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="grid md:grid-cols-2 gap-12 mb-20">
        <ScrollReveal className="bg-green-50 p-10 rounded-2xl border border-green-100 transform hover:scale-[1.02] transition-transform duration-500">
          <div className="w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center mb-6 shadow-lg shadow-green-600/20">
            <Award className="text-white" />
          </div>
          <h3 className="text-2xl font-bold text-green-900 mb-4">
            Our Mission
          </h3>
          <p className="text-gray-700 leading-relaxed">
            To provide a dynamic learning environment that encourages
            innovation, critical thinking, and social responsibility. We aim to
            nurture compassionate leaders who contribute positively to society
            through integrity and excellence.
          </p>
        </ScrollReveal>
        <ScrollReveal
          delay={200}
          className="bg-emerald-50 p-10 rounded-2xl border border-emerald-100 transform hover:scale-[1.02] transition-transform duration-500"
        >
          <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center mb-6 shadow-lg shadow-emerald-600/20">
            <BookOpen className="text-white" />
          </div>
          <h3 className="text-2xl font-bold text-emerald-900 mb-4">
            Our Vision
          </h3>
          <p className="text-gray-700 leading-relaxed">
            To be a center of excellence in education, recognized for academic
            achievement and holistic development, creating global citizens
            grounded in ethical values and ready to face future challenges.
          </p>
        </ScrollReveal>
      </div>

      <div className="grid md:grid-cols-3 gap-8 text-center">
        {[
          {
            num: "2010",
            label: "Established",
            desc: "Founded with a vision to bring quality education.",
          },
          {
            num: "50+",
            label: "Awards Won",
            desc: "Recognized for excellence in sports & academics.",
          },
          {
            num: "15:1",
            label: "Ratio",
            desc: "Ensuring personal attention for every child.",
          },
        ].map((stat, i) => (
          <ScrollReveal
            key={i}
            delay={i * 150}
            className="p-6 hover:bg-gray-50 rounded-2xl transition-colors"
          >
            <div className="font-bold text-5xl text-gray-300 mb-4">
              {stat.num}
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-2">
              {stat.label}
            </h4>
            <p className="text-gray-500">{stat.desc}</p>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </div>
);

const AcademicsPage = () => {
  const levels = [
    {
      title: "Pre-Primary",
      classes: "Nursery - KG II",
      color: "green",
      features: ["Play-way Method", "Sensory Development", "Basic Literacy"],
    },
    {
      title: "Primary",
      classes: "Class I - V",
      color: "emerald",
      features: [
        "Foundational Numeracy",
        "Language Skills",
        "Environmental Awareness",
      ],
    },
    {
      title: "Secondary",
      classes: "Class VI - X",
      color: "orange",
      features: ["Critical Thinking", "Lab Experiments", "Board Exam Prep"],
    },
  ];

  return (
    <div className="pt-20 animate-fade-in">
      <div className="bg-gray-100 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fade-in-up">
          Academic Excellence
        </h1>
        <p
          className="text-gray-600 max-w-2xl mx-auto animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          A curriculum designed to challenge, inspire, and empower.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {levels.map((level, idx) => (
            <ScrollReveal key={idx} delay={idx * 150}>
              <div
                className={`bg-white rounded-2xl shadow-lg border-t-4 border-${level.color}-500 overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 h-full`}
              >
                <div className={`bg-${level.color}-50 p-6`}>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {level.title}
                  </h3>
                  <p className={`text-${level.color}-600 font-medium`}>
                    {level.classes}
                  </p>
                </div>
                <div className="p-6">
                  <ul className="space-y-3">
                    {level.features.map((feat, i) => (
                      <li key={i} className="flex items-center text-gray-600">
                        <CheckCircle
                          size={16}
                          className={`text-${level.color}-500 mr-2`}
                        />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="bg-green-900 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between shadow-2xl">
          <div className="md:w-2/3 mb-8 md:mb-0">
            <h3 className="text-2xl font-bold mb-4">Beyond the Classroom</h3>
            <p className="text-green-200 leading-relaxed">
              We believe in learning beyond textbooks. Our students participate
              in Science Exhibitions, Debates, Olympiads, and Cultural Exchange
              programs to broaden their horizons.
            </p>
          </div>
          <div className="md:w-1/3 flex justify-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 p-4 rounded-xl text-center backdrop-blur-sm hover:bg-white/20 transition-colors">
                <div className="font-bold text-2xl">12+</div>
                <div className="text-xs text-green-200">Clubs</div>
              </div>
              <div className="bg-white/10 p-4 rounded-xl text-center backdrop-blur-sm hover:bg-white/20 transition-colors">
                <div className="font-bold text-2xl">50+</div>
                <div className="text-xs text-green-200">Events/Yr</div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

const FacilitiesPage = () => {
  const facilities = [
    {
      title: "Smart Classrooms",
      desc: "Interactive panels and digital learning aids in every room.",
      img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
    },
    {
      title: "Science Labs",
      desc: "Fully equipped Physics, Chemistry, and Biology laboratories.",
      img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Library",
      desc: "A vast collection of over 5000 books and digital resources.",
      img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Sports Complex",
      desc: "Basketball court, football ground, and indoor games arena.",
      img: "https://images.unsplash.com/photo-1562771242-a02d9090c90c?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Computer Lab",
      desc: "Modern systems with high-speed internet for coding and research.",
      img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Transport",
      desc: "Safe and GPS-tracked bus fleet covering the entire city.",
      img: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <div className="pt-20 animate-fade-in">
      <div className="bg-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fade-in-up">
          Campus Facilities
        </h1>
        <p
          className="text-gray-600 max-w-2xl mx-auto animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          Infrastructure that supports seamless learning and development.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((fac, idx) => (
            <ScrollReveal key={idx} delay={idx * 100}>
              <div className="group rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10"></div>
                  <img
                    src={fac.img}
                    alt={fac.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-800 transition-colors">
                    {fac.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{fac.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
};

const GalleryPage = () => {
  const images = [
    "https://i.postimg.cc/xThdR0jp/neea_(2).jpg",
    "https://i.postimg.cc/sfJSwGbh/neea4.jpg",
    "https://i.postimg.cc/kXz5cnMp/neea_(4).jpg",
    "https://i.postimg.cc/DyHzg2fj/neea_(5).jpg",
    "https://i.postimg.cc/9FKfpWXs/neea_(7).jpg",
    "https://i.postimg.cc/dQ9d4ZgT/neea2.jpg",
  ];

  return (
    <div className="pt-20 animate-fade-in">
      <SectionHeader
        title="School Gallery"
        subtitle="Glimpses of life at North Eastern English Academy"
      />
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((src, idx) => (
            <ScrollReveal key={idx} delay={idx * 100}>
              <div className="relative group overflow-hidden rounded-xl shadow-lg aspect-w-4 aspect-h-3 h-64">
                <img
                  src={src}
                  alt={`Gallery ${idx}`}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-green-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                  <span className="text-white font-semibold tracking-wider border-2 border-white px-6 py-2 rounded-full transform scale-90 group-hover:scale-100 transition-transform">
                    VIEW
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
};

const AdmissionPage = ({ setActivePage }) => (
  <div className="pt-20 animate-fade-in">
    <div className="max-w-4xl mx-auto px-4 py-20">
      <ScrollReveal>
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-green-800 p-8 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
            <h1 className="text-3xl font-bold mb-2 relative z-10">
              Admission 2025-26
            </h1>
            <p className="text-green-200 relative z-10">
              Secure your child's future with us.
            </p>
          </div>

          <div className="p-8 md:p-12">
            <div className="mb-12">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center mr-3 text-sm animate-pulse">
                  1
                </span>
                Admission Process
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Registration",
                    desc: "Fill online form or visit campus.",
                  },
                  {
                    title: "Interaction",
                    desc: "Student interaction with faculty.",
                  },
                  {
                    title: "Enrollment",
                    desc: "Document verification & fee payment.",
                  },
                ].map((step, i) => (
                  <div
                    key={i}
                    className="bg-gray-50 p-4 rounded-xl border border-gray-100 hover:bg-green-50 transition-colors duration-300"
                  >
                    <h4 className="font-bold text-gray-800 mb-2">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-600">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center mr-3 text-sm animate-pulse">
                  2
                </span>
                Required Documents
              </h3>
              <ul className="grid md:grid-cols-2 gap-3">
                {[
                  "Birth Certificate",
                  "Transfer Certificate",
                  "Passport Photos (3)",
                  "Aadhar Card",
                  "Previous Report Card",
                  "Medical Record",
                ].map((doc, i) => (
                  <li
                    key={i}
                    className="flex items-center text-gray-600 bg-gray-50 px-4 py-2 rounded-lg hover:bg-emerald-50 transition-colors"
                  >
                    <CheckCircle size={14} className="text-emerald-500 mr-2" />{" "}
                    {doc}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-green-50 rounded-xl p-8 text-center border border-green-100">
              <h3 className="text-xl font-bold text-green-900 mb-2">
                Ready to Apply?
              </h3>
              <p className="text-green-700 mb-6">
                Download the application form or contact us for more details.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="primary"
                  onClick={() => alert("Form Download Started...")}
                >
                  <Download size={18} className="mr-2" /> Download Form
                </Button>
                <Button
                  variant="outline"
                  className="text-green-800 border-green-800 hover:bg-green-800 hover:text-white"
                  onClick={() => setActivePage("contact")}
                >
                  Contact Admission Office
                </Button>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </div>
);

const ContactPage = () => (
  <div className="pt-20 animate-fade-in">
    <div className="max-w-7xl mx-auto px-4 py-20">
      <SectionHeader
        title="Get in Touch"
        subtitle="We'd love to hear from you. Visit us or send us a message."
      />

      <div className="grid md:grid-cols-2 gap-12">
        <ScrollReveal className="bg-green-900 text-white p-10 rounded-2xl shadow-xl transform hover:scale-[1.01] transition-transform duration-300">
          <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="bg-white/10 p-3 rounded-lg mr-4">
                <MapPin size={24} className="text-green-300" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Our Location</h4>
                <p className="text-green-200 leading-relaxed">
                  Banshihari,Buniadpur, D/Dinajpur,
                  <br />
                  West Bengal, 733121
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-white/10 p-3 rounded-lg mr-4">
                <Phone size={24} className="text-emerald-300" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Phone Number</h4>
                <p className="text-green-200">+91 8768696548</p>
                <p className="text-green-200 text-sm mt-1">Mon-Fri 9am-4pm</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-white/10 p-3 rounded-lg mr-4">
                <Mail size={24} className="text-yellow-300" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Email Address</h4>
                <p className="text-green-200">admissions@neea.smii.in</p>
                <p className="text-green-200">bestsambad@gmail.com</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal
          delay={200}
          className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Send Message
          </h3>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">
                  First Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition-shadow"
                  placeholder="First"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">
                  Last Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition-shadow"
                  placeholder="last"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition-shadow"
                placeholder="your@example.com"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">
                Subject
              </label>
              <select className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition-shadow">
                <option>Admission Enquiry</option>
                <option>General Query</option>
                <option>Feedback</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                rows="4"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition-shadow"
                placeholder="How can we help you?"
              ></textarea>
            </div>
            <Button
              variant="primary"
              className="w-full"
              onClick={() => alert("Message Sent!")}
            >
              Send Message
            </Button>
          </form>
        </ScrollReveal>
      </div>
    </div>
  </div>
);

/* --- MAIN APP --- */

const App = () => {
  const [activePage, setActivePage] = useState("home");

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return <HomePage setActivePage={setActivePage} />;
      case "about":
        return <AboutPage />;
      case "academics":
        return <AcademicsPage />;
      case "facilities":
        return <FacilitiesPage />;
      case "gallery":
        return <GalleryPage />;
      case "admission":
        return <AdmissionPage setActivePage={setActivePage} />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="font-sans antialiased text-gray-900 bg-white min-h-screen flex flex-col">
      <GlobalStyles />
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-grow">{renderPage()}</main>
      <Footer setActivePage={setActivePage} />
    </div>
  );
};

export default App;
