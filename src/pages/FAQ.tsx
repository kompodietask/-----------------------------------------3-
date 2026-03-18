import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Lightbulb, CheckCircle2 } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="border-b border-orange-100">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left group"
      >
        <span className="text-lg font-bold text-gray-900 group-hover:text-orange-500 transition-colors">
          {question}
        </span>
        <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-600 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      question: "Κάθε πότε πρέπει να κάνω καθαρισμό;",
      answer: "Συνήθως προτείνεται καθαρισμός κάθε 6 μήνες. Ωστόσο, ανάλογα με τις ανάγκες του κάθε ασθενούς και την κατάσταση των ούλων του, το διάστημα αυτό μπορεί να διαφέρει (π.χ. κάθε 3-4 μήνες σε περιπτώσεις περιοδοντίτιδας)."
    },
    {
      question: "Είναι επώδυνη η τοποθέτηση εμφυτεύματος;",
      answer: "Η διαδικασία γίνεται με τοπική αναισθησία και είναι εντελώς ανώδυνη. Μετά την επέμβαση, τυχόν ενοχλήσεις αντιμετωπίζονται εύκολα με κοινά παυσίπονα."
    },
    {
      question: "Πόσο διαρκεί η λεύκανση δοντιών;",
      answer: "Το αποτέλεσμα της λεύκανσης μπορεί να διαρκέσει από 1 έως 3 χρόνια, ανάλογα με τις συνήθειες του ασθενούς (κάπνισμα, κατανάλωση καφέ, τσαγιού κ.λπ.) και τη στοματική υγιεινή."
    },
    {
      question: "Τι είναι οι όψεις πορσελάνης;",
      answer: "Είναι πολύ λεπτές φλούδες πορσελάνης που συγκολλούνται στην πρόσθια επιφάνεια των δοντιών για να διορθώσουν το χρώμα, το σχήμα ή τη θέση τους, προσφέροντας ένα μόνιμο και φυσικό αισθητικό αποτέλεσμα."
    },
    {
      question: "Πονάει η απονεύρωση;",
      answer: "Όχι, η ενδοδοντική θεραπεία (απονεύρωση) γίνεται για να σταματήσει ο πόνος που προκαλείται από φλεγμονή ή μόλυνση του νεύρου. Με τη σύγχρονη αναισθησία, η διαδικασία είναι άνετη για τον ασθενή."
    }
  ];

  const tips = [
    {
      title: "Σωστό Βούρτσισμα",
      desc: "Βουρτσίστε τα δόντια σας τουλάχιστον δύο φορές την ημέρα για 2 λεπτά, χρησιμοποιώντας κυκλικές κινήσεις."
    },
    {
      title: "Οδοντικό Νήμα",
      desc: "Η χρήση νήματος είναι απαραίτητη καθημερινά για τον καθαρισμό των μεσοδόντιων διαστημάτων όπου δεν φτάνει η οδοντόβουρτσα."
    },
    {
      title: "Περιορίστε τη Ζάχαρη",
      desc: "Η συχνή κατανάλωση ζάχαρης και αναψυκτικών αυξάνει τον κίνδυνο τερηδόνας. Προτιμήστε νερό και υγιεινά σνακ."
    },
    {
      title: "Αλλαγή Οδοντόβουρτσας",
      desc: "Αντικαταστήστε την οδοντόβουρτσά σας κάθε 3 μήνες ή νωρίτερα αν οι τρίχες της έχουν φθαρεί."
    }
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold text-gray-900 mb-6 tracking-tight">Συχνές Ερωτήσεις & Tips</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Λύστε τις απορίες σας και μάθετε πώς να διατηρείτε το χαμόγελό σας υγιές και λαμπερό.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-12">Συχνές Απορίες</h2>
              <div className="space-y-2">
                {faqs.map((faq, idx) => (
                  <FAQItem key={idx} question={faq.question} answer={faq.answer} />
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-orange-500 rounded-[40px] p-10 text-white sticky top-32">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
                  <Lightbulb size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-6">Tips για Καλή Στοματική Υγεία</h3>
                <div className="space-y-8">
                  {tips.map((tip, idx) => (
                    <div key={idx} className="flex items-start space-x-4">
                      <div className="mt-1">
                        <CheckCircle2 size={20} className="text-orange-200" />
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">{tip.title}</h4>
                        <p className="text-sm text-orange-50 opacity-80 leading-relaxed">{tip.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
