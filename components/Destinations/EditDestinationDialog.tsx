'use client';

import { Pencil, Save, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { Textarea } from '@/components/ui/textarea';
import type { Destination } from '@/components/Destinations/DestinationCard';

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
    'h-9 rounded-md border-neutral-200 bg-[#f8fafc] px-3 text-sm shadow-none placeholder:text-neutral-400';

const selectClassName =
    'w-full [&>select]:h-9 [&>select]:rounded-md [&>select]:border-neutral-200 [&>select]:bg-[#f8fafc] [&>select]:px-3 [&>select]:text-sm';

const toDateInputValue = (value: string) => {
    if (/^\d{4}-\d{2}-\d{2}/.test(value)) {
        return value.slice(0, 10);
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
};

type EditDestinationDialogProps = {
    destination: Destination;
};

const EditDestinationDialog = ({ destination }: EditDestinationDialogProps) => {
    const categories = Array.from(new Set<string>([destination.category, ...CATEGORIES]));

    return (
        <Dialog>
            <DialogTrigger
                render={
                    <Button
                        variant='outline'
                        className='h-9 gap-2 rounded-md border-neutral-300 px-4 text-sm font-normal text-neutral-700 hover:bg-neutral-50'
                    />
                }
            >
                <Pencil className='size-4' aria-hidden='true' />
                Edit
            </DialogTrigger>

            <DialogContent className='gap-0 p-6 sm:max-w-[29rem]'>
                <DialogHeader className='gap-1.5'>
                    <DialogTitle className='text-base leading-snug font-normal text-neutral-900'>
                        Update Travel Package
                    </DialogTitle>
                    <DialogDescription className='text-xs text-neutral-500'>
                        Make changes to the travel package details below
                    </DialogDescription>
                </DialogHeader>

                <form
                    className='mt-6'
                    onSubmit={(event) => {
                        event.preventDefault();
                    }}
                >
                    <FieldGroup className='gap-4'>
                        <Field>
                            <Input
                                aria-label='Destination name'
                                name='destinationName'
                                type='text'
                                defaultValue={destination.destinationName}
                                placeholder='Bali Paradise'
                                required
                                className={fieldClassName}
                            />
                        </Field>

                        <div className='grid gap-4 sm:grid-cols-2'>
                            <Field>
                                <FieldLabel htmlFor='edit-country' className='text-xs font-semibold text-neutral-800'>
                                    Country
                                </FieldLabel>
                                <Input
                                    id='edit-country'
                                    name='country'
                                    type='text'
                                    defaultValue={destination.country}
                                    placeholder='Indonesia'
                                    required
                                    className={fieldClassName}
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor='edit-category' className='text-xs font-semibold text-neutral-800'>
                                    Category
                                </FieldLabel>
                                <NativeSelect
                                    id='edit-category'
                                    name='category'
                                    required
                                    defaultValue={destination.category}
                                    className={selectClassName}
                                >
                                    {categories.map((category) => (
                                        <NativeSelectOption key={category} value={category}>
                                            {category}
                                        </NativeSelectOption>
                                    ))}
                                </NativeSelect>
                            </Field>
                        </div>

                        <div className='grid gap-4 sm:grid-cols-2'>
                            <Field>
                                <FieldLabel htmlFor='edit-price' className='text-xs font-semibold text-neutral-800'>
                                    Price (USD)
                                </FieldLabel>
                                <Input
                                    id='edit-price'
                                    name='price'
                                    type='number'
                                    min={1}
                                    step='0.01'
                                    defaultValue={destination.price}
                                    placeholder='e.g., 1299'
                                    required
                                    className={fieldClassName}
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor='edit-duration' className='text-xs font-semibold text-neutral-800'>
                                    Duration
                                </FieldLabel>
                                <Input
                                    id='edit-duration'
                                    name='duration'
                                    type='text'
                                    defaultValue={destination.duration}
                                    placeholder='e.g., 7 Days/6 Nights'
                                    required
                                    className={fieldClassName}
                                />
                            </Field>
                        </div>

                        <Field>
                            <FieldLabel htmlFor='edit-departure-date' className='text-xs font-semibold text-neutral-800'>
                                Departure Date
                            </FieldLabel>
                            <Input
                                id='edit-departure-date'
                                name='departureDate'
                                type='date'
                                defaultValue={toDateInputValue(destination.departureDate)}
                                required
                                className={`${fieldClassName} text-neutral-700`}
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='edit-image-url' className='text-xs font-semibold text-neutral-800'>
                                Image URL
                            </FieldLabel>
                            <Input
                                id='edit-image-url'
                                name='imageUrl'
                                type='url'
                                defaultValue={destination.imageUrl}
                                placeholder='https://example.com/image.jpg'
                                required
                                className={fieldClassName}
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='edit-description' className='text-xs font-semibold text-neutral-800'>
                                Description
                            </FieldLabel>
                            <Textarea
                                id='edit-description'
                                name='description'
                                rows={5}
                                defaultValue={destination.description}
                                placeholder='Describe the travel experience...'
                                required
                                className='min-h-24 resize-none rounded-md border-neutral-200 bg-[#f8fafc] px-3 py-2.5 text-sm shadow-none placeholder:text-neutral-400'
                            />
                        </Field>
                    </FieldGroup>

                    <div className='mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end'>
                        <DialogClose
                            render={
                                <Button
                                    variant='outline'
                                    className='h-9 gap-2 rounded-md border-red-200 px-4 text-sm font-normal text-red-500 hover:border-red-300 hover:bg-red-50 hover:text-red-600'
                                />
                            }
                        >
                            <Trash2 className='size-4' aria-hidden='true' />
                            Cancel
                        </DialogClose>
                        <Button
                            type='submit'
                            className='h-9 gap-2 rounded-md bg-[#15A1BF] px-4 text-sm font-medium text-white hover:bg-[#1290ab]'
                        >
                            <Save className='size-4' aria-hidden='true' />
                            Save Changes
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default EditDestinationDialog;
