import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const SEARCH_FIELDS = [
    { name: 'location', label: 'Location', placeholder: 'Address, City Or Zip' },
    { name: 'duration', label: 'Date/Duration', placeholder: 'Anytime/3 Days' },
    { name: 'budget', label: 'Budget', placeholder: '$0-$3000' },
    { name: 'people', label: 'People', placeholder: '5-10' },
] as const;

const Banner = () => {
    return (
        <section className='relative isolate flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden lg:min-h-[calc(100svh-5rem)]'>
            <Image
                src='/assets/Banner.png'
                alt='Aerial view of a turquoise bay surrounded by green hills and coastal villages'
                fill
                priority
                sizes='100vw'
                className='-z-20 object-cover'
            />
            <div className='absolute inset-0 -z-10 bg-gradient-to-b from-black/40 via-black/20 to-black/50' />

            {/* Hero copy */}
            <div className='flex flex-1 flex-col items-center justify-center px-4 pt-14 pb-10 text-center sm:px-6 lg:px-8'>
                <h1 className='text-4xl leading-[1.08] font-light tracking-tight text-white drop-shadow-sm sm:text-6xl lg:text-8xl'>
                    <span className='block'>Discover Your</span>
                    <span className='block'>Next Adventure</span>
                </h1>
                <p className='mt-6 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base lg:mt-8 lg:max-w-2xl'>
                    Explore breathtaking destinations and create unforgettable memories with our curated travel
                    experiences.
                </p>
                <div className='mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:mt-10'>
                    <Link
                        href='/destinations'
                        className='inline-flex items-center justify-center gap-2 rounded-sm bg-[#15A1BF] px-6 py-3.5 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-[#1290ab]'
                    >
                        Explore Now
                        <ArrowRight className='size-4' />
                    </Link>
                    <Link
                        href='/destinations'
                        className='inline-flex items-center justify-center rounded-sm bg-white/25 px-6 py-3.5 text-xs font-semibold tracking-wide text-white uppercase backdrop-blur-sm transition-colors hover:bg-white/35'
                    >
                        View Destination
                    </Link>
                </div>
            </div>

            {/* Search bar */}
            <div className='mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 lg:px-8 lg:pb-8'>
                <form
                    role='search'
                    className='grid grid-cols-1 overflow-hidden rounded-sm bg-black/40 text-white shadow-lg backdrop-blur-md sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]'
                >
                    {SEARCH_FIELDS.map((field) => (
                        <div
                            key={field.name}
                            className='border-b border-white/15 px-5 py-3 sm:even:border-l lg:border-r lg:border-b-0'
                        >
                            <label htmlFor={field.name} className='block text-sm font-semibold text-white'>
                                {field.label}
                            </label>
                            <input
                                id={field.name}
                                name={field.name}
                                type='text'
                                placeholder={field.placeholder}
                                className='mt-0.5 w-full bg-transparent text-xs text-white placeholder:text-white/70 focus:outline-none sm:text-sm'
                            />
                        </div>
                    ))}

                    <button
                        type='submit'
                        className='bg-[#15A1BF] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#1290ab] sm:col-span-2 lg:col-span-1 lg:py-0'
                    >
                        Search
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Banner;
