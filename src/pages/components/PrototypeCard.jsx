import { useNavigate } from 'react-router-dom'

const statusStyles = {
    new: 'bg-blue-100 text-blue-700',
    soon: 'bg-gray-100 text-gray-500',
}

export default function PrototypeCard({ prototype }) {
    const navigate = useNavigate()
    const isAvailable = prototype.status === 'new'

    function handleClick() {
        if (isAvailable) navigate(prototype.path)
    }

    return (
        <div
            onClick={handleClick}
            className={[
                'bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all duration-200 group',
                isAvailable
                    ? 'cursor-pointer hover:border-blue-300 hover:shadow-md'
                    : 'opacity-40 cursor-default',
            ].join(' ')}
        >
            {/* Thumbnail */}
            <div
                className="h-28 flex items-center justify-center text-4xl"
                style={{ background: prototype.thumbBg }}
            >
                {prototype.emoji}
            </div>

            {/* Body */}
            <div className="p-4 border-t border-gray-100">
                <p className="text-xs font-medium tracking-widest uppercase text-blue-600 mb-1">
                    {prototype.category}
                </p>
                <h3 className="text-sm font-medium text-gray-900 mb-1 leading-snug">
                    {prototype.name}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-3">
                    {prototype.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between">
                    <span
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${statusStyles[prototype.status]}`}
                    >
                        {prototype.status === 'new' ? 'Disponible' : 'Próximamente'}
                    </span>
                    {isAvailable && (
                        <span className="text-blue-500 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                            ↗
                        </span>
                    )}
                </div>
            </div>
        </div>
    )
}
