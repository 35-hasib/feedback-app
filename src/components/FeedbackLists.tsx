import { Feedback } from '../types/feedback';

interface FeedbackListProps {
  feedback: Feedback[];
}

export default function FeedbackList({ feedback }: FeedbackListProps) {
  if (feedback.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-300 text-lg mb-2">No feedback yet</div>
        <p className="text-gray-300">Be the first to share your thoughts!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto feedback-scrollbar">
      {feedback.map((item) => (
        <div
          key={item.id}
          className="bg-gray-900 rounded-lg shadow-sm border border-gray-500 p-4 hover:shadow-md transition-shadow duration-200"
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-semibold text-gray-300">{item.name}</h3>
              <p className="text-sm text-gray-300">{item.email}</p>
            </div>
            <span className="text-xs text-gray-200 bg-gray-800 px-2 py-1 rounded">
              {new Date(item.createdAt).toLocaleDateString()}
            </span>
          </div>
          <p className="text-gray-300 mt-2 leading-relaxed">{item.feedback}</p>
        </div>
      ))}
    </div>
  );
}