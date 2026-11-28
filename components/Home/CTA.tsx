import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const CTA = () => {
    return (
        <section className='relative isolate flex min-h-[20rem] w-full items-center justify-center overflow-hidden px-4 py-16 text-center sm:min-h-[24rem] sm:px-6 lg:min-h-[27.5rem] lg:px-8'>
            <Image src='/assets/CTA.png' alt='' fill sizes='100vw' className='-z-20 object-cover' />
            <div className='absolute inset-0 -z-10 bg-black/45' />

            <div className='mx-auto max-w-3xl'>
                <h2 className='text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-5xl'>
                    Ready To Start Your Journey?
                </h2>
                <p className='mt-3 text-sm text-white/80 sm:text-base'>
                    Join thousands of travelers who have discovered the world with us
                </p>
                <Link
                    href='/destinations'
                    className='mt-8 inline-flex items-center gap-2 bg-white px-7 py-3.5 text-xs font-semibold tracking-wider text-neutral-900 uppercase transition-colors hover:bg-neutral-100 sm:px-8 sm:py-4'
                >
                    Book Your Trip Today
                    <ArrowRight className='size-4' />
                </Link>
            </div>
        </section>
    );
};

export default CTA;
