import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { store } from '@/routes/register';

type Props = {
    passwordRules: string;
};

export default function Register({ passwordRules }: Props) {
    return (
        <>
            <Head title="Register" />

            <div className="mb-6 flex h-12 w-full items-center justify-center gap-3 rounded-2xl border border-[#e7decb] bg-[#fbf8f2] px-4 text-sm font-medium text-[#2d1b4f]">
                <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
                    <path
                        fill="#EA4335"
                        d="M24 9.5c3.6 0 6.8 1.2 9.3 3.5l6.9-6.9C36 2.2 30.5 0 24 0 14.6 0 6.4 5.4 2.4 13.3l8.1 6.3C12.5 13.9 17.7 9.5 24 9.5z"
                    />
                    <path
                        fill="#4285F4"
                        d="M46.6 24.5c0-1.6-.1-2.8-.4-4.1H24v7.8h12.8c-.3 2-1.6 5-4.6 7.1l7.2 5.6c4.2-3.9 7.2-9.7 7.2-16.4z"
                    />
                    <path
                        fill="#FBBC05"
                        d="M10.5 28.2A14.5 14.5 0 0 1 9.7 24c0-1.5.3-2.9.8-4.2l-8.1-6.3A24 24 0 0 0 0 24c0 3.9 1 7.5 2.7 10.6l7.8-6.4z"
                    />
                    <path
                        fill="#34A853"
                        d="M24 48c6.5 0 12-2.1 16-5.8l-7.2-5.6c-2 1.4-4.7 2.4-8.8 2.4-6.3 0-11.5-4.4-13.4-10.3l-8.1 6.3C6.4 42.6 14.6 48 24 48z"
                    />
                </svg>
                Crée ton compte
            </div>

            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                className="flex flex-col gap-6"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label
                                    htmlFor="name"
                                    className="text-sm font-medium text-[#3a255e]"
                                >
                                    Name
                                </Label>
                                <Input
                                    id="name"
                                    type="text"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="name"
                                    name="name"
                                    placeholder="Full name"
                                    className="h-12 rounded-2xl border-[#e4d7c1] bg-white px-4 text-[#2d1b4f] placeholder:text-[#a09383] focus-visible:border-[#7d58d9] focus-visible:ring-[#7d58d9]/20"
                                />
                                <InputError
                                    message={errors.name}
                                    className="mt-2"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label
                                    htmlFor="email"
                                    className="text-sm font-medium text-[#3a255e]"
                                >
                                    Email address
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    tabIndex={2}
                                    autoComplete="email"
                                    name="email"
                                    placeholder="email@example.com"
                                    className="h-12 rounded-2xl border-[#e4d7c1] bg-white px-4 text-[#2d1b4f] placeholder:text-[#a09383] focus-visible:border-[#7d58d9] focus-visible:ring-[#7d58d9]/20"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <Label
                                    htmlFor="password"
                                    className="text-sm font-medium text-[#3a255e]"
                                >
                                    Password
                                </Label>
                                <PasswordInput
                                    id="password"
                                    required
                                    tabIndex={3}
                                    autoComplete="new-password"
                                    name="password"
                                    placeholder="Password"
                                    passwordrules={passwordRules}
                                    className="h-12 rounded-2xl border-[#e4d7c1] bg-white px-4 text-[#2d1b4f] placeholder:text-[#a09383] focus-visible:border-[#7d58d9] focus-visible:ring-[#7d58d9]/20"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="grid gap-2">
                                <Label
                                    htmlFor="password_confirmation"
                                    className="text-sm font-medium text-[#3a255e]"
                                >
                                    Confirm password
                                </Label>
                                <PasswordInput
                                    id="password_confirmation"
                                    required
                                    tabIndex={4}
                                    autoComplete="new-password"
                                    name="password_confirmation"
                                    placeholder="Confirm password"
                                    passwordrules={passwordRules}
                                    className="h-12 rounded-2xl border-[#e4d7c1] bg-white px-4 text-[#2d1b4f] placeholder:text-[#a09383] focus-visible:border-[#7d58d9] focus-visible:ring-[#7d58d9]/20"
                                />
                                <InputError
                                    message={errors.password_confirmation}
                                />
                            </div>

                            <Button
                                type="submit"
                                className="mt-2 h-12 w-full rounded-2xl bg-[#7d58d9] text-white shadow-lg shadow-[#7d58d9]/20 transition hover:bg-[#6946c2]"
                                tabIndex={5}
                                data-test="register-user-button"
                            >
                                {processing && <Spinner />}
                                Create account
                            </Button>
                        </div>

                        <div className="text-center text-sm text-[#73627f]">
                            Already have an account?{' '}
                            <TextLink
                                href={login()}
                                tabIndex={6}
                                className="font-medium text-[#7d58d9] hover:text-[#5e3bc0]"
                            >
                                Log in
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>
        </>
    );
}

Register.layout = {
    title: 'Create an account',
    description: 'Enter your details below to create your account',
};
