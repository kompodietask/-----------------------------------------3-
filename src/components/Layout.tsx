import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Clock, Facebook, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../utils/cn';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Αρχική', path: '/' },
    { name: 'Ποιοι Είμαστε', path: '/about' },
    { name: 'Υπηρεσίες', path: '/services' },
    { name: 'Συχνές Ερωτήσεις', path: '/faq' },
    { name: 'Επικοινωνία', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-orange-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform">
              <span className="text-white font-bold text-xl">LG</span>
            </div>
            <div className="flex flex-col">
              <span className="text-orange-600 font-bold text-lg leading-tight uppercase tracking-wider">Λίνα Γαλανοπούλου</span>
              <span className="text-gray-500 text-xs font-medium uppercase tracking-widest">Οδοντίατρος Μαρούσι</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-orange-500",
                  location.pathname === link.path ? "text-orange-600" : "text-gray-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-orange-500 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-200 active:scale-95"
            >
              Κλείστε Ραντεβού
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-600 hover:text-orange-500 transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-orange-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-3 py-4 text-base font-semibold rounded-lg transition-colors",
                    location.pathname === link.path 
                      ? "bg-orange-50 text-orange-600" 
                      : "text-gray-600 hover:bg-orange-50 hover:text-orange-500"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-orange-500 text-white px-6 py-4 rounded-xl text-lg font-bold shadow-lg shadow-orange-100"
                >
                  Κλείστε Ραντεβού
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-50 border-t border-orange-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">LG</span>
              </div>
              <span className="text-orange-600 font-bold text-lg uppercase tracking-wider">Λίνα Γαλανοπούλου</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Υψηλού επιπέδου οδοντιατρικές υπηρεσίες με εστίαση στην αισθητική και την εξατομικευμένη φροντίδα στο Μαρούσι.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-orange-100 flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-white transition-all shadow-sm">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-orange-100 flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-white transition-all shadow-sm">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold mb-6 uppercase tracking-widest text-xs">Υπηρεσίες</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Προληπτική Οδοντιατρική</Link></li>
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Αισθητική Οδοντιατρική</Link></li>
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Εμφυτεύματα</Link></li>
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Προσθετική</Link></li>
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Καθαρισμός</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold mb-6 uppercase tracking-widest text-xs">Επικοινωνία</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-orange-500 shrink-0" />
                <span>Κωστή Παλαμά 1, Μαρούσι 151 26</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-orange-500 shrink-0" />
                <a href="tel:2106147188" className="hover:text-orange-500 transition-colors">21 0614 7188</a>
              </li>
              <li className="flex items-start space-x-3">
                <Clock size={18} className="text-orange-500 shrink-0" />
                <div>
                  <p>Δευτ - Παρ: 16:00 - 21:00</p>
                  <p className="text-xs opacity-75">(Κατόπιν ραντεβού)</p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold mb-6 uppercase tracking-widest text-xs">Τοποθεσία</h4>
            <div className="rounded-xl overflow-hidden h-40 border border-orange-100 grayscale hover:grayscale-0 transition-all duration-500">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1m3!1d3141.71456204043!2d23.8055556!3d38.0544444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a1993455555555%3A0x5555555555555555!2sKostis%20Palamas%201%2C%20Marousi%20151%2026!5e0!3m2!1sen!2sgr!4v1620000000000!5m2!1sen!2sgr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                referrerPolicy="no-referrer"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="border-t border-orange-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Λίνα Γαλανοπούλου. Με επιφύλαξη παντός δικαιώματος.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-orange-500 transition-colors">Πολιτική Απορρήτου</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Όροι Χρήσης</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-orange-100 selection:text-orange-900">
      <Navbar />
      <main className="pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
};
