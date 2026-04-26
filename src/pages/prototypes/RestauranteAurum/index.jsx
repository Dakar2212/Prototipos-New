import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const MENU = {
    Entradas: [
        { name: 'Carpaccio de Gacela', desc: 'Emulsión ahumada, setas shimeji encurtidas, crujientes de parmesano, microbrotes', price: '$ 185' },
        { name: 'Ostras Frescas', desc: 'Recién abiertas, servidas con clásica mignonette y limón (media docena)', price: '$ 220' },
        { name: 'Burrata Trufada', desc: 'Tomates heirloom, aceite de albahaca, perlas de balsámico, masa madre tostada', price: '$ 195' },
        { name: 'Vieiras Selladas', desc: 'Puré de coliflor, panceta crujiente, mantequilla avellanada con alcaparras', price: '$ 245' },
    ],
    Principales: [
        { name: 'Filete de Wagyu', desc: 'Puré de patatas trufado, espárragos asados, jugo de tuétano', price: '$ 650' },
        { name: 'Pescado a la Parrilla', desc: 'Risotto de azafrán, espinacas salteadas, salsa de mantequilla y limón', price: '$ 320' },
        { name: 'Carré de Cordero', desc: 'Costra de pistacho, puré de guisantes a la menta, patatas fondant, jugo de romero', price: '$ 410' },
        { name: 'Risotto de Setas', desc: 'Arroz Arborio, polvo de porcini, parmesano añejado, aceite de trufa blanca', price: '$ 240' },
    ],
    Postres: [
        { name: 'Fondant Dorado', desc: 'Chocolate negro Valrhona, pan de oro de 24k, helado de vainilla de Madagascar', price: '$ 165' },
        { name: 'Panna Cotta de Cedrón', desc: 'Gel de frambuesa, crumble de pistacho, microflores de temporada', price: '$ 135' },
        { name: 'Tabla de Quesos Artesanales', desc: 'Selección de quesos locales, higos en conserva, nueces confitadas, panes crujientes', price: '$ 210' },
    ],
}

export default function RestauranteAurum() {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('Entradas')
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div className="min-h-screen bg-onyx text-sand selection:bg-gold/30 selection:text-white font-body">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Montserrat:wght@300;400;500&display=swap');

                :root {
                    --color-gold: #D4AF37;
                    --color-gold-dark: #B5952F;
                    --color-onyx: #0F1F1C;
                    --color-onyx-light: #1A2F2B;
                    --color-sand: #F5F2EB;
                }

                .font-heading { font-family: 'Cormorant Garamond', serif; }
                .font-body { font-family: 'Montserrat', sans-serif; }

                .bg-onyx { background-color: var(--color-onyx); }
                .bg-onyx-light { background-color: var(--color-onyx-light); }
                .text-gold { color: var(--color-gold); }
                .text-sand { color: var(--color-sand); }
                .border-gold { border-color: var(--color-gold); }
                .border-gold\/30 { border-color: rgba(212, 175, 55, 0.3); }
                
                .hover-gold:hover { color: var(--color-gold); }
                .bg-gold { background-color: var(--color-gold); }
                .hover-bg-gold-dark:hover { background-color: var(--color-gold-dark); }

                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .animate-fade-in-up {
                    animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                
                .animate-delay-1 { animation-delay: 0.1s; }
                .animate-delay-2 { animation-delay: 0.2s; }
                .animate-delay-3 { animation-delay: 0.3s; }
                
                /* Textura sutil para un aspecto más premium */
                .bg-grain {
                    position: relative;
                }
                .bg-grain::before {
                    content: "";
                    position: absolute;
                    inset: 0;
                    opacity: 0.03;
                    pointer-events: none;
                    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
                }
            `}</style>

            {/* ── NAVEGACIÓN ── */}
            <header className="bg-onyx/95 backdrop-blur-md border-b border-gold/20 sticky top-0 z-50 transition-all duration-300">
                <div className="max-w-6xl mx-auto px-6 py-4 grid grid-cols-3 items-center">
                    
                    {/* Botón Volver */}
                    <button
                        onClick={() => navigate('/')}
                        className="text-xs uppercase tracking-widest text-sand/60 hover-gold transition-colors flex items-center gap-2 justify-self-start"
                    >
                        <span className="text-gold">←</span> <span className="hidden sm:inline">Catálogo</span>
                    </button>

                    {/* Logo */}
                    <div className="justify-self-center text-center">
                        <span className="font-heading text-2xl md:text-3xl tracking-[0.2em] uppercase text-gold">
                            Aurum
                        </span>
                    </div>

                    {/* Menú Desktop */}
                    <nav className="hidden md:flex gap-8 justify-self-end">
                        {['Nosotros', 'Menú', 'Reseñas', 'Reservas'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-[11px] uppercase tracking-[0.15em] text-sand/70 hover-gold transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                    </nav>

                    {/* Hamburguesa Mobile */}
                    <button
                        className="md:hidden justify-self-end text-sand hover-gold p-2 transition-colors"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Abrir menú"
                    >
                        <div className="flex flex-col gap-[5px] w-6">
                            <span className={`block h-[1px] bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
                            <span className={`block h-[1px] bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                            <span className={`block h-[1px] bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
                        </div>
                    </button>
                </div>

                {/* Dropdown Mobile */}
                <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? 'max-h-64 border-t border-gold/20' : 'max-h-0'}`}>
                    <div className="flex flex-col px-6 py-4 bg-onyx-light">
                        {['Nosotros', 'Menú', 'Reseñas', 'Reservas'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                onClick={() => setMenuOpen(false)}
                                className="text-xs uppercase tracking-widest text-sand/80 hover-gold py-3 border-b border-white/5 last:border-0 transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            </header>

            {/* ── HERO ── */}
            <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 px-6 border-b border-gold/20 bg-grain overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-onyx-light rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-gold mb-6 animate-fade-in-up">
                        The Leonardo, Sandton
                    </p>
                    <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl leading-tight text-white mb-8 animate-fade-in-up animate-delay-1">
                        Una Obra Maestra <br/>
                        <span className="italic text-gold">Culinaria</span>
                    </h1>
                    <p className="text-sm md:text-base text-sand/70 leading-relaxed max-w-2xl mx-auto mb-10 font-light animate-fade-in-up animate-delay-2">
                        Ubicado en el séptimo piso del edificio más alto. Disfrute de la cocina europea moderna con influencias sudafricanas bajo impresionantes techos abovedados.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-3">
                        <a
                            href="#reservas"
                            className="w-full sm:w-auto bg-gold text-onyx text-xs font-semibold uppercase tracking-[0.15em] px-8 py-4 hover-bg-gold-dark transition-colors"
                        >
                            Reservar una Mesa
                        </a>
                        <a
                            href="#menú"
                            className="w-full sm:w-auto border border-gold/50 text-gold text-xs font-semibold uppercase tracking-[0.15em] px-8 py-4 hover:bg-gold/10 transition-colors"
                        >
                            Ver Menú
                        </a>
                    </div>
                </div>
            </section>

            {/* ── NOSOTROS ── */}
            <section id="nosotros" className="py-24 px-6 border-b border-gold/10 relative">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    
                    <div className="order-2 lg:order-1 space-y-6">
                        <p className="text-xs uppercase tracking-[0.2em] text-gold">Nuestra Filosofía</p>
                        <h2 className="font-heading text-4xl md:text-5xl text-white leading-tight">
                            Una interpretación <br/>
                            <span className="italic text-sand/60">contemporánea del lujo</span>
                        </h2>
                        <p className="text-sm text-sand/70 leading-relaxed font-light">
                            Aurum se traduce como "oro" en latín, un homenaje a la rica herencia de Johannesburgo. Nuestro espacio presenta dramáticas cintas de malla de oro y tonos verdes ónice, creando una atmósfera íntima y romántica.
                        </p>
                        <p className="text-sm text-sand/70 leading-relaxed font-light pb-4">
                            Nuestra filosofía culinaria se centra en la estacionalidad y la sostenibilidad, destacando los ingredientes locales a través de precisas técnicas europeas para ofrecer sabores robustos y visualmente impactantes.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-white/10">
                            {[
                                { title: 'La Cava de Vinos', desc: 'Selección curada en nuestro entresuelo' },
                                { title: 'Terraza Privada', desc: 'Vistas panorámicas de la ciudad' },
                                { title: 'Mesa del Chef', desc: 'Experiencia gastronómica inmersiva' },
                                { title: 'Salón Privado', desc: 'Espacios íntimos para ocasiones especiales' }
                            ].map((feature, idx) => (
                                <div key={idx}>
                                    <h3 className="text-sm font-medium text-gold mb-1">{feature.title}</h3>
                                    <p className="text-xs text-sand/50 font-light leading-relaxed">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
                        <div className="space-y-4 pt-12">
                            <div className="bg-onyx-light border border-gold/20 aspect-[4/5] flex items-center justify-center p-6 text-center">
                                <span className="font-heading text-3xl text-gold/30 italic">Techos<br/>Altos</span>
                            </div>
                            <div className="bg-gradient-to-br from-onyx-light to-onyx border border-white/5 aspect-square"></div>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-gradient-to-bl from-gold/10 to-onyx-light border border-gold/10 aspect-square"></div>
                            <div className="bg-onyx-light border border-gold/20 aspect-[4/5] flex items-center justify-center p-6 text-center">
                                <span className="font-heading text-3xl text-gold/30 italic">Detalles<br/>en Oro</span>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* ── RESEÑAS ── */}
            <section id="reseñas" className="py-24 px-6 bg-onyx-light border-b border-gold/10">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Experiencias</p>
                        <h2 className="font-heading text-4xl text-white">Lo que dicen de nosotros</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: 'Sarah J.', via: 'TripAdvisor', text: 'El ambiente es absolutamente impresionante. El filete Wagyu estaba cocinado a la perfección, y el fondant dorado es un postre imprescindible. Muy recomendado para aniversarios.' },
                            { name: 'Miguel T.', via: 'Google Reviews', text: 'Vistas impresionantes desde la terraza. La selección de la cava es extensa y el sommelier proporcionó un excelente maridaje para nuestros mariscos. Verdadero lujo.' },
                            { name: 'Elena R.', via: 'TheFork', text: 'Una catedral de la gastronomía. El diseño interior con los tonos dorados es espectacular. El Carpaccio fue lo más destacado de nuestro viaje culinario aquí.' }
                        ].map((review, idx) => (
                            <div key={idx} className="bg-onyx border border-gold/10 p-8 flex flex-col justify-between hover:border-gold/30 transition-colors">
                                <div>
                                    <div className="flex text-gold text-sm mb-4">
                                        {'★★★★★'.split('').map((star, i) => <span key={i}>{star}</span>)}
                                    </div>
                                    <p className="text-sm text-sand/80 font-light leading-relaxed mb-6 italic">"{review.text}"</p>
                                </div>
                                <div className="border-t border-white/5 pt-4 mt-auto">
                                    <p className="text-sm text-white font-medium">{review.name}</p>
                                    <p className="text-[10px] text-gold uppercase tracking-wider">{review.via}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── MENÚ ── */}
            <section id="menú" className="py-24 px-6 border-b border-gold/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent"></div>
                
                <div className="max-w-4xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Opciones de Temporada</p>
                        <h2 className="font-heading text-4xl md:text-5xl text-white">A La Carta</h2>
                    </div>

                    {/* Tabs */}
                    <div className="flex justify-center gap-6 md:gap-12 mb-12 border-b border-white/10 overflow-x-auto no-scrollbar">
                        {Object.keys(MENU).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`pb-4 text-xs md:text-sm uppercase tracking-[0.15em] transition-all whitespace-nowrap relative ${
                                    activeTab === tab ? 'text-gold' : 'text-sand/50 hover:text-sand'
                                }`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <span className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-gold"></span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Ítems del Menú */}
                    <div className="space-y-8">
                        {MENU[activeTab].map((item, idx) => (
                            <div key={idx} className="group animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                                <div className="flex justify-between items-baseline mb-2">
                                    <h3 className="font-heading text-xl md:text-2xl text-white group-hover:text-gold transition-colors">{item.name}</h3>
                                    <div className="flex-1 mx-4 border-b border-dotted border-white/20 relative top-[-6px]"></div>
                                    <span className="text-sm font-medium text-gold tracking-wider">{item.price}</span>
                                </div>
                                <p className="text-xs md:text-sm text-sand/60 font-light pr-16">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                    
                    <div className="mt-16 text-center">
                        <p className="text-[10px] uppercase tracking-widest text-sand/40">
                            Se añadirá un cargo por servicio del 12.5% a su cuenta.<br/>
                            Por favor, infórmenos sobre cualquier requisito dietético o alergia.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── RESERVAS ── */}
            <section id="reservas" className="py-24 px-6 bg-onyx-light">
                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16">
                    
                    <div className="lg:col-span-2 space-y-8">
                        <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Acompáñenos</p>
                            <h2 className="font-heading text-4xl text-white mb-6">Reservaciones</h2>
                            <p className="text-sm text-sand/70 font-light leading-relaxed">
                                Para garantizar una experiencia íntima, recomendamos hacer sus reservaciones con anticipación. Para mesas de 8 o más personas, contáctenos directamente.
                            </p>
                        </div>
                        
                        <div className="space-y-6 pt-6 border-t border-white/10">
                            <div className="flex gap-4">
                                <span className="text-gold">⟡</span>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-white mb-1">Horario</p>
                                    <p className="text-sm text-sand/60 font-light">Lun - Dom: 12:00 PM - 10:30 PM</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gold">⟡</span>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-white mb-1">Ubicación</p>
                                    <p className="text-sm text-sand/60 font-light">Nivel 7, The Leonardo<br/>75 Maude St, Sandton, 2146</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gold">⟡</span>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-white mb-1">Contacto</p>
                                    <p className="text-sm text-sand/60 font-light">+27 87 536 0100<br/>reservas@aurum.co.za</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        <form className="bg-onyx border border-gold/20 p-8 md:p-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gold block">Nombre</label>
                                    <input type="text" className="w-full bg-onyx-light border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gold block">Apellido</label>
                                    <input type="text" className="w-full bg-onyx-light border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition-colors" />
                                </div>
                            </div>
                            
                            <div className="space-y-2 mb-6">
                                <label className="text-[10px] uppercase tracking-widest text-gold block">Correo Electrónico</label>
                                <input type="email" className="w-full bg-onyx-light border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition-colors" />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gold block">Fecha y Hora</label>
                                    <input type="datetime-local" className="w-full bg-onyx-light border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition-colors [color-scheme:dark]" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gold block">Personas</label>
                                    <select className="w-full bg-onyx-light border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition-colors appearance-none">
                                        {[1,2,3,4,5,6,7,'8+'].map(num => (
                                            <option key={num} value={num}>{num} {num === 1 ? 'Persona' : 'Personas'}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <button type="button" className="w-full bg-gold text-onyx text-xs font-semibold uppercase tracking-[0.15em] px-8 py-4 hover-bg-gold-dark transition-colors">
                                Solicitar Reserva
                            </button>
                        </form>
                    </div>

                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer className="bg-onyx border-t border-gold/20 pt-16 pb-8 px-6 text-center md:text-left">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12 mb-8">
                    
                    <div className="md:col-span-2">
                        <span className="font-heading text-3xl tracking-[0.2em] uppercase text-gold block mb-4">
                            Aurum
                        </span>
                        <p className="text-xs text-sand/50 font-light leading-relaxed max-w-sm mx-auto md:mx-0">
                            La Obra Maestra Culinaria. Cocina europea contemporánea con un alma distintiva, ubicado en The Leonardo.
                        </p>
                    </div>

                    <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-white mb-6">Redes Sociales</p>
                        <div className="flex flex-col gap-3 items-center md:items-start">
                            {['Instagram', 'Facebook', 'LinkedIn'].map(social => (
                                <a key={social} href="#" className="text-xs text-sand/60 hover-gold transition-colors">
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-white mb-6">Legales</p>
                        <div className="flex flex-col gap-3 items-center md:items-start">
                            {['Política de Privacidad', 'Términos de Servicio', 'Política de Cookies'].map(link => (
                                <a key={link} href="#" className="text-xs text-sand/60 hover-gold transition-colors">
                                    {link}
                                </a>
                            ))}
                        </div>
                    </div>

                </div>

                <div className="text-center flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto">
                    <p className="text-[10px] text-sand/40">
                        &copy; {new Date().getFullYear()} Aurum Restaurant. Todos los derechos reservados.
                    </p>
                    <p className="text-[10px] text-gold/40 mt-4 md:mt-0 uppercase tracking-widest">
                        Prototipo de Presentación
                    </p>
                </div>
            </footer>

        </div>
    )
}