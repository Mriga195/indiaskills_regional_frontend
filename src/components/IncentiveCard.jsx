const IncentiveCard = ({details}) => {
    return (
        <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-slate-100 flex flex-col hover:bg-slate-900">
                <h4 className="text-xl font-bold text-slate-400 mb-6 uppercase tracking-widest hover:text-slate-500">{details.wheel}</h4>
                <div className="text-5xl font-extrabold mb-2 hover:text-white">{details.money}</div>
                <p className="text-green-600 font-bold mb-10 hover:text-green-400">{details.perKwh}</p>
                <ul className="space-y-4 mb-10 text-slate-600 hover:text-slate-300">
                    <li className="flex items-center gap-3">{details.no1}</li>
                    <li className="flex items-center gap-3">{details.no2}</li>
                    <li className="flex items-center gap-3">{details.no3}</li>
                </ul>
                <button className="mt-auto w-full py-4 rounded-2xl bg-slate-100 font-bold hover:bg-green-600 hover:text-white transition-all hover:bg-green-600">{details.button}</button>
            </div>
    )
}

export default IncentiveCard;