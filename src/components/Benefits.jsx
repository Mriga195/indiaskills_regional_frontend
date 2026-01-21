import BenefitCard from "./BenefitCard"

const benefit1={
    color:"green",
    svg:"M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    title: "Save ₹1 Lakh/Year",
    description: "Electricity is 80% cheaper than petrol. Reduce your monthly fuel bills significantly from day one"
}

const benefit2={
    color:"blue",
    svg:"M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h.5A2.5 2.5 0 0018 9.5V8.5a3 3 0 00-3-3h-1m-4-3H9M11 11v1a2 2 0 002 2v1a2 2 0 01-2 2H3m15.341-9.22a9 9 0 11-14.682 9.22l-.01.01",
    title: "Zero Emissions",
    description: "Combat air pollution in Bhubaneswar and Cuttack. Every EV reduces 2 tons of CO2 annually."
}

const benefit3={
    color:"orange",
    svg:"M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
    title: "Low Maintenance",
    description: "No engine oil, no spark plugs, no complex transmission. Spend more time driving and less time at the workshop."
}


const Benefits = () => {
    return (
        <section id="benefits" className="py-32 bg-white">
            <div className="container mx-auto px-6 text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Go Electric?</h2>
                <p className="text-slate-500 text-lg">Sustainable mobility for a smarter tomorrow.</p>
            </div>
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8"> 
                <BenefitCard details={benefit1} />          
                <BenefitCard details={benefit2} />          
                <BenefitCard details={benefit3} />          
            </div>


        </section>
    )
}

export default Benefits

