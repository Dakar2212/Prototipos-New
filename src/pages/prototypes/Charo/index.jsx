import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const MENU = {
    'Para comenzar': [
        { name: 'Brie al horno de barro', desc: 'Pan de masa madre, miel de campo, nueces tostadas', price: '$380' },
        { name: 'Ceviche de pesca del día', desc: 'Leche de tigre, ají amarillo, cilantro fresco, maíz', price: '$420' },
        { name: 'Tabla de fiambres y quesos', desc: 'Selección de temporada, frutos secos, mermelada artesanal', price: '$490' },
        { name: 'Sopa de tomate asado', desc: 'Tomates orgánicos, albahaca, aceite de oliva extra virgen', price: '$310' },
    ],
    'Platos principales': [
        { name: 'Asado corte inglés', desc: 'Cocción lenta, chimichurri de hierbas, papas rústicas al horno', price: '$890' },
        { name: 'Cordero braseado', desc: 'Vegetales de raíz, salsa de romero, puré de coliflor', price: '$820' },
        { name: 'Pesca fresca del día', desc: 'Según temporada · consulte disponibilidad', price: '$750' },
        { name: 'Pasta artesanal', desc: 'Masa fresca, ragú de hongos silvestres, parmesano', price: '$620' },
        { name: 'Bowl verde orgánico', desc: 'Granos, verdes de huerta, semillas, aderezo de tahini y limón', price: '$490' },
    ],
    'Miércoles especial': [
        { name: 'Pizza napolitana de masa madre', desc: 'Horneada en horno de barro · solo los miércoles', price: '$580' },
        { name: 'Pizza margherita', desc: 'Tomate san marzano, mozzarella fresca, albahaca', price: '$540' },
        { name: 'Pizza burrata y rúcula', desc: 'Burrata fresca, rúcula, aceite de trufa negra', price: '$640' },
    ],
    'Dulces & café': [
        { name: 'Pastelería sin gluten', desc: 'Selección del día — consulte con el mozo', price: '$220' },
        { name: 'Café de especialidad', desc: 'Origen único, preparación por método', price: '$180' },
        { name: 'Tés de la casa', desc: 'Blend propio de hierbas frescas y secas', price: '$160' },
        { name: 'Tiramisú de la casa', desc: 'Con dátiles, mascarpone artesanal, cacao belga', price: '$290' },
    ],
}

const REVIEWS = [
    { text: 'Un pedacito de Europa en Montevideo. Comida increíble, los mejores tragos.', author: 'Visitante Tripadvisor' },
    { text: 'Sublime. Deliciosos platos en excelente entorno y muy amable atención.', author: 'Visitante Tripadvisor' },
    { text: 'El jardín y los espacios son únicos. La comida es muy gourmet. Super recomendable.', author: 'Visitante Google' },
]

export default function Charo() {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('Para comenzar')
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div className="min-h-screen" style={{ background: '#FAF7F2', fontFamily: "'Georgia', serif" }}>

            {/* Global style overrides via style tag */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garant:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Jost:wght@200;300;400;500&display=swap');

        .charo-wrap { font-family: 'Jost', sans-serif; }
        .charo-serif { font-family: 'Cormorant Garant', serif; }

        .charo-nav-link {
          font-size: 13px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #7a6e5f;
          text-decoration: none;
          transition: color 0.2s;
        }
        .charo-nav-link:hover { color: #3d3328; }

        .charo-btn-primary {
          background: #4a6741;
          color: #FAF7F2;
          font-family: 'Jost', sans-serif;
          font-size: 12px;
          font-weight: 400;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          padding: 14px 32px;
          border: none;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          transition: background 0.25s;
        }
        .charo-btn-primary:hover { background: #3a5433; }

        .charo-btn-ghost {
          background: transparent;
          color: #7a6e5f;
          font-family: 'Jost', sans-serif;
          font-size: 12px;
          font-weight: 400;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          padding: 13px 32px;
          border: 1px solid #c8bfb0;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          transition: border-color 0.25s, color 0.25s;
        }
        .charo-btn-ghost:hover { border-color: #7a6e5f; color: #3d3328; }

        .tab-pill {
          font-family: 'Jost', sans-serif;
          font-size: 12px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 8px 20px;
          border: 1px solid #c8bfb0;
          background: transparent;
          color: #7a6e5f;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .tab-pill.active {
          background: #4a6741;
          color: #FAF7F2;
          border-color: #4a6741;
        }
        .tab-pill:hover:not(.active) {
          border-color: #7a6e5f;
          color: #3d3328;
        }

        .form-input {
          background: #FAF7F2;
          border: none;
          border-bottom: 1px solid #c8bfb0;
          padding: 10px 0;
          font-family: 'Jost', sans-serif;
          font-size: 13px;
          color: #3d3328;
          outline: none;
          width: 100%;
          transition: border-color 0.2s;
        }
        .form-input:focus { border-bottom-color: #4a6741; }
        .form-input::placeholder { color: #bbb0a0; }
        .form-input option { background: #FAF7F2; }

        .form-label {
          font-family: 'Jost', sans-serif;
          font-size: 11px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #9a8e80;
        }

        .divider-ornament {
          display: flex;
          align-items: center;
          gap: 16px;
          margin: 20px 0;
        }
        .divider-ornament::before,
        .divider-ornament::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #d8d0c4;
        }
        .divider-ornament span {
          font-size: 18px;
          color: #c8bfb0;
        }

        .section-tag {
          font-family: 'Jost', sans-serif;
          font-size: 12px;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: #4a6741;
          display: inline-block;
          margin-bottom: 16px;
        }

        .review-card {
          background: #FFF8EE;
          border: 1px solid #e8dfd0;
          padding: 28px;
          position: relative;
        }

        .menu-item-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          padding: 18px 0;
          border-bottom: 1px solid #e8dfd0;
        }
        .menu-item-row:last-child { border-bottom: none; }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-animate { animation: fadeInUp 0.9s ease both; }
        .hero-animate-2 { animation: fadeInUp 0.9s ease 0.15s both; }
        .hero-animate-3 { animation: fadeInUp 0.9s ease 0.3s both; }
      `}</style>

            <div className="charo-wrap">

                {/* ── NAV ── */}
                <header style={{ background: '#FAF7F2', borderBottom: '1px solid #e8dfd0', position: 'sticky', top: 0, zIndex: 20 }}>
                    <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 24px', height: 68, display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 16 }}>

                        {/* Izquierda: botón catálogo */}
                        <button
                            onClick={() => navigate('/')}
                            style={{ fontFamily: 'Jost, sans-serif', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9a8e80', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, transition: 'color 0.2s', justifySelf: 'start' }}
                            onMouseEnter={e => e.currentTarget.style.color = '#4a6741'}
                            onMouseLeave={e => e.currentTarget.style.color = '#9a8e80'}
                        >
                            ← Catálogo
                        </button>

                        {/* Centro: logo siempre centrado */}
                        <div style={{ textAlign: 'center' }}>
                            <div className="charo-serif" style={{ fontSize: 24, fontWeight: 400, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#3d3328', lineHeight: 1.1 }}>
                                Charo
                            </div>
                            <div style={{ fontFamily: 'Jost, sans-serif', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#9a8e80' }}>
                                cocina & café
                            </div>
                        </div>

                        {/* Derecha: nav links o burger */}
                        <div style={{ justifySelf: 'end' }}>
                            {/* Desktop links */}
                            <nav style={{ display: 'flex', gap: 24 }} className="hidden md:flex">
                                {[['#menu', 'Menú'], ['#nosotros', 'Nosotros'], ['#reservar', 'Reservar']].map(([href, label]) => (
                                    <a key={label} href={href} className="charo-nav-link">{label}</a>
                                ))}
                            </nav>

                            {/* Mobile burger */}
                            <button
                                className="md:hidden"
                                onClick={() => setMenuOpen(!menuOpen)}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex', flexDirection: 'column', gap: 5, width: 24 }}
                            >
                                <span style={{ display: 'block', height: 1, background: '#7a6e5f', transition: 'transform 0.2s', transform: menuOpen ? 'rotate(45deg) translateY(6px)' : 'none' }} />
                                <span style={{ display: 'block', height: 1, background: '#7a6e5f', opacity: menuOpen ? 0 : 1, transition: 'opacity 0.2s' }} />
                                <span style={{ display: 'block', height: 1, background: '#7a6e5f', transition: 'transform 0.2s', transform: menuOpen ? 'rotate(-45deg) translateY(-6px)' : 'none' }} />
                            </button>
                        </div>
                    </div>

                    {/* Mobile dropdown */}
                    {menuOpen && (
                        <div style={{ background: '#FAF7F2', borderTop: '1px solid #e8dfd0', padding: '12px 24px 16px' }} className="md:hidden">
                            {[['#menu', 'Menú'], ['#nosotros', 'Nosotros'], ['#reservar', 'Reservar']].map(([href, label]) => (
                                <a
                                    key={label}
                                    href={href}
                                    onClick={() => setMenuOpen(false)}
                                    style={{ display: 'block', fontFamily: 'Jost, sans-serif', fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#7a6e5f', textDecoration: 'none', padding: '10px 0', borderBottom: '1px solid #f0e8dc' }}
                                >
                                    {label}
                                </a>
                            ))}
                        </div>
                    )}
                </header>

                {/* ── HERO ── */}
                <section style={{ background: '#FAF7F2', padding: '80px 24px 64px', borderBottom: '1px solid #e8dfd0' }}>
                    <div style={{ maxWidth: 960, margin: '0 auto' }}>

                        {/* Top ornament */}
                        <div className="hero-animate" style={{ textAlign: 'center', marginBottom: 40 }}>
                            <span className="section-tag">Rambla de Carrasco · Montevideo</span>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 48, alignItems: 'center' }}>
                            <div className="hero-animate-2">
                                <h1 className="charo-serif" style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)', fontWeight: 300, lineHeight: 1.05, color: '#3d3328', marginBottom: 20 }}>
                                    Sabores<br />
                                    <em style={{ color: '#4a6741' }}>auténticos</em>
                                </h1>
                                <p style={{ fontFamily: 'Jost, sans-serif', fontSize: 14, color: '#7a6e5f', lineHeight: 1.85, marginBottom: 32, maxWidth: 380 }}>
                                    Un espacio donde la cocina de autor se encuentra con el jardín, el café de especialidad y la calidez de un hogar. Fundado por las hermanas Leticia y Noelia Copiz.
                                </p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                                    <a href="#reservar" className="charo-btn-primary">Hacer una reserva</a>
                                    <a href="#menu" className="charo-btn-ghost">Ver carta</a>
                                </div>
                            </div>

                            {/* Right side info */}
                            <div className="hero-animate-3">
                                {/* Horarios card */}
                                <div style={{ background: '#FFF8EE', border: '1px solid #e8dfd0', padding: 28, marginBottom: 16 }}>
                                    <div style={{ fontFamily: 'Jost, sans-serif', fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#9a8e80', marginBottom: 16 }}>Horarios</div>
                                    {[
                                        ['Mar – Dom', 'Desde las 9:00 am'],
                                        ['Miér – Sáb', 'Cena hasta las 23:30 h'],
                                        ['Lunes', 'Cerrado'],
                                    ].map(([day, time]) => (
                                        <div key={day} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0e8dc', fontFamily: 'Jost, sans-serif' }}>
                                            <span style={{ fontSize: 12, color: '#3d3328', fontWeight: 500 }}>{day}</span>
                                            <span style={{ fontSize: 12, color: '#7a6e5f' }}>{time}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Tags */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                    {['Café specialty', 'Pesca fresca', 'Masa madre', 'Sin gluten', 'Coctelería', 'Vinos'].map(tag => (
                                        <span key={tag} style={{ fontFamily: 'Jost, sans-serif', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4a6741', background: '#EEF3EC', border: '1px solid #c8d8c4', padding: '5px 12px' }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── ABOUT ── */}
                <section id="nosotros" style={{ background: '#FFF8EE', borderBottom: '1px solid #e8dfd0', padding: '72px 24px' }}>
                    <div style={{ maxWidth: 960, margin: '0 auto' }}>

                        <div className="divider-ornament"><span>✦</span></div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 48, alignItems: 'start', marginTop: 16 }}>
                            <div>
                                <span className="section-tag">Nuestra historia</span>
                                <h2 className="charo-serif" style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 300, color: '#3d3328', lineHeight: 1.15, marginBottom: 20 }}>
                                    Más que un restaurante,<br /><em>un refugio</em>
                                </h2>
                                <p style={{ fontFamily: 'Jost, sans-serif', fontSize: 13, color: '#7a6e5f', lineHeight: 1.9, marginBottom: 16 }}>
                                    Lo que comenzó como un café se convirtió en un restaurante con mucha personalidad. Charo nació de la pasión de Leticia Copiz — nutricionista, gastrónoma y pastelera — por la cocina de productos reales, de estación y de calidad.
                                </p>
                                <p style={{ fontFamily: 'Jost, sans-serif', fontSize: 13, color: '#7a6e5f', lineHeight: 1.9 }}>
                                    El jardín se integra al salón a través de ventanales, el fogón exterior convoca, y cada detalle — desde los pisos restaurados hasta las arcadas — cuenta la historia de una casa real convertida en un espacio para los amantes del buen comer.
                                </p>
                            </div>

                            <div>
                                <span className="section-tag">Lo que ofrecemos</span>
                                <div style={{ border: '1px solid #e8dfd0' }}>
                                    {[
                                        { icon: '🌿', name: 'Carta estacional', desc: 'Ingredientes frescos que cambian con la temporada.' },
                                        { icon: '☕', name: 'Café de especialidad', desc: 'Origen único, métodos de preparación artesanal.' },
                                        { icon: '🍕', name: 'Pizzas los miércoles', desc: 'Masa madre al horno de barro, solo los miércoles.' },
                                        { icon: '🍷', name: 'Curaduría de vinos', desc: 'Nacionales e internacionales, seleccionados por sommelier.' },
                                        { icon: '🌱', name: 'Pastelería sin gluten', desc: 'Elaborada a diario con ingredientes naturales.' },
                                    ].map((item, i, arr) => (
                                        <div key={item.name} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '16px 20px', background: '#FFF8EE', borderBottom: i < arr.length - 1 ? '1px solid #f0e8dc' : 'none' }}>
                                            <span style={{ fontSize: 18, marginTop: 2 }}>{item.icon}</span>
                                            <div>
                                                <div style={{ fontFamily: 'Jost, sans-serif', fontSize: 12, fontWeight: 500, color: '#3d3328', marginBottom: 2 }}>{item.name}</div>
                                                <div style={{ fontFamily: 'Jost, sans-serif', fontSize: 11, color: '#9a8e80', lineHeight: 1.6 }}>{item.desc}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="divider-ornament" style={{ marginTop: 48 }}><span>✦</span></div>
                    </div>
                </section>

                {/* ── REVIEWS ── */}
                <section style={{ background: '#FAF7F2', borderBottom: '1px solid #e8dfd0', padding: '64px 24px' }}>
                    <div style={{ maxWidth: 960, margin: '0 auto' }}>
                        <div style={{ textAlign: 'center', marginBottom: 40 }}>
                            <span className="section-tag">Dicen de Charo</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
                            {REVIEWS.map((r, i) => (
                                <div key={i} className="review-card">
                                    <div className="charo-serif" style={{ fontSize: 28, color: '#c8bfb0', marginBottom: 8, lineHeight: 1 }}>"</div>
                                    <p style={{ fontFamily: 'Jost, sans-serif', fontSize: 13, color: '#5a5048', lineHeight: 1.8, marginBottom: 16 }}>{r.text}</p>
                                    <p style={{ fontFamily: 'Jost, sans-serif', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9a8e80' }}>— {r.author}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── MENU ── */}
                <section id="menu" style={{ background: '#FFF8EE', borderBottom: '1px solid #e8dfd0', padding: '72px 24px' }}>
                    <div style={{ maxWidth: 960, margin: '0 auto' }}>

                        <div style={{ display: 'flex', flexDirection: 'window.innerWidth > 640 ? row : column', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36, gap: 16, flexWrap: 'wrap' }}>
                            <div>
                                <span className="section-tag">Nuestra carta</span>
                                <h2 className="charo-serif" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 300, color: '#3d3328', lineHeight: 1.1 }}>
                                    Cocina de<br /><em>temporada</em>
                                </h2>
                            </div>
                            <p style={{ fontFamily: 'Jost, sans-serif', fontSize: 11, color: '#9a8e80', lineHeight: 1.8, textAlign: 'right' }}>
                                Precios en pesos uruguayos.<br />Carta estacional sujeta a cambios.<br />Consulte alergias con el personal.
                            </p>
                        </div>

                        {/* Tabs */}
                        <div style={{ display: 'flex', gap: 8, marginBottom: 24, overflowX: 'auto', paddingBottom: 4 }}>
                            {Object.keys(MENU).map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`tab-pill ${activeTab === tab ? 'active' : ''}`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* Items */}
                        <div style={{ background: '#FAF7F2', border: '1px solid #e8dfd0' }}>
                            {MENU[activeTab].map((item) => (
                                <div key={item.name} className="menu-item-row" style={{ padding: '18px 24px' }}>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div className="charo-serif" style={{ fontSize: 18, color: '#3d3328', marginBottom: 4 }}>{item.name}</div>
                                        <div style={{ fontFamily: 'Jost, sans-serif', fontSize: 12, color: '#9a8e80', lineHeight: 1.6 }}>{item.desc}</div>
                                    </div>
                                    <div className="charo-serif" style={{ fontSize: 17, color: '#4a6741', flexShrink: 0, fontWeight: 400 }}>{item.price}</div>
                                </div>
                            ))}
                        </div>

                        {/* Note */}
                        {activeTab === 'Miércoles especial' && (
                            <div style={{ marginTop: 12, background: '#EEF3EC', border: '1px solid #c8d8c4', padding: '14px 20px', fontFamily: 'Jost, sans-serif', fontSize: 12, color: '#4a6741', lineHeight: 1.7 }}>
                                🍕 Las pizzas napolitanas de masa madre al horno de barro se sirven únicamente los miércoles a partir de las 20:00 h.
                            </div>
                        )}
                    </div>
                </section>

                {/* ── RESERVATION ── */}
                <section id="reservar" style={{ background: '#FAF7F2', borderBottom: '1px solid #e8dfd0', padding: '72px 24px' }}>
                    <div style={{ maxWidth: 960, margin: '0 auto' }}>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 48, alignItems: 'start' }}>

                            <div>
                                <span className="section-tag">Reservaciones</span>
                                <h2 className="charo-serif" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 300, color: '#3d3328', lineHeight: 1.1, marginBottom: 16 }}>
                                    Reservá tu<br /><em>lugar</em>
                                </h2>
                                <p style={{ fontFamily: 'Jost, sans-serif', fontSize: 13, color: '#7a6e5f', lineHeight: 1.9, marginBottom: 32, maxWidth: 340 }}>
                                    Contamos con espacios interiores y en el jardín. Para grupos grandes o eventos especiales, contáctanos directamente.
                                </p>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                                    {[
                                        { icon: '📍', label: 'Dirección', value: 'Rambla República de México 6363, Carrasco, Montevideo' },
                                        { icon: '📞', label: 'Teléfono', value: '092 863 697' },
                                        { icon: '📸', label: 'Instagram', value: '@charo.montevideo' },
                                        { icon: '🕐', label: 'Cena', value: 'Miér a Sáb hasta las 23:30 h' },
                                    ].map(d => (
                                        <div key={d.label} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                                            <span style={{ fontSize: 15, marginTop: 1 }}>{d.icon}</span>
                                            <div>
                                                <div style={{ fontFamily: 'Jost, sans-serif', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9a8e80', marginBottom: 2 }}>{d.label}</div>
                                                <div style={{ fontFamily: 'Jost, sans-serif', fontSize: 13, color: '#3d3328', lineHeight: 1.6 }}>{d.value}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Form */}
                            <div style={{ background: '#FFF8EE', border: '1px solid #e8dfd0', padding: 32 }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                                        {[
                                            { label: 'Nombre', placeholder: 'Tu nombre', type: 'text' },
                                            { label: 'Teléfono', placeholder: '09X XXX XXX', type: 'tel' },
                                        ].map(f => (
                                            <div key={f.label} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                                <label className="form-label">{f.label}</label>
                                                <input type={f.type} placeholder={f.placeholder} className="form-input" />
                                            </div>
                                        ))}
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                        <label className="form-label">Correo</label>
                                        <input type="email" placeholder="correo@ejemplo.com" className="form-input" />
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                            <label className="form-label">Fecha</label>
                                            <input type="date" className="form-input" />
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                            <label className="form-label">Personas</label>
                                            <select className="form-input">
                                                {['1 persona', '2 personas', '3 personas', '4 personas', '5–8 personas', 'Grupo (9+)'].map(o => (
                                                    <option key={o}>{o}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                        <label className="form-label">Ocasión especial</label>
                                        <select className="form-input">
                                            {['Ninguna en particular', 'Cumpleaños', 'Aniversario', 'Cena de negocios', 'Celebración familiar'].map(o => (
                                                <option key={o}>{o}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                        <label className="form-label">¿Preferís jardín o interior?</label>
                                        <select className="form-input">
                                            {['Sin preferencia', 'Jardín', 'Interior', 'Junto al fogón'].map(o => (
                                                <option key={o}>{o}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <button className="charo-btn-primary" style={{ width: '100%', textAlign: 'center', marginTop: 4 }}>
                                        Solicitar reserva
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── FOOTER ── */}
                <footer style={{ background: '#3d3328', padding: '40px 24px' }}>
                    <div style={{ maxWidth: 960, margin: '0 auto' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 32, marginBottom: 32 }}>
                            <div>
                                <div className="charo-serif" style={{ fontSize: 22, fontWeight: 300, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#FAF7F2', marginBottom: 6 }}>Charo</div>
                                <div style={{ fontFamily: 'Jost, sans-serif', fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#9a8e80', marginBottom: 12 }}>Cocina & Café de Especialidad</div>
                                <div style={{ fontFamily: 'Jost, sans-serif', fontSize: 12, color: '#7a6e5f', lineHeight: 1.8 }}>
                                    Rambla República de México 6363<br />Carrasco, Montevideo, Uruguay
                                </div>
                            </div>
                            <div>
                                <div style={{ fontFamily: 'Jost, sans-serif', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#6a6058', marginBottom: 16 }}>Horarios</div>
                                {[['Mar – Dom', '9:00 am apertura'], ['Miér – Sáb', 'Cena hasta 23:30 h'], ['Lunes', 'Cerrado']].map(([d, t]) => (
                                    <div key={d} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'Jost, sans-serif', fontSize: 12, color: '#7a6e5f', marginBottom: 8 }}>
                                        <span>{d}</span><span style={{ color: '#5a5048' }}>{t}</span>
                                    </div>
                                ))}
                            </div>
                            <div>
                                <div style={{ fontFamily: 'Jost, sans-serif', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#6a6058', marginBottom: 16 }}>Contacto</div>
                                {[['Teléfono', '092 863 697'], ['Instagram', '@charo.montevideo'], ['Dirección', 'Carrasco, Montevideo']].map(([l, v]) => (
                                    <div key={l} style={{ fontFamily: 'Jost, sans-serif', fontSize: 12, color: '#7a6e5f', marginBottom: 8 }}>
                                        <span style={{ color: '#5a5048' }}>{l}:</span> {v}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div style={{ borderTop: '1px solid #4d4338', paddingTop: 20, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                            <span style={{ fontFamily: 'Jost, sans-serif', fontSize: 11, color: '#5a5048' }}>© 2025 Charo — Montevideo, Uruguay</span>
                            <span style={{ fontFamily: 'Jost, sans-serif', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4a4038' }}>Prototipo de presentación</span>
                        </div>
                    </div>
                </footer>

            </div>
        </div>
    )
}