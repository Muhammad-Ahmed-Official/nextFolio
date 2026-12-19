import { sendEmail } from "@/lib/sendEmail";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const { name, email, subject, message } = await request.json();
        const valid = [name, email, subject, message].every((v) => typeof v === "string" && v.trim() && v.length <= 5000);
        if (!valid) return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
        await sendEmail({ name, email, subject, message });
        return NextResponse.json({ message: 'Email sent successfully!' }, { status: 200 });
    } catch (error) {
        console.error("Error in sendMail route", error);
        return NextResponse.json({ error: 'An error occurred while sending the email.' }, { status: 500 })
    }
}