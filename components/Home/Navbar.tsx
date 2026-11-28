'use client'

import { Menu, UserRound } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';

const NAV_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/destinations', label: 'Destinations' },
    { href: '/my-bookings', label: 'My Bookings' },
    { href: '/add-destination', label: 'Add Destination' },
] as const;

const AUTH_LINKS = [
    { href: '/profile', label: 'Profile' },
    { href: '/sign-in', label: 'Sign In' },
    { href: '/sign-up', label: 'Sign Up' },
] as const;

const Navbar = () => {
    const pathName = usePathname();
    const [open, setOpen] = useState(false);

    const isActive = (href: string) =>
        href === '/' ? pathName === '/' : pathName.startsWith(href);

    return (
        <header className='sticky top-0 z-50 w-full border-b border-black/5 bg-white shadow-sm'>
            <div className='mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 sm:px-6 lg:h-20 lg:gap-6 lg:px-8'>
                {/* Left: desktop nav / mobile menu trigger */}
                <div className='flex items-center'>
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger
                            render={
                                <Button
                                    variant='ghost'
                                    size='icon-lg'
                                    className='lg:hidden'
                                    aria-label='Open navigation menu'
                                />
                            }
                        >
                            <Menu className='size-5' />
                        </SheetTrigger>
                        <SheetContent side='right' className='w-[85vw] max-w-xs gap-0'>
                            <SheetHeader className='border-b p-4'>
                                <SheetTitle className='text-xl font-bold text-[#15A1BF]'>
                                    Wanderlast
                                </SheetTitle>
                            </SheetHeader>

                            <nav className='flex flex-col gap-1 p-4'>
                                {NAV_LINKS.map((link) => {
                                    const active = isActive(link.href);
                                    return (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            onClick={() => setOpen(false)}
                                            aria-current={active ? 'page' : undefined}
                                            className={`rounded-lg px-3 py-2.5 text-sm transition-colors ${
                                                active
                                                    ? 'bg-[#15A1BF]/10 font-semibold text-[#15A1BF]'
                                                    : 'text-foreground hover:bg-muted'
                                            }`}
                                        >
                                            {link.label}
                                        </Link>
                                    );
                                })}
                            </nav>

                            <div className='mt-auto flex flex-col gap-2 border-t p-4'>
                                {AUTH_LINKS.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setOpen(false)}
                                        className={
                                            link.href === '/sign-up'
                                                ? 'inline-flex items-center justify-center gap-1.5 rounded-full bg-[#15A1BF] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#15A1BF]/90'
                                                : 'inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted'
                                        }
                                    >
                                        {link.href === '/profile' && <UserRound className='size-4' />}
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                        </SheetContent>
                    </Sheet>

                    <nav className='hidden items-center gap-6 text-sm lg:flex xl:gap-8'>
                        {NAV_LINKS.map((link) => {
                            const active = isActive(link.href);
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    aria-current={active ? 'page' : undefined}
                                    className={`border-b-2 pb-1 whitespace-nowrap transition-colors hover:text-[#15A1BF] ${
                                        active
                                            ? 'border-[#15A1BF] font-bold text-[#15A1BF]'
                                            : 'border-transparent'
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Center: brand */}
                <Link
                    href='/'
                    className='justify-self-center truncate text-xl font-bold text-[#15A1BF] sm:text-2xl lg:text-3xl'
                >
                    Wanderlast
                </Link>

                {/* Right: auth */}
                <div className='flex items-center justify-end gap-3 text-sm sm:gap-5'>
                    <Link
                        href='/profile'
                        className='flex items-center gap-1.5 transition-colors hover:text-[#15A1BF]'
                    >
                        <UserRound className='size-4' />
                        <span className='hidden sm:inline'>Profile</span>
                    </Link>
                    <Link
                        href='/sign-in'
                        className='hidden transition-colors hover:text-[#15A1BF] lg:inline-flex'
                    >
                        Sign In
                    </Link>
                    <Link
                        href='/sign-up'
                        className='hidden rounded-full bg-[#15A1BF] px-4 py-2 font-medium whitespace-nowrap text-white transition-colors hover:bg-[#15A1BF]/90 lg:inline-flex'
                    >
                        Sign Up
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
