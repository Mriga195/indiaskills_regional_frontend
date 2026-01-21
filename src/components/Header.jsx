import "./Header.css"

const Header = () => {

    return (
        <nav className="fixed top-0 w-full z-50 glass border-b border-green-100 navbar">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="bg-green-600 p-2 rounded-xl shadow-lg shadow-green-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                </div>
                <div>
                    <span className="block text-xl font-bold tracking-tight">EV Assam</span>
                    <span className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-green-700">Drive the Future</span>
                </div>
            </div>
            <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
                <a href="file:///Users/amit/Documents/TechInstinct/IS2025-2026/RegionalLevel/North-East/Mediafiles/ModuleC-static-design.html#" className="hover:text-green-600 transition-colors">Home</a>
                <a href="file:///Users/amit/Documents/TechInstinct/IS2025-2026/RegionalLevel/North-East/Mediafiles/ModuleC-static-design.html#incentives" className="hover:text-green-600 transition-colors">Subsidies</a>
                <a href="file:///Users/amit/Documents/TechInstinct/IS2025-2026/RegionalLevel/North-East/Mediafiles/ModuleC-static-design.html#charging" className="hover:text-green-600 transition-colors">Charging</a>
                <a href="file:///Users/amit/Documents/TechInstinct/IS2025-2026/RegionalLevel/North-East/Mediafiles/ModuleC-static-design.html#benefits" className="hover:text-green-600 transition-colors">Benefits</a>
                <button className="bg-green-600 text-white px-6 py-2.5 rounded-full font-bold shadow-xl shadow-green-200 hover:bg-green-700 transition-all active:scale-95">Register EV</button>
            </div>
        </div>
    </nav>
    )
}

export default Header