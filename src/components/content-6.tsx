import Image from 'next/image';

export default function CommunitySection() {
    const avatars = Array.from({ length: 11 }, (_, i) => `/logo3.png`);

    return (
        <section className="py-8 md:py-12">
            <div className="mx-auto max-w-5xl px-6">
                <div className="text-center">
                    <h2 className="text-3xl font-semibold">
                        Built by the Community <br /> for the Community
                    </h2>
                </div>

                <div className="mx-auto mt-12 flex max-w-lg flex-wrap justify-center gap-3">
                    {avatars.map((src, idx) => (
                        <div
                            key={idx}
                            className="w-16 h-16 rounded-full overflow-hidden border"
                        >
                            <Image
                                src={src}
                                alt={`Community member ${idx + 1}`}
                                width={64}
                                height={64}
                                className="w-full h-full object-cover"
                                loading="lazy" // <-- lazy load added here
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
