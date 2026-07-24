import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Calendar, 
  MessageSquare, 
  Mail, 
  Clock, 
  UserCheck, 
  ShieldCheck, 
  Cpu, 
  Users, 
  ArrowRight,
  User,
  Sparkles,
  Award,
  Menu,
  X,
  CheckCircle2,
  Star
} from 'lucide-react';

export default function DermatologyClinic() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    service: ''
  });

  // Handle Smooth Scroll & Section Observer
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'treatments', 'gallery', 'reviews', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setFormData({ name: '', phone: '', date: '', time: '', service: '' });
    }, 4000);
  };

  const selectServiceAndBook = (serviceName) => {
    setSelectedService(serviceName);
    setFormData(prev => ({ ...prev, service: serviceName }));
    scrollToSection('appointment-form');
  };

  return (
    <div className="font-sans text-slate-800 bg-white min-h-screen scroll-smooth">
      
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="bg-[#1b51a1] text-white text-xs py-2 px-4 md:px-12 flex flex-col sm:flex-row justify-between items-center gap-2 z-50 relative">
        <div className="flex items-center gap-2">
          <MapPin size={13} className="text-blue-200" />
          <span>Vaishali Nagar, Jaipur</span>
        </div>
        <div className="hidden md:block">
          <span>Welcome to <strong>LifeSecure Skin Clinic</strong></span>
        </div>
        <div className="flex items-center gap-4">
          <a href="tel:+919876543210" className="flex items-center gap-1 hover:text-blue-200 transition">
            <Phone size={13} />
            <span>+91 98765 43210</span>
          </a>
          <span className="text-blue-300">|</span>
          <div className="flex items-center gap-2.5">
            <a href="#" className="hover:text-blue-200 transition" aria-label="Facebook">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="#" className="hover:text-blue-200 transition" aria-label="Instagram">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION */}
      <header className="bg-white/90 backdrop-blur-md sticky top-0 z-40 px-4 md:px-12 py-3 flex justify-between items-center border-b border-slate-100 shadow-sm">
        
        {/* Modern Dermatology Logo */}
        <div 
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-3.5H7.5v-2H11V7.5h2V11h3.5v2H13v3.5h-2z"/>
            </svg>
          </div>
          <div className="leading-tight">
            <h1 className="text-xl font-extrabold text-[#0f2851] tracking-tight">LifeSecure</h1>
            <p className="text-[11px] text-blue-600 font-semibold tracking-wider uppercase">Skin Clinic</p>
          </div>
        </div>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-600">
          {[
            { id: 'home', label: 'Home' },
            { id: 'about', label: 'About Us' },
            { id: 'services', label: 'Services' },
            { id: 'treatments', label: 'Treatments' },
            { id: 'gallery', label: 'Gallery' },
            { id: 'reviews', label: 'Reviews' },
            { id: 'contact', label: 'Contact' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => scrollToSection(tab.id)}
              className={`transition-colors py-1 ${
                activeTab === tab.id 
                  ? 'text-blue-600 border-b-2 border-blue-600 font-bold' 
                  : 'hover:text-blue-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => scrollToSection('appointment-form')}
            className="bg-[#2563eb] hover:bg-blue-700 text-white font-medium text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 transition shadow-md hover:shadow-lg transform active:scale-95"
          >
            <Calendar size={14} />
            <span className="hidden sm:inline">Book Appointment</span>
            <span className="sm:hidden">Book</span>
          </button>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[90px] bg-white/95 backdrop-blur-md z-30 p-6 flex flex-col gap-4 border-b border-slate-200 shadow-xl">
          {[
            { id: 'home', label: 'Home' },
            { id: 'about', label: 'About Us' },
            { id: 'services', label: 'Services' },
            { id: 'treatments', label: 'Treatments' },
            { id: 'gallery', label: 'Gallery' },
            { id: 'reviews', label: 'Reviews' },
            { id: 'contact', label: 'Contact' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => scrollToSection(tab.id)}
              className="text-left py-2 font-semibold text-slate-700 hover:text-blue-600 border-b border-slate-100 flex justify-between items-center"
            >
              <span>{tab.label}</span>
              <ArrowRight size={14} className="text-slate-400" />
            </button>
          ))}
        </div>
      )}

      {/* 3. HERO SECTION WITH FULL BACKGROUND */}
      <section id="home" className="relative min-h-[560px] flex items-center bg-slate-900 overflow-hidden">
        {/* Full-Cover Background Image with Gradients */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 scale-105 transition-transform duration-1000 ease-out"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1800')` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-12 py-16 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 animate-fadeIn">
            <span className="text-blue-400 font-bold text-xs tracking-wider uppercase bg-blue-950/80 border border-blue-800/80 px-3 py-1 rounded-full">
              EXPERT CARE. ADVANCED SOLUTIONS.
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mt-4 mb-3 leading-tight tracking-tight">
              Healthy Skin. <br />
              <span className="text-blue-400">Confident You.</span>
            </h1>
            <div className="text-slate-300 text-sm md:text-base mb-8">
              <p className="font-light">Professional dermatology care by</p>
              <p className="text-white font-bold text-xl mt-0.5">Dr. Abhishek Verma</p>
              <p className="text-xs md:text-sm text-slate-400">MD - Dermatology (Skin Specialist)</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button 
                onClick={() => scrollToSection('appointment-form')}
                className="bg-[#2563eb] hover:bg-blue-700 text-white font-medium text-xs md:text-sm px-6 py-3 rounded-lg flex items-center gap-2 shadow-lg hover:shadow-blue-500/25 transition transform active:scale-95"
              >
                <Calendar size={16} />
                <span>Book Appointment</span>
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium text-xs md:text-sm px-6 py-3 rounded-lg flex items-center gap-2 transition backdrop-blur-md"
              >
                <span>Consult Online</span>
                <MessageSquare size={16} className="text-blue-300" />
              </button>
            </div>

            {/* Feature Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800/80 pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-500/20 rounded-full text-blue-400 border border-blue-500/30">
                  <Cpu size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Advanced</p>
                  <p className="text-[11px] text-slate-400">Technology</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-500/20 rounded-full text-blue-400 border border-blue-500/30">
                  <UserCheck size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Personalized</p>
                  <p className="text-[11px] text-slate-400">Care</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-500/20 rounded-full text-blue-400 border border-blue-500/30">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Safe & Effective</p>
                  <p className="text-[11px] text-slate-400">Treatment</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-500/20 rounded-full text-blue-400 border border-blue-500/30">
                  <Users size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Trusted by</p>
                  <p className="text-[11px] text-slate-400">1000+ Patients</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Reception Showcase Card */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl group">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                alt="Clinic Interior" 
                className="w-full h-[360px] object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-white/50 text-slate-800 shadow-lg flex justify-between items-center">
                <div>
                  <p className="text-xs font-bold">State-of-the-Art Facility</p>
                  <p className="text-[10px] text-slate-500">Hygiene & Safety Certified</p>
                </div>
                <div className="flex items-center gap-1 text-amber-500 text-xs font-bold bg-amber-50 px-2 py-1 rounded-md">
                  <Star size={12} className="fill-current" />
                  <span>4.9 / 5.0</span>
                </div>
              </div>
            </div>

            {/* Quick Contact Bar */}
            <div className="absolute -top-4 -right-4 bg-white p-2.5 rounded-2xl shadow-xl border border-slate-100 flex flex-col gap-2 z-20">
              <a href="tel:+919876543210" className="p-2 hover:bg-blue-50 rounded-xl text-blue-600 transition" title="Call Now">
                <Phone size={16} />
              </a>
              <a href="https://wa.me/919876543210" className="p-2 hover:bg-green-50 rounded-xl text-green-600 transition" title="WhatsApp">
                <MessageSquare size={16} />
              </a>
              <a href="#contact" onClick={() => scrollToSection('contact')} className="p-2 hover:bg-red-50 rounded-xl text-red-600 transition" title="Location">
                <MapPin size={16} />
              </a>
              <a href="mailto:info@lifesecure.com" className="p-2 hover:bg-amber-50 rounded-xl text-amber-600 transition" title="Email Us">
                <Mail size={16} />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 4. OUR SERVICES SECTION WITH MATCHING HIGH-RES IMAGES */}
      <section id="services" className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-blue-600 text-xs font-bold tracking-wider uppercase bg-blue-50 px-3 py-1 rounded-full">OUR SERVICES</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0f2851] mt-2">Comprehensive Skin Care Solutions</h2>
          <p className="text-slate-500 text-xs md:text-sm mt-1">Medical, Surgical & Cosmetic Dermatology under one roof.</p>
        </div>

        {/* 5 Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          
          {/* Card 1: Acne Treatment */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col justify-between hover:shadow-lg transition duration-300 group">
            <div className="relative overflow-hidden h-36">
              <img 
                src="https://www.kosmoderma.com/wp-content/uploads/2024/09/7.jpg" 
                alt="Acne Treatment" 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute top-2 left-2 bg-blue-600/90 text-white text-[10px] font-medium px-2 py-0.5 rounded-full backdrop-blur-sm">Medical</div>
            </div>
            <div className="p-4 flex flex-col justify-between flex-grow">
              <div>
                <h3 className="font-bold text-slate-800 text-sm mb-1">Acne Treatment</h3>
                <p className="text-xs text-slate-500 leading-relaxed">Advanced solutions for acne, pimples & stubborn scars</p>
              </div>
              <button 
                onClick={() => selectServiceAndBook('Acne Treatment')}
                className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mt-4 self-end group-hover:bg-blue-600 group-hover:text-white transition"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Card 2: Laser Treatment */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col justify-between hover:shadow-lg transition duration-300 group">
            <div className="relative overflow-hidden h-36">
              <img 
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=500" 
                alt="Laser Treatment" 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute top-2 left-2 bg-blue-600/90 text-white text-[10px] font-medium px-2 py-0.5 rounded-full backdrop-blur-sm">Laser</div>
            </div>
            <div className="p-4 flex flex-col justify-between flex-grow">
              <div>
                <h3 className="font-bold text-slate-800 text-sm mb-1">Laser Treatment</h3>
                <p className="text-xs text-slate-500 leading-relaxed">Advanced laser procedures for smooth, spot-free skin</p>
              </div>
              <button 
                onClick={() => selectServiceAndBook('Laser Treatment')}
                className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mt-4 self-end group-hover:bg-blue-600 group-hover:text-white transition"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Card 3: Anti-Aging Solutions */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col justify-between hover:shadow-lg transition duration-300 group">
            <div className="relative overflow-hidden h-36">
              <img 
                src="https://solskinclinic.com/wp-content/uploads/2025/02/5-best-anti-aging-facial-treatments-1024x683-2.jpg" 
                alt="Anti-Aging Solutions" 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute top-2 left-2 bg-blue-600/90 text-white text-[10px] font-medium px-2 py-0.5 rounded-full backdrop-blur-sm">Cosmetic</div>
            </div>
            <div className="p-4 flex flex-col justify-between flex-grow">
              <div>
                <h3 className="font-bold text-slate-800 text-sm mb-1">Anti-Aging Solutions</h3>
                <p className="text-xs text-slate-500 leading-relaxed">Reduce fine lines, wrinkles & restore youthfulness</p>
              </div>
              <button 
                onClick={() => selectServiceAndBook('Anti-Aging Solutions')}
                className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mt-4 self-end group-hover:bg-blue-600 group-hover:text-white transition"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Card 4: Pigmentation Care */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col justify-between hover:shadow-lg transition duration-300 group">
            <div className="relative overflow-hidden h-36">
              <img 
                src="https://slaestheticsclinic.com/wp-content/uploads/2018/01/590-730-Laser-Pigmentation.jpg" 
                alt="Pigmentation Care" 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute top-2 left-2 bg-blue-600/90 text-white text-[10px] font-medium px-2 py-0.5 rounded-full backdrop-blur-sm">Skin Tone</div>
            </div>
            <div className="p-4 flex flex-col justify-between flex-grow">
              <div>
                <h3 className="font-bold text-slate-800 text-sm mb-1">Pigmentation Care</h3>
                <p className="text-xs text-slate-500 leading-relaxed">Targeted treatments for melasma & dark spots</p>
              </div>
              <button 
                onClick={() => selectServiceAndBook('Pigmentation Care')}
                className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mt-4 self-end group-hover:bg-blue-600 group-hover:text-white transition"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Card 5: Hair & Scalp Care */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col justify-between hover:shadow-lg transition duration-300 group">
            <div className="relative overflow-hidden h-36">
              <img 
                src="https://www.drneharathiskinspecialist.in/wp-content/uploads/2026/01/Scalp-Treatment-Clinic.webp" 
                alt="Hair & Scalp Care" 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute top-2 left-2 bg-blue-600/90 text-white text-[10px] font-medium px-2 py-0.5 rounded-full backdrop-blur-sm">Hair Care</div>
            </div>
            <div className="p-4 flex flex-col justify-between flex-grow">
              <div>
                <h3 className="font-bold text-slate-800 text-sm mb-1">Hair & Scalp Care</h3>
                <p className="text-xs text-slate-500 leading-relaxed">Specialized therapies for scalp health & hair loss</p>
              </div>
              <button 
                onClick={() => selectServiceAndBook('Hair & Scalp Care')}
                className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mt-4 self-end group-hover:bg-blue-600 group-hover:text-white transition"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 5. ABOUT DOCTOR & FUNCTIONAL APPOINTMENT FORM */}
      <section id="about" className="py-12 px-4 md:px-12 max-w-7xl mx-auto bg-slate-50 rounded-3xl my-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Doctor Portrait */}
          <div className="lg:col-span-4 rounded-2xl overflow-hidden shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800" 
              alt="Dr. Abhishek Verma" 
              className="w-full h-full object-cover min-h-[350px]"
            />
          </div>

          {/* Doctor Bio */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <span className="text-blue-600 text-xs font-bold tracking-wider uppercase">ABOUT DR. ABHISHEK VERMA</span>
            <h2 className="text-2xl font-extrabold text-[#0f2851] mt-1 mb-3">
              Expert Care by <br />
              Dr. Abhishek Verma
            </h2>
            <p className="text-slate-600 text-xs leading-relaxed mb-6">
              Dr. Abhishek Verma is a renowned dermatologist in Jaipur with 10+ years of experience in medical, surgical & cosmetic dermatology. He is dedicated to providing personalized treatment with advanced clinical technology.
            </p>

            {/* Doctor Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
              <div>
                <p className="text-xl font-bold text-blue-600">10+</p>
                <p className="text-[11px] text-slate-500 font-medium">Years Exp.</p>
              </div>
              <div>
                <p className="text-xl font-bold text-blue-600">1000+</p>
                <p className="text-[11px] text-slate-500 font-medium">Patients</p>
              </div>
              <div>
                <p className="text-xl font-bold text-blue-600">20+</p>
                <p className="text-[11px] text-slate-500 font-medium">Treatments</p>
              </div>
            </div>

            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 transition shadow-sm w-fit"
            >
              <span>Know More About Doctor</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Functional Appointment Form */}
          <div id="appointment-form" className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center relative">
            
            {bookingSuccess ? (
              <div className="text-center py-8 animate-fadeIn">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-1">Appointment Requested!</h3>
                <p className="text-xs text-slate-500">Thank you! Our clinic desk will call you shortly to confirm your time slot.</p>
              </div>
            ) : (
              <>
                <h3 className="font-bold text-slate-900 text-base mb-4 flex items-center gap-2">
                  <Calendar size={18} className="text-blue-600" />
                  <span>Book An Appointment</span>
                </h3>

                <form className="space-y-3" onSubmit={handleBookingSubmit}>
                  <div className="relative">
                    <User size={15} className="absolute left-3 top-3 text-slate-400" />
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your Name" 
                      className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-slate-50"
                    />
                  </div>

                  <div className="relative">
                    <Phone size={15} className="absolute left-3 top-3 text-slate-400" />
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Phone Number" 
                      className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-slate-50"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="relative">
                      <input 
                        type="date" 
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-slate-50 text-slate-700"
                      />
                    </div>

                    <div className="relative">
                      <select 
                        required
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-slate-50 text-slate-700"
                      >
                        <option value="">Select Time</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="04:00 PM">04:00 PM</option>
                        <option value="06:00 PM">06:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <select 
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-slate-50 text-slate-700"
                    >
                      <option value="">Select Required Treatment</option>
                      <option value="Acne Treatment">Acne Treatment</option>
                      <option value="Laser Treatment">Laser Treatment</option>
                      <option value="Anti-Aging Solutions">Anti-Aging Solutions</option>
                      <option value="Pigmentation Care">Pigmentation Care</option>
                      <option value="Hair & Scalp Care">Hair & Scalp Care</option>
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-[#2563eb] hover:bg-blue-700 text-white font-semibold text-xs py-2.5 rounded-lg flex items-center justify-center gap-2 transition shadow-md mt-2"
                  >
                    <span>Confirm Booking</span>
                    <ArrowRight size={14} />
                  </button>
                </form>
              </>
            )}

          </div>

        </div>
      </section>

      {/* 6. CONTACT & FOOTER */}
      <footer id="contact" className="border-t border-slate-200 bg-slate-900 text-white py-12 px-4 md:px-12 mt-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Sparkles size={18} />
              </div>
              <h2 className="text-lg font-bold text-white">LifeSecure</h2>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Providing personalized & advanced medical, surgical, and aesthetic skin care treatments in Jaipur.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-3 text-white">Quick Links</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => scrollToSection('home')} className="hover:text-blue-400 transition">Home</button></li>
              <li><button onClick={() => scrollToSection('about')} className="hover:text-blue-400 transition">About Dr. Verma</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-blue-400 transition">Clinical Services</button></li>
              <li><button onClick={() => scrollToSection('appointment-form')} className="hover:text-blue-400 transition">Book Appointment</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-3 text-white">Clinic Timings</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex justify-between">
                <span>Mon - Sat:</span>
                <span className="text-slate-200">10:00 AM - 07:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span className="text-amber-400">By Appointment Only</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-3 text-white">Contact Us</h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <MapPin size={14} className="text-blue-400" />
                <span>Vaishali Nagar, Jaipur, Rajasthan</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={14} className="text-blue-400" />
                <span>+91 98765 43210</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail size={14} className="text-blue-400" />
                <span>info@lifesecureclinic.com</span>
              </p>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} LifeSecure Skin Clinic. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}