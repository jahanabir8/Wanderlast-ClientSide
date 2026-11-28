'use client';

import { Plus, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { Textarea } from '@/components/ui/textarea';
import { error } from 'console';

const CATEGORIES = [
    'Beach',
    'Mountain',
    'City',
    'Adventure',
    'Island',
    'Desert',
    'Cultural',
    'Cruise',
    'Wildlife',
] as const;

const fieldClassName =
    'h-10 rounded-md border-neutral-200 bg-[#f8fafc] px-3 text-sm shadow-none placeholder:text-neutral-400';

const AddDestinationForm = () => {
    const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget)
        const data = Object.fromEntries(formData.entries())

        if(Object.keys(data).length > 0){
            console.log('Form Data :' , data);
            e.currentTarget.reset();
        }else{
            console.log('Form Is Empty');
        }

        const response = await fetch(`http://localhost:5000/destinations`, {
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify(data)
        })
        const resData = await response.json()
        console.log(resData);

        
    };

    return (
        <section className='bg-white px-4 py-10 sm:px-6 lg:px-8 lg:py-14'>
            <div className='mx-auto w-full max-w-5xl'>
                <h1 className='font-serif text-3xl font-normal tracking-tight text-neutral-800 sm:text-4xl'>
                    Add New Travel Package
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className='mx-auto mt-8 w-full max-w-md rounded-md border border-neutral-200 bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)] sm:p-7'
                >
                    <FieldGroup className='gap-5'>
                        <Field>
                            <FieldLabel htmlFor='destination-name' className='text-xs font-semibold text-neutral-800'>
                                Destination Name
                            </FieldLabel>
                            <Input
                                id='destination-name'
                                name='destinationName'
                                type='text'
                                placeholder='Bali Paradise'
                                required
                                className={fieldClassName}
                            />
                        </Field>

                        <div className='grid gap-5 sm:grid-cols-2'>
                            <Field>
                                <FieldLabel htmlFor='country' className='text-xs font-semibold text-neutral-800'>
                                    Country
                                </FieldLabel>
                                <Input
                                    id='country'
                                    name='country'
                                    type='text'
                                    placeholder='Indonesia'
                                    required
                                    className={fieldClassName}
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor='category' className='text-xs font-semibold text-neutral-800'>
                                    Category
                                </FieldLabel>
                                <NativeSelect
                                    id='category'
                                    name='category'
                                    required
                                    defaultValue=''
                                    className='w-full [&>select]:h-10 [&>select]:rounded-md [&>select]:border-neutral-200 [&>select]:bg-[#f8fafc] [&>select]:px-3 [&>select]:text-sm [&>select]:invalid:text-neutral-400'
                                >
                                    <NativeSelectOption value='' disabled>
                                        Beach
                                    </NativeSelectOption>
                                    {CATEGORIES.map((category) => (
                                        <NativeSelectOption key={category} value={category}>
                                            {category}
                                        </NativeSelectOption>
                                    ))}
                                </NativeSelect>
                            </Field>
                        </div>

                        <div className='grid gap-5 sm:grid-cols-2'>
                            <Field>
                                <FieldLabel htmlFor='price' className='text-xs font-semibold text-neutral-800'>
                                    Price (USD)
                                </FieldLabel>
                                <Input
                                    id='price'
                                    name='price'
                                    type='number'
                                    min={1}
                                    step='0.01'
                                    placeholder='e.g., 1299'
                                    required
                                    className={fieldClassName}
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor='duration' className='text-xs font-semibold text-neutral-800'>
                                    Duration
                                </FieldLabel>
                                <Input
                                    id='duration'
                                    name='duration'
                                    type='text'
                                    placeholder='e.g., 7 Days/6 Nights'
                                    required
                                    className={fieldClassName}
                                />
                            </Field>
                        </div>

                        <Field>
                            <FieldLabel htmlFor='departure-date' className='text-xs font-semibold text-neutral-800'>
                                Departure Date
                            </FieldLabel>
                            <Input
                                id='departure-date'
                                name='departureDate'
                                type='date'
                                required
                                className={`${fieldClassName} text-neutral-700`}
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='image-url' className='text-xs font-semibold text-neutral-800'>
                                Image URL
                            </FieldLabel>
                            <Input
                                id='image-url'
                                name='imageUrl'
                                type='url'
                                placeholder='https://example.com/image.jpg'
                                required
                                className={fieldClassName}
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='description' className='text-xs font-semibold text-neutral-800'>
                                Description
                            </FieldLabel>
                            <Textarea
                                id='description'
                                name='description'
                                rows={5}
                                placeholder='Describe the travel experience...'
                                required
                                className='min-h-28 resize-none rounded-md border-neutral-200 bg-[#f8fafc] px-3 py-2.5 text-sm shadow-none placeholder:text-neutral-400'
                            />
                        </Field>
                    </FieldGroup>

                    <div className='mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end'>
                        <Button
                            type='button'
                            variant='outline'
                            size='lg'
                            className='h-10 gap-2 rounded-md border-red-200 px-5 text-red-500 hover:border-red-300 hover:bg-red-50 hover:text-red-600'
                        >
                            <Trash2 className='size-4' />
                            Cancel
                        </Button>
                        <Button
                            type='submit'
                            size='lg'
                            className='h-10 gap-2 rounded-md bg-[#15A1BF] px-5 text-white hover:bg-[#1290ab]'
                        >
                            <Plus className='size-4' />
                            Add Travel Package
                        </Button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default AddDestinationForm;
