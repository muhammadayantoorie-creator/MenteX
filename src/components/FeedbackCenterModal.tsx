import React, { useState } from 'react';
import { MessageSquare, Star, Send, X, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FeedbackCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUserRole: string;
  currentUserEmail?: string;
}

export default function FeedbackCenterModal({
  isOpen,
  onClose,
  currentUserRole,
  currentUserEmail,
}: FeedbackCenterModalProps) {
  const [rating, setRating] = useState<number>(5);
  const [category, setCategory] = useState<'Bug' | 'Feature' | 'Usability' | 'General'>('General');
  const [comments, setComments] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comments.trim() || submitting) return;

    setSubmitting(true);
    try {
      await fetch('/api/v1/feedback/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          rating,
          comments,
          userRole: currentUserRole,
          userEmail: currentUserEmail,
        }),
      });

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setComments('');
        onClose();
      }, 1800);
    } catch (err) {
      console.error('Feedback submit error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden relative"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 to-amber-600 p-6 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Feedback & Suggestions</h3>
                <p className="text-xs text-orange-100 font-medium">Help us optimize MenteX Enterprise</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form / Submitted body */}
          <div className="p-6">
            {submitted ? (
              <div className="text-center py-8 space-y-3 animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">Thank You for Your Feedback!</h4>
                <p className="text-xs text-gray-500 max-w-xs mx-auto">
                  Your feedback has been logged in the MenteX system metrics dashboard for our engineering team.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                {/* Rating selection */}
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">
                    Overall Experience Rating
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className={`p-2 rounded-xl border transition-all cursor-pointer ${
                          rating >= star
                            ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                            : 'bg-gray-50 dark:bg-slate-800 text-gray-400 border-gray-200 dark:border-slate-700'
                        }`}
                      >
                        <Star className="w-5 h-5 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Category Selection */}
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">Feedback Category</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['General', 'Bug', 'Feature', 'Usability'] as const).map((cat) => (
                      <button
                        type="button"
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`py-2 px-3 rounded-xl border font-bold transition-all text-center cursor-pointer ${
                          category === cat
                            ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                            : 'bg-slate-50 dark:bg-slate-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-slate-700'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Comments text area */}
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">
                    Comments or Suggestions
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    placeholder="Describe any issues, user experience improvements, or feature requests..."
                    className="w-full p-3.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 focus:border-orange-500 rounded-2xl outline-hidden text-gray-900 dark:text-white transition-all resize-none"
                  />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-300 font-bold hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting || !comments.trim()}
                    className="px-6 py-2.5 bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-md shadow-orange-600/20 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Submitting...' : 'Submit Feedback'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
