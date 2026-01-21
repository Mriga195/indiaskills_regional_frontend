import "./IncentiveCard.css"

const IncentiveCard = ({details}) => {
    return (
        <div className=" bg-white p-12 rounded-[3rem] shadow-xl border border-slate-100 flex flex-col hoverCard">
                <h4 className="text-xl font-bold text-slate-400 mb-6 uppercase tracking-widest">{details.wheel}</h4>
                <div className="money text-5xl font-extrabold mb-2">{details.money}</div>
                <p className="perKwh text-green-600 font-bold mb-10">{details.perKwh}</p>
                <ul className="list space-y-4 mb-10 text-slate-600">
                    <li className="flex items-center gap-3">{details.no1}</li>
                    <li className="flex items-center gap-3">{details.no2}</li>
                    <li className="flex items-center gap-3">{details.no3}</li>
                </ul>
                <button className="mt-auto w-full py-4 rounded-2xl bg-slate-100 font-bold hover:bg-green-600 hover:text-white transition-all hover:bg-green-600">{details.button}</button>
            </div>
    )
}

export default IncentiveCard;