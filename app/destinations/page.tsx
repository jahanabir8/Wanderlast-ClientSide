import DestinationCard, { type Destination } from '@/components/Destinations/DestinationCard';
import DestinationFilter from '@/components/Destinations/DestinationFilter';
import { Suspense, use } from 'react';

const DestinationPromise =async()=>{
    const res = await fetch('http://localhost:5000/destinations')
    const data = await res.json()
    return data;
}

export default function DestinationsPage() {
    const destinations: Destination[] = use(DestinationPromise())
    return (
        <section className='bg-white py-10 sm:py-12 lg:py-16'>
            <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                <h1 className='text-3xl font-light tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl'>
                    Explore All Destinations
                </h1>
                <p className='mt-2 text-xs text-neutral-500 sm:text-sm'>
                    Find your perfect travel experience from our curated collection
                </p>

                <div className='mt-7 lg:mt-8'>
                    <DestinationFilter />
                </div>

                <p className='mt-5 text-xs text-neutral-500'>
                    Showing {destinations.length} destinations
                </p>

                <div className='mt-4 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:mt-5 lg:grid-cols-3'>
                    {destinations.map((destination) => (
                        <Suspense key={destination._id} fallback={<p>Loading..</p>}>
                            <DestinationCard  destination={destination} />
                        </Suspense>
                    ))}
                </div>
            </div>
        </section>
    );
}
