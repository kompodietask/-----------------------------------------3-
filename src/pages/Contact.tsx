import React from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Mail, Clock, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold text-gray-900 mb-6 tracking-tight">Επικοινωνία</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Είμαστε εδώ για να απαντήσουμε σε κάθε σας ερώτηση και να προγραμματίσουμε το ραντεβού σας.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-12">Στοιχεία Επικοινωνίας</h2>
              <div className="space-y-10">
                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 shrink-0">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Διεύθυνση</h4>
                    <p className="text-gray-500">Κωστή Παλαμά 1, Μαρούσι 151 26</p>
                    <a 
                      href="https://www.google.com/maps/dir/?api=1&destination=Kostis+Palamas+1+Marousi+151+26" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-orange-500 text-sm font-bold hover:underline mt-2 inline-block"
                    >
                      Λήψη Οδηγιών
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 shrink-0">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Τηλέφωνο</h4>
                    <p className="text-gray-500">21 0614 7188</p>
                    <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">Δευτ - Παρ: 16:00 - 21:00</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 shrink-0">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Email</h4>
                    <p className="text-gray-500">info@galanopoulou-dentist.gr</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 shrink-0">
                    <Clock size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Ωράριο Λειτουργίας</h4>
                    <div className="text-gray-500 space-y-1">
                      <p>Δευτέρα - Παρασκευή: 16:00 – 21:00</p>
                      <p>Σάββατο - Κυριακή: Κλειστά</p>
                      <p className="text-xs italic mt-2">* Οι επισκέψεις γίνονται κατόπιν ραντεβού</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-stone-50 p-10 md:p-16 rounded-[48px] border border-gray-100">
              <div className="flex items-center space-x-3 mb-8">
                <MessageSquare className="text-orange-500" />
                <h3 className="text-2xl font-bold text-gray-900">Στείλτε μας μήνυμα</h3>
              </div>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest text-[10px]">Όνομα</label>
                    <input 
                      type="text" 
                      className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                      placeholder="Το όνομά σας"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest text-[10px]">Τηλέφωνο</label>
                    <input 
                      type="tel" 
                      className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                      placeholder="Το τηλέφωνό σας"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest text-[10px]">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                    placeholder="Το email σας"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest text-[10px]">Μήνυμα</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none"
                    placeholder="Πώς μπορούμε να σας βοηθήσουμε;"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-orange-500 text-white py-5 rounded-2xl text-lg font-bold hover:bg-orange-600 transition-all shadow-xl shadow-orange-200 flex items-center justify-center group"
                >
                  Αποστολή Μηνύματος
                  <Send size={20} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[500px] w-full relative grayscale hover:grayscale-0 transition-all duration-1000">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1m3!1d3141.71456204043!2d23.8055556!3d38.0544444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a1993455555555%3A0x5555555555555555!2sKostis%20Palamas%201%2C%20Marousi%20151%2026!5e0!3m2!1sen!2sgr!4v1620000000000!5m2!1sen!2sgr" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
          referrerPolicy="no-referrer"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
