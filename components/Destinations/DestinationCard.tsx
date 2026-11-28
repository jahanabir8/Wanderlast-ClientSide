import { ArrowUpRight, Clock3, MapPin, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export type Destination = {
    _id: string;
    destinationName: string;
    country: string;
    category: string
    price: number;
    duration: string;
    departureDate: string;
    imageUrl: string;
    description: string;
};

type DestinationCardProps = {
    destination: Destination;
};

const DestinationCard = ({ destination }: DestinationCardProps) => {
    return (
        <article className='group flex flex-col'>
            <div className='relative aspect-video overflow-hidden rounded-sm bg-neutral-100'>
                <Image
                    src={destination.imageUrl}
                    alt={destination.destinationName}
                    fill
                    sizes='(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw'
                    className='object-cover transition-transform duration-500 group-hover:scale-[1.03]'
                />
                {/* <div className='absolute top-2 right-2 flex items-center gap-1 rounded-sm bg-white/95 px-1.5 py-1 text-[11px] leading-none font-semibold text-neutral-900 shadow-sm'>
                    {destination.rating.toFixed(1)}
                    <Star className='size-3 fill-neutral-900' aria-hidden='true' />
                    <span className='sr-only'>out of 5</span>
                </div> */}
            </div>

            <div className='flex flex-1 flex-col pt-3'>
                <p className='flex items-center gap-1 text-[11px] text-neutral-500'>
                    <MapPin className='size-3.5' aria-hidden='true' />
                    {destination.country}
                </p>

                <div className='mt-1.5 flex items-start justify-between gap-2'>
                    <h3 className='text-base font-medium text-neutral-900'>{destination.destinationName}</h3>
                    <p className='shrink-0 text-sm font-semibold text-neutral-900'>
                        ${destination.price}
                        <span className='ml-0.5 text-[11px] font-normal text-neutral-400'>/Person</span>
                    </p>
                </div>

                <p className='mt-1 flex items-center justify-end gap-1 text-[11px] text-neutral-500'>
                    <Clock3 className='size-3.5' aria-hidden='true' />
                    {destination.duration}
                </p>

                <Link href='/details'
                    className='mt-3 flex w-fit items-center gap-1 text-[11px] font-bold tracking-wide text-[#15A1BF] uppercase transition-colors hover:text-[#1290ab] cursor-pointer'
                >
                    Book Now
                    <ArrowUpRight className='size-3.5' aria-hidden='true' />
                </Link>
            </div>
        </article>
    );
};

export default DestinationCard;
