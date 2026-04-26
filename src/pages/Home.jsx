import { useState } from 'react'
import PrototypeCard from './components/PrototypeCard'

const PROTOTYPES = [
    {
        id: 1,
        name: 'Aurum Alta Cocina',
        category: 'Restaurante',
        description: 'Estética oscura y refinada para restaurante de zona exclusiva.',
        emoji: '🍷',
        thumbBg: '#EFF6FF',
        status: 'new',
        path: '/restaurante-aurum',
    },
    {
        id: 2,
        name: 'Charo',
        category: 'Restaurante',
        description: 'Tono cálido, specialty coffee y comunidad local.',
        emoji: '☕',
        thumbBg: '#F0FDF4',
        status: 'new',
        path: '/charo',
    },
    {
        id: 3,
        name: 'Sushi & Omakase',
        category: 'Restaurante',
        description: 'Diseño japonés contemporáneo con reservaciones exclusivas.',
        emoji: '🍣',
        thumbBg: '#FFF7ED',
        status: 'soon',
        path: null,
    },
    {
        id: 4,
        name: 'Boulangerie',
        category: 'Panadería',
        description: 'Estética editorial y pastel para panadería artesanal.',
        emoji: '🥐',
        thumbBg: '#FDF4FF',
        status: 'soon',
        path: null,
    },
    {
        id: 5,
        name: 'Loto Rojo',
        category: 'Restaurante',
        description: 'Alta cocina asiática. Estética tradicional china con colores vibrantes.',
        emoji: '🏮',
        thumbBg: '#FEF2F2',
        status: 'new',
        path: '/loto-rojo',
    },
]

const FILTERS = ['Todos', 'Restaurante', 'Café', 'Panadería']

export default function Home() {
    const [activeFilter, setActiveFilter] = useState('Todos')

    const filtered = PROTOTYPES.filter((p) =>
        activeFilter === 'Todos' ? true : p.category === activeFilter
    )

    const available = PROTOTYPES.filter((p) => p.status === 'new').length
    const inProgress = PROTOTYPES.filter((p) => p.status === 'soon').length
    const categories = [...new Set(PROTOTYPES.map((p) => p.category))].length

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div>
                        <span className="text-xs tracking-widest uppercase text-blue-600 font-medium">
                            Proto Studio
                        </span>
                        <h1 className="text-sm font-medium text-gray-900 leading-none mt-0.5">
                            Catálogo de prototipos
                        </h1>
                    </div>
                    <span className="text-xs text-gray-400 tracking-wide">v1.0 — 2025</span>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-6 py-10">

                {/* Hero text */}
                <div className="mb-8">
                    <h2 className="text-3xl font-medium text-gray-900 mb-2">
                        Diseños para{' '}
                        <span className="text-blue-600">cada negocio</span>
                    </h2>
                    <p className="text-sm text-gray-500 leading-relaxed max-w-lg">
                        Selecciona un prototipo para presentar al cliente. Cada diseño está
                        adaptado al contexto, audiencia y estética del negocio.
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                    {[
                        { label: 'Disponibles', value: available },
                        { label: 'En desarrollo', value: inProgress },
                        { label: 'Categorías', value: categories },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="bg-white border border-gray-200 rounded-xl p-4"
                        >
                            <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
                            <p className="text-2xl font-medium text-gray-900">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Filters */}
                <div className="flex gap-2 flex-wrap mb-6">
                    {FILTERS.map((f) => (
                        <button
                            key={f}
                            onClick={() => setActiveFilter(f)}
                            className={[
                                'text-xs px-4 py-1.5 rounded-full border transition-colors duration-150',
                                activeFilter === f
                                    ? 'bg-blue-600 text-white border-blue-600'
                                    : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300',
                            ].join(' ')}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                <hr className="border-gray-200 mb-6" />

                {/* Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filtered.map((proto) => (
                        <PrototypeCard key={proto.id} prototype={proto} />
                    ))}
                </div>

            </main>

            {/* Footer */}
            <footer className="border-t border-gray-200 mt-16">
                <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">
                    <span className="text-xs text-gray-400">Proto Studio — Uso interno</span>
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                </div>
            </footer>

        </div>
    )
}
