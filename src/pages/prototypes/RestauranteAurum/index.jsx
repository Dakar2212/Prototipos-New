import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const MENU = {
    Entradas: [
        { name: 'Ceviche de Corvina', desc: 'Leche de tigre, ají amarillo, cancha serrana', price: '$28' },
        { name: 'Tartar de Atún', desc: 'Aguacate, ponzu cítrico, crujiente de arroz', price: '$32' },
        { name: 'Foie Gras Sellado', desc: 'Brioche tostado, compota de higo, reducción de Oporto', price: '$38' },
        { name: 'Sopa de Trufa Negra', desc: 'Caldo de ave concentrado, láminas frescas de trufa', price: '$45' },
    ],
    Principales: [
        { name: 'Lomo Wagyu A5', desc: 'Puré de tuétano, reducción de vino tinto, espárragos', price: '$95' },
        { name: 'Pichón al Carbón', desc: 'Cebolla caramelizada, jus de caza, polenta de parmesano', price: '$72' },
        { name: 'Merluza de Pincho', desc: 'Velouté de mejillones, espuma de azafrán, almejas', price: '$58' },
        { name: 'Risotto de Hongos', desc: 'Mezcla silvestre de temporada, mantequilla noisette', price: '$48' },
    ],
    Postres: [
        { name: 'Tarta Valrhona', desc: 'Chocolate 70%, helado de vainilla Tahití, sal de Maldon', price: '$18' },
        { name: 'Soufflé Grand Marnier', desc: 'Crema anglaise, naranja confitada — 20 min.', price: '$22' },
        { name: 'Selección de Quesos', desc: '5 variedades, membrillos artesanales, nueces glaseadas', price: '$28' },
    ],
}

export default function RestauranteAurum() {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('Entradas')
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div className="min-h-screen bg-gray-50">

            {/* ── NAV ── */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">

                    <button
                        onClick={() => navigate('/')}
                        className="text-xs text-gray-400 hover:text-blue-600 transition-colors flex items-center gap-1"
                    >
                        ← <span className="hidden sm:inline">Catálogo</span>
                    </button>

                    <span className="text-sm font-medium text-gray-900 tracking-wide absolute left-1/2 -translate-x-1/2">
                        Aurum
                    </span>

                    {/* Desktop links */}
                    <div className="hidden md:flex gap-5">
                        {['Menú', 'Nosotros', 'Reservar'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-xs text-gray-400 hover:text-gray-700 transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        className="md:hidden text-gray-400 hover:text-gray-700 p-1"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Abrir menú"
                    >
                        <div className="flex flex-col gap-1.5 w-5">
                            <span className={`block h-px bg-current transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                            <span className={`block h-px bg-current transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
                            <span className={`block h-px bg-current transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                        </div>
                    </button>
                </div>

                {/* Mobile dropdown */}
                {menuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 flex flex-col gap-1">
                        {['Menú', 'Nosotros', 'Reservar'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                onClick={() => setMenuOpen(false)}
                                className="text-sm text-gray-500 hover:text-blue-600 transition-colors py-2 border-b border-gray-50 last:border-0"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                )}
            </header>

            {/* ── HERO ── */}
            <section className="bg-white border-b border-gray-200">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">

                        <div>
                            <p className="text-xs tracking-widest uppercase text-blue-600 font-medium mb-4">
                                Alta Cocina — Desde 1998
                            </p>
                            <h1 className="text-4xl sm:text-5xl font-medium text-gray-900 leading-tight mb-5">
                                Una experiencia<br />
                                <span className="text-blue-600">sin igual</span>
                            </h1>
                            <p className="text-sm text-gray-500 leading-relaxed mb-7 max-w-sm">
                                Donde la gastronomía se convierte en arte. Cada plato es una
                                conversación entre la tradición y la vanguardia.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <a
                                    href="#reservar"
                                    className="bg-blue-600 text-white text-xs px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    Reservar mesa
                                </a>
                                <a
                                    href="#menú"
                                    className="bg-white text-gray-600 text-xs px-6 py-3 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                                >
                                    Ver menú
                                </a>
                            </div>
                        </div>

                        <div>
                            <div className="grid grid-cols-3 gap-3 mb-4">
                                {[
                                    { value: '2★', label: 'Michelin' },
                                    { value: '26', label: 'Años' },
                                    { value: '12', label: 'Mesas' },
                                ].map((s) => (
                                    <div key={s.label} className="bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-5 text-center">
                                        <p className="text-xl sm:text-2xl font-medium text-blue-600 mb-1">{s.value}</p>
                                        <p className="text-xs text-gray-400">{s.label}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {['Menú degustación', 'Cava privada', "Chef's table", 'Salón privado'].map((f) => (
                                    <span
                                        key={f}
                                        className="text-xs bg-blue-50 text-blue-600 border border-blue-100 px-3 py-1 rounded-full"
                                    >
                                        {f}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ── ABOUT ── */}
            <section id="nosotros" className="bg-white border-b border-gray-200 mt-px">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start">

                        <div>
                            <p className="text-xs tracking-widest uppercase text-blue-600 font-medium mb-4">
                                Nuestra historia
                            </p>
                            <h2 className="text-3xl font-medium text-gray-900 mb-4 leading-snug">
                                El arte en cada detalle
                            </h2>
                            <p className="text-sm text-gray-500 leading-relaxed mb-4">
                                Aurum nació de la convicción de que comer es un acto de cultura.
                                En el corazón de la ciudad, nuestro chef ejecutivo reinterpreta
                                los sabores más profundos de la cocina iberoamericana con técnicas
                                de vanguardia europea.
                            </p>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                Cada ingrediente es seleccionado directamente de productores
                                locales de confianza. Cada maridaje es diseñado por nuestra
                                sommelier para llevar la experiencia más allá del plato.
                            </p>
                        </div>

                        <div className="border border-gray-200 rounded-xl overflow-hidden">
                            {[
                                { name: 'Menú Degustación', desc: '9 tiempos con maridaje opcional. Mar–Sáb.' },
                                { name: 'Carta de Temporada', desc: 'Cambia cada 8 semanas según productos frescos.' },
                                { name: 'Cava Privada', desc: 'Más de 400 etiquetas nacionales e internacionales.' },
                                { name: 'Salón Privado', desc: 'Hasta 18 personas. Ideal para eventos corporativos.' },
                                { name: "Chef's Table", desc: '4 sillas frente a la cocina. Bajo consulta.' },
                            ].map((item, i, arr) => (
                                <div
                                    key={item.name}
                                    className={`flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-4 px-5 py-4 bg-white ${i < arr.length - 1 ? 'border-b border-gray-100' : ''}`}
                                >
                                    <span className="text-sm font-medium text-gray-800">{item.name}</span>
                                    <span className="text-xs text-gray-400 sm:text-right sm:max-w-[180px] leading-relaxed">{item.desc}</span>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>

            {/* ── MENU ── */}
            <section id="menú" className="bg-gray-50 border-b border-gray-200">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">

                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
                        <div>
                            <p className="text-xs tracking-widest uppercase text-blue-600 font-medium mb-2">
                                Selección
                            </p>
                            <h2 className="text-3xl font-medium text-gray-900">Carta de temporada</h2>
                        </div>
                        <p className="text-xs text-gray-400 sm:text-right leading-relaxed">
                            Precios sin IVA.<br className="hidden sm:block" />Informe alergias al reservar.
                        </p>
                    </div>

                    {/* Tabs scrollables en móvil */}
                    <div className="flex gap-2 mb-6 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
                        {Object.keys(MENU).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={[
                                    'text-xs px-5 py-2 rounded-full border transition-colors duration-150 whitespace-nowrap shrink-0',
                                    activeTab === tab
                                        ? 'bg-blue-600 text-white border-blue-600'
                                        : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300',
                                ].join(' ')}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                        {MENU[activeTab].map((item, i, arr) => (
                            <div
                                key={item.name}
                                className={`flex items-start justify-between px-5 sm:px-6 py-4 sm:py-5 gap-4 ${i < arr.length - 1 ? 'border-b border-gray-100' : ''}`}
                            >
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 mb-1">{item.name}</p>
                                    <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                                </div>
                                <span className="text-sm font-medium text-blue-600 shrink-0">{item.price}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl px-5 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div>
                            <p className="text-sm font-medium text-blue-800 mb-0.5">
                                Menú Degustación — Experiencia Aurum
                            </p>
                            <p className="text-xs text-blue-500">
                                9 tiempos · Selección del chef · Para toda la mesa
                            </p>
                        </div>
                        <span className="text-lg font-medium text-blue-700 shrink-0">$185</span>
                    </div>
                </div>
            </section>

            {/* ── RESERVATION ── */}
            <section id="reservar" className="bg-white border-b border-gray-200">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start">

                        <div>
                            <p className="text-xs tracking-widest uppercase text-blue-600 font-medium mb-4">
                                Reservaciones
                            </p>
                            <h2 className="text-3xl font-medium text-gray-900 mb-4 leading-snug">
                                Reserve su mesa
                            </h2>
                            <p className="text-sm text-gray-500 leading-relaxed mb-8 max-w-sm">
                                Disponibilidad limitada para garantizar una experiencia íntima.
                                Recomendamos reservar con 72 horas de anticipación.
                            </p>
                            <div className="flex flex-col gap-5">
                                {[
                                    { icon: '🕐', label: 'Horario', value: 'Mar–Jue 19:00–23:00 · Vie–Sáb 13:00–23:30' },
                                    { icon: '📍', label: 'Ubicación', value: 'Av. Reforma 1450, Zona Exclusiva' },
                                    { icon: '📞', label: 'Teléfono', value: '+1 (555) 200-0000' },
                                ].map((d) => (
                                    <div key={d.label} className="flex gap-3 items-start">
                                        <span className="text-base mt-0.5">{d.icon}</span>
                                        <div>
                                            <p className="text-xs font-medium text-gray-700 mb-0.5">{d.label}</p>
                                            <p className="text-xs text-gray-400 leading-relaxed">{d.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 sm:p-6 flex flex-col gap-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    { label: 'Nombre', placeholder: 'Tu nombre', type: 'text' },
                                    { label: 'Teléfono', placeholder: '+1 555 000 0000', type: 'tel' },
                                ].map((f) => (
                                    <div key={f.label} className="flex flex-col gap-1.5">
                                        <label className="text-xs text-gray-400 tracking-wide">{f.label}</label>
                                        <input
                                            type={f.type}
                                            placeholder={f.placeholder}
                                            className="bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400 transition-colors placeholder:text-gray-300 w-full"
                                        />
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs text-gray-400 tracking-wide">Correo</label>
                                <input
                                    type="email"
                                    placeholder="correo@ejemplo.com"
                                    className="bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400 transition-colors placeholder:text-gray-300 w-full"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs text-gray-400 tracking-wide">Fecha</label>
                                    <input
                                        type="date"
                                        className="bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400 transition-colors w-full"
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs text-gray-400 tracking-wide">Personas</label>
                                    <select className="bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400 transition-colors w-full">
                                        {['1 persona', '2 personas', '3 personas', '4 personas', '5–8 personas', 'Grupo (9+)'].map((o) => (
                                            <option key={o}>{o}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs text-gray-400 tracking-wide">Ocasión especial</label>
                                <select className="bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400 transition-colors w-full">
                                    {['Ninguna en particular', 'Aniversario', 'Cumpleaños', 'Cena de negocios', 'Propuesta de matrimonio'].map((o) => (
                                        <option key={o}>{o}</option>
                                    ))}
                                </select>
                            </div>

                            <button className="mt-1 w-full bg-blue-600 text-white text-xs font-medium tracking-wide px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                                Solicitar reserva
                            </button>
                        </div>

                    </div>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer className="bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col sm:flex-row items-center sm:justify-between gap-4 text-center sm:text-left">
                    <div>
                        <p className="text-sm font-medium text-gray-900">Aurum</p>
                        <p className="text-xs text-gray-400 mt-0.5">Alta Cocina · Desde 1998</p>
                    </div>
                    <div className="flex gap-5">
                        {['Instagram', 'Facebook', 'TripAdvisor'].map((s) => (
                            <a key={s} href="#" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
                                {s}
                            </a>
                        ))}
                    </div>
                    <span className="text-xs text-gray-300">Prototipo de presentación</span>
                </div>
            </footer>

        </div>
    )
}