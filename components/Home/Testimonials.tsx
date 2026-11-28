'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    type CarouselApi,
} from '@/components/ui/carousel';

type Testimonial = {
    quote: string;
    name: string;
    location: string;
    image: string;
};

// The extra testimonials reuse the two available portraits until more photos are added.
const TESTIMONIALS: Testimonial[] = [
    {
        quote: 'The Bali trip was absolutely magical! Every detail was perfectly planned. The resorts were luxurious and the cultural experiences were unforgettable.',
        name: 'Michael Chen',
        location: 'Singapore',
        image: '/assets/person2.png',
    },
    {
        quote: 'Swiss Alps adventure exceeded all expectations. The mountain views were breathtaking and our guide was incredibly knowledgeable. Highly recommend!',
        name: 'Sarah Johnson',
        location: 'New York, USA',
        image: '/assets/person1.png',
    },
    {
        quote: 'Our Kyoto trip was seamless. The local food recommendations and hidden temples made it a truly authentic experience we will never forget.',
        name: 'Daniel Kim',
        location: 'Seoul, South Korea',
        image: '/assets/person2.png',
    },
    {
        quote: 'The Santorini sunset tour was the highlight of our honeymoon. Everything felt effortless and beautifully organized from start to finish.',
        name: 'Amelia Rossi',
        location: 'Rome, Italy',
        image: '/assets/person1.png',
    },
];

const Testimonials = () => {
    const [api, setApi] = useState<CarouselApi>();
    const paused = useRef(false);

    useEffect(() => {
        if (!api) return;

        const id = setInterval(() => {
            if (!paused.current) api.scrollNext();
        }, 5000);

        return () => clearInterval(id);
    }, [api]);

    return (
        <section className='bg-white py-14 sm:py-16 lg:py-20'>
            <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                <div className='flex items-center justify-between gap-4'>
                    <div>
                        <h2 className='text-3xl font-light tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl'>
                            What Travelers Say
                        </h2>
                        <p className='mt-2 text-xs text-neutral-500 sm:text-sm'>
                            Real experiences from our happy travelers
                        </p>
                    </div>

                    <div className='flex shrink-0 gap-2 sm:gap-3'>
                        <Button
                            variant='outline'
                            size='icon-lg'
                            className='size-10 rounded-full border-neutral-300 text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700'
                            onClick={() => api?.scrollPrev()}
                            aria-label='Previous testimonial'
                        >
                            <ArrowLeft />
                        </Button>
                        <Button
                            variant='outline'
                            size='icon-lg'
                            className='size-10 rounded-full border-neutral-300 text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700'
                            onClick={() => api?.scrollNext()}
                            aria-label='Next testimonial'
                        >
                            <ArrowRight />
                        </Button>
                    </div>
                </div>

                <Carousel
                    setApi={setApi}
                    opts={{ loop: true, align: 'start' }}
                    className='mt-8 lg:mt-10'
                    aria-label='Traveler testimonials'
                    onMouseEnter={() => {
                        paused.current = true;
                    }}
                    onMouseLeave={() => {
                        paused.current = false;
                    }}
                >
                    <CarouselContent>
                        {TESTIMONIALS.map((testimonial) => (
                            <CarouselItem key={testimonial.name} className='basis-full md:basis-1/2'>
                                <article className='flex h-full gap-3 border border-neutral-200 bg-white p-3 sm:gap-4 sm:p-4'>
                                    <div className='flex flex-1 flex-col py-2 pl-1 sm:py-3 sm:pl-2'>
                                        <blockquote className='text-[13px] leading-relaxed text-neutral-800 capitalize sm:text-sm'>
                                            {testimonial.quote}
                                        </blockquote>
                                        <div className='mt-auto pt-6'>
                                            <p className='text-sm text-[#15A1BF]'>
                                                &mdash; {testimonial.name}
                                            </p>
                                            <p className='mt-0.5 text-xs text-neutral-500'>
                                                {testimonial.location}
                                            </p>
                                        </div>
                                    </div>

                                    <div className='relative w-[38%] shrink-0 overflow-hidden bg-neutral-100 sm:w-[42%]'>
                                        <Image
                                            src={testimonial.image}
                                            alt={`Portrait of ${testimonial.name}`}
                                            fill
                                            sizes='(min-width: 768px) 25vw, 38vw'
                                            className='object-cover'
                                        />
                                    </div>
                                </article>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </div>
        </section>
    );
};

export default Testimonials;
