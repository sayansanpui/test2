import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
    try {
        const { name, email, message } = await request.json();

        // Validate input
        if (!name || !email || !message) {
            return NextResponse.json(
                { message: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Create a transporter using SMTP credentials from environment variables
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT),
            secure: Number(process.env.SMTP_PORT) === 465, // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        // Email options
        const mailOptions = {
            from: process.env.SMTP_USER, // Sender address
            to: process.env.ADMIN_EMAIL, // Receiver address
            replyTo: email, // Allow replying to the user directly
            subject: `New Contact Form Submission from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\nMessage:\n${message}`,
            html: `
                <h3>New Contact Form Submission</h3>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Message:</strong></p>
                <p>${message.replace(/\n/g, '<br>')}</p>
            `,
        };

        // Send email
        await transporter.sendMail(mailOptions);

        // Send auto-reply to the user
        const autoReplyOptions = {
            from: `"HomeAway Tours & Treks" <${process.env.SMTP_USER}>`,
            to: email,
            subject: 'Thank you for contacting HomeAway Tours & Treks',
            text: `Hi ${name},

Thank you for contacting HomeAway Tours & Treks.
We have received your message and our team will get back to you shortly.

Warm regards,
HomeAway Tours & Treks`,
            html: `
                <p>Hi ${name},</p>
                <p>Thank you for contacting <strong>HomeAway Tours & Treks</strong>.<br>
                We have received your message and our team will get back to you shortly.</p>

                <p>Warm regards,<br>
                <strong>HomeAway Tours & Treks</strong></p>
            `,
        };

        try {
            await transporter.sendMail(autoReplyOptions);
        } catch (autoReplyError) {
            console.error('Error sending auto-reply:', autoReplyError);
            // Continue execution - failure to auto-reply shouldn't fail the submission
        }

        // Store in backend database
        try {
            const backendUrl = process.env.BACKEND_URL || 'http://localhost:4000';
            await fetch(`${backendUrl}/api/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, message }),
            });
        } catch (dbError) {
            console.error('Error saving to database:', dbError);
            // We don't fail the request if DB save fails, as email was sent successfully
            // But we might want to log it specifically
        }

        return NextResponse.json({ message: 'Message sent and stored successfully' }, { status: 200 });

    } catch (error) {
        console.error('Error processing contact request:', error);
        return NextResponse.json(
            { message: 'Error processing request' },
            { status: 500 }
        );
    }
}
