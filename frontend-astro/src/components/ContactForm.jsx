import React, { useState, useRef, useCallback, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { Send, CheckCircle } from 'lucide-react';
import Turnstile from 'react-turnstile';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { toast } from 'sonner';
import env from '../config/env';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: ''
    });
    const [token, setToken] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [mounted, setMounted] = useState(false);
    const form = useRef(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    // ... existing code ...

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }, []);




    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!token) {
            toast.error('Please complete the verification check.');
            return;
        }

        setIsSubmitting(true);

        try {
            // 1. Verify on Server
            const verifyRes = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, ...formData }),
            });

            if (!verifyRes.ok) throw new Error('Verification failed');

            // 2. Send via EmailJS (since we verified the human)
            const { serviceId, templateId, publicKey } = env.emailJs;

            if (serviceId && templateId && publicKey) {
                await emailjs.sendForm(serviceId, templateId, form.current, publicKey);
            }

            setIsSubmitted(true);
            toast.success('Message sent successfully!');
            setFormData({ name: '', email: '', company: '', subject: '', message: '' });
            setToken(null);
        } catch (error) {
            console.error('Error:', error);
            toast.error('Failed to send message.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSubmitted) {
        return (
            <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Message Sent!</h2>
                <p className="text-slate-600 dark:text-slate-400 text-sm max-w-sm mx-auto mb-6">
                    We&apos;ve received your inquiry. If you don&apos;t see a confirmation in your inbox shortly, please peek into your spam folder.
                </p>
                <Button onClick={() => setIsSubmitted(false)} variant="outline" className="mt-4">
                    Send Another Message
                </Button>
            </div>
        );
    }

    return (
        <form ref={form} onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" name="name" value={formData.name} onChange={handleChange} required className="dark:bg-slate-950" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required className="dark:bg-slate-950" />
                </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" name="company" value={formData.company} onChange={handleChange} className="dark:bg-slate-950" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="dark:bg-slate-950" />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={6} className="dark:bg-slate-950 resize-none" />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
                {mounted && (
                    <Turnstile
                        sitekey={import.meta.env.PUBLIC_TURNSTILE_SITE_KEY}
                        onVerify={(t) => setToken(t)}
                        theme="auto"
                    />
                )}
                <Button type="submit" size="lg" className="w-full sm:w-auto bg-teal-700 hover:bg-teal-800 text-white gap-2" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : <>Send Message <Send className="w-4 h-4" /></>}
                </Button>
            </div>
        </form>
    );
};

export default ContactForm;
