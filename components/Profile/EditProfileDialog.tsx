'use client';

import { CircleX, Pencil, Save } from 'lucide-react';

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

type EditProfileDialogProps = {
    name: string;
    email: string;
    location: string;
    nationality: string;
};

const fieldClassName =
    'h-9 rounded-md border-neutral-200 bg-[#f8fafc] px-3 text-sm shadow-none placeholder:text-neutral-400';

const EditProfileDialog = ({ name, email, location, nationality }: EditProfileDialogProps) => {
    return (
        <Dialog>
            <DialogTrigger
                render={
                    <Button className='h-8 w-full gap-1.5 rounded-md bg-[#15A1BF] text-[11px] font-medium text-white hover:bg-[#1290ab]' />
                }
            >
                <Pencil className='size-3.5' aria-hidden='true' />
                Edit Profile
            </DialogTrigger>

            <DialogContent className='gap-0 p-6 sm:max-w-[29rem]'>
                <DialogHeader className='gap-1.5'>
                    <DialogTitle className='text-base leading-snug font-normal text-neutral-900'>
                        Edit Profile
                    </DialogTitle>
                    <DialogDescription className='text-xs text-neutral-500'>
                        Make changes to your personal details below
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
                            <FieldLabel htmlFor='profile-name' className='text-xs font-semibold text-neutral-800'>
                                Full Name
                            </FieldLabel>
                            <Input
                                id='profile-name'
                                name='name'
                                type='text'
                                autoComplete='name'
                                defaultValue={name}
                                placeholder='Enter your name'
                                required
                                className={fieldClassName}
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='profile-email' className='text-xs font-semibold text-neutral-800'>
                                Email Address
                            </FieldLabel>
                            <Input
                                id='profile-email'
                                name='email'
                                type='email'
                                autoComplete='email'
                                defaultValue={email}
                                placeholder='Enter your email'
                                required
                                className={fieldClassName}
                            />
                        </Field>

                        <div className='grid gap-4 sm:grid-cols-2'>
                            <Field>
                                <FieldLabel htmlFor='profile-location' className='text-xs font-semibold text-neutral-800'>
                                    Location
                                </FieldLabel>
                                <Input
                                    id='profile-location'
                                    name='location'
                                    type='text'
                                    defaultValue={location}
                                    placeholder='San Francisco, CA'
                                    className={fieldClassName}
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor='profile-nationality' className='text-xs font-semibold text-neutral-800'>
                                    Nationality
                                </FieldLabel>
                                <Input
                                    id='profile-nationality'
                                    name='nationality'
                                    type='text'
                                    defaultValue={nationality}
                                    placeholder='United States'
                                    className={fieldClassName}
                                />
                            </Field>
                        </div>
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
                            <CircleX className='size-4' aria-hidden='true' />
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

export default EditProfileDialog;
