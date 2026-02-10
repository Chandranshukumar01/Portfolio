export const prerender = false;

// Cloudflare Runtime Types
interface Env {
    TURNSTILE_SECRET_KEY: string;
    EMAILJS_PRIVATE_KEY: string;
    EMAILJS_SERVICE_ID: string;
    EMAILJS_TEMPLATE_ID: string;
    EMAILJS_PUBLIC_KEY: string;
}

// App namespace for Cloudflare Workers
namespace App {
    export interface Locals {
        runtime: {
            env: Env;
        };
    }
}

/**
 * Contact API Route (Server-Side)
 * 1. Verifies Cloudflare Turnstile CAPTCHA
 * 2. Forwards verified message to EmailJS via REST API using Secrets
 */
export const POST = async ({ request, locals }: { request: Request, locals: App.Locals }) => {
    try {
        const data = await request.json();
        const { token, name, email, subject, message } = data;

        // Access Cloudflare runtime environment secrets
        const runtime = (locals as any).runtime;
        const env = runtime?.env as Env || import.meta.env;

        const turnstileSecret = env.TURNSTILE_SECRET_KEY;
        const emailjsPrivateKey = env.EMAILJS_PRIVATE_KEY;

        if (!turnstileSecret) {
            console.error('Missing TURNSTILE_SECRET_KEY');
            return new Response(JSON.stringify({ error: 'Server misconfiguration' }), { status: 500 });
        }

        // 1. Verify Cloudflare Turnstile Token
        const turnstileBody = new FormData();
        turnstileBody.append('secret', turnstileSecret);
        turnstileBody.append('response', token);
        turnstileBody.append('remoteip', request.headers.get('CF-Connecting-IP') || '');

        const turnstileResult = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST',
            body: turnstileBody,
        });

        const outcome = await turnstileResult.json();
        if (!outcome.success) {
            return new Response(JSON.stringify({ error: 'Verification failed' }), { status: 403 });
        }

        // 2. Send email via EmailJS REST API (Secure Server-Side)
        // Note: Using the REST API with private key is more secure than client SDK
        if (emailjsPrivateKey) {
            const emailResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    service_id: env.EMAILJS_SERVICE_ID,
                    template_id: env.EMAILJS_TEMPLATE_ID,
                    user_id: env.EMAILJS_PUBLIC_KEY,
                    accessToken: emailjsPrivateKey,
                    template_params: {
                        from_name: name,
                        from_email: email,
                        subject: subject,
                        message: message,
                    }
                }),
            });

            if (!emailResponse.ok) {
                const errorText = await emailResponse.text();
                console.error('EmailJS Error:', errorText);
                return new Response(JSON.stringify({ error: 'Failed to send email' }), { status: 502 });
            }
        }

        return new Response(JSON.stringify({
            success: true,
            message: emailjsPrivateKey ? 'Email sent successfully' : 'Verified (Email skip: No key)'
        }), { status: 200 });

    } catch (error) {
        console.error('API Error:', error);
        return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
    }
};
