import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, MapPin, CheckCircle2, Stethoscope } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold text-gray-900 mb-6 tracking-tight">Ποιοι Είμαστε</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Γνωρίστε τη Λίνα Γαλανοπούλου και τη φιλοσοφία μας για την οδοντιατρική φροντίδα.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Η Λίνα Γαλανοπούλου</h2>
                <div className="prose prose-lg text-gray-600 leading-relaxed space-y-6">
                  <p>
                    Η οδοντιατρική μονάδα της Λίνας Γαλανοπούλου βρίσκεται στο Μαρούσι, στην οδό Κωστή Παλαμά 1, και προσφέρει ολοκληρωμένες υπηρεσίες για την υγεία του στόματος.
                  </p>
                  <p>
                    Η Γαλανοπούλου είναι απόφοιτη της Οδοντιατρικής Σχολής του Εθνικού και Καποδιστριακού Πανεπιστημίου Αθηνών, ενώ έχει επιπλέον εξειδικευτεί μέσω μεταπτυχιακών σπουδών στην αισθητική οδοντιατρική στο St. Ann's centre for postgraduate dental studies στο Manchester, καθώς και στην Πανεπιστημιακή Οδοντιατρική Κλινική της Βιέννης.
                  </p>
                  <p>
                    Με αυτήν τη σφαιρική εκπαίδευση, παρέχει υψηλού επιπέδου υπηρεσίες με εστίαση στην αισθητική και την εξατομικευμένη φροντίδα των ασθενών. Η επαγγελματική της διαδρομή περιλαμβάνει εργασία σε κλινική του Manchester καθώς και συμμετοχή σε επιστημονικά συνέδρια.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-orange-50 p-8 rounded-[32px] border border-orange-100">
                  <GraduationCap className="text-orange-500 mb-4" size={32} />
                  <h3 className="font-bold text-gray-900 mb-2">Εκπαίδευση</h3>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• ΕΚΠΑ (Αθήνα)</li>
                    <li>• St. Ann's (Manchester)</li>
                    <li>• Πανεπιστήμιο Βιέννης</li>
                  </ul>
                </div>
                <div className="bg-orange-50 p-8 rounded-[32px] border border-orange-100">
                  <Award className="text-orange-500 mb-4" size={32} />
                  <h3 className="font-bold text-gray-900 mb-2">Εξειδίκευση</h3>
                  <p className="text-sm text-gray-600">
                    Αισθητική Οδοντιατρική, Εμφυτεύματα και Προσθετική.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-[48px] overflow-hidden shadow-2xl border-8 border-white"
              >
                <img 
                  src="https://picsum.photos/seed/dentist-portrait/800/1000" 
                  alt="Λίνα Γαλανοπούλου" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-[32px] shadow-xl border border-orange-50 flex items-center space-x-4">
                <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white">
                  <Stethoscope size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">15+ Έτη</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">Εμπειρίας</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Η Φιλοσοφία μας</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Πιστεύουμε ότι η οδοντιατρική φροντίδα πρέπει να είναι μια ευχάριστη εμπειρία που συνδυάζει την υγεία με την αισθητική.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Εξατομίκευση",
                text: "Κάθε σχέδιο θεραπείας είναι μοναδικό και προσαρμοσμένο στις δικές σας ανάγκες και επιθυμίες."
              },
              {
                title: "Τεχνολογία",
                text: "Επενδύουμε σε σύγχρονο εξοπλισμό για να προσφέρουμε τις πιο εξελιγμένες και ανώδυνες λύσεις."
              },
              {
                title: "Εμπιστοσύνη",
                text: "Χτίζουμε μακροχρόνιες σχέσεις με τους ασθενείς μας βασισμένες στην ειλικρίνεια και τον επαγγελματισμό."
              }
            ].map((value, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="mb-6 text-orange-500">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
