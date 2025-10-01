export interface Feedback {
  id: string;
  name: string;
  email: string;
  feedback: string;
  createdAt: string;
}

export interface FeedbackFormData {
  name: string;
  email: string;
  feedback: string;
}