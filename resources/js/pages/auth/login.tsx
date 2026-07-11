import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Log in" />

            <a
                href="/auth/google"
                className="mb-6 flex h-12 w-full items-center justify-center gap-3 rounded-2xl border border-[#e7decb] bg-[#fbf8f2] px-4 text-sm font-medium text-[#2d1b4f] transition hover:bg-[#f7f1e7]"
            >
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
                Se connecter avec Google
            </a>

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-6"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-6">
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
                                    name="email"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="email"
                                    placeholder="email@example.com"
                                    className="h-12 rounded-2xl border-[#e4d7c1] bg-white px-4 text-[#2d1b4f] placeholder:text-[#a09383] focus-visible:border-[#7d58d9] focus-visible:ring-[#7d58d9]/20"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label
                                        htmlFor="password"
                                        className="text-sm font-medium text-[#3a255e]"
                                    >
                                        Password
                                    </Label>
                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="ml-auto text-sm font-medium text-[#7d58d9] hover:text-[#5e3bc0]"
                                            tabIndex={5}
                                        >
                                            Forgot your password?
                                        </TextLink>
                                    )}
                                </div>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="Password"
                                    className="h-12 rounded-2xl border-[#e4d7c1] bg-white px-4 text-[#2d1b4f] placeholder:text-[#a09383] focus-visible:border-[#7d58d9] focus-visible:ring-[#7d58d9]/20"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center space-x-3">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    tabIndex={3}
                                />
                                <Label
                                    htmlFor="remember"
                                    className="text-sm text-[#3a255e]"
                                >
                                    Remember me
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                className="mt-4 h-12 w-full rounded-2xl bg-[#7d58d9] text-white shadow-lg shadow-[#7d58d9]/20 transition hover:bg-[#6946c2]"
                                tabIndex={4}
                                disabled={processing}
                                data-test="login-button"
                            >
                                {processing && <Spinner />}
                                Log in
                            </Button>
                        </div>

                        <div className="text-center text-sm text-[#73627f]">
                            Don't have an account?{' '}
                            <TextLink
                                href={register()}
                                tabIndex={5}
                                className="font-medium text-[#7d58d9] hover:text-[#5e3bc0]"
                            >
                                Sign up
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>

            {status && (
                <div className="mb-4 text-center text-sm font-medium text-emerald-700">
                    {status}
                </div>
            )}
        </>
    );
}

Login.layout = {
    title: 'Log in to your account',
    description: 'Enter your email and password below to log in',
};
