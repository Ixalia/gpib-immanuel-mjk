export default function WelcomeSection({ data }: { data: any }) {
    const { title = "WELCOMING YOU HOME", description } = data || {};

    return (
        <section className="py-24 bg-white text-center">
            <div className="container mx-auto px-6 max-w-3xl">
                <h2 className="text-3xl font-serif text-gray-800 uppercase tracking-widest mb-12 relative inline-block">
                    {title}
                    {/* Decorative line */}
                    <span className="block h-px w-24 bg-gray-400 mx-auto mt-6"></span>
                </h2>

                <p className="text-gray-600 leading-relaxed text-lg font-light">
                    {description || "I'm a paragraph. Click here to add your own text and edit me. It's easy. Just click \"Edit Text\" or double click me to add your own content and make changes to the font. I'm a great place for you to tell a story and let your users know a little more about you."}
                </p>
            </div>
        </section>
    );
}
