const Home = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="bg-black text-white pt-28 pb-40">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
                                Hotel ERP &<br />CRM System
                            </h1>
                            <p className="text-2xl text-gray-300 max-w-lg">
                                Müasir otellər üçün vahid platforma. Rezervasiya, əməliyyat, müştəri idarəetməsi və hesabatlar bir yerdə.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <button className="bg-white text-black px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-100 transition">
                                    Get Request form
                                </button>
                                <button className="border border-white/70 px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-white/10 transition">
                                    Book a Demo
                                </button>
                            </div>
                        </div>

                        <div className="relative">
                            <img
                                src="https://via.placeholder.com/900x580/111827/ffffff?text=Hotel+Dashboard+Preview"
                                alt="Hotel Dashboard"
                                className="rounded-3xl shadow-2xl w-full"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* All-in-One Solutions */}
            <div className="py-24 bg-white">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold mb-4">All-in-One Solutions</h2>
                    <p className="text-xl text-gray-600 mb-12">Built for Modern Hotels</p>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Operations Management", desc: "Front Office, House Keeping, End of Day" },
                            { title: "Finance & Administration", desc: "Accounting, Purchasing, Warehouse" },
                            { title: "Service Management", desc: "Restaurant, Kitchen, SPA" }
                        ].map((item, i) => (
                            <div key={i} className="bg-gray-50 p-10 rounded-3xl hover:bg-gray-100 transition">
                                <div className="text-5xl mb-6">🏨</div>
                                <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                                <p className="text-gray-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Stay Updated */}
            <div className="py-24 bg-black text-white">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold mb-4">Stay Updated. Stay In Control.</h2>
                    <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
                        Get product updates, feature releases, and hospitality insights — straight to your inbox.
                    </p>
                    <div className="flex justify-center gap-4">
                        <button className="bg-white text-black px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-100 transition">
                            Get Request form
                        </button>
                        <button className="border border-white/60 px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-white/10 transition">
                            Book a Demo
                        </button>
                    </div>
                </div>
            </div>

            {/* What Our Clients Say */}
            <div className="py-24 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold">What Our Clients Say</h2>
                        <p className="text-gray-600 mt-4">Trusted by hotels and hospitality teams</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "General Manager",
                                hotel: "City Hotel",
                                text: "A complete operational upgrade for our hotel. Since switching to this system, our front desk and housekeeping teams work in perfect sync."
                            },
                            {
                                name: "Operations Manager",
                                hotel: "Boutique Hotel",
                                text: "This system has completely transformed our operations. Daily processes are faster, clearer, and far more reliable."
                            },
                            {
                                name: "CEO",
                                hotel: "Grand Hotel Baku",
                                text: "Real-time control and reporting is exactly what we needed. Highly recommended for modern hotels."
                            }
                        ].map((item, i) => (
                            <div key={i} className="bg-gray-50 p-8 rounded-3xl">
                                <p className="italic text-gray-700 mb-8">“{item.text}”</p>
                                <div>
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-gray-500">{item.hotel}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Final CTA */}
            <div className="bg-blue-600 text-white py-24 text-center">
                <h2 className="text-4xl font-bold mb-4">Ready to transform your hotel?</h2>
                <p className="text-xl mb-10">Book a free demo today</p>
                <button className="bg-white text-blue-600 px-12 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-100 transition">
                    Book a Demo
                </button>
            </div>
        </div>
    );
};

export default Home;