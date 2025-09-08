import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useTickets } from '../../context/TicketContext';
import { useAuth } from '../../context/AuthContext';
import { TICKET_CATEGORIES, TicketCategory } from '../../types';
import emailjs from '@emailjs/browser';

interface CreateTicketFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORY_EMAIL_MAP: Record<TicketCategory, string> = {
  sis: "govindaraj.m@klu.ac.in",
  lms: "p.ponnurajan@klu.ac.in",
  mail_id: "harishs1520@gmail.com",
  abc_deb_id: "t.marimuthu@klu.ac.in",
  fees_payment: "cdoeassistant@klu.ac.in",
  name_dob_correction: "cdoeassistant@klu.ac.in",
  requests: "studentsupport@klu.ac.in",
  other: "cdoeassistant@klu.ac.in",
};

const CreateTicketForm: React.FC<CreateTicketFormProps> = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TicketCategory>('other');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { createTicket } = useTickets();
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmitting(true);

    try {
      // 1. Create ticket
      createTicket({
        title: title.trim(),
        description: description.trim(),
        category,
        priority,
        status: 'open',
        studentId: user.id,
        studentName: user.name,
        studentEmail: user.email,
      });

      // 2. Prepare dynamic email recipient
      const recipientEmail = CATEGORY_EMAIL_MAP[category];

      // 3. Prepare EmailJS params
      const templateParams = {
        title: title.trim(),
        description: description.trim(),
        category,
        priority,
        student_name: user.name,
        student_email: user.email,
        to_email: recipientEmail, // dynamic recipient
      };

      console.log("📨 Sending email with params:", templateParams);

      // 4. Send email (using Vite env vars)
      const result = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY"
      );

      console.log('✅ EmailJS result:', result);

      // Reset form
      setTitle('');
      setDescription('');
      setCategory('other');
      setPriority('medium');
      onClose();
    } catch (error) {
      console.error('❌ Error creating ticket or sending email:', error);
      alert("Email sending failed. Check console for details.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={onClose} />

        <div className="inline-block w-full max-w-lg p-6 my-8 text-left align-middle transition-all transform bg-white shadow-xl rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Create Support Ticket</h3>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Issue Title *
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Brief description of your issue"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Issue Category *
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value as TicketCategory)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                required
              >
                {Object.entries(TICKET_CATEGORIES).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Detailed Description *
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Please provide detailed information about the issue..."
                required
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !title.trim() || !description.trim()}
                className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 border border-transparent rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:from-blue-400 disabled:to-purple-400 transition-all"
              >
                {isSubmitting ? 'Creating...' : 'Create Ticket'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateTicketForm;
