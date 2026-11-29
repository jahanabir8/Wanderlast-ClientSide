import { ArrowLeft, ArrowRight, CalendarDays, Check, CircleX, MapPin, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import EditDestinationDialog from '@/components/Destinations/EditDestinationDialog';
import type { Destination } from '@/components/Destinations/DestinationCard';
import { Button } from '@/components/ui/button';

const RATING = '4.9';
const REVIEWS = 234;

const HIGHLIGHTS = [
    'Luxury beachfront accommodation',
    'Traditional Balinese spa treatment',
    'Sunrise trek to Mount Batur',
    'Visit Uluwatu Temple at sunset',
    'Private beach dinner experience',
];

const INCLUDED = [
    'Free cancellation up to 7 days',
    'Travel insurance included',
    '24/7 customer support',
];

const formatDepartureDate = (value: string) => {
    const isoDate = value.slice(0, 10);

    if (/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
        const [year, month, day] = isoDate.split('-');
        return `${month}/${day}/${year}`;
    }

    return value;
};

const formatDuration = (value: string) => {
    const days = Number(value);

    if (value.trim() !== '' && Number.isFinite(days)) {
        return `${days} ${days === 1 ? 'Day' : 'Days'}`;
    }

    return value;
};

const DestinationDetailsPage = async ({ params }: PageProps<'/destinations/[destinationId]'>) => {
    const { destinationId } = await params;

    const res = await fetch(`http://localhost:5000/destinations/${destinationId}`);

    if (!res.ok) {
        notFound();
    }

    const destination: Destination = await res.json();

    return (
        <section className='bg-white pb-14 sm:pb-16'>
            <div className='mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 lg:px-8'>
                <div className='flex flex-wrap items-center justify-between gap-3'>
                    <Link
                        href='/destinations'
                        className='flex items-center gap-2 text-xs text-neutral-600 transition-colors hover:text-neutral-900 sm:text-sm'
                    >
                        <ArrowLeft className='size-4' aria-hidden='true' />
                        Back to Destinations
                    </Link>

                    <div className='flex items-center gap-2.5'>
                        <EditDestinationDialog destination={destination} />
                        <Button
                            type='button'
                            variant='outline'
                            className='h-9 gap-2 rounded-md border-red-200 px-4 text-sm font-normal text-red-500 hover:border-red-300 hover:bg-red-50 hover:text-red-600'
                        >
                            <CircleX className='size-4' aria-hidden='true' />
                            Cancel
                        </Button>
                    </div>
                </div>

                <div className='relative mt-6 aspect-video w-full overflow-hidden rounded-sm bg-neutral-100 sm:aspect-21/9'>
                    <Image
                        src={destination.imageUrl}
                        alt={destination.destinationName}
                        fill
                        priority
                        sizes='(min-width: 1152px) 1088px, 100vw'
                        className='object-cover'
                    />
                </div>

                <div className='mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-14'>
                    <div>
                        <p className='flex items-center gap-1 text-[11px] text-neutral-500'>
                            <MapPin className='size-3.5' aria-hidden='true' />
                            {destination.country}
                        </p>

                        <h1 className='mt-3 text-4xl leading-tight font-light tracking-tight text-neutral-900 sm:text-[2.6rem]'>
                            {destination.destinationName}
                        </h1>

                        <div className='mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs'>
                            <span className='flex items-center gap-1'>
                                <Star className='size-3.5 fill-green-500 text-green-500' aria-hidden='true' />
                                <span className='font-semibold text-neutral-900'>{RATING}</span>
                                <span className='text-neutral-500'>({REVIEWS} reviews)</span>
                            </span>

                            <span className='h-3.5 w-px bg-neutral-200' aria-hidden='true' />

                            <span className='flex items-center gap-1.5 text-neutral-600'>
                                <CalendarDays className='size-3.5' aria-hidden='true' />
                                {formatDuration(destination.duration)}
                            </span>
                        </div>

                        <h2 className='mt-8 text-lg font-medium text-neutral-900'>Overview</h2>
                        <p className='mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600'>
                            {destination.description}
                        </p>

                        <h2 className='mt-8 text-lg font-medium text-neutral-900'>Highlights</h2>
                        <p className='mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600'>
                            {destination.description}
                        </p>

                        <ul className='mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-3'>
                            {HIGHLIGHTS.map((highlight) => (
                                <li key={highlight} className='flex items-center gap-2 text-xs text-neutral-600'>
                                    <Check className='size-3.5 shrink-0 text-green-500' aria-hidden='true' />
                                    {highlight}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <aside className='h-fit rounded-md border border-neutral-200 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] lg:sticky lg:top-24'>
                        <p className='text-[11px] text-neutral-500'>Starting from</p>
                        <p className='mt-1 text-[1.75rem] leading-none font-semibold text-[#15A1BF]'>
                            ${destination.price}
                        </p>
                        <p className='mt-1.5 text-[11px] text-neutral-500'>per person</p>

                        <div className='mt-4 flex h-10 items-center rounded-md bg-neutral-50 px-3 text-sm text-neutral-800'>
                            {formatDepartureDate(destination.departureDate)}
                        </div>

                        <Button className='mt-4 h-10 w-full gap-2 rounded-md bg-[#15A1BF] text-sm font-medium text-white hover:bg-[#1290ab]'>
                            Book Now
                            <ArrowRight className='size-4' aria-hidden='true' />
                        </Button>

                        <ul className='mt-4 space-y-2.5'>
                            {INCLUDED.map((item) => (
                                <li
                                    key={item}
                                    className='flex items-start gap-2 text-[11px] leading-snug text-neutral-600'
                                >
                                    <Check className='mt-px size-3 shrink-0 text-green-500' aria-hidden='true' />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </aside>
                </div>
            </div>
        </section>
    );
};

export default DestinationDetailsPage;
