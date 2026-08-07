import React, { useState } from 'react';
import { 
  HelpCircle, Search, MessageSquare, Mail, Phone, FileText, 
  Video, BookOpen, ChevronDown, ChevronUp, Send, CheckCircle2, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Student' | 'Teacher' | 'Admin';
}

const FAQS: FAQ[] = [
  {
    id: 'f1',
    question: 'How does collision-free seat allocation work?',
    answer: 'MenteX utilizes a double-blind mathematical matrix algorithm. It guarantees that no two students from the same course or department sit adjacent to each other in any exam hall, eliminating neighbor cheating.',
    category: 'Admin'
  },
  {
    id: 'f2',
    question: 'Where can students download their QR Admit Cards?',
    answer: 'Students can log into the Student Portal using their institutional email, select "My Exam Schedule", and click "Download QR Admit Card" to export a cryptographically signed PDF.',
    category: 'Student'
  },
  {
    id: 'f3',
    question: 'How do faculty invigilators mark exam hall attendance?',
    answer: 'Invigilators log into the Teacher Portal on mobile or tablet, launch the "QR Admit Scanner", and scan each student candidate’s QR code upon hall entry.',
    category: 'Teacher'
  },
  {
    id: 'f4',
    question: 'What happens if a student forgets their physical ID card?',
    answer: 'Invigilators can perform a digital email/roll number search in the Teacher Portal QR Scanner tool to verify candidate credentials and photo records.',
    category: 'General'
  },
  {
    id: 'f5',
    question: 'Can faculty duty allocations be swapped between teachers?',
    answer: 'Yes. Faculty members can submit a Duty Swap Request via the Teacher Portal. Once approved by the Controller of Examinations, the matrix updates automatically.',
    category: 'Teacher'
  }
];

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaq, setOpenFaq] = useState<string | null>('f1');
  const [showLiveChatModal, setShowLiveChatModal] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    { sender: 'bot', text: 'Hello! I am the MenteX Virtual AI Assistant. How can I assist with examination schedules or portal access today?' }
  ]);
  const [inputMsg, setInputMsg] = useState<string>('');

  const filteredFaqs = FAQS.filter(
    f => f.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
         f.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const userText = inputMsg;
    setChatMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInputMsg('');

    setTimeout(() => {
      setChatMessages(prev => [
        ...prev, 
        { sender: 'bot', text: `Thank you for your message regarding "${userText}". An Exam Control Desk representative or automated guide will assist you shortly.` }
      ]);
    }, 800);
  };

  return (
    <section id="help-center-section" className="py-16 bg-[#FFFDF8] border-b border-[#E6EFE9] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-black uppercase text-[#2E7D5B] tracking-wider bg-[#DFF8EB] px-3 py-1 rounded-full border border-[#B3E3CA]">
            Support & Knowledge Base
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1F2937] tracking-tight mt-2">
            Enterprise Help Center & FAQs
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] font-medium mt-1">
            Search articles, explore user guides, watch video tutorials, or initiate a live support chat.
          </p>

          {/* Search Help Bar */}
          <div className="mt-6 relative max-w-xl mx-auto">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search FAQs, seating rules, QR cards, duty rosters..."
              className="w-full pl-11 pr-4 py-3.5 text-xs sm:text-sm bg-white border border-[#E6EFE9] rounded-2xl shadow-xs focus:outline-none focus:ring-2 focus:ring-[#4CAF88] font-medium text-[#1F2937]"
            />
          </div>
        </div>

        {/* Quick Help Channels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          
          <div className="bg-white p-5 rounded-2xl border border-[#E6EFE9] shadow-xs hover:border-[#4CAF88] transition-all flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#DFF8EB] text-[#2E7D5B] flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-[#1F2937]">Live Support Chat</h4>
                <p className="text-[10px] text-gray-500 font-medium">Instant AI Assistant</p>
              </div>
            </div>
            <button
              onClick={() => setShowLiveChatModal(true)}
              className="w-full bg-[#4CAF88] hover:bg-[#3d9874] text-white text-xs font-bold py-2 rounded-xl transition-all cursor-pointer"
            >
              Launch Live Chat
            </button>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E6EFE9] shadow-xs hover:border-[#4CAF88] transition-all flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center">
                <Video className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-[#1F2937]">Video Tutorials</h4>
                <p className="text-[10px] text-gray-500 font-medium">5 Guided Modules</p>
              </div>
            </div>
            <a
              href="#features"
              className="w-full text-center bg-gray-100 hover:bg-gray-200 text-[#1F2937] text-xs font-bold py-2 rounded-xl transition-all"
            >
              Watch Video Guides
            </a>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E6EFE9] shadow-xs hover:border-[#4CAF88] transition-all flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#15803D] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-[#1F2937]">System Documentation</h4>
                <p className="text-[10px] text-gray-500 font-medium">User Manual v4.9</p>
              </div>
            </div>
            <a
              href="#contact"
              className="w-full text-center bg-gray-100 hover:bg-gray-200 text-[#1F2937] text-xs font-bold py-2 rounded-xl transition-all"
            >
              Read Documentation
            </a>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E6EFE9] shadow-xs hover:border-[#4CAF88] transition-all flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-[#1F2937]">Email & Phone Desk</h4>
                <p className="text-[10px] text-gray-500 font-medium">exams@university.edu</p>
              </div>
            </div>
            <a
              href="mailto:exams@university.edu.pk"
              className="w-full text-center bg-gray-100 hover:bg-gray-200 text-[#1F2937] text-xs font-bold py-2 rounded-xl transition-all"
            >
              Contact Support
            </a>
          </div>

        </div>

        {/* FAQs Accordion List */}
        <div className="max-w-3xl mx-auto bg-white p-6 sm:p-8 rounded-3xl border border-[#E6EFE9] shadow-md space-y-3">
          <h3 className="text-lg font-black text-[#1F2937] mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#2E7D5B]" />
            <span>Frequently Asked Questions</span>
          </h3>

          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id} className="border border-[#E6EFE9] rounded-2xl overflow-hidden transition-all">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full p-4 text-left font-bold text-xs sm:text-sm text-[#1F2937] bg-gray-50/60 hover:bg-[#F2FFF8] flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-[#2E7D5B] shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="p-4 text-xs text-[#4B5563] font-medium leading-relaxed bg-white border-t border-[#E6EFE9]"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <p className="text-xs text-gray-500 text-center py-6">No articles matching "{searchQuery}"</p>
          )}
        </div>

      </div>

      {/* Live Chat Drawer / Modal */}
      <AnimatePresence>
        {showLiveChatModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl max-w-md w-full p-6 relative shadow-2xl border border-[#E6EFE9] flex flex-col h-[520px]"
            >
              <button
                onClick={() => setShowLiveChatModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-[#1F2937] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                <div className="w-9 h-9 rounded-xl bg-[#4CAF88] text-white flex items-center justify-center font-bold">
                  <MessageSquare className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-[#1F2937]">MenteX Live Assistant</h3>
                  <p className="text-[10px] text-[#2E7D5B] font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-[#4CAF88] rounded-full animate-ping" /> Online & Active
                  </p>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto py-4 space-y-3">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl text-xs font-medium leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#4CAF88] text-white rounded-br-none'
                          : 'bg-gray-100 text-[#1F2937] border border-[#E6EFE9] rounded-bl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Box */}
              <form onSubmit={handleSendChatMessage} className="pt-3 border-t border-gray-100 flex items-center gap-2">
                <input
                  type="text"
                  value={inputMsg}
                  onChange={(e) => setInputMsg(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 px-3.5 py-2.5 text-xs bg-gray-50 border border-[#E6EFE9] rounded-xl outline-none focus:ring-2 focus:ring-[#4CAF88] font-medium"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-[#4CAF88] hover:bg-[#3d9874] text-white rounded-xl transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
