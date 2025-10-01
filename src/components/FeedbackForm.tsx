'use client';

import { useState, FormEvent, useEffect } from 'react';
import { Feedback, FeedbackFormData } from '../types/feedback';

interface FeedbackFormProps {
  onFeedbackSubmit: (feedback: Feedback) => void;
}

export default function FeedbackForm({ onFeedbackSubmit }: FeedbackFormProps) {
  const [formData, setFormData] = useState<FeedbackFormData>({
    name: '',
    email: '',
    feedback: ''
  });
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: FormEvent): Promise<void> => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        onFeedbackSubmit(data);
        setFormData({ name: '', email: '', feedback: '' });
        setMessage('Thank you for your feedback!');
      } else {
        setMessage(data.error || 'Error submitting feedback. Please try again.');
      }
    } catch (error) {
      // Use the error variable
      console.error('Submission error:', error);
      setMessage('Error submitting feedback. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Don't render form until mounted on client
  if (!isMounted) {
    return (
      <div className="bg-gray-1000 rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-7 bg-gray-900 rounded w-1/2 mb-6"></div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-900 rounded w-1/4"></div>
            <div className="h-10 bg-gray-900 rounded"></div>
            <div className="h-4 bg-gray-900 rounded w-1/4"></div>
            <div className="h-10 bg-gray-900 rounded"></div>
            <div className="h-4 bg-gray-900 rounded w-1/4"></div>
            <div className="h-24 bg-gray-900 rounded"></div>
            <div className="h-10 bg-gray-900 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-1000 rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold text-gray-300 mb-6">
        Share Your Feedback
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
            Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your name"
            autoComplete="name"
            data-lpignore="true"
            data-form-type="other"
            suppressHydrationWarning
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your email"
            autoComplete="email"
            data-lpignore="true"
            data-form-type="other"
            suppressHydrationWarning
          />
        </div>

        <div>
          <label htmlFor="feedback" className="block text-sm font-medium text-gray-300 mb-1">
            Feedback *
          </label>
          <textarea
            id="feedback"
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            required
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Share your thoughts..."
            data-lpignore="true"
            suppressHydrationWarning
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
        >
          {submitting ? 'Submitting...' : 'Submit Feedback'}
        </button>

        {message && (
          <div className={`p-3 rounded-md ${
            message.includes('Error') 
              ? 'bg-red-100 text-red-700' 
              : 'bg-green-100 text-green-700'
          }`}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
}