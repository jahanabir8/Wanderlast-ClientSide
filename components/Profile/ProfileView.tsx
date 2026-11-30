'use client'

import {
    ArrowUpRight,
    Check,
    DollarSign,
    Globe,
    MapPin,
    Plane,
} from 'lucide-react';
import Image from 'next/image';

import EditProfileDialog from '@/components/Profile/EditProfileDialog';
import { useSession } from '@/lib/auth-client';

const PROFILE = {
    name: 'Sarah Mitchell',
    location: 'San Francisco, CA',
    memberSince: 'Mar 2024',
    nationality: 'United States',
};

const STATS = [
    {
        label: 'Total Bookings',
        value: '12',
        icon: Plane,
        iconClassName: 'bg-blue-50 text-blue-500',
    },
    {
        label: 'Countries Visited',
        value: '18',
        icon: Globe,
        iconClassName: 'bg-green-50 text-green-500',
    },
    {
        label: 'Upcoming Trips',
        value: '2',
        icon: ArrowUpRight,
        iconClassName: 'bg-orange-50 text-orange-500',
    },
    {
        label: 'Total Spent',
        value: '$15,750',
        icon: DollarSign,
        iconClassName: 'bg-fuchsia-50 text-fuchsia-500',
    },
] as const;

const ProfileView = () => {
    const {data: session, isPending} = useSession()
    const user = session?.user
    console.log('session', session);
    return (
        <section className='bg-white py-10 sm:py-12 lg:py-14'>
            <div className='mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8'>
                <h1 className='text-3xl font-light tracking-tight text-neutral-900 sm:text-4xl'>
                    My Profile
                </h1>
                <p className='mt-2 text-xs text-neutral-500 sm:text-sm'>
                    Manage your account settings and travel preferences
                </p>

                <div className='mt-7 grid gap-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-8'>
                    <aside className='mx-auto w-full max-w-xs overflow-hidden rounded-sm border border-neutral-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)] lg:mx-0 lg:max-w-none'>
                        <div className='flex flex-col items-center px-4 pt-5 pb-4'>
                            <div className='relative size-24'>
                                <Image
                                    src='/assets/person1.png'
                                    alt={PROFILE.name}
                                    fill
                                    sizes='96px'
                                    className='rounded-full object-cover'
                                />
                                <span className='absolute right-0 bottom-0 flex size-6 items-center justify-center rounded-full bg-[#15A1BF] ring-2 ring-white'>
                                    <Check className='size-3.5 text-white' strokeWidth={3} aria-hidden='true' />
                                </span>
                            </div>

                            <h2 className='mt-3 text-sm font-semibold text-neutral-900'>{user?.name}</h2>
                            <p className='mt-1 flex items-center gap-1 text-[11px] text-neutral-500'>
                                <MapPin className='size-3' aria-hidden='true' />
                                {PROFILE.location}
                            </p>
                        </div>

                        <div className='border-t border-neutral-200'>
                            <div className='flex items-center justify-between px-4 py-1.5 text-[11px]'>
                                <span className='text-neutral-500'>Member since</span>
                                <span className='font-semibold text-neutral-900'>
                                    {user?.createdAt
                                        ? new Date(user.createdAt).toLocaleDateString('en-US', {
                                              month: 'short',
                                              year: 'numeric',
                                          })
                                        : PROFILE.memberSince}
                                </span>
                            </div>
                            <div className='flex items-center justify-between px-4 py-1.5 pb-3 text-[11px]'>
                                <span className='text-neutral-500'>Nationality</span>
                                <span className='font-semibold text-neutral-900'>{PROFILE.nationality}</span>
                            </div>
                        </div>

                        <div className='px-4 pb-4'>
                            <EditProfileDialog
                                name={user?.name ?? PROFILE.name}
                                email={user?.email ?? ''}
                                location={PROFILE.location}
                                nationality={PROFILE.nationality}
                            />
                        </div>
                    </aside>

                    <div>
                        <h2 className='text-sm font-semibold text-neutral-900'>Travel Statistics</h2>

                        <div className='mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2'>
                            {STATS.map(({ label, value, icon: Icon, iconClassName }) => (
                                <div
                                    key={label}
                                    className='flex items-center justify-between rounded-sm border border-neutral-200 bg-white px-4 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.04)]'
                                >
                                    <div>
                                        <p className='text-[10px] text-neutral-500'>{label}</p>
                                        <p className='mt-1 text-base font-semibold text-neutral-900'>{value}</p>
                                    </div>

                                    <span
                                        className={`flex size-8 items-center justify-center rounded-full ${iconClassName}`}
                                    >
                                        <Icon className='size-4' aria-hidden='true' />
                                    </span>
                                </div>
                            ))}
                        </div> 
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProfileView;
