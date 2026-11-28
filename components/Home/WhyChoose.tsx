import Image from 'next/image';

const FEATURES = [
    {
        icon: '/assets/ShieldCheck.png',
        title: 'Safe & Secure',
        description:
            'Your safety is our priority with comprehensive travel insurance and 24/7 support.',
    },
    {
        icon: '/assets/MapTrifold.png',
        title: 'Expert Guides',
        description:
            'Local experts who bring destinations to life with authentic cultural insights.',
    },
    {
        icon: '/assets/Headset.png',
        title: '24/7 Support',
        description:
            'Round-the-clock customer service to assist you wherever your journey takes you.',
    },
] as const;

const WhyChoose = () => {
    return (
        <section className='bg-[#E9F7FA] py-14 sm:py-16 lg:py-20'>
            <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                <div className='text-center'>
                    <h2 className='text-3xl font-light tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl'>
                        Why Choose Wanderlust
                    </h2>
                    <p className='mt-2 text-xs text-neutral-500 sm:text-sm'>
                        Your trusted partner for exceptional travel experiences
                    </p>
                </div>

                <div className='mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-12 lg:gap-6'>
                    {FEATURES.map((feature) => (
                        <article key={feature.title} className='bg-white p-6 sm:p-7 lg:p-10'>
                            <Image
                                src={feature.icon}
                                alt=''
                                width={48}
                                height={48}
                                className='h-8 w-8'
                            />
                            <h3 className='mt-5 text-xl font-medium text-neutral-900'>{feature.title}</h3>
                            <p className='mt-2 text-sm leading-relaxed text-neutral-600'>
                                {feature.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChoose;
