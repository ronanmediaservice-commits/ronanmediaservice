import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        // Here you would save to database or send email


        return NextResponse.json({ success: true, message: 'Message sent successfully' });
    } catch (error) {
        return NextResponse.json({ success: false, message: 'Error sending message' }, { status: 500 });
    }
}
