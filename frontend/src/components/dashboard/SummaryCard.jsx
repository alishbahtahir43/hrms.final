const SummaryCard = ({ icon, text, number, color }) => {
    return (
        <div className="rounded-2xl flex bg-white hover:translate-y-[-5px] transition-all duration-300 shadow-md p-6 border border-secondary-100 items-center h-32 group hover:shadow-lg">
            <div
                className={`text-3xl flex justify-center items-center ${color} text-white w-16 h-16 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300`}
            >
                {icon}
            </div>
            <div className="pl-6">
                <p className="text-secondary-500 font-medium text-sm uppercase tracking-wider mb-1">{text}</p>
                <p className="text-3xl font-bold text-secondary-900 font-display">{number}</p>
            </div>
        </div>
    );
};

export default SummaryCard;
