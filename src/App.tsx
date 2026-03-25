import { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  ShieldCheck, 
  Users, 
  HardHat, 
  Truck, 
  Paintbrush, 
  Construction, 
  ChevronRight, 
  Menu, 
  X,
  MessageCircle,
  Clock,
  Award,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Safety', href: '#safety' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center">
          <div className="flex flex-col">
            <span className={`text-2xl font-extrabold tracking-tighter leading-none ${isScrolled ? 'text-primary' : 'text-white'}`}>FAST FINISHING</span>
            <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${isScrolled ? 'text-accent' : 'text-accent'}`}>Contracting Company KSA</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-semibold hover:text-accent transition-colors ${isScrolled ? 'text-ink' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-accent text-white px-5 py-2.5 rounded-sm text-sm font-bold hover:bg-orange-600 transition-all transform hover:scale-105"
          >
            GET A QUOTE
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className={isScrolled ? 'text-ink' : 'text-white'} /> : <Menu className={isScrolled ? 'text-ink' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-lg font-bold text-ink hover:text-accent"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full bg-primary text-white text-center py-4 font-bold rounded-sm"
              >
                GET A QUOTE
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2070" 
          alt="Construction Site KSA" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center bg-accent/20 border border-accent/30 px-3 py-1 rounded-full mb-6">
            <span className="text-accent text-xs font-bold uppercase tracking-widest">Premium Contracting in KSA</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6">
            Precision Finishing. <br />
            <span className="text-accent">Unmatched Speed.</span>
          </h1>
          <p className="text-xl text-gray-200 mb-10 leading-relaxed">
            The trusted partner for NEOM, Red Sea, and large-scale Saudi developments. We deliver high-end finishing, expert manpower, and equipment support with a zero-compromise safety culture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="bg-accent text-white px-8 py-4 rounded-sm font-bold text-lg flex items-center justify-center hover:bg-orange-600 transition-all group">
              Start Your Project <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="https://wa.me/966500000000" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-sm font-bold text-lg flex items-center justify-center hover:bg-white/20 transition-all">
              <MessageCircle className="mr-2" /> WhatsApp Us
            </a>
          </div>
          
          <div className="mt-12 flex items-center space-x-8 text-white/60">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">100%</span>
              <span className="text-xs uppercase tracking-wider font-semibold">HSE Compliant</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">500+</span>
              <span className="text-xs uppercase tracking-wider font-semibold">Skilled Workforce</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">24/7</span>
              <span className="text-xs uppercase tracking-wider font-semibold">Project Support</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Arabic Tagline Floating */}
      <div className="absolute bottom-10 right-10 hidden lg:block">
        <p className="text-white/30 font-serif italic text-2xl dir-rtl">
          دقة في التنفيذ.. سرعة في الإنجاز
        </p>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: 'Projects Completed', value: '150+', icon: Construction },
    { label: 'Skilled Manpower', value: '500+', icon: Users },
    { label: 'Safety Record', value: '0 Incidents', icon: ShieldCheck },
    { label: 'Years Experience', value: '12+', icon: Award },
  ];

  return (
    <section className="bg-primary py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/20 mb-4">
                <stat.icon className="text-accent w-6 h-6" />
              </div>
              <div className="text-3xl md:text-4xl font-extrabold text-white mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm font-semibold uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-accent text-sm font-bold uppercase tracking-[0.3em] mb-4">Who We Are</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-ink leading-tight mb-8">
              Building the Future of Saudi Arabia with <span className="text-primary">Excellence.</span>
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Fast Finishing Contracting Company is a premier KSA-based firm specializing in high-end finishing and strategic project support. With a strong footprint in major developments like NEOM and the Red Sea Project, we understand the unique demands of the Saudi construction landscape.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our mission is simple: To provide main contractors and developers with a reliable, safety-first workforce that delivers superior quality on tight schedules.
            </p>
            
            <div className="space-y-4">
              {[
                'Aramco & NEOM Standard Compliance',
                'Certified HSE & PTW Systems',
                'Highly Skilled Multi-National Workforce',
                'State-of-the-art Equipment Fleet'
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <CheckCircle2 className="text-accent w-5 h-5 flex-shrink-0" />
                  <span className="font-bold text-ink">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000" 
                alt="Finishing Work" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-accent p-8 rounded-2xl shadow-xl hidden md:block">
              <p className="text-white text-4xl font-black mb-1">12+</p>
              <p className="text-white/80 font-bold uppercase tracking-widest text-xs">Years in KSA Market</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Finishing Works',
      desc: 'High-end interior and exterior finishing including gypsum, fit-out, and architectural details.',
      icon: Paintbrush,
      benefits: ['Precision execution', 'Premium materials', 'Architectural compliance'],
      use: 'Hotels, Luxury Villas, Commercial Hubs'
    },
    {
      title: 'EIFS & Painting',
      desc: 'Expert Exterior Insulation and Finish Systems (EIFS) and industrial-grade painting solutions.',
      icon: ShieldCheck,
      benefits: ['Energy efficiency', 'Weather resistance', 'Superior aesthetics'],
      use: 'Residential Complexes, Industrial Buildings'
    },
    {
      title: 'GRC Installation',
      desc: 'Professional installation of Glass Reinforced Concrete (GRC) for decorative facades.',
      icon: Construction,
      benefits: ['Lightweight & Durable', 'Complex designs', 'Fast installation'],
      use: 'Mosques, Government Buildings, Palaces'
    },
    {
      title: 'Manpower Supply',
      desc: 'Reliable supply of skilled and semi-skilled labor for large-scale construction needs.',
      icon: Users,
      benefits: ['Vetted professionals', 'HSE trained', 'Flexible scaling'],
      use: 'Mega Projects, Infrastructure, Civil Works'
    },
    {
      title: 'Equipment Support',
      desc: 'Providing manlifts, heavy machinery, and technical equipment with certified operators.',
      icon: Truck,
      benefits: ['Certified equipment', 'Expert operators', 'Maintenance support'],
      use: 'High-rise projects, Industrial maintenance'
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-accent text-sm font-bold uppercase tracking-[0.3em] mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-ink mb-6">Comprehensive Solutions for Mega Projects</h3>
          <p className="text-lg text-gray-600">We provide end-to-end support for the most ambitious construction projects in the Kingdom.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-sm border-b-4 border-transparent hover:border-accent shadow-sm hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-primary/5 rounded-lg flex items-center justify-center mb-6">
                <service.icon className="text-primary w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold text-ink mb-4">{service.title}</h4>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.desc}</p>
              
              <div className="space-y-2 mb-6">
                {service.benefits.map((b, i) => (
                  <div key={i} className="flex items-center text-sm text-ink font-semibold">
                    <ChevronRight className="text-accent w-4 h-4 mr-1" /> {b}
                  </div>
                ))}
              </div>
              
              <div className="pt-6 border-t border-gray-100">
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest block mb-1">Typical Use Case</span>
                <span className="text-sm font-bold text-primary">{service.use}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    { title: 'Safety Compliance', desc: 'Fully HSE-driven with certified PTW and risk assessment systems.', icon: ShieldCheck },
    { title: 'Skilled Workforce', desc: 'Vetted, multi-national professionals ready for immediate deployment.', icon: Users },
    { title: 'Fast Execution', desc: 'Optimized workflows to meet the aggressive timelines of KSA mega-projects.', icon: Clock },
    { title: 'Project Experience', desc: 'Proven track record in NEOM, Red Sea, and major urban developments.', icon: Construction },
    { title: 'Quality Assurance', desc: 'Strict QC protocols ensuring premium finishing on every square meter.', icon: Award },
    { title: 'Local Presence', desc: 'Deep understanding of Saudi regulations and logistical requirements.', icon: MapPin },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-accent text-sm font-bold uppercase tracking-[0.3em] mb-4">The Fast Advantage</h2>
            <h3 className="text-4xl font-extrabold text-ink mb-6 leading-tight">Why Industry Leaders Partner With Us.</h3>
            <p className="text-lg text-gray-600 mb-8">
              We don't just supply labor or finish walls; we provide peace of mind for project managers and developers.
            </p>
            <a href="#contact" className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors group">
              Learn more about our standards <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
            {reasons.map((reason, idx) => (
              <div key={idx} className="flex space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center">
                    <reason.icon className="text-accent w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-ink mb-1">{reason.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SafetySection = () => {
  return (
    <section id="safety" className="py-24 bg-ink text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/10 skew-x-12 transform translate-x-20"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 bg-accent px-4 py-1 rounded-full mb-6">
              <HardHat className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-widest">Safety First Culture</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
              Zero Compromise on <span className="text-accent">HSE & Compliance.</span>
            </h2>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              In the Saudi construction market, safety isn't just a requirement—it's our identity. We strictly adhere to international HSE standards and local regulations (Aramco, NEOM, Royal Commission).
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: 'PTW System', desc: 'Strict Permit To Work protocols for all high-risk activities.' },
                { title: 'Toolbox Talks', desc: 'Daily safety briefings before every shift start.' },
                { title: 'Risk Assessment', desc: 'Comprehensive JSA for every project phase.' },
                { title: 'PPE Compliance', desc: '100% mandatory high-quality safety gear.' }
              ].map((item, i) => (
                <div key={i} className="bg-white/5 p-6 rounded-lg border border-white/10">
                  <h4 className="font-bold text-accent mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-10 rounded-2xl">
              <ShieldCheck className="text-accent w-16 h-16 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Commitment</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2"></div>
                  <p className="text-gray-300">Continuous HSE training for all workforce levels.</p>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2"></div>
                  <p className="text-gray-300">Regular safety audits and incident prevention reports.</p>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2"></div>
                  <p className="text-gray-300">Emergency response planning and first-aid readiness.</p>
                </li>
              </ul>
              <div className="mt-10 pt-10 border-t border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-3xl font-black text-white">0</p>
                  <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">LTI Record</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-accent">ISO 45001</p>
                  <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Standard Alignment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      title: 'NEOM Residential Hub',
      type: 'Finishing & Manpower',
      desc: 'Delivered high-end interior finishing for 200+ units under tight deadlines.',
      img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1000'
    },
    {
      title: 'Red Sea Resort Facade',
      type: 'GRC & EIFS Installation',
      desc: 'Expert installation of decorative GRC panels and energy-efficient EIFS systems.',
      img: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=1000'
    },
    {
      title: 'Umluj Commercial Center',
      type: 'Full Fit-out Support',
      desc: 'Complete manpower and equipment support for a 50,000 sqm commercial development.',
      img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-accent text-sm font-bold uppercase tracking-[0.3em] mb-4">Our Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-ink">Delivering Excellence Across the Kingdom</h3>
          </div>
          <a href="#contact" className="text-primary font-bold flex items-center hover:text-accent transition-colors">
            View All Projects <ChevronRight className="ml-1 w-5 h-5" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-6">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <p className="text-white text-sm font-medium">{project.desc}</p>
                </div>
              </div>
              <span className="text-accent text-xs font-bold uppercase tracking-widest block mb-2">{project.type}</span>
              <h4 className="text-2xl font-bold text-ink group-hover:text-primary transition-colors">{project.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Eng. Ahmed Al-Rashid',
      role: 'Project Manager, Binladin Group',
      text: 'Fast Finishing has been our go-to partner for high-pressure finishing works. Their ability to scale manpower while maintaining strict HSE standards is impressive.',
    },
    {
      name: 'Michael Henderson',
      role: 'Operations Director, International Dev Co.',
      text: 'The quality of GRC installation at our Red Sea site was flawless. Professional team, excellent equipment, and zero safety incidents.',
    },
    {
      name: 'Sami Al-Harbi',
      role: 'Consultant, NEOM Infrastructure',
      text: 'Reliability is rare in this market. Fast Finishing delivers on their promises. Their EIFS work is top-tier and compliant with all modern energy codes.',
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-accent text-sm font-bold uppercase tracking-[0.3em] mb-4">Client Feedback</h2>
          <h3 className="text-4xl font-extrabold text-ink">Trusted by Industry Leaders</h3>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-10 rounded-sm shadow-sm relative">
              <div className="text-accent mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-600 italic mb-8 leading-relaxed">"{t.text}"</p>
              <div>
                <p className="font-bold text-ink">{t.name}</p>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-24 bg-accent relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
      </div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
          Get Your Project Done Right – <br />
          <span className="underline decoration-primary/30">On Time & Safely.</span>
        </h2>
        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
          Don't let finishing delays hold back your development. Partner with KSA's fastest-growing contracting team today.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href="#contact" className="w-full sm:w-auto bg-primary text-white px-10 py-5 rounded-sm font-bold text-xl hover:bg-ink transition-all shadow-xl">
            Request a Quote Now
          </a>
          <a href="tel:+966500000000" className="w-full sm:w-auto bg-white text-accent px-10 py-5 rounded-sm font-bold text-xl hover:bg-gray-100 transition-all">
            Call Our Experts
          </a>
        </div>
        <p className="mt-8 text-white/70 text-sm font-bold uppercase tracking-widest">
          Available for NEOM / Red Sea / Riyadh / Jeddah Projects
        </p>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <footer id="contact" className="bg-ink pt-24 pb-12 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 mb-20">
          <div>
            <div className="mb-10">
              <span className="text-3xl font-black tracking-tighter block">FAST FINISHING</span>
              <span className="text-xs font-bold tracking-[0.3em] text-accent uppercase">Contracting Company KSA</span>
            </div>
            
            <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-white/5 p-3 rounded-lg">
                  <MapPin className="text-accent w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-bold uppercase mb-1">Office Location</p>
                  <p className="text-lg">Jeddah / Riyadh / Tabuk (NEOM Support Office), KSA</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-white/5 p-3 rounded-lg">
                  <Phone className="text-accent w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-bold uppercase mb-1">Phone & WhatsApp</p>
                  <p className="text-lg">+966 50 000 0000</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-white/5 p-3 rounded-lg">
                  <Mail className="text-accent w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-bold uppercase mb-1">Email Address</p>
                  <p className="text-lg">info@fastfinishing-ksa.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-10 rounded-sm">
            <h3 className="text-2xl font-bold text-ink mb-2">Send an Inquiry</h3>
            <p className="text-gray-500 mb-8">Our team will respond within 24 hours with a preliminary quote.</p>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name" className="w-full bg-gray-50 border border-gray-200 p-4 rounded-sm text-ink focus:border-accent outline-none" />
                <input type="email" placeholder="Email Address" className="w-full bg-gray-50 border border-gray-200 p-4 rounded-sm text-ink focus:border-accent outline-none" />
              </div>
              <input type="text" placeholder="Company Name" className="w-full bg-gray-50 border border-gray-200 p-4 rounded-sm text-ink focus:border-accent outline-none" />
              <select className="w-full bg-gray-50 border border-gray-200 p-4 rounded-sm text-ink focus:border-accent outline-none">
                <option>Select Service</option>
                <option>Finishing Works</option>
                <option>Manpower Supply</option>
                <option>Equipment Support</option>
                <option>Other</option>
              </select>
              <textarea placeholder="Project Details" rows={4} className="w-full bg-gray-50 border border-gray-200 p-4 rounded-sm text-ink focus:border-accent outline-none"></textarea>
              <button className="w-full bg-accent text-white font-bold py-4 rounded-sm hover:bg-orange-600 transition-all uppercase tracking-widest">
                Submit Request
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">© 2026 Fast Finishing Contracting Company. All Rights Reserved.</p>
          <div className="flex space-x-6 text-gray-500 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">HSE Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const StickyWhatsApp = () => {
  return (
    <a 
      href="https://wa.me/966500000000" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
    >
      <MessageCircle className="w-8 h-8" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 font-bold whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <WhyChooseUs />
        <SafetySection />
        <Portfolio />
        <Testimonials />
        <CTASection />
        <Contact />
      </main>
      <StickyWhatsApp />
    </div>
  );
}
