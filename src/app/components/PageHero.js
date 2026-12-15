export default function PageHero({ title, subtitle }) {
    return (
        <section className="border-b border-gray-200 bg-white pb-8 pt-24 font-inter sm:pb-10 sm:pt-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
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
