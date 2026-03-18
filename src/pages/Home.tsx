import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, Sparkles, HeartPulse, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const reviews = [
    {
      name: "DORA MARIA PERDIKI",
      text: "Η καλύτερη οδοντίατρος, εμπνέει εμπιστοσύνη από την πρώτη στιγμή χάρις στην εμπειρία της και την αποτελεσματικότητά της.",
      rating: 5
    },
    {
      name: "Katerina Lerouni",
      text: "Έκανα προσθετική πάνω στο εμφύτευμα μου καθώς κ.σφραγισματα κ έμεινα απόλυτα ευχαριστημένη!",
      rating: 5
    },
    {
      name: "marilena hadjilogiou",
      text: "Τα 5 αστέρια είναι λίγα!! Άρτια καταρτισμένη επιστήμονας με γνώσεις και επαγγελματισμό, αλλά πάνω από όλα...",
      rating: 5
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-50/50 rounded-l-[100px] hidden lg:block" />
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 bg-orange-50 border border-orange-100 px-4 py-2 rounded-full mb-6">
                <Sparkles size={16} className="text-orange-500" />
                <span className="text-orange-600 text-xs font-bold uppercase tracking-widest">Αισθητική Οδοντιατρική στο Μαρούσι</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-[1.1] mb-8 tracking-tight">
                Χαμόγελο που <br />
                <span className="text-orange-500 italic font-serif">εμπνέει</span> εμπιστοσύνη
              </h1>
              <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
                Η Λίνα Γαλανοπούλου προσφέρει εξειδικευμένες οδοντιατρικές υπηρεσίες με έμφαση στην αισθητική και την εξατομικευμένη φροντίδα για ένα υγιές και λαμπερό χαμόγελο.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/contact"
                  className="bg-orange-500 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-orange-600 transition-all shadow-xl shadow-orange-200 flex items-center justify-center group"
                >
                  Κλείστε Ραντεβού
                  <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/services"
                  className="bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-gray-50 transition-all flex items-center justify-center"
                >
                  Οι Υπηρεσίες μας
                </Link>
              </div>
              <div className="mt-12 flex items-center space-x-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-orange-100 flex items-center justify-center overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="Patient" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-orange-400">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-sm text-gray-500 font-medium">5,020+ Αξιολογήσεις Ασθενών</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/dentist-office/800/1000" 
                  alt="Οδοντιατρείο Λίνα Γαλανοπούλου" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 z-20 bg-white p-8 rounded-[32px] shadow-2xl border border-orange-50 max-w-[280px] hidden md:block">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
                    <ShieldCheck size={24} />
                  </div>
                  <span className="font-bold text-gray-900 leading-tight">Εγγυημένη <br />Ποιότητα</span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Σύγχρονες μέθοδοι και εξοπλισμός τελευταίας τεχνολογίας για ανώδυνη θεραπεία.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold text-orange-500 uppercase tracking-[0.3em] mb-4">Γιατί να μας επιλέξετε</h2>
            <p className="text-4xl font-bold text-gray-900 tracking-tight">Φροντίδα που κάνει τη διαφορά</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Sparkles className="text-orange-500" />,
                title: "Αισθητική Εξειδίκευση",
                desc: "Μεταπτυχιακές σπουδές στο Manchester και τη Βιέννη στην αισθητική οδοντιατρική."
              },
              {
                icon: <HeartPulse className="text-orange-500" />,
                title: "Εξατομικευμένη Φροντίδα",
                desc: "Κάθε ασθενής είναι μοναδικός. Σχεδιάζουμε τη θεραπεία που ταιριάζει στις ανάγκες σας."
              },
              {
                icon: <ShieldCheck className="text-orange-500" />,
                title: "Σύγχρονες Μέθοδοι",
                desc: "Χρήση προηγμένης τεχνολογίας για αποτελεσματικές και ανώδυνες οδοντιατρικές πράξεις."
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[32px] border border-orange-50 shadow-sm hover:shadow-xl hover:shadow-orange-100/50 transition-all"
              >
                <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-8">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-xl">
              <h2 className="text-xs font-bold text-orange-500 uppercase tracking-[0.3em] mb-4">Αξιολογήσεις</h2>
              <p className="text-4xl font-bold text-gray-900 tracking-tight">Τι λένε οι ασθενείς μας</p>
            </div>
            <div className="mt-6 md:mt-0 flex items-center space-x-2">
              <span className="text-2xl font-bold text-gray-900">5.0</span>
              <div className="flex text-orange-400">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <span className="text-gray-400 text-sm font-medium">(20 Google Reviews)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <div key={idx} className="bg-stone-50 p-8 rounded-[32px] border border-gray-100">
                <div className="flex text-orange-400 mb-6">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 italic mb-8 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-orange-200 flex items-center justify-center font-bold text-orange-700">
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{review.name}</p>
                    <p className="text-xs text-gray-400 uppercase tracking-widest">Ασθενής</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-orange-500 rounded-[48px] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl shadow-orange-200">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-10 left-10 w-64 h-64 border-4 border-white rounded-full" />
              <div className="absolute bottom-10 right-10 w-96 h-96 border-4 border-white rounded-full" />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
                Είστε έτοιμοι για ένα <br />λαμπερό χαμόγελο;
              </h2>
              <p className="text-orange-50 text-xl mb-12 max-w-2xl mx-auto opacity-90">
                Κλείστε το ραντεβού σας σήμερα και ξεκινήστε το ταξίδι σας προς την τέλεια στοματική υγεία.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Link
                  to="/contact"
                  className="bg-white text-orange-600 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-orange-50 transition-all shadow-xl active:scale-95"
                >
                  Κλείστε Ραντεβού
                </Link>
                <a
                  href="tel:2106147188"
                  className="flex items-center text-white text-xl font-bold hover:underline"
                >
                  <Phone size={24} className="mr-3" />
                  21 0614 7188
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
