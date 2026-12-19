export default function PageHero({ title, subtitle }) {
    return (
        <section className="relative overflow-hidden border-b border-gray-200 bg-pace-mesh pb-10 pt-12 font-inter sm:pb-12 sm:pt-14">
            <div className="pointer-events-none absolute inset-0 bg-pace-mesh-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
            <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
                <h1 className="mb-2 max-w-4xl text-2xl font-semibold leading-tight tracking-tight text-primary sm:text-3xl">
                    {title}
                </h1>
                {subtitle && (
                    <p className="max-w-3xl text-sm font-normal leading-relaxed text-gray-600 sm:text-base">
                        {subtitle}
                    </p>
                )}
            </div>
        </section>
    );
}
