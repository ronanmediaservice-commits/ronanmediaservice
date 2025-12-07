import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        await request.json();
        // TODO: Save to database or send email


        return NextResponse.json({ success: true, message: 'Message sent successfully' });
    } catch {
        return NextResponse.json({ success: false, message: 'Error sending message' }, { status: 500 });
    }
}
