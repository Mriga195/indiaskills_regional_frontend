const BenefitCard = ({details}) => {
    return (
        <div className={`p-10 rounded-3xl bg-${details.color}-50 border border-orange-100 hover:shadow-2xl transition-all`}>
            <div className={`w-16 h-16 bg-${details.color}-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-orange-100`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={details.svg}></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">{details.title}</h3>
            <p className="text-slate-600 leading-relaxed">{details.description}</p>
        </div>
    )
}

export default BenefitCard