import { NextRequest, NextResponse } from 'next/server';
import { Feedback, FeedbackFormData } from '../../../types/feedback';

// In-memory storage (for demo purposes) - changed to const
const feedbackStorage: Feedback[] = [];

export async function GET(): Promise<NextResponse<Feedback[] | { error: string }>> {
  try {
    // Return feedback sorted by newest first
    const sortedFeedback = [...feedbackStorage].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    
    return NextResponse.json(sortedFeedback);
  } catch (error) {
    // Use the error variable
    console.error('Error fetching feedback:', error);
    return NextResponse.json(
      { error: 'Failed to fetch feedback' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest): Promise<NextResponse<Feedback | { error: string }>> {
  try {
    const body: FeedbackFormData = await request.json();
    const { name, email, feedback } = body;

    // Basic validation
    if (!name?.trim() || !email?.trim() || !feedback?.trim()) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    const newFeedback: Feedback = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim(),
      feedback: feedback.trim(),
      createdAt: new Date().toISOString(),
    };

    feedbackStorage.push(newFeedback);

    return NextResponse.json(newFeedback, { status: 201 });
  } catch (error) {
    // Use the error variable
    console.error('Error submitting feedback:', error);
    return NextResponse.json(
      { error: 'Failed to submit feedback' },
      { status: 500 }
    );
  }
}