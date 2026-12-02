import { NextResponse } from 'next/server';
import { EmailService } from '@/lib/services/emailService';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, name, email, message } = body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: 'Please fill in your name, email address, and message.' },
        { status: 400 }
      );
    }

    const inquiryType = type === 'ADVERTISE' ? 'ADVERTISE' : 'EXPORT';

    await EmailService.sendAdminInquiryEmail({
      type: inquiryType,
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });

    return NextResponse.json({
      success: true,
      message: 'Your inquiry has been sent to our Super Admin team! We will contact you soon.',
    });
  } catch (error: any) {
    console.error('Error submitting inquiry:', error);
    return NextResponse.json(
      { error: 'Failed to submit inquiry. Please try again.' },
      { status: 500 }
    );
  }
}
