import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="min-h-svh bg-[#f4eadb]">
            <div className="grid min-h-svh lg:grid-cols-2">
                <section className="relative hidden overflow-hidden bg-[#4b1f92] lg:block">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.2),transparent_28%),radial-gradient(circle_at_70%_30%,rgba(184,219,255,0.24),transparent_24%),linear-gradient(145deg,#3f187d_0%,#5c2eb1_55%,#2f115e_100%)]" />
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22white%22 fill-opacity=%220.08%22%3E%3Ccircle cx=%226%22 cy=%226%22 r=%226%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />
                    <div className="absolute left-[-8%] top-[-8%] h-72 w-72 rounded-full bg-[#d9c9ff]/70 blur-3xl" />
                    <div className="absolute right-[-12%] top-24 h-64 w-64 rounded-full bg-[#8ec6dd]/35 blur-3xl" />
                    <div className="relative flex h-full flex-col justify-end p-10 xl:p-14">
                        <div className="max-w-md text-white">
                            <p className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.3em] text-white/80 backdrop-blur-sm">
                                Violet, beige, blanc
                            </p>
                            <h1 className="text-4xl font-semibold tracking-tight text-balance xl:text-5xl">
                                {title}
                            </h1>
                            <p className="mt-4 text-base leading-7 text-white/78 xl:text-lg">
                                {description}
                            </p>
                        </div>

                        <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
                            <div className="h-28 rounded-[2rem] bg-white/15 backdrop-blur-md" />
                            <div className="mt-8 h-28 rounded-[2rem] bg-[#f4eadb]/85 backdrop-blur-md" />
                            <div className="mt-2 h-28 rounded-[2rem] bg-[#b7e0f0]/70 backdrop-blur-md" />
                        </div>
                    </div>
                </section>

                <section className="flex items-center justify-center bg-white px-5 py-10 sm:px-8 lg:px-12">
                    <div className="w-full max-w-md">
                        <div className="mb-8 lg:hidden">
                            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#7c5cc9]">
                                Violet, beige, blanc
                            </p>
                            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#2c184f]">
                                {title}
                            </h1>
                            <p className="mt-2 text-sm leading-6 text-[#73627f]">
                                {description}
                            </p>
                        </div>

                        {children}
                    </div>
                </section>
            </div>
        </div>
    );
}
