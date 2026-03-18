import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ShieldCheck, HeartPulse, Microscope, Smile, Activity } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Sparkles className="text-orange-500" size={32} />,
      title: "Αισθητική Οδοντιατρική",
      description: "Λεύκανση, όψεις πορσελάνης και σύνθετης ρητίνης για ένα τέλειο χαμόγελο.",
      features: ["Λεύκανση δοντιών", "Όψεις πορσελάνης", "Bonding", "Smile Design"]
    },
    {
      icon: <Microscope className="text-orange-500" size={32} />,
      title: "Εμφυτεύματα",
      description: "Σύγχρονες λύσεις για την αντικατάσταση ελλειπόντων δοντιών με μόνιμο αποτέλεσμα.",
      features: ["Τοποθέτηση εμφυτευμάτων", "Προσθετική επί εμφυτευμάτων", "Οστική ανάπλαση"]
    },
    {
      icon: <ShieldCheck className="text-orange-500" size={32} />,
      title: "Προληπτική Οδοντιατρική",
      description: "Η βάση για ένα υγιές στόμα. Τακτικοί έλεγχοι και πρόληψη παθήσεων.",
      features: ["Καθαρισμός", "Φθορίωση", "Προληπτικές εμφράξεις", "Έλεγχος ούλων"]
    },
    {
      icon: <Smile className="text-orange-500" size={32} />,
      title: "Προσθετική",
      description: "Αποκατάσταση της λειτουργικότητας και της αισθητικής με στεφάνες και γέφυρες.",
      features: ["Στεφάνες (θήκες)", "Γέφυρες", "Ολικές οδοντοστοιχίες", "Μερικές οδοντοστοιχίες"]
    },
    {
      icon: <HeartPulse className="text-orange-500" size={32} />,
      title: "Γενική Οδοντιατρική",
      description: "Θεραπεία τερηδόνας, σφραγίσματα και αντιμετώπιση πόνου.",
      features: ["Σφραγίσματα ρητίνης", "Ενδοδοντία (απονεύρωση)", "Εξαγωγές", "Περιοδοντολογία"]
    },
    {
      icon: <Activity className="text-orange-500" size={32} />,
      title: "Παιδοδοντία",
      description: "Εξειδικευμένη φροντίδα για τους μικρούς μας φίλους σε ένα ευχάριστο περιβάλλον.",
      features: ["Πρώτη επίσκεψη", "Πρόληψη", "Εκπαίδευση στοματικής υγιεινής"]
    }
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold text-gray-900 mb-6 tracking-tight">Οι Υπηρεσίες μας</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Προσφέρουμε ένα πλήρες φάσμα οδοντιατρικών υπηρεσιών με χρήση σύγχρονων μεθόδων και υλικών υψηλής ποιότητας.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white p-10 rounded-[40px] border border-orange-50 shadow-sm hover:shadow-2xl hover:shadow-orange-100/50 transition-all duration-500"
              >
                <div className="w-20 h-20 bg-orange-50 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-500">
                  {React.cloneElement(service.icon as React.ReactElement, { 
                    className: "transition-colors duration-500 group-hover:text-white" 
                  })}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-500 mb-8 leading-relaxed">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center text-sm text-gray-600 font-medium">
                      <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Η Διαδικασία μας</h2>
            <p className="text-gray-500">Πώς εργαζόμαστε για το δικό σας χαμόγελο</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Διάγνωση", desc: "Πλήρης έλεγχος και ακτινογραφικός έλεγχος αν απαιτείται." },
              { step: "02", title: "Συζήτηση", desc: "Ανάλυση των ευρημάτων και συζήτηση των επιλογών σας." },
              { step: "03", title: "Σχέδιο", desc: "Δημιουργία εξατομικευμένου πλάνου θεραπείας και κόστους." },
              { step: "04", title: "Θεραπεία", desc: "Εκτέλεση των εργασιών με έμφαση στην άνεση και την ποιότητα." }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="text-6xl font-black text-orange-100 mb-4">{item.step}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
