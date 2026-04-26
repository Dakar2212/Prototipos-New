import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const MENU = {
    'Dim Sum & Entradas': [
        { name: 'Xiaolongbao de Cerdo', desc: 'Dumplings al vapor rellenos de cerdo y caldo aromático (4 un.)', price: '$ 8.50' },
        { name: 'Har Gow', desc: 'Empanadillas cristalinas de gambas al vapor, con brotes de bambú', price: '$ 9.50' },
        { name: 'Rollitos de Pato', desc: 'Pato laqueado, cebolleta y salsa hoisin envueltos en masa crujiente', price: '$ 11.00' },
        { name: 'Wontons en Aceite Picante', desc: 'Wontons de cerdo y gambas bañados en aceite de chiles de Sichuan', price: '$ 10.00' },
    ],
    'Platos Principales': [
        { name: 'Pato Laqueado al Estilo Pekín', desc: 'Medio pato servido con crepes finas, pepino, puerro y salsa de ciruela', price: '$ 45.00' },
        { name: 'Mapo Tofu Tradicional', desc: 'Tofu suave estofado en salsa picante con carne de cerdo y pimienta de Sichuan', price: '$ 18.00' },
        { name: 'Cerdo Agridulce', desc: 'Cerdo crujiente con piña fresca y pimientos en salsa agridulce cantonesa', price: '$ 22.00' },
        { name: 'Fideos Dan Dan', desc: 'Fideos frescos con salsa de sésamo picante, cerdo y cacahuetes tostados', price: '$ 16.00' },
    ],
    'Especialidades del Wok': [
        { name: 'Ternera con Gai Lan', desc: 'Láminas de ternera salteadas al wok con brócoli chino y salsa de ostras', price: '$ 26.00' },
        { name: 'Langostinos Kung Pao', desc: 'Langostinos salteados con chiles secos, pimientos y cacahuetes', price: '$ 28.00' },
        { name: 'Berenjena Yuxiang', desc: 'Berenjena asiática estofada en salsa aromática dulce, ácida y picante', price: '$ 17.00' },
    ],
}

export default function RestauranteLotoRojo() {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('Dim Sum & Entradas')
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div className="min-h-screen bg-gray text-black selection:bg-red selection:text-white font-body">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,700;1,400&family=Nunito+Sans:opsz,wght@6..12,300;6..12,400;6..12,600&display=swap');

                :root {
                    --color-red: #D90429;
                    --color-red-dark: #9A031E;
                    --color-black: #111111;
                    --color-black-light: #1A1A1A;
                    --color-white: #FFFFFF;
                    --color-gray: #F8F9FA;
                    --color-gray-dark: #E9ECEF;
                }

                .font-heading { font-family: 'Noto Serif', serif; }
                .font-body { font-family: 'Nunito Sans', sans-serif; }

                .bg-red { background-color: var(--color-red); }
                .bg-black { background-color: var(--color-black); }
                .bg-black-light { background-color: var(--color-black-light); }
                .bg-white { background-color: var(--color-white); }
                .bg-gray { background-color: var(--color-gray); }
                
                .text-red { color: var(--color-red); }
                .text-black { color: var(--color-black); }
                .text-white { color: var(--color-white); }
                
                .border-red { border-color: var(--color-red); }
                .border-black { border-color: var(--color-black); }

                .hover-red:hover { color: var(--color-red); }
                .hover-bg-red-dark:hover { background-color: var(--color-red-dark); }

                /* Utilidad para el patrón sutil asiático en fondos oscuros */
                .bg-pattern {
                    position: relative;
                }
                .bg-pattern::before {
                    content: "";
                    position: absolute;
                    inset: 0;
                    opacity: 0.05;
                    background-image: radial-gradient(var(--color-red) 2px, transparent 2px);
                    background-size: 30px 30px;
                    pointer-events: none;
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(15px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .animate-fade-in {
                    animation: fadeIn 0.7s ease-out forwards;
                }
                
                .delay-1 { animation-delay: 0.1s; }
                .delay-2 { animation-delay: 0.2s; }
                .delay-3 { animation-delay: 0.3s; }
                
                /* Estilos de scrollbar para las pestañas del menú */
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>

            {/* ── NAV ── */}
            <header className="bg-white border-b border-gray-dark sticky top-0 z-50 transition-all duration-300">
                <div className="max-w-6xl mx-auto px-6 py-4 grid grid-cols-3 items-center">
                    
                    {/* Botón Volver */}
                    <button
                        onClick={() => navigate('/')}
                        className="text-xs uppercase tracking-widest text-black/50 hover-red transition-colors flex items-center gap-2 justify-self-start font-semibold"
                    >
                        <span className="text-red text-lg leading-none">←</span> <span className="hidden sm:inline mt-0.5">Catálogo</span>
                    </button>

                    {/* Logo */}
                    <div className="justify-self-center text-center flex flex-col items-center">
                        <span className="font-heading text-2xl md:text-3xl font-bold tracking-wider text-black">
                            LOTO <span className="text-red">ROJO</span>
                        </span>
                        <span className="text-[9px] uppercase tracking-[0.3em] text-black/50 mt-1 font-bold">
                            紅蓮
                        </span>
                    </div>

                    {/* Menú Desktop */}
                    <nav className="hidden md:flex gap-8 justify-self-end">
                        {['Nosotros', 'Menú', 'Reseñas', 'Reservas'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-xs font-bold uppercase tracking-widest text-black/70 hover-red transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                    </nav>

                    {/* Hamburguesa Mobile */}
                    <button
                        className="md:hidden justify-self-end text-black hover-red p-2 transition-colors"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Abrir menú"
                    >
                        <div className="flex flex-col gap-[5px] w-6">
                            <span className={`block h-[2px] bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                            <span className={`block h-[2px] bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                            <span className={`block h-[2px] bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
                        </div>
                    </button>
                </div>

                {/* Dropdown Mobile */}
                <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? 'max-h-64 border-t border-gray-dark' : 'max-h-0'}`}>
                    <div className="flex flex-col px-6 py-2 bg-gray">
                        {['Nosotros', 'Menú', 'Reseñas', 'Reservas'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                onClick={() => setMenuOpen(false)}
                                className="text-xs font-bold uppercase tracking-widest text-black/80 hover-red py-4 border-b border-black/5 last:border-0 transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            </header>

            {/* ── HERO ── */}
            <section className="relative pt-24 pb-32 md:pt-40 md:pb-48 px-6 bg-black text-white bg-pattern overflow-hidden">
                {/* Elementos decorativos abstractos rojos */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
                
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <p className="text-xs md:text-sm uppercase tracking-[0.4em] text-red font-bold mb-6 animate-fade-in">
                        Alta Cocina Asiática
                    </p>
                    <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl leading-tight text-white mb-8 animate-fade-in delay-1">
                        El Auténtico <br/>
                        <span className="text-red">Sabor</span> de Oriente
                    </h1>
                    <p className="text-base md:text-lg text-white/70 leading-relaxed max-w-2xl mx-auto mb-10 font-light animate-fade-in delay-2">
                        Descubra la verdadera esencia de la gastronomía china. Desde los vibrantes sabores de Sichuan hasta la delicadeza de Cantón, en un ambiente moderno y dinámico.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in delay-3">
                        <a
                            href="#reservas"
                            className="w-full sm:w-auto bg-red text-white text-xs font-bold uppercase tracking-[0.15em] px-8 py-4 hover-bg-red-dark transition-colors"
                        >
                            Reservar una Mesa
                        </a>
                        <a
                            href="#menú"
                            className="w-full sm:w-auto bg-transparent border-2 border-white/20 text-white text-xs font-bold uppercase tracking-[0.15em] px-8 py-3.5 hover:border-red hover:text-red transition-colors"
                        >
                            Ver Menú
                        </a>
                    </div>
                </div>
            </section>

            {/* ── NOSOTROS ── */}
            <section id="nosotros" className="py-24 px-6 bg-white relative">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    
                    <div className="order-2 lg:order-1">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="w-12 h-[2px] bg-red"></span>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red">Tradición & Fuego</p>
                        </div>
                        <h2 className="font-heading text-4xl md:text-5xl text-black leading-tight mb-6">
                            Arte culinario con <br/>
                            <span className="italic">milenios de historia</span>
                        </h2>
                        <p className="text-sm text-black/60 leading-relaxed mb-4">
                            En Loto Rojo, no adaptamos los sabores; los respetamos. Nuestro Maestro Chef, proveniente de la provincia de Guangdong, trae consigo los secretos de la cocina en wok, donde el "wok hei" (el aliento del wok) infunde cada plato con un carácter inconfundible.
                        </p>
                        <p className="text-sm text-black/60 leading-relaxed mb-10">
                            Cada dumpling es elaborado a mano diariamente, y nuestro Pato Laqueado sigue el meticuloso proceso imperial de 48 horas para garantizar una piel crujiente y una carne jugosa. Un viaje sensorial al corazón de China sin salir de la ciudad.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-x-8 gap-y-8">
                            {[
                                { title: 'Técnica Ancestral', desc: 'Dominio absoluto del fuego y el wok hei.' },
                                { title: 'Dim Sum Artesanal', desc: 'Elaborado a mano cada mañana por nuestros maestros.' },
                                { title: 'Ingredientes Puros', desc: 'Especias importadas directamente de Sichuan.' },
                                { title: 'Diseño Dinámico', desc: 'Un espacio vibrante que fusiona tradición y modernidad.' }
                            ].map((feature, idx) => (
                                <div key={idx} className="border-l-2 border-red pl-4">
                                    <h3 className="text-sm font-bold text-black mb-1">{feature.title}</h3>
                                    <p className="text-xs text-black/50 leading-relaxed">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="order-1 lg:order-2 relative">
                        {/* Composicion de imagenes/cuadros abstractos */}
                        <div className="aspect-[4/5] bg-black relative z-10 overflow-hidden group">
                            {/* Overlay para simular imagen */}
                            <div className="absolute inset-0 bg-red/10 group-hover:bg-transparent transition-colors duration-500"></div>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 border-[12px] border-black/50">
                                <span className="font-heading text-6xl text-red opacity-50 mb-4">龍</span>
                                <span className="font-heading text-2xl text-white tracking-widest">WOK HEI</span>
                                <span className="text-xs text-white/50 tracking-[0.2em] mt-2 uppercase">El aliento del dragón</span>
                            </div>
                        </div>
                        {/* Bloque decorativo trasero */}
                        <div className="absolute -bottom-8 -left-8 w-2/3 h-2/3 bg-red z-0"></div>
                    </div>

                </div>
            </section>

            {/* ── RESEÑAS ── */}
            <section id="reseñas" className="py-24 px-6 bg-gray border-y border-gray-dark">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                <span className="w-12 h-[2px] bg-red"></span>
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-red">Voces</p>
                            </div>
                            <h2 className="font-heading text-4xl text-black">Lo que dicen nuestros comensales</h2>
                        </div>
                        <div className="flex gap-1 text-red text-xl">
                            {'★★★★★'.split('').map((star, i) => <span key={i}>{star}</span>)}
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: 'Andrés V.', via: 'Google Reviews', text: 'El mejor Pato Laqueado que he probado fuera de Pekín. El ambiente es vibrante, con ese toque de rojo y negro que lo hace sentir moderno pero auténtico. Excelente servicio.' },
                            { name: 'Sofía M.', via: 'TripAdvisor', text: 'Los Xiaolongbao son espectaculares, el caldo dentro es sabroso y la masa es perfecta. Tienen una gran selección de tés para maridar. Un lugar ideal para cenas con amigos.' },
                            { name: 'Carlos L.', via: 'Guía Gastronómica', text: 'El Mapo Tofu tiene el nivel perfecto de adormecimiento por la pimienta de Sichuan. Es cocina china sin concesiones ni occidentalizaciones excesivas. Altamente recomendado.' }
                        ].map((review, idx) => (
                            <div key={idx} className="bg-white p-8 shadow-sm border border-black/5 relative hover:-translate-y-1 transition-transform duration-300">
                                <div className="absolute top-0 right-8 w-8 h-1 bg-red"></div>
                                <p className="text-sm text-black/70 leading-relaxed mb-8 italic relative z-10">
                                    <span className="text-4xl text-red/20 absolute -top-4 -left-2 font-heading">"</span>
                                    {review.text}
                                </p>
                                <div className="pt-4 border-t border-gray-dark flex items-center justify-between">
                                    <p className="text-sm font-bold text-black">{review.name}</p>
                                    <p className="text-[10px] font-bold text-black/40 uppercase tracking-wider">{review.via}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── MENÚ ── */}
            <section id="menú" className="py-24 px-6 bg-white relative">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-red mb-4">Nuestra Carta</p>
                        <h2 className="font-heading text-4xl md:text-5xl text-black">Sabores de Oriente</h2>
                    </div>

                    {/* Tabs */}
                    <div className="flex justify-center gap-6 md:gap-12 mb-16 overflow-x-auto no-scrollbar border-b border-gray-dark pb-2">
                        {Object.keys(MENU).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`pb-4 text-xs md:text-sm font-bold uppercase tracking-widest transition-all whitespace-nowrap relative ${
                                    activeTab === tab ? 'text-red' : 'text-black/40 hover:text-black'
                                }`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <span className="absolute bottom-[-2px] left-0 w-full h-[2px] bg-red"></span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Menú Items */}
                    <div className="space-y-10">
                        {MENU[activeTab].map((item, idx) => (
                            <div key={idx} className="group animate-fade-in flex flex-col md:flex-row md:items-baseline justify-between gap-2 md:gap-8">
                                <div className="flex-1">
                                    <h3 className="font-heading text-xl md:text-2xl text-black mb-2 group-hover:text-red transition-colors">{item.name}</h3>
                                    <p className="text-sm text-black/60 font-light max-w-xl">{item.desc}</p>
                                </div>
                                <div className="hidden md:block flex-1 border-b-2 border-dotted border-gray-dark relative top-[-8px]"></div>
                                <span className="text-lg font-bold text-red tracking-wider shrink-0 mt-1 md:mt-0">{item.price}</span>
                            </div>
                        ))}
                    </div>
                    
                    <div className="mt-20 pt-8 border-t border-gray-dark text-center bg-gray p-6">
                        <p className="text-xs text-black/60 leading-relaxed font-bold">
                            Ofrecemos opciones vegetarianas y nos adaptamos a alergias alimentarias.<br/>
                            Todos nuestros platos están pensados para ser compartidos al centro de la mesa, al estilo tradicional chino.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── RESERVAS ── */}
            <section id="reservas" className="py-24 px-6 bg-black text-white bg-pattern">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16">
                    
                    <div className="lg:col-span-2 space-y-8">
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                <span className="w-12 h-[2px] bg-red"></span>
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-red">Tu Mesa</p>
                            </div>
                            <h2 className="font-heading text-4xl text-white mb-6">Reservaciones</h2>
                            <p className="text-sm text-white/60 leading-relaxed">
                                Asegura tu lugar en Loto Rojo. Contamos con salones principales dinámicos y dos salas privadas (hasta 12 personas) para reuniones especiales o de negocios.
                            </p>
                        </div>
                        
                        <div className="space-y-8 pt-8 border-t border-white/10">
                            <div className="flex gap-4 items-start">
                                <span className="text-red text-xl mt-[-2px]">⏱</span>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-1">Horario</p>
                                    <p className="text-sm text-white/90">Mar - Dom: 13:00 - 16:00 / 20:00 - 23:30<br/>Lunes cerrado</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <span className="text-red text-xl mt-[-2px]">📍</span>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-1">Ubicación</p>
                                    <p className="text-sm text-white/90">Av. de la Cultura 888<br/>Distrito Gastronómico, Ciudad</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <span className="text-red text-xl mt-[-2px]">📞</span>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-1">Contacto</p>
                                    <p className="text-sm text-white/90">+34 900 888 888<br/>reservas@lotorojo.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        <form className="bg-black-light border border-white/10 p-8 md:p-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/50 block">Nombre Completo</label>
                                    <input type="text" className="w-full bg-black border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-red transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/50 block">Teléfono</label>
                                    <input type="tel" className="w-full bg-black border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-red transition-colors" />
                                </div>
                            </div>
                            
                            <div className="space-y-2 mb-6">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-white/50 block">Correo Electrónico</label>
                                <input type="email" className="w-full bg-black border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-red transition-colors" />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/50 block">Fecha y Hora</label>
                                    <input type="datetime-local" className="w-full bg-black border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-red transition-colors [color-scheme:dark]" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/50 block">Personas</label>
                                    <select className="w-full bg-black border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-red transition-colors appearance-none">
                                        {[2,3,4,5,6,7,8,'9+'].map(num => (
                                            <option key={num} value={num}>{num} Personas</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <button type="button" className="w-full bg-red text-white text-xs font-bold uppercase tracking-[0.15em] px-8 py-4 hover-bg-red-dark transition-colors">
                                Confirmar Solicitud
                            </button>
                        </form>
                    </div>

                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer className="bg-black-light pt-16 pb-8 px-6 text-center md:text-left border-t-4 border-red">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12 mb-8">
                    
                    <div className="md:col-span-2">
                        <span className="font-heading text-2xl tracking-widest uppercase text-white font-bold block mb-4">
                            LOTO <span className="text-red">ROJO</span>
                        </span>
                        <p className="text-xs text-white/50 leading-relaxed max-w-sm mx-auto md:mx-0">
                            Alta cocina asiática que rinde homenaje a las técnicas milenarias de China, fusionando tradición, fuego y un ambiente dinámico.
                        </p>
                    </div>

                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 mb-6">Redes Sociales</p>
                        <div className="flex flex-col gap-3 items-center md:items-start">
                            {['Instagram', 'Facebook', 'TikTok'].map(social => (
                                <a key={social} href="#" className="text-xs text-white/50 hover-red transition-colors font-bold">
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 mb-6">Información Legal</p>
                        <div className="flex flex-col gap-3 items-center md:items-start">
                            {['Aviso Legal', 'Política de Privacidad', 'Política de Cookies'].map(link => (
                                <a key={link} href="#" className="text-xs text-white/50 hover-red transition-colors font-bold">
                                    {link}
                                </a>
                            ))}
                        </div>
                    </div>

                </div>

                <div className="text-center flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto">
                    <p className="text-[10px] font-bold text-white/30">
                        &copy; {new Date().getFullYear()} Loto Rojo. Todos los derechos reservados.
                    </p>
                    <p className="text-[10px] text-red mt-4 md:mt-0 font-bold uppercase tracking-widest bg-red/10 px-3 py-1 border border-red/20 rounded">
                        Prototipo de Presentación
                    </p>
                </div>
            </footer>

        </div>
    )
}
