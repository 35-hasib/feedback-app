'use client';

import { useState, useEffect } from 'react';
import FeedbackForm from '../components/FeedbackForm';
import FeedbackList from '../components/FeedbackLists';
import { Feedback } from '../types/feedback';

export default function Home() {
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  // Load feedback on component mount
  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async (): Promise<void> => {
    try {
      setError('');
      const response = await fetch('/api/feedback');
      
      if (!response.ok) {
        throw new Error('Failed to fetch feedback');
      }
      
      const data: Feedback[] = await response.json();
      setFeedback(data);
    } catch (error) {
      console.error('Error fetching feedback:', error);
      setError('Failed to load feedback. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleNewFeedback = (newFeedback: Feedback): void => {
    setFeedback(prev => [newFeedback, ...prev]);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl bg-transparent">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-200 mb-4">
          Feedback Collection
        </h1>
        <p className="text-gray-300 text-lg">
          Share your thoughts and see what others have to say
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <FeedbackForm onFeedbackSubmit={handleNewFeedback} />
        </div>
        
        <div>
          <h2 className="text-2xl font-semibold text-gray-300 mb-6">
            Recent Feedback ({feedback.length})
          </h2>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
              <button 
                onClick={fetchFeedback}
                className="ml-2 underline hover:no-underline"
              >
                Retry
              </button>
            </div>
          )}
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="text-gray-600 mt-2">Loading feedback...</p>
            </div>
          ) : (
            <FeedbackList feedback={feedback} />
          )}
        </div>
      </div>
    </div>
  );
}