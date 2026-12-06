import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function TermsOfUse() {
    const lastUpdated = 'December 6, 2026';

    return (
        <>
            <Head title="Terms of Use - Michael Mwanza" />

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
                            Terms of Use
                        </h1>
                        <p className="text-sm text-neutral-400 mt-2">
                            Last Updated: {lastUpdated}
                        </p>
                    </div>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">
                            1. Acceptance of Terms
                        </h2>
                        <p className="text-neutral-300 leading-relaxed">
                            By accessing and using{' '}
                            <span className="text-white font-medium">michaelmwanza.site</span> (the
                            &ldquo;Website&rdquo;), you agree to be bound by these Terms of Use.
                            If you do not agree with any part of these terms, please discontinue
                            use of the Website.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">
                            2. Purpose of the Website
                        </h2>
                        <p className="text-neutral-300 leading-relaxed">
                            This Website showcases software engineering projects, case studies,
                            and technical capabilities offered by Michael Mwanza, and provides
                            communication channels for software development and AI automation
                            inquiries. Submitting a message through the Contact Me form does not
                            create a binding client-contractor agreement; formal engagements are
                            governed by separate written statements of work or contracts.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">
                            3. Acceptable Use
                        </h2>
                        <p className="text-neutral-300 leading-relaxed">
                            When using the Website, Contact Me form, or &ldquo;Ask My AI&rdquo;
                            assistant, you agree not to:
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-neutral-300 leading-relaxed">
                            <li>
                                Submit spam, automated bulk inquiries, malicious payloads, or
                                unlawful content.
                            </li>
                            <li>
                                Attempt to gain unauthorized access to the Admin Portal, backend
                                APIs, or connected third-party services.
                            </li>
                            <li>
                                Scrape, disrupt, or place unreasonable load on the Website&rsquo;s
                                infrastructure.
                            </li>
                        </ul>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">
                            4. Intellectual Property
                        </h2>
                        <p className="text-neutral-300 leading-relaxed">
                            All original text, design layouts, custom code samples, and branding
                            presented on this Website are the intellectual property of Michael
                            Mwanza unless otherwise attributed. Client logos and project previews
                            are displayed strictly to demonstrate completed engineering work.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">
                            5. AI Assistant &amp; External Previews Disclaimer
                        </h2>
                        <p className="text-neutral-300 leading-relaxed">
                            Responses generated by the &ldquo;Ask My AI&rdquo; assistant are for
                            informational purposes only and do not constitute formal technical
                            quotes or contractual commitments. Live project preview links may
                            point to sandbox or demonstration environments provided &ldquo;as
                            is&rdquo; without warranties of uninterrupted availability.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">
                            6. Limitation of Liability
                        </h2>
                        <p className="text-neutral-300 leading-relaxed">
                            To the fullest extent permitted by applicable law, Michael Mwanza
                            shall not be liable for any indirect, incidental, or consequential
                            damages resulting from your access to or use of this Website.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">
                            7. Governing Law &amp; Changes
                        </h2>
                        <p className="text-neutral-300 leading-relaxed">
                            These Terms of Use are governed by the laws of the Republic of
                            Zimbabwe. We reserve the right to update these terms at any time by
                            revising the &ldquo;Last Updated&rdquo; date above.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-xl font-semibold text-white">8. Contact</h2>
                        <p className="text-neutral-300 leading-relaxed">
                            Questions regarding these Terms of Use may be directed to{' '}
                            <a
                                href="mailto:michael@michaelmwanza.site"
                                className="text-emerald-400 hover:underline"
                            >
                                michael@michaelmwanza.site
                            </a>
                            .
                        </p>
                    </section>
                </div>
            </div>
        </>
    );
}