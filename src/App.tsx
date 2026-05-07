import { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  ShieldCheck,
  Snowflake,
  MessageCircle,
  ArrowDown,
  ArrowRight,
  Trophy,
  ChevronDown,
  MapPin,
  Users,
  Sliders,
  Globe,
  Download
} from 'lucide-react';

const WHATSAPP_LINK = "https://api.whatsapp.com/send?phone=5491171171864&text=Hola,%20busco%20importar%20una%20m%C3%A1quina%20de%20m%C3%A1s%20de%201%20tonelada...";

const FAQ_DATA = [
  {
    question: "¿Qué necesito tener preparado antes de instalar una máquina?",
    answer: "Antes de comprar, conviene validar tres cosas: espacio físico, agua y electricidad. CBFI recomienda instalar la máquina sobre una base plana, firme y nivelada, con ventilación suficiente para evitar sobrecalentamiento, y conectar correctamente suministro de agua, drenaje, líneas de refrigeración y alimentación eléctrica.\n\nEn la cotización veremos aspectos centrales como tensión, fases, frecuencia, potencia instalada, consumo operativo, amperaje, protecciones eléctricas, tipo de condensación y plano de layout. Algunos modelos CBFI figuran con alimentación 380 V / 3 fases / 50 Hz, y Argentina utiliza típicamente 220 V monofásico y 380 V trifásico a 50 Hz, por lo que la compatibilidad debe validad modelo por modelo."
  },
  {
    question: "¿Cuánto espacio necesito para instalarla?",
    answer: "Depende de la capacidad diaria y de si vas a sumar depósito de hielo, embolsadora, cinta transportadora, cámara frigorífica o sistema automático. Como referencia comercial, CBFI indica para plantas de hielo en tubo de 1 a 5 toneladas áreas recomendadas de 50 a 100 m², y para capacidades mayores puede requerirse desde 100–150 m² hasta 300–500 m² o más, según escala y automatización.\n\nNo mires solo el tamaño de la máquina: dejá espacio para mantenimiento, circulación, descarga de bolsas, pallets, drenajes, ventilación y acceso técnico. En máquinas de tubo, CBFI recomienda buena ventilación y una base sólida y nivelada; cuando no hay ventilación suficiente, sugiere considerar extracción o asistencia de flujo de aire."
  },
  {
    question: "¿Qué calidad de agua necesita la máquina?",
    answer: "Para producir hielo vendible o apto para contacto con alimentos, la calidad del agua es importante. CBFI indica que la máquina requiere suministro estable y filtración para obtener hielo de calidad, evitar impurezas, reducir formación de sarro y prolongar la vida útil del equipo.\n\nEn Argentina, si el hielo se destina a consumo o contacto alimentario, el proyecto debe alinearse con el Código Alimentario Argentino, que regula condiciones higiénico-sanitarias, establecimientos, productos y bebidas hídricas. Por eso conviene prever análisis de agua, filtración, ablandador si hay dureza alta, sanitización periódica y registros de mantenimiento."
  },
  {
    question: "¿La instalación es “plug and play” o requiere obra?",
    answer: "Los equipos compactos o containerizados simplifican mucho la puesta en marcha; aun así, la instalación requiere revisar agua, drenaje, potencia, ventilación, ubicación, nivelación y pruebas.\n\nAl adquirir la máquina tendrás una guía de instalación y una lista de “a cargo del comprador”: obra civil, tablero eléctrico, cañerías, desagües, tanque, bomba presurizadora, tratamiento de agua, cámara de conservación, habilitaciones y elementos de seguridad."
  },
  {
    question: "¿Qué mantenimiento requiere una máquina de hielo en escamas?",
    answer: "El mantenimiento básico incluye limpieza exterior e interior, revisión de componentes de fabricación de hielo, condensador, sistema eléctrico, reductores y partes lubricadas. CBFI recomienda limpiar regularmente las partes clave y señala que el aceite del reductor debería cambiarse una vez al año. También indica revisar componentes eléctricos, contactos, polvo y ajustes del sistema.\n\nMás que una máquina, es una unidad de producción continua. Si se mantiene limpia, con agua tratada, buena ventilación y controles periódicos, produce mejor hielo, consume menos energía y reduce paradas inesperadas."
  },
  {
    question: "¿Qué controles hay que hacer durante la puesta en marcha?",
    answer: "La puesta en marcha debe incluir inspección de daños, revisión de accesorios, nivelación, conexiones de agua y drenaje, sellado de líneas de refrigerante, inspección eléctrica, prueba de fugas, control de temperatura y presión, y prueba de producción de hielo. CBFI recomienda completar un ciclo de producción y verificar tamaño, claridad, dureza y manipulación del hielo.\n\nPara un comprador argentino, lo ideal es exigir un protocolo de commissioning: checklist firmado, parámetros de presión y temperatura, consumo eléctrico, producción real en 24 horas, calidad del hielo, capacitación operativa y plan de mantenimiento preventivo."
  },
  {
    question: "¿Qué pasa si el agua o el ambiente son muy calurosos?",
    answer: "La temperatura ambiente y la temperatura del agua afectan la producción real. CBFI indica para máquinas de tubo condiciones óptimas aproximadas de ambiente entre 5 °C y 38 °C, agua entre 3 °C y 30 °C y presión ideal de agua de 1 a 5 bar; también advierte que en climas calurosos la producción puede ser más lenta.\n\nEn Argentina esto importa mucho: no es lo mismo instalar en la Patagonia que en el NEA, Cuyo o una sala sin ventilación en pleno verano. Al cotizar, pedí que la capacidad prometida esté calculada con tus condiciones reales: temperatura del agua de red, temperatura ambiente, horas de trabajo, tipo de condensador y ventilación disponible."
  },
  {
    question: "¿Qué debería pedir antes de avanzar con la compra?",
    answer: "Antes de comprar, pedí una propuesta técnica completa: modelo exacto, producción diaria, tipo de hielo, consumo eléctrico, tensión, refrigerante, tipo de condensador, consumo de agua, dimensiones, peso, plano de instalación, repuestos críticos, garantía, soporte posventa, manuales y condiciones de puesta en marcha. CBFI informa que ofrece soluciones completas, personalización, diseño de planta, soporte de instalación y servicios posventa a nivel internacional.\n\nLa condición más importante antes de avanzar no es solo el precio FOB o CIF: es saber si la máquina entra, se alimenta, drena, ventila, produce la capacidad esperada y puede mantenerse localmente. Una buena compra empieza con una ingeniería clara; una mala compra empieza con “después vemos cómo la instalamos”."
  }
];

const FaqItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid var(--border)', marginBottom: 'var(--space-2)' }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'transparent', border: 'none', padding: 'var(--space-4) 0', color: 'var(--fg)', cursor: 'pointer', textAlign: 'left' }}
      >
        <span style={{ fontWeight: 'var(--w-bold)', fontSize: 'var(--text-lg)', paddingRight: 'var(--space-4)' }}>{question}</span>
        <ChevronDown size={20} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s', flexShrink: 0 }} />
      </button>
      <div 
        style={{ 
          height: isOpen ? 'auto' : '0', 
          overflow: 'hidden', 
          opacity: isOpen ? 1 : 0, 
          transition: 'all 0.3s ease-in-out' 
        }}
      >
        <div style={{ paddingBottom: 'var(--space-6)', paddingTop: 'var(--space-2)', color: 'var(--fg-muted)', whiteSpace: 'pre-line', lineHeight: '1.6' }}>
          {answer}
        </div>
      </div>
    </div>
  );
};

function App() {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    // Cuenta regresiva hasta el 30 de junio de 2026
    const targetDate = new Date('2026-06-30T23:59:59').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        setTimeLeft('¡Oferta finalizada!');
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mt">
      {/* TOP BANNER: URGENCIA */}
      <div className="top-banner">
        Importá ahora tu máquina de hielo a precio de fábrica <span className="banner-bullet">•</span> 50% AHORRO ESTIMADO <span className="banner-bullet">•</span> TIEMPO LIMITADO: {timeLeft}
      </div>

      {/* FRANJA 1: HERO */}
      <section className="hero-section on-dark">
        <img src="/images/Hero-section-background.webp" alt="Hero background" className="hero-bg" />
        <img 
          src="/images/logo-mingta-white.png" 
          alt="Mingta Group Latam" 
          style={{ position: 'absolute', top: 'var(--space-8)', right: 'var(--container-pad)', zIndex: 20, height: '48px', width: 'auto', opacity: 0.9 }} 
          onError={(e) => { e.currentTarget.style.display = 'none' }} 
        />
        <div className="hero-content">
          <div className="urgency-badge">Máquinas exclusivas para fines industriales</div>
          <p className="p" style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--w-bold)', color: 'var(--mt-white)', marginBottom: 'var(--space-4)' }}>
            Planificá <span className="text-gradient-orange">hoy</span>. Recibí en <span className="text-gradient-orange">noviembre</span>. Invertí con <span className="text-gradient-orange">visión</span>.
          </p>
          <h1 className="h1" style={{ marginBottom: 'var(--space-6)' }}>
            ¿Necesitás equipar tu fábrica de hielo, frigorífico o pescadería para la próxima temporada alta?
          </h1>
          <p className="p" style={{ marginBottom: 'var(--space-8)', maxWidth: '800px', fontSize: 'var(--text-xl)' }}>
            Importá máquinas de hielo industriales de <strong className="text-gradient-orange">1 a 20 toneladas</strong>, directo de <strong className="text-gradient-orange">fábrica líder</strong> en China, con entrega en <strong className="text-gradient-orange">tu depósito</strong> y <strong className="text-gradient-orange">sin trámites</strong> de importación.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', alignItems: 'center' }}>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <MessageCircle size={24} style={{ marginRight: 'var(--space-2)' }} />
              <span className="mt-btn-label">Contactar por WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* FRANJA 2: URGENCIA & VENTA ESTRATÉGICA */}
      <section className="section bg-alt">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
              <div className="icon-disc" style={{ margin: 0, width: '48px', height: '48px', minWidth: '48px' }}>
                <ArrowRight size={24} />
              </div>
              <h2 className="h2" style={{ margin: 0 }}>
                Pensar en frío para vender en calor.
              </h2>
            </div>
            <p className="p" style={{ marginBottom: 'var(--space-4)' }}>
              La decisión que tomes en mayo define tu verano: importá tu máquina ahora y recibila <strong>exactamente cuando empieza la temporada</strong> de mayor venta.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 'var(--space-6) 0' }}>
              {[
                'Entrega pactada en tu depósito.',
                'Sin pagos internacionales, sin estar inscripto como importador.',
                'Proceso guiado 100% por expertos.'
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                  <CheckCircle2 color="var(--mt-orange)" size={24} style={{ marginRight: 'var(--space-3)' }} />
                  <span className="p">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <img src="/images/comparacion.webp" alt="Comparativa de tiempos y costos" style={{ width: '100%', borderRadius: 'var(--radius)' }} />
          </div>
        </div>
      </section>

      {/* FRANJA 3: FILTRO PARA CALIFICAR LEADS */}
      <section className="section bg-dark on-dark" style={{ padding: 'var(--space-16) var(--container-pad)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="h2" style={{ marginBottom: 'var(--space-12)', color: 'var(--fg)' }}>
            ¡Comencemos ahora! Estás a un paso de hacerlo realidad como +50 clientes industriales.
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-4)', flexWrap: 'wrap', marginBottom: 'var(--space-16)' }}>
            {['maquina01.webp', 'maquina-2.webp', 'maquina-3.webp'].map((img, i) => (
              <img key={i} src={`/images/${img}`} alt={`Máquina de hielo ${i+1}`} className="card" style={{ padding: 0, width: '300px', height: '200px', objectFit: 'cover' }} />
            ))}
          </div>
          <div className="icon-disc animate-bounce" style={{ margin: '0 auto var(--space-8)' }}>
            <ArrowDown size={32} />
          </div>
          <h2 className="h2" style={{ marginBottom: 'var(--space-12)', color: 'var(--fg)' }}>
            Pensado exclusivamente para empresas que necesitan máquinas de alto volumen.
          </h2>
          
          <div className="qualifier-grid">
            <div className="qualifier-card yes">
              <div className="qualifier-label">Para quién SÍ</div>
              <div className="qualifier-item">
                <CheckCircle2 color="var(--mt-green-light)" size={22} />
                Fábricas de hielo
              </div>
              <div className="qualifier-item">
                <CheckCircle2 color="var(--mt-green-light)" size={22} />
                Frigoríficos
              </div>
              <div className="qualifier-item">
                <CheckCircle2 color="var(--mt-green-light)" size={22} />
                Pescaderías
              </div>
              <div className="qualifier-item">
                <CheckCircle2 color="var(--mt-green-light)" size={22} />
                Otras Industrias
              </div>
            </div>

            <div className="qualifier-card no">
              <div className="qualifier-label">Para quién NO</div>
              <div className="qualifier-item">
                <span style={{ color: 'var(--mt-gray-50)' }}>✕</span>
                Restaurantes / Hoteles
              </div>
              <div className="qualifier-item">
                <span style={{ color: 'var(--mt-gray-50)' }}>✕</span>
                Supermercados pequeños
              </div>
              <div className="qualifier-item">
                <span style={{ color: 'var(--mt-gray-50)' }}>✕</span>
                Estaciones de Servicio
              </div>
              <div className="qualifier-item">
                <span style={{ color: 'var(--mt-gray-50)' }}>✕</span>
                Similares
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FRANJA 4: VENTA POR DIFERENCIACIÓN Y AHORRO REAL */}
      <section className="section bg">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <div className="icon-disc animate-bounce" style={{ margin: '0 auto var(--space-8)' }}>
              <ArrowDown size={32} />
            </div>
            <h2 className="h2">¿Por qué es conveniente?</h2>
            <p className="p" style={{ marginTop: 'var(--space-4)', color: 'var(--fg-muted)' }}>
              Ahorro real y calidad industrial sin compromisos.
            </p>
          </div>

          <div className="grid-2" style={{ gap: 'var(--space-16)', marginBottom: 'var(--space-16)', alignItems: 'center' }}>
            <div>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {[
                  { title: 'Precio más competitivo', text: <>Tu máquina de 2-3 toneladas al <strong className="text-gradient-orange">mismo valor</strong> que una de 1 tonelada local.</> },
                  { title: 'Ahorro sustancial', text: <>Ahorrá entre <strong className="text-gradient-orange">15% y 20%</strong> comparado con importadores y revendedores tradicionales.</> },
                  { title: 'Marcas líderes (CBFI / Robin)', text: <>Equipos <strong className="text-gradient-orange">certificados</strong> internacionalmente para uso continuo.</> },
                  { title: 'Servicio puerta a puerta', text: <>Nos encargamos de toda la logística <strong className="text-gradient-orange">hasta tu planta</strong>.</> },
                  { title: 'Soporte técnico oficial', text: <>Acompañamiento local para instalación y <strong className="text-gradient-orange">mantenimiento.</strong></> }
                ].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 'var(--space-6)' }}>
                    <div className="icon-disc" style={{ width: '48px', height: '48px', minWidth: '48px', marginBottom: 0, marginRight: 'var(--space-4)' }}>
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <h4 className="h4" style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-1)' }}>{item.title}</h4>
                      <p className="p" style={{ fontSize: 'var(--text-base)', color: 'var(--fg-muted)' }}>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <img 
                src="/images/hielo-cbfi.webp" 
                alt="Máquina de Hielo CBFI" 
                style={{ width: '100%', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-card)', objectFit: 'cover' }}
              />
            </div>
          </div>
          
          <div style={{ textAlign: 'center', margin: 'var(--space-16) 0 var(--space-8)' }}>
            <div style={{ width: '64px', height: '2px', backgroundColor: 'var(--mt-orange)', margin: '0 auto var(--space-8)' }}></div>
            <h3 className="h3">Te mostramos nuestras visitas a fábricas de China</h3>
          </div>
          
          <div style={{ display: 'grid', gap: 'var(--space-6)', gridTemplateColumns: 'repeat(3, 1fr)', maxWidth: '1200px', margin: '0 auto' }}>
              {/* Instagram Embeds */}
              {[
                'https://www.instagram.com/p/DB12ppCRIHA/embed/?hidecaption=true',
                'https://www.instagram.com/p/DARfG-FsUQC/embed/?hidecaption=true',
                'https://www.instagram.com/p/C-V-DQpuCwl/embed/?hidecaption=true'
              ].map((embedUrl, i) => (
                <div key={i} className="ig-embed-wrapper">
                  <iframe
                    src={embedUrl}
                    allowTransparency
                    allow="autoplay; encrypted-media; picture-in-picture"
                    scrolling="no"
                    sandbox="allow-scripts allow-same-origin"
                    title={`Video Instagram ${i + 1}`}
                  />
                </div>
              ))}
            </div>
        </div>
      </section>

      {/* FRANJA 5: ENSAMBLE DE CONFIANZA */}
      <section className="section bg-alt">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          
          {/* COLUMNA IZQUIERDA: Textos y Logos */}
          <div style={{ textAlign: 'left' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
              <div className="icon-disc" style={{ margin: 0, width: '48px', height: '48px', minWidth: '48px' }}>
                <ArrowRight size={24} />
              </div>
              <h2 className="h2" style={{ margin: 0 }}>Marcas líderes en la industria del hielo</h2>
            </div>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-start', alignItems: 'center', gap: 'var(--space-8)', marginBottom: 'var(--space-6)' }}>
              <img 
                src="/images/logo-cbfi.webp" 
                alt="Logo CBFI" 
                style={{ maxHeight: '60px', objectFit: 'contain', filter: 'grayscale(100%) opacity(80%)', transition: 'filter 0.3s' }}
                onMouseOver={e => e.currentTarget.style.filter = 'grayscale(0%) opacity(100%)'}
                onMouseOut={e => e.currentTarget.style.filter = 'grayscale(100%) opacity(80%)'}
              />
              <img 
                src="/images/logo-robin.webp" 
                alt="Logo Robin" 
                style={{ maxHeight: '60px', objectFit: 'contain', filter: 'grayscale(100%) opacity(80%)', transition: 'filter 0.3s' }}
                onMouseOver={e => e.currentTarget.style.filter = 'grayscale(0%) opacity(100%)'}
                onMouseOut={e => e.currentTarget.style.filter = 'grayscale(100%) opacity(80%)'}
              />
            </div>

            <p className="p" style={{ marginBottom: 'var(--space-8)' }}>
              Nos acompañan desde la primera consulta hasta ver el hielo producido en tu propia planta.
            </p>

            <div style={{ marginBottom: 'var(--space-8)' }}>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--w-bold)', letterSpacing: '0.1em', color: 'var(--fg-muted)', marginBottom: 'var(--space-4)' }}>
                CERTIFICACIONES INTERNACIONALES
              </div>
              <img 
                src="/images/certificados.webp" 
                alt="Certificaciones Internacionales" 
                style={{ maxWidth: '100%', height: 'auto', maxHeight: '60px', objectFit: 'contain' }} 
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <span className="p" style={{ display: 'flex', alignItems: 'center', fontWeight: 'var(--w-medium)' }}>
                <ShieldCheck color="var(--mt-green-dark)" style={{ marginRight: 'var(--space-3)' }} /> Garantía de calidad
              </span>
              <span className="p" style={{ display: 'flex', alignItems: 'center', fontWeight: 'var(--w-medium)' }}>
                <Clock color="var(--mt-orange)" style={{ marginRight: 'var(--space-3)' }} /> Soporte local permanente
              </span>
              <span className="p" style={{ display: 'flex', alignItems: 'center', fontWeight: 'var(--w-medium)' }}>
                <Trophy color="var(--mt-green-light)" style={{ marginRight: 'var(--space-3)' }} /> Líderes en su industria
              </span>
            </div>
          </div>

          {/* COLUMNA DERECHA: Galería 6 imágenes */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
            {[
              { img: 'cbfi-01.webp', caption: 'Máquina de hielo del tubo 2 toneladas diarias' },
              { img: 'cbfi-02.webp', caption: 'Máquina de hielo en escamas 20 toneladas diarias' },
              { img: 'cbfi-03.webp', caption: 'Máquina de hielo en tubo integrada de 15 toneladas diarias' },
              { img: 'robin-01.webp', caption: 'Máquina de hielo en tubo 10 toneladas diarias' },
              { img: 'robin-02.webp', caption: 'Máquina de hielo en tubo 3 toneladas diarias' },
              { img: 'robin-03.webp', caption: 'Máquina de hielo en escamas 15 toneladas diarias' }
            ].map((item, index) => (
              <div key={index} style={{ background: 'var(--bg)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-2)', boxShadow: 'var(--shadow-card)', textAlign: 'center', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <img src={`/images/${item.img}`} alt={item.caption} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: 'var(--radius-sm)', marginBottom: 'var(--space-2)' }} />
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)', margin: 0, lineHeight: '1.3', padding: '0 var(--space-1) var(--space-2)' }}>{item.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FRANJA 5.5: CATÁLOGO */}
      <section style={{ background: 'var(--grad-orange)', color: 'var(--mt-white)', padding: 'var(--space-8) var(--container-pad)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h2 className="h2" style={{ color: 'var(--mt-white)', marginBottom: 'var(--space-2)', fontSize: 'var(--text-3xl)' }}>
            ¿Te gustaría conocer más detalles?
          </h2>
          <p className="p" style={{ color: 'rgba(255,255,255,0.9)', marginBottom: 'var(--space-6)', fontSize: 'var(--text-lg)' }}>
            Descargá nuestro catálogo y consultanos más información
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-4)', flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="/images/catalogo.pdf" download="Catalogo-Mingta.pdf" style={{ background: 'var(--mt-white)', color: 'var(--mt-orange)', padding: 'var(--space-3) var(--space-6)', borderRadius: 'var(--radius-pill)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', fontWeight: 'var(--w-bold)', boxShadow: 'var(--shadow-soft)', transition: 'transform 0.2s ease' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}>
              <Download size={24} style={{ marginRight: 'var(--space-2)' }} />
              <span className="mt-btn-label">Descargar Catálogo</span>
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ padding: 'var(--space-3) var(--space-6)', boxShadow: 'var(--shadow-soft)' }}>
              <MessageCircle size={24} style={{ marginRight: 'var(--space-2)' }} />
              <span className="mt-btn-label">Contactar por WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* FRANJA 6: TESTIMONIO + HUMANIZACIÓN */}
      <section className="section bg">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-8)', alignItems: 'center' }}>
            {/* Columna 1 */}
            <div>
              <h3 className="h3" style={{ marginBottom: 'var(--space-4)' }}>Caso de Éxito en Argentina</h3>
              <p className="p" style={{ marginBottom: 'var(--space-8)', color: 'var(--fg-muted)' }}>
                Mirá cómo resolvimos la importación completa, instalación y puesta en marcha de esta planta productora de hielo.
              </p>
              
              <div className="testimonial-card" style={{ textAlign: 'left', margin: 0, padding: 'var(--space-8)', borderLeft: '4px solid var(--mt-orange)', borderRadius: '0 var(--radius-lg) var(--radius-lg) 0' }}>
                <h3 className="testimonial-text" style={{ fontSize: 'var(--text-xl)' }}>
                  “Importar una máquina de hielo de China, sin el capital humano de toda esta organización, hubiese sido imposible.”
                </h3>
                <p className="p" style={{ fontWeight: 'var(--w-bold)', color: 'var(--mt-orange)', marginTop: 'var(--space-4)' }}>
                  — Darío Amaretto, importador de maquinaria
                </p>
              </div>
            </div>
            
            {/* Columna 2 */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="ig-embed-wrapper" style={{ maxWidth: '280px', width: '100%' }}>
                <iframe
                  src="https://www.instagram.com/p/C2xlWXKuSOw/embed/?hidecaption=true"
                  allowTransparency
                  allow="autoplay; encrypted-media; picture-in-picture"
                  scrolling="no"
                  sandbox="allow-scripts allow-same-origin"
                  title="Caso de Éxito Argentina"
                />
              </div>
            </div>

            {/* Columna 3 */}
            <div style={{ textAlign: 'center' }}>
              <h3 className="h3" style={{ marginBottom: 'var(--space-6)', fontSize: 'var(--text-xl)' }}>Clientes a lo largo del país</h3>
              <img 
                src="/images/mapa_casos_exito.png" 
                alt="Ubicaciones de casos de éxito en Argentina" 
                style={{ maxWidth: '100%', height: 'auto', maxHeight: '300px', objectFit: 'contain', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.1))', borderRadius: 'var(--radius-lg)', background: 'white', padding: 'var(--space-2)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* FRANJA 7: OBJECIONES */}
      <section className="section bg">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ width: '64px', height: '2px', backgroundColor: 'var(--mt-orange)', margin: '0 auto var(--space-8)' }}></div>
          <h2 className="h2" style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            ¿Tenés dudas? Te contamos sobre las principales dudas de nuestros clientes
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
            {[
              {
                q: "¿Es realmente más rentable que comprar local?",
                a: "Sí. A igual inversión, traés más capacidad. Calculamos todos los costos –impuestos, flete y gestión– por adelantado."
              },
              {
                q: "¿Qué pasa si tengo problemas técnicos, repuestos o necesito garantía?",
                a: "Solo trabajamos con marcas líderes, certificadas internacionalmente. Contás con soporte permanente en Argentina, asistencia en instalación y repuestos asegurados."
              },
              {
                q: "¿Tiempos y riesgos en la importación?",
                a: "El plazo es claro desde el primer día (dependiendo el caso, entre 3-6 meses) y gestionamos cada paso local e internacional, con seguimiento real y oficina propia en China."
              },
              {
                q: "¿Cómo sé que mi pago está seguro?",
                a: "Mingta está físicamente en ambos extremos de la operación. Documentamos todo, protegemos tus pagos y auditamos la calidad antes del embarque."
              },
              {
                q: "¿Mi empresa tiene la capacidad mínima?",
                a: "Si necesitás producir 1 tonelada/día o más, el proceso es viable y escalable. Si tu volumen es menor, preferimos recomendarte proveedores locales para que tu inversión rinda."
              }
            ].map((item, i) => (
              <div key={i} className="grid-2" style={{ alignItems: 'flex-start', paddingBottom: 'var(--space-6)', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <h4 className="h4" style={{ fontSize: 'var(--text-lg)', margin: 0, paddingRight: 'var(--space-4)' }}>{item.q}</h4>
                </div>
                <div>
                  <p className="p" style={{ margin: 0, color: 'var(--fg-muted)', lineHeight: '1.6' }}>{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FRANJA 8: FAQ */}
      <section className="section bg-alt" id="faq">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ width: '64px', height: '2px', backgroundColor: 'var(--mt-orange)', margin: '0 auto var(--space-8)' }}></div>
          <h2 className="h2" style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>Preguntas Frecuentes</h2>
          <div>
            {FAQ_DATA.map((faq, index) => (
              <FaqItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* FRANJA 9: POR QUÉ MINGTA */}
      <section className="section bg">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto var(--space-16)' }}>
            <div style={{ width: '64px', height: '2px', backgroundColor: 'var(--mt-orange)', margin: '0 auto var(--space-8)' }}></div>
            <h2 className="h2" style={{ marginBottom: 'var(--space-6)' }}>¿Por qué Mingta Group Latam es tu socio ideal para importar?</h2>
            <p className="p" style={{ color: 'var(--fg-muted)', fontSize: 'var(--text-xl)' }}>
              Mingta es una desarrolladora <strong className="text-gradient-orange">integral</strong> de importaciones.<br />
              Si importás con Mingta, accedés a posibilidades <strong className="text-gradient-orange">más amplias</strong>.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
            <div className="card" style={{ padding: 'var(--space-8)' }}>
              <div className="icon-disc" style={{ width: '48px', height: '48px', marginBottom: 'var(--space-6)' }}><MapPin size={24} /></div>
              <h4 className="h4" style={{ marginBottom: 'var(--space-3)' }}>Experiencia real, donde importa</h4>
              <p className="p" style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>Más de <strong className="text-gradient-orange">20 años</strong> auditando fábricas, proveedores y productos en el terreno.</p>
            </div>
            
            <div className="card" style={{ padding: 'var(--space-8)' }}>
              <div className="icon-disc" style={{ width: '48px', height: '48px', marginBottom: 'var(--space-6)' }}><Users size={24} /></div>
              <h4 className="h4" style={{ marginBottom: 'var(--space-3)' }}>Equipos en ambos extremos</h4>
              <p className="p" style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>Oficinas <strong className="text-gradient-orange">propias</strong> en China y Argentina, con profesionales técnicos que te acompañan de punta a punta.</p>
            </div>

            <div className="card" style={{ padding: 'var(--space-8)' }}>
              <div className="icon-disc" style={{ width: '48px', height: '48px', marginBottom: 'var(--space-6)' }}><TrendingUp size={24} /></div>
              <h4 className="h4" style={{ marginBottom: 'var(--space-3)' }}>Resultados comprobados</h4>
              <p className="p" style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>Más de <strong className="text-gradient-orange">400 empresarios</strong> han confiado en nosotros para maximizar su retorno de inversión.</p>
            </div>

            <div className="card" style={{ padding: 'var(--space-8)' }}>
              <div className="icon-disc" style={{ width: '48px', height: '48px', marginBottom: 'var(--space-6)' }}><ShieldCheck size={24} /></div>
              <h4 className="h4" style={{ marginBottom: 'var(--space-3)' }}>Respaldo integral</h4>
              <p className="p" style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>Todos los pasos del proceso—análisis de costos, controles de calidad, pagos internacionales, trámites de aduana, entrega final—gestionados bajo una <strong className="text-gradient-orange">metodología probada</strong>.</p>
            </div>

            <div className="card" style={{ padding: 'var(--space-8)' }}>
              <div className="icon-disc" style={{ width: '48px', height: '48px', marginBottom: 'var(--space-6)' }}><Sliders size={24} /></div>
              <h4 className="h4" style={{ marginBottom: 'var(--space-3)' }}>Flexibilidad total</h4>
              <p className="p" style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>Funciona como <strong className="text-gradient-orange">tu departamento</strong> de compras internacional, adaptando procesos, precios y reportes a la necesidad de tu empresa.</p>
            </div>

            <div className="card" style={{ padding: 'var(--space-8)' }}>
              <div className="icon-disc" style={{ width: '48px', height: '48px', marginBottom: 'var(--space-6)' }}><Globe size={24} /></div>
              <h4 className="h4" style={{ marginBottom: 'var(--space-3)' }}>Red global</h4>
              <p className="p" style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>Alcance internacional real en Asia, Europa y América, más warehouses propios, lo que garantiza control, eficiencia logística y una cobertura que <strong className="text-gradient-orange">ninguna agencia local</strong> puede ofrecer.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FRANJA 8: CTA ÚNICA Y CLARA */}
      <section className="cta-section on-dark" id="contacto">
        <img src="/images/fabrica-maquinas-hielo.png" alt="Fábrica de hielo" className="cta-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ 
            background: 'rgba(15, 15, 15, 0.50)', 
            padding: 'var(--space-16) var(--space-8)', 
            borderRadius: 'var(--radius-xl)', 
            border: '1px solid rgba(255,255,255,0.1)',
            maxWidth: '800px',
            margin: '0 auto',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            textAlign: 'center'
          }}>
            <div className="icon-disc" style={{ margin: '0 auto var(--space-6)', width: '80px', height: '80px' }}>
              <Snowflake size={40} />
            </div>
            <h2 className="h2" style={{ marginBottom: 'var(--space-6)', fontSize: 'var(--text-6xl)' }}>
              ¿Listo para planificar tu compra estratégica?
            </h2>
            <p className="p" style={{ marginBottom: 'var(--space-12)', maxWidth: '600px', margin: '0 auto var(--space-12)', fontSize: 'var(--text-xl)' }}>
              Contactanos hoy mismo por WhatsApp y asegurá tu máquina industrial, importando con el respaldo de los expertos internacionales en trading.
            </p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ padding: 'var(--space-5) var(--space-10)', fontSize: 'var(--text-xl)' }}>
              <MessageCircle size={28} style={{ marginRight: 'var(--space-3)' }} />
              <span className="mt-btn-label">Iniciar Asesoramiento</span>
            </a>
            <div style={{ marginTop: 'var(--space-10)' }}>
              <img 
                src="/images/logo-mingta-white.png" 
                alt="Mingta Group Latam" 
                style={{ maxHeight: '96px', maxWidth: '100%', height: 'auto', opacity: 0.9 }} 
                onError={(e) => { e.currentTarget.style.display = 'none' }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
