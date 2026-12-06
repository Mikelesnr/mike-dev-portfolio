import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function PrivacyPolicy() {
    const lastUpdated = 'December 6, 2026';

    return (
        <>
            <Head title="Privacy Policy - Michael Mwanza" />

            <div className="min-h-screen bg-neutral-950 text-neutral-200 py-16 px-6 sm:px-10">
                <div className="max-w-3xl mx-auto space-y-8">
                    <div className="border-b border-neutral-800 pb-6">
                        <Link
                            href="/"
                            className="text-sm text-emerald-400 hover:text-emerald-300 transition"
                        >
                            &larr; Back to Portfolio
                        </Link>
                        <h1 className="text-3xl sm:text-4xl font-bold text-white mt-4">
                            Privacy Policy
                        </h1>
                        <p className="text-sm text-neutral-400 mt-2">
                            Last Updated: {lastUpdated}
                        </p>
                    </div>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">1. Overview</h2>
                        <p className="text-neutral-300 leading-relaxed">
                            This Privacy Policy explains how Michael Mwanza (&ldquo;we,&rdquo;
                            &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collects, uses, and protects
                            information submitted through{' '}
                            <span className="text-white font-medium">michaelmwanza.site</span> (the
                            &ldquo;Website&rdquo;). We respect your privacy and collect only the
                            minimum information necessary to respond to project inquiries and
                            operate site features.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">
                            2. Information We Collect
                        </h2>
                        <ul className="list-disc pl-5 space-y-2 text-neutral-300 leading-relaxed">
                            <li>
                                <strong className="text-white">Contact Form Submissions:</strong>{' '}
                                When you use the Contact Me form, we collect your name, email
                                address, and message details so we can reply to your inquiry.
                            </li>
                            <li>
                                <strong className="text-white">AI Assistant Interactions:</strong>{' '}
                                Prompts entered into the &ldquo;Ask My AI&rdquo; assistant are
                                processed to answer questions about our software engineering
                                services and portfolio projects. Do not submit sensitive personal
                                or confidential information into the chat interface.
                            </li>
                            <li>
                                <strong className="text-white">Basic Technical Logs:</strong>{' '}
                                Standard server logs (such as IP address, browser type, and
                                request timestamps) may be recorded temporarily for security,
                                rate limiting, and uptime monitoring.
                            </li>
                        </ul>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">
                            3. How We Use Information &amp; Google API Services Disclosure
                        </h2>
                        <p className="text-neutral-300 leading-relaxed">
                            Information collected through this Website is used strictly to
                            communicate with prospective clients, manage project inquiries, and
                            maintain site security. We never sell, rent, or trade your personal
                            data to third parties.
                        </p>
                        <div className="p-4 rounded-lg bg-neutral-900 border border-neutral-800 space-y-2">
                            <p className="text-sm font-semibold text-white">
                                Google API Services User Data Policy Compliance
                            </p>
                            <p className="text-sm text-neutral-300 leading-relaxed">
                                This Website uses the Google Gmail API solely as an authorized
                                transactional mail transport to deliver contact form inquiries and
                                administrative notifications to the site owner&rsquo;s inbox
                                (michael@michaelmwanza.site). We do not read, store, share, or
                                analyze third-party users&rsquo; personal Gmail messages.
                            </p>
                            <p className="text-sm text-neutral-300 leading-relaxed">
                                Our use and transfer to any other app of information received from
                                Google APIs adheres strictly to the{' '}
                                <a
                                    href="https://developers.google.com/terms/api-services-user-data-policy"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-emerald-400 underline hover:text-emerald-300"
                                >
                                    Google API Services User Data Policy
                                </a>
                                , including the Limited Use requirements.
                            </p>
                        </div>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">
                            4. Data Retention &amp; Security
                        </h2>
                        <p className="text-neutral-300 leading-relaxed">
                            Contact inquiries are retained only for as long as needed to respond
                            to your request or fulfill ongoing client engagements. All data in
                            transit is encrypted via HTTPS/TLS, and OAuth credentials are stored
                            securely on encrypted server environments.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">
                            5. Your Rights &amp; Data Deletion
                        </h2>
                        <p className="text-neutral-300 leading-relaxed">
                            You may request access to, correction of, or deletion of any personal
                            information you have submitted through our contact form at any time by
                            emailing{' '}
                            <a
                                href="mailto:michael@michaelmwanza.site"
                                className="text-emerald-400 hover:underline"
                            >
                                michael@michaelmwanza.site
                            </a>
                            .
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">6. Contact</h2>
                        <p className="text-neutral-300 leading-relaxed">
                            Michael Mwanza
                            <br />
                            Harare, Zimbabwe
                            <br />
                            Email:{' '}
                            <a
                                href="mailto:michael@michaelmwanza.site"
                                className="text-emerald-400 hover:underline"
                            >
                                michael@michaelmwanza.site
                            </a>
                        </p>
                    </section>
                </div>
            </div>
        </>
    );
}