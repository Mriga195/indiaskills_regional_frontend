import IncentiveCard from "./IncentiveCard"

const details1 = {
    wheel: "Two Wheelers",
    money: "₹5,000",
    perKwh: "per kWh subsidy",
    no1: "✅ 100% Road Tax Waiver",
    no2: "✅ No Registration Fee",
    no3: "✅ Interest Subsidy",
    button: "Apply Now"
}

const details2 = {
    wheel: "Four Wheelers",
    money: "₹1.5 Lakh",
    perKwh: "✅ 100% Road Tax Waiver",
    no1: "✅ Free Charging in Assam",
    no2: "✅ Priority Permit",
    no3: "✅ Home Charger Install",
    button: "Most Popular"
}

const details3 = {
    wheel: "Public Transport",
    money: "₹10,000",
    perKwh: "per kWh subsidy",
    no1: "✅ E-Auto Incentives",
    no2: "✅ Charging Priority",
    no3: "✅ Fleet Conversion Bonus",
    button: "For Business"
}

const Incentives = () => {
    return (
        <section id="incentives" className="py-32 bg-slate-50">
        <div className="container mx-auto px-6 text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Assam EV Incentives</h2>
            <p className="text-slate-500 text-lg">Direct financial benefits for every citizen.</p>
        </div>
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <IncentiveCard details={details1}/>
            <IncentiveCard details={details2} />
            <IncentiveCard details={details3} />
        </div>
    </section>
    )
}

export default Incentives