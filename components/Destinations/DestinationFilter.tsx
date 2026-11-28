import { ChevronDown } from 'lucide-react';

const FILTERS = ['Category', 'Price Range', 'Sort By'] as const;

const DestinationFilter = () => {
    return (
        <div className='grid overflow-hidden rounded-sm border border-neutral-200 sm:grid-cols-3 sm:divide-x sm:divide-neutral-200'>
            {FILTERS.map((filter) => (
                <button
                    key={filter}
                    type='button'
                    aria-label={`Filter by ${filter}`}
                    className='flex h-11 items-center justify-between border-b border-neutral-200 px-3.5 text-left text-[11px] font-medium tracking-wide text-neutral-500 uppercase transition-colors last:border-b-0 hover:bg-neutral-50 sm:border-b-0'
                >
                    {filter}
                    <ChevronDown className='size-4 text-neutral-400' aria-hidden='true' />
                </button>
            ))}
        </div>
    );
};

export default DestinationFilter;
