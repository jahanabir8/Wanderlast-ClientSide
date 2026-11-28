'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const QUICK_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/destinations', label: 'Destinations' },
    { href: '/my-bookings', label: 'My Bookings' },
    { href: '/profile', label: 'My Profile' },
] as const;

const SUPPORT_LINKS = [
    { href: '/help', label: 'Help Center' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/privacy', label: 'Privacy Policy' },
] as const;

const SOCIAL_LINKS = [
    {
        href: 'https://x.com',
        label: 'X',
        icon: (
            <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' className='size-[18px]'>
                <path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z' />
            </svg>
        ),
    },
    {
        href: 'https://linkedin.com',
        label: 'LinkedIn',
        icon: (
            <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' className='size-[18px]'>
                <path d='M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z' />
            </svg>
        ),
    },
    {
        href: 'https://instagram.com',
        label: 'Instagram',
        icon: (
            <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
                aria-hidden='true'
                className='size-[18px]'
            >
                <rect width='20' height='20' x='2' y='2' rx='5' ry='5' />
                <path d='M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z' />
                <line x1='17.5' x2='17.51' y1='6.5' y2='6.5' />
            </svg>
        ),
    },
] as const;

const Footer = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!email.trim()) return;

        setSubscribed(true);
        setEmail('');
    };

    return (
        <footer id='site-footer' className='bg-[#0a0a0a] text-white'>
            <div className='mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20'>
                {/* Brand */}
                <div className='max-w-2xl'>
                    <h2 className='text-[clamp(2.75rem,7vw,6rem)] leading-none font-bold tracking-[-0.03em] text-white'>
                        Wanderlast
                    </h2>
                    <p className='mt-4 text-xs text-white/60 sm:text-sm'>
                        Your gateway to extraordinary travel experiences around the world.
                    </p>
                </div>

                {/* Columns */}
                <div className='mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-x-12'>
                    {/* Newsletter */}
                    <div>
                        <h3 className='text-xs font-medium tracking-[0.18em] text-white/90 uppercase'>
                            Newsletter
                        </h3>
                        <p className='mt-2 text-[11px] text-white/45'>
                            Subscribe for exclusive travel deals and inspiration.
                        </p>

                        <form onSubmit={handleSubscribe} className='mt-4 max-w-xs'>
                            <div className='flex h-11 items-stretch border border-white/20 bg-white/[0.06] transition-colors focus-within:border-white/40'>
                                <label htmlFor='newsletter-email' className='sr-only'>
                                    Email address
                                </label>
                                <input
                                    id='newsletter-email'
                                    name='email'
                                    type='email'
                                    required
                                    autoComplete='email'
                                    value={email}
                                    onChange={(event) => {
                                        setEmail(event.target.value);
                                        setSubscribed(false);
                                    }}
                                    placeholder='Enter email'
                                    className='min-w-0 flex-1 bg-transparent px-3.5 text-sm text-white placeholder:text-white/40 focus:outline-none'
                                />
                                <button
                                    type='submit'
                                    aria-label='Subscribe to newsletter'
                                    className='flex w-11 shrink-0 items-center justify-center border-l border-white/20 bg-white/10 text-white transition-colors hover:bg-[#15A1BF]'
                                >
                                    <ArrowRight className='size-4' />
                                </button>
                            </div>
                            <p
                                aria-live='polite'
                                className='mt-2 min-h-4 text-[11px] text-[#15A1BF]'
                            >
                                {subscribed ? 'Thanks for subscribing! Check your inbox.' : ''}
                            </p>
                        </form>
                    </div>

                    {/* Quick links */}
                    <nav aria-labelledby='footer-quick-links'>
                        <h3
                            id='footer-quick-links'
                            className='text-xs font-medium tracking-[0.18em] text-white/90 uppercase'
                        >
                            Quick Links
                        </h3>
                        <ul className='mt-5 space-y-3.5'>
                            {QUICK_LINKS.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className='text-sm text-white/60 transition-colors hover:text-white'
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Support */}
                    <nav aria-labelledby='footer-support'>
                        <h3
                            id='footer-support'
                            className='text-xs font-medium tracking-[0.18em] text-white/90 uppercase'
                        >
                            Support
                        </h3>
                        <ul className='mt-5 space-y-3.5'>
                            {SUPPORT_LINKS.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className='text-sm text-white/60 transition-colors hover:text-white'
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Contact */}
                    <div>
                        <h3 className='text-xs font-medium tracking-[0.18em] text-white/90 uppercase'>
                            Contact Us
                        </h3>
                        <ul className='mt-5 space-y-3.5 text-sm text-white/60'>
                            <li>
                                <a
                                    href='tel:+7869011622'
                                    className='transition-colors hover:text-white'
                                >
                                    786 901 1622
                                </a>
                            </li>
                            <li>
                                <a
                                    href='mailto:info@wanderlast.com'
                                    className='transition-colors hover:text-white'
                                >
                                    info@wanderlast.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className='mt-12 flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between lg:mt-16'>
                    <p className='text-[11px] text-white/40'>
                        &copy; 2026 Wanderlast. All rights reserved.
                    </p>

                    <div className='flex items-center gap-5'>
                        {SOCIAL_LINKS.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label={social.label}
                                className='text-white/70 transition-colors hover:text-[#15A1BF]'
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
