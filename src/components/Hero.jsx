const Hero = () => {


    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden p-4 m-4">
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10"></div>
            <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&amp;fit=crop&amp;q=80&amp;w=2072" alt="Electric Car" className="w-full h-full object-cover" />
        </div>
        
        <div className="container mx-auto px-6 relative z-20">
            <div className="max-w-2xl">
                <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-700 text-sm font-bold mb-6 border border-green-200">
                    🌱 Assam EV Policy 2025
                </span>
                <h1 className="text-6xl md:text-8xl font-extrabold leading-[0.9] mb-8 tracking-tighter">
                    Powering a 
                    <br />
                    <span className="text-green-600">Cleaner <br /> Assam</span>
                </h1>
                <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
                    Join the green revolution. Get up to ₹1.5 Lakh in subsidies and zero road tax on your next electric vehicle.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <button className="bg-green-600 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-green-200 hover:bg-green-700 transition-all">Explore Subsidies</button>
                    <button className="bg-white text-slate-900 border border-slate-200 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">Locate Charging</button>
                </div>
            </div>
        </div>
    </section>
    )
}

export default Hero