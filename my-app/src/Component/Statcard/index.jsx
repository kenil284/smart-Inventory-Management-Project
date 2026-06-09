import React from 'react'

const Statcard = ({ title, value, subtitle, Icon }) => {
    return (
        <div className="group bg-white p-5 rounded-xl shadow flex items-center justify-between 
                    transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">

            <div>
                <p className="text-sm text-gray-500">{title}</p>
                <h2 className="text-2xl font-bold">{value}</h2>
                {subtitle && (
                    <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
                )}
            </div>

            <div className={`bg-green-100 p-3 rounded-xl transition-all duration-300 
                      group-hover:bg-green-200 ${title === 'Low Stock Alerts' ? 'bg-yellow-100 group-hover:bg-yellow-200' : 'bg-green-100 group-hover:bg-green-200'}`}>
                {Icon && <Icon className={`h-5 w-5  ${title === 'Low Stock Alerts' ? 'text-yellow-500' : 'text-green-600'}`} />}
            </div>

        </div>
    );
}

export default Statcard
