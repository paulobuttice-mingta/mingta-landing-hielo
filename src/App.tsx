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
  Calculator,
  Ship,
  FileCheck2,
  Warehouse,
  Handshake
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

  // Estados para la calculadora interactiva
  const [calcTons, setCalcTons] = useState(1);
  const [calcTipo, setCalcTipo] = useState('Tubito');
  const [calcMarca, setCalcMarca] = useState('CBFI');
  const [calcModalidad, setCalcModalidad] = useState('Por vos');
  const [calcTolva, setCalcTolva] = useState('Sin tolva');
  const [showCbfiSpecs, setShowCbfiSpecs] = useState(false);
  const [showRobinSpecs, setShowRobinSpecs] = useState(false);

  const [machinePrices, setMachinePrices] = useState<any>(null);
  const [isLoadingPrices, setIsLoadingPrices] = useState(true);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await fetch("https://docs.google.com/spreadsheets/d/1HFbabSQruPWjVx1zJ9Nno8SuZ44PYu6vzPHw8jWR6w0/export?format=csv");
        const text = await response.text();
        const lines = text.split('\n').filter(line => line.trim() !== '');
        
        const parsed: any = {};
        let currentTons = '';
        let currentMarca = '';
        
        for (let i = 1; i < lines.length; i++) {
          const cols = lines[i].split(',').map(c => c.trim().replace(/"/g, ''));
          if (cols.length < 5) continue;
          
          if (cols[0]) currentTons = cols[0];
          if (cols[1]) currentMarca = cols[1];
          
          const tipo = cols[2];
          const priceConVos = parseInt(cols[3], 10);
          const pricePorVos = parseInt(cols[4], 10);
          
          let tonsStr = currentTons;
          let hasTolva = false;
          if (tonsStr.toLowerCase().includes('+ tolva')) {
             hasTolva = true;
             tonsStr = tonsStr.replace(/\+ tolva/i, '').trim();
          }
          const tons = parseInt(tonsStr, 10);
          const tolvaKey = hasTolva ? 'Con tolva' : 'Sin tolva';
          
          if (!parsed[tons]) parsed[tons] = {};
          if (!parsed[tons][tolvaKey]) parsed[tons][tolvaKey] = {};
          if (!parsed[tons][tolvaKey][currentMarca]) parsed[tons][tolvaKey][currentMarca] = {};
          
          parsed[tons][tolvaKey][currentMarca][tipo] = {
            'Con vos': priceConVos || 0,
            'Por vos': pricePorVos || 0
          };
        }
        setMachinePrices(parsed);
        setIsLoadingPrices(false);
      } catch (error) {
        console.error("Error fetching prices:", error);
        setIsLoadingPrices(false);
      }
    };
    fetchPrices();
  }, []);

  let currentPrice = 0;
  if (machinePrices && machinePrices[calcTons] && machinePrices[calcTons][calcTolva] && machinePrices[calcTons][calcTolva][calcMarca] && machinePrices[calcTons][calcTolva][calcMarca][calcTipo]) {
    currentPrice = machinePrices[calcTons][calcTolva][calcMarca][calcTipo][calcModalidad] || 0;
  }
  
  const priceWithoutMingta = currentPrice > 0 ? Math.round(currentPrice * 1.25) : 0;
  const savingPercentage = 0.20; // Equivale al ahorro real comparado contra el precio local (1 - 1/1.25)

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

        <div className="hero-content">
          <div className="urgency-badge">Máquinas exclusivas para fines industriales</div>
          <h1 className="h1" style={{ marginBottom: 'var(--space-4)' }}>
            ¿Necesitás equipar tu fábrica de hielo, frigorífico o pescadería para la próxima temporada alta?
          </h1>
          <p className="p" style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--w-bold)', color: 'var(--mt-white)', marginBottom: 'var(--space-8)' }}>
            Planificá <span className="text-blue-solid">hoy</span>. Recibí en <span className="text-blue-solid">octubre</span>. Invertí con <span className="text-blue-solid">visión</span>.
          </p>

          <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', alignItems: 'center' }}>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <MessageCircle size={24} style={{ marginRight: 'var(--space-2)' }} />
              <span className="mt-btn-label">Contactar por WhatsApp</span>
            </a>
          </div>
          <div style={{ marginTop: 'var(--space-8)', textAlign: 'left' }}>
            <img 
              src="/images/logo-mingta-white.png" 
              alt="Mingta Group Latam" 
              style={{ height: '72px', width: 'auto', opacity: 0.9 }} 
              onError={(e) => { e.currentTarget.style.display = 'none' }} 
            />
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
            <p className="p" style={{ marginBottom: 'var(--space-4)', fontSize: 'var(--text-xl)' }}>
              La decisión que tomes en mayo define <strong style={{ color: 'var(--mt-orange)' }}>tu verano</strong>.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 'var(--space-6) 0' }}>
              {[
                <>Directo de <strong style={{ color: 'var(--mt-orange)' }}>fábrica líder</strong> en China.</>,
                <>Proceso guiado 100% con expertos hasta entrega en <strong style={{ color: 'var(--mt-orange)' }}>tu depósito</strong>.</>,
                <>El doble de toneladas producidas por el <strong style={{ color: 'var(--mt-orange)' }}>mismo precio</strong>.</>,
                <>Si preferís: importá <strong style={{ color: 'var(--mt-orange)' }}>sin realizar</strong> pagos internacionales o estar inscripto como importador.</>
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
                  <CheckCircle2 color="var(--mt-orange)" size={24} style={{ marginRight: 'var(--space-3)', flexShrink: 0, marginTop: '2px' }} />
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

      {/* SECCIÓN CALCULADORA INTERACTIVA */}
      <section id="calculadora" className="section bg" style={{ padding: 'var(--space-10) var(--container-pad) var(--space-20)' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <div className="icon-disc animate-bounce" style={{ margin: '0 auto var(--space-8)' }}>
              <ArrowDown size={32} />
            </div>
            <h2 className="h2" style={{ marginBottom: 'var(--space-4)' }}>Simulá tu inversión</h2>
            <p className="p" style={{ color: 'var(--fg-muted)' }}>Configurá tu equipo y conocé el ahorro real de importar directo con expertos.</p>
          </div>

          <div className="card" style={{ padding: 'var(--space-6) var(--space-8)', border: '1px solid var(--border)', background: 'var(--bg)', boxShadow: 'var(--shadow-xl)', borderRadius: 'var(--radius-2xl)' }}>
            <div className="grid-2" style={{ gap: 'var(--space-8)', alignItems: 'center' }}>
              
              {/* Controles */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <img 
                  src="/images/maquina-sobre-hielo.webp" 
                  alt="Máquina de hielo industrial" 
                  style={{ width: '100%', borderRadius: 'var(--radius-lg)', objectFit: 'cover', height: '212px', marginBottom: 'var(--space-1)' }} 
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                />
                {/* Variable: Toneladas */}
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'var(--w-bold)', color: 'var(--fg-strong)', marginBottom: 'var(--space-2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Capacidad (Toneladas)
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4px' }}>
                    {[1, 2, 3, 5, 10, 15, 20, 30].map(t => (
                      <button 
                        key={t}
                        onClick={() => setCalcTons(t)}
                        style={{
                          padding: 'var(--space-2)',
                          borderRadius: 'var(--radius-md)',
                          border: '2px solid',
                          fontSize: '12px',
                          borderColor: calcTons === t ? '#498CDE' : 'var(--border)',
                          background: calcTons === t ? 'rgba(73, 140, 222, 0.1)' : 'transparent',
                          color: calcTons === t ? '#498CDE' : 'var(--fg-muted)',
                          fontWeight: 'var(--w-bold)',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        {t}t
                      </button>
                    ))}
                  </div>
                </div>

                {/* Variable: Tipo y Marca en la misma fila */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: 'var(--w-bold)', color: 'var(--fg-strong)', marginBottom: 'var(--space-2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Tipo
                    </label>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {['Tubito', 'Escamas'].map(type => (
                        <button 
                          key={type}
                          onClick={() => setCalcTipo(type)}
                          style={{
                            flex: 1,
                            padding: 'var(--space-2)',
                            borderRadius: 'var(--radius-md)',
                            border: '2px solid',
                            fontSize: '11px',
                            borderColor: calcTipo === type ? '#498CDE' : 'var(--border)',
                            background: calcTipo === type ? 'rgba(73, 140, 222, 0.1)' : 'transparent',
                            color: calcTipo === type ? '#498CDE' : 'var(--fg-muted)',
                            fontWeight: 'var(--w-bold)',
                            cursor: 'pointer'
                          }}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: 'var(--w-bold)', color: 'var(--fg-strong)', marginBottom: 'var(--space-2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Marca
                    </label>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {['CBFI', 'Robin'].map(m => (
                        <button 
                          key={m}
                          onClick={() => setCalcMarca(m)}
                          style={{
                            flex: 1,
                            padding: 'var(--space-2)',
                            borderRadius: 'var(--radius-md)',
                            border: '2px solid',
                            fontSize: '11px',
                            borderColor: calcMarca === m ? '#498CDE' : 'var(--border)',
                            background: calcMarca === m ? 'rgba(73, 140, 222, 0.1)' : 'transparent',
                            color: calcMarca === m ? '#498CDE' : 'var(--fg-muted)',
                            fontWeight: 'var(--w-bold)',
                            cursor: 'pointer'
                          }}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Variable: Modalidad y Tolva en la misma fila */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: 'var(--w-bold)', color: 'var(--fg-strong)', marginBottom: 'var(--space-2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Modalidad
                    </label>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {['Con vos', 'Por vos'].map(mod => (
                        <button 
                          key={mod}
                          onClick={() => setCalcModalidad(mod)}
                          style={{
                            flex: 1,
                            padding: 'var(--space-2)',
                            borderRadius: 'var(--radius-md)',
                            border: '2px solid',
                            fontSize: '11px',
                            borderColor: calcModalidad === mod ? '#498CDE' : 'var(--border)',
                            background: calcModalidad === mod ? 'rgba(73, 140, 222, 0.1)' : 'transparent',
                            color: calcModalidad === mod ? '#498CDE' : 'var(--fg-muted)',
                            fontWeight: 'var(--w-bold)',
                            cursor: 'pointer'
                          }}
                        >
                          {mod === 'Con vos' ? 'Con vos' : 'Por vos'}
                        </button>
                      ))}
                    </div>
                    {calcModalidad === 'Con vos' && (
                      <p style={{ fontSize: '9px', color: 'var(--fg-muted)', marginTop: 'var(--space-2)', fontWeight: 'var(--w-medium)' }}>
                        *Condición: ser Resp. Inscripto.
                      </p>
                    )}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: 'var(--w-bold)', color: 'var(--fg-strong)', marginBottom: 'var(--space-2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Tolva
                    </label>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {['Sin tolva', 'Con tolva'].map(t => (
                        <button 
                          key={t}
                          onClick={() => setCalcTolva(t)}
                          style={{
                            flex: 1,
                            padding: 'var(--space-2)',
                            borderRadius: 'var(--radius-md)',
                            border: '2px solid',
                            fontSize: '11px',
                            borderColor: calcTolva === t ? '#498CDE' : 'var(--border)',
                            background: calcTolva === t ? 'rgba(73, 140, 222, 0.1)' : 'transparent',
                            color: calcTolva === t ? '#498CDE' : 'var(--fg-muted)',
                            fontWeight: 'var(--w-bold)',
                            cursor: 'pointer'
                          }}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Resultados */}
              <div style={{ background: 'var(--bg-alt)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', border: '1px solid var(--border)' }}>
                <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
                  <div className="icon-disc" style={{ margin: '0 auto var(--space-4)', background: 'linear-gradient(135deg, #0008A6, #498CDE)', color: 'white', width: '48px', height: '48px' }}>
                    <Calculator size={24} />
                  </div>
                  <h4 className="h4" style={{ fontSize: 'var(--text-lg)' }}>Resultado Estimado</h4>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                  <div style={{ textAlign: 'center', padding: 'var(--space-3)', background: 'var(--bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', opacity: 0.7 }}>
                    <div style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--space-1)', color: 'var(--fg-muted)' }}>
                      Sin Mingta Group
                    </div>
                    <div style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--w-bold)', color: 'var(--fg-strong)', textDecoration: priceWithoutMingta > 0 ? 'line-through' : 'none' }}>
                      {isLoadingPrices ? '...' : (priceWithoutMingta > 0 ? `USD ${priceWithoutMingta.toLocaleString()}` : '-')}
                    </div>
                  </div>

                  <div style={{ textAlign: 'center', padding: 'var(--space-4)', background: 'linear-gradient(135deg, rgba(73, 140, 222, 0.1), rgba(0, 70, 166, 0.05))', borderRadius: 'var(--radius-lg)', border: '2px solid #498CDE', position: 'relative', overflow: 'hidden' }}>
                    {currentPrice > 0 && (
                      <div style={{ position: 'absolute', top: 0, right: 0, background: '#498CDE', color: 'white', fontSize: '9px', padding: '2px 6px', fontWeight: 'bold', borderBottomLeftRadius: '8px' }}>
                        {Math.round(savingPercentage * 100)}% AHORRO
                      </div>
                    )}
                    <div style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--space-1)', color: '#498CDE', fontWeight: 'bold' }}>
                      Con Mingta Group
                    </div>
                    <div style={{ fontSize: 'var(--text-3xl)', fontWeight: 'var(--w-bold)', color: '#0008A6' }}>
                      {isLoadingPrices ? 'Cargando...' : (currentPrice > 0 ? `USD ${currentPrice.toLocaleString()}` : 'A cotizar')}
                    </div>
                  </div>
                </div>

                <p style={{ marginTop: 'var(--space-6)', fontSize: '10px', color: 'var(--fg-muted)', textAlign: 'center', lineHeight: '1.4' }}>
                  *Valores de referencia para equipos industriales. Sujeto a variaciones por configuración específica y costos logísticos vigentes.
                </p>

                <div style={{ marginTop: 'var(--space-6)' }}>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ width: '100%', padding: 'var(--space-3)', fontSize: '14px' }}>
                    <MessageCircle size={18} style={{ marginRight: 'var(--space-2)' }} />
                    Cotización Final
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Botones detalles técnicos */}
          <div style={{ display: 'flex', gap: '0', marginTop: 'var(--space-6)', maxWidth: '1000px', margin: 'var(--space-6) auto 0' }}>
            <button
              onClick={() => setShowCbfiSpecs(true)}
              style={{
                flex: 1,
                background: 'var(--mt-orange)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-lg) 0 0 var(--radius-lg)',
                padding: 'var(--space-4) var(--space-4)',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'opacity 0.2s'
              }}
              onMouseOver={e => e.currentTarget.style.opacity = '0.9'}
              onMouseOut={e => e.currentTarget.style.opacity = '1'}
            >
              <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.85, marginBottom: '2px' }}>Consultá detalles técnicos</div>
              <div style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--w-bold)' }}>Marca CBFI</div>
            </button>
            <button
              onClick={() => setShowRobinSpecs(true)}
              style={{
                flex: 1,
                background: 'white',
                color: 'var(--mt-orange)',
                border: '1px solid var(--mt-orange)',
                borderRadius: '0 var(--radius-lg) var(--radius-lg) 0',
                padding: 'var(--space-4) var(--space-4)',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'opacity 0.2s'
              }}
              onMouseOver={e => e.currentTarget.style.opacity = '0.85'}
              onMouseOut={e => e.currentTarget.style.opacity = '1'}
            >
              <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.7, marginBottom: '2px' }}>Consultá detalles técnicos</div>
              <div style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--w-bold)' }}>Marca Robin</div>
            </button>
          </div>
        </div>
      </section>

      {/* MODAL: Detalles técnicos CBFI */}
      {showCbfiSpecs && (
        <div onClick={() => setShowCbfiSpecs(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-4)' }}>
          <div onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: 'var(--radius-xl)', maxWidth: '95vw', maxHeight: '85vh', overflow: 'auto', padding: 'var(--space-8)', position: 'relative', boxShadow: '0 24px 64px rgba(0,0,0,0.25)' }}>
            <button onClick={() => setShowCbfiSpecs(false)} style={{ position: 'sticky', top: 0, float: 'right', background: 'var(--mt-orange)', color: 'white', border: 'none', borderRadius: '50%', width: '32px', height: '32px', fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>✕</button>
            <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 'var(--w-bold)', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--mt-orange)' }}>Detalles técnicos — CBFI</h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-muted)', marginBottom: 'var(--space-6)' }}>Máquinas de hielo en tubo · Serie TV</p>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', whiteSpace: 'nowrap' }}>
                <thead>
                  <tr style={{ background: 'var(--mt-orange)', color: 'white' }}>
                    <th style={{ padding: '8px 12px', textAlign: 'left', fontWeight: 'var(--w-bold)' }}>Modelo</th>
                    <th style={{ padding: '8px 12px', textAlign: 'right' }}>Cond. Agua (KW)</th>
                    <th style={{ padding: '8px 12px', textAlign: 'right' }}>Cond. Aire (KW)</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Torre refrig.</th>
                    <th style={{ padding: '8px 12px', textAlign: 'right' }}>Pot. ventilador (KW)</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Bomba refrig.</th>
                    <th style={{ padding: '8px 12px', textAlign: 'right' }}>Pot. motor (KW)</th>
                    <th style={{ padding: '8px 12px', textAlign: 'right' }}>Bomba agua (KW)</th>
                    <th style={{ padding: '8px 12px', textAlign: 'right' }}>Cortador (KW)</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Dimensión agua (mm)</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Dimensión evap. (mm)</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Dimensión aire (mm)</th>
                    <th style={{ padding: '8px 12px', textAlign: 'right' }}>Peso (kg)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['TV10','26','24.2','DYT-10','0.18','GD40-15','1.1','0.75','0.37','1330×1050×1698','—','1350×1180×1950','900'],
                    ['TV30','53','50','DYT-15','1.18','GD40-15','1.4','0.75','0.75','1500×1350×2077','—','1600×1450×2240','1500'],
                    ['TV50','102','100.5','DYT-30','0.55','GD(2)65-19','1.5','1.5','1.5','1700×1500×2160','—','1850×1700×2540','1800'],
                    ['TV100','166','165','DYT-50','1.5','GD(2)80-21','4','1.5','1.5','2460×1630×1855','1300×1300×3422','3350×1050×1150','4200'],
                    ['TV150','260','264','DYT-80','1.5','GD(2)100-19A','5.5','1.5','2.2','2860×2000×2010','1530×1230×4555','3460×1300×1290','4800'],
                    ['TV200','350','297','DYT-100','1.5','GD(2)100-19A','5.5','1.5','2.2','2960×2200×2093','1500×1250×4840','3760×1380×1290','6200'],
                    ['TV300','494','462','DYT-125','2.2','GD(2)100-19','7.5','1.5','4','3260×2200×2630','1800×1550×5556','3400×1300×1380×2','9000'],
                    ['TV400','—','744','DYT-175','4','GD(2)125-16','11','5.5','3.2','Ø22mm: 2262×2500×7650 / Ø28mm: 2262×2500×8150 / Ø35mm: 2262×2500×8150','—','—','11000']
                  ].map((row, i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? 'rgba(0,8,166,0.03)' : 'white', borderBottom: '1px solid var(--border)' }}>
                      {row.map((cell, j) => (
                        <td key={j} style={{ padding: '6px 12px', textAlign: j === 0 || j >= 8 ? 'left' : 'right', fontWeight: j === 0 ? 'var(--w-bold)' : 'normal', color: j === 0 ? '#0008A6' : 'var(--fg-muted)', maxWidth: j === 9 ? '200px' : 'auto', whiteSpace: j === 9 ? 'normal' : 'nowrap', fontSize: j === 9 ? '10px' : '11px' }}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Detalles técnicos Robin */}
      {showRobinSpecs && (
        <div onClick={() => setShowRobinSpecs(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-4)' }}>
          <div onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: 'var(--radius-xl)', maxWidth: '95vw', maxHeight: '85vh', overflow: 'auto', padding: 'var(--space-8)', position: 'relative', boxShadow: '0 24px 64px rgba(0,0,0,0.25)' }}>
            <button onClick={() => setShowRobinSpecs(false)} style={{ position: 'sticky', top: 0, float: 'right', background: 'var(--mt-orange)', color: 'white', border: 'none', borderRadius: '50%', width: '32px', height: '32px', fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>✕</button>
            <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 'var(--w-bold)', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)', color: 'var(--mt-orange)' }}>Detalles técnicos — Robin</h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-muted)', marginBottom: 'var(--space-6)' }}>Máquinas de hielo en tubo · Serie RBT</p>

            {/* Tabla 1: Tipo Integrado */}
            <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--w-bold)', color: '#0008A6', marginBottom: 'var(--space-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tipo Integrado</h4>
            <div style={{ overflowX: 'auto', marginBottom: 'var(--space-8)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', whiteSpace: 'nowrap' }}>
                <thead>
                  <tr style={{ background: 'var(--mt-orange)', color: 'white' }}>
                    <th style={{ padding: '8px 12px', textAlign: 'left', fontWeight: 'var(--w-bold)' }}>Modelo</th>
                    <th style={{ padding: '8px 12px', textAlign: 'right' }}>T/24h</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Pot. compresor</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Pot. ventilador torre</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Pot. bomba refrig.</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Dimensión L×W×H (mm)</th>
                    <th style={{ padding: '8px 12px', textAlign: 'right' }}>Peso (kg)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['RBT-1T','1','4,1 kW','0,25 kW','1,1 kW','1100×900×1780','900'],
                    ['RBT-2T','2','7,44 kW','0,25 kW','1,5 kW','1250×1000×1950','1200'],
                    ['RBT-3T','3','10 kW','0,55 kW','1,5 kW','1300×1100×2200','1500'],
                    ['RBT-5T','5','19,9 kW','0,55 kW','2,2 kW','1600×1400×2250','1800']
                  ].map((row, i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? 'rgba(0,8,166,0.03)' : 'white', borderBottom: '1px solid var(--border)' }}>
                      {row.map((cell, j) => (
                        <td key={j} style={{ padding: '6px 12px', textAlign: j === 1 || j === 6 ? 'right' : 'left', fontWeight: j === 0 ? 'var(--w-bold)' : 'normal', color: j === 0 ? '#0008A6' : 'var(--fg-muted)' }}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Tabla 2: Tipo Dividido */}
            <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--w-bold)', color: '#0008A6', marginBottom: 'var(--space-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tipo Dividido</h4>
            <div style={{ overflowX: 'auto', marginBottom: 'var(--space-8)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', whiteSpace: 'nowrap' }}>
                <thead>
                  <tr style={{ background: 'var(--mt-orange)', color: 'white' }}>
                    <th style={{ padding: '8px 12px', textAlign: 'left', fontWeight: 'var(--w-bold)' }}>Modelo</th>
                    <th style={{ padding: '8px 12px', textAlign: 'right' }}>T/24h</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Pot. compresor</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Pot. ventilador torre</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Pot. bomba refrig.</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Host principal (mm)</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left' }}>Tanque salmuera (mm)</th>
                    <th style={{ padding: '8px 12px', textAlign: 'right' }}>Peso (kg)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['RBT-10T','10','27,9 kW','1,5 kW','4 kW','1900×1600×1850','1200×1200×3390','3500'],
                    ['RBT-12T','10','39,8 kW','1,5 kW','4 kW','2400×1700×2000','1200×1200×3390','3700'],
                    ['RBT-15T','15','46,4 kW','1,5 kW','5 kW','2700×2000×2200','1500×1200×4250','4250'],
                    ['RBT-20T','20','55,7 kW','2,2 kW','7,5 kW','2800×2200×2500','1500×1200×4700','6500'],
                    ['RBT-30T','30','83,6 kW','2,2 kW','7,5 kW','3100×2200×2500','1800×1500×5700','7200'],
                    ['RBT-40T','40','111,4 kW','2,2 kW','11 kW','3900×2250×2500','2000×1500×6800','8300'],
                    ['RBT-50T','50','139,3 kW','3,75 kW','15 kW','4500×2250×2500','2200×1800×7200','9500']
                  ].map((row, i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? 'rgba(0,8,166,0.03)' : 'white', borderBottom: '1px solid var(--border)' }}>
                      {row.map((cell, j) => (
                        <td key={j} style={{ padding: '6px 12px', textAlign: j === 1 || j === 7 ? 'right' : 'left', fontWeight: j === 0 ? 'var(--w-bold)' : 'normal', color: j === 0 ? '#0008A6' : 'var(--fg-muted)' }}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Notas técnicas */}
            <div style={{ background: 'rgba(0,8,166,0.03)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', marginTop: 'var(--space-2)' }}>
              <p style={{ fontSize: '10px', color: 'var(--fg-muted)', lineHeight: '1.6', margin: 0 }}>
                <strong>1.</strong> Marca del compresor: Bitzer / Franscold · Refrigerante: R22 / R404A · Refrigeración por agua / aire.<br/>
                <strong>2.</strong> Fuente de alimentación: 380V/3P/50Hz (voltaje no estándar se calcula por separado).<br/>
                <strong>3.</strong> Condiciones de funcionamiento: T(agua): 20°C, T(ambiente): 32°C, T(condensación): 40°C, T(evaporación): −12°C.<br/>
                <strong>4.</strong> La producción real de hielo varía según temperatura del agua y ambiente.<br/>
                <strong>5.</strong> Los parámetros son propiedad de Icesource y sujetos a cambio técnico.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* FRANJA 4: VENTA POR DIFERENCIACIÓN Y AHORRO REAL */}
      <section className="section bg" style={{ paddingTop: 'var(--space-12)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <div className="icon-disc animate-bounce" style={{ margin: '0 auto var(--space-8)' }}>
              <ArrowDown size={32} />
            </div>
            <h2 className="h2">¿Por qué es conveniente?</h2>
            <p className="p" style={{ marginTop: 'var(--space-4)', color: 'var(--fg-muted)' }}>
              <strong style={{ color: 'var(--mt-orange)' }}>Ahorro real</strong> y calidad industrial con asistencia experta.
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

        </div>
      </section>

      {/* NUEVA FRANJA: COMPARATIVA DE IMPORTACIÓN */}
      <section style={{ background: 'linear-gradient(to right, #0008A6, #498CDE)', color: 'var(--mt-white)', padding: 'var(--space-16) var(--container-pad)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="h2" style={{ color: 'var(--mt-white)', marginBottom: 'var(--space-4)', fontSize: 'var(--text-4xl)' }}>
            El doble de toneladas producidas por el mismo precio.
          </h2>
          <p className="p" style={{ color: 'rgba(255,255,255,0.9)', marginBottom: 'var(--space-12)', fontSize: 'var(--text-xl)', maxWidth: '800px', margin: '0 auto var(--space-12)' }}>
            Importamos de acuerdo a tus requerimientos específicos, y según como elijas
          </p>
          
          <div className="grid-2" style={{ gap: 'var(--space-8)', maxWidth: '900px', margin: '0 auto' }}>
            <div className="card" style={{ background: 'white', border: '1px solid rgba(255,255,255,0.4)', padding: 'var(--space-8)', textAlign: 'center' }}>
              <div className="icon-disc" style={{ background: 'var(--mt-orange)', color: 'white', margin: '0 auto var(--space-6)', width: '64px', height: '64px' }}>
                <ShieldCheck size={32} />
              </div>
              <h3 className="h3" style={{ color: 'var(--fg-strong)', marginBottom: 'var(--space-4)' }}>Importamos <span style={{ textDecoration: 'underline', textDecorationColor: 'var(--mt-orange)', textUnderlineOffset: '4px' }}>por</span> vos</h3>
              <p className="p" style={{ color: 'var(--fg-muted)', fontSize: 'var(--text-sm)' }}>
                Nos encargamos de todo el proceso. Recibís la máquina en tu depósito lista para producir, sin preocuparte por trámites ni logística.
              </p>
            </div>
            
            <div className="card" style={{ background: 'white', border: '1px solid rgba(255,255,255,0.4)', padding: 'var(--space-8)', textAlign: 'center' }}>
              <div className="icon-disc" style={{ background: 'var(--mt-orange)', color: 'white', margin: '0 auto var(--space-6)', width: '64px', height: '64px' }}>
                <Handshake size={32} />
              </div>
              <h3 className="h3" style={{ color: 'var(--fg-strong)', marginBottom: 'var(--space-4)' }}>Importamos <span style={{ textDecoration: 'underline', textDecorationColor: 'var(--mt-orange)', textUnderlineOffset: '4px' }}>con</span> vos</h3>
              <p className="p" style={{ color: 'var(--fg-muted)', fontSize: 'var(--text-sm)' }}>
                Te asesoramos en cada paso de tu propia importación. Optimizamos tus costos y te brindamos el respaldo de nuestra experiencia técnica.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FRANJA 3: FILTRO PARA CALIFICAR LEADS */}
      <section className="section bg-dark on-dark" style={{ padding: 'var(--space-16) var(--container-pad)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="icon-disc animate-bounce" style={{ margin: '0 auto var(--space-8)' }}>
            <ArrowDown size={32} />
          </div>
          <h2 className="h2" style={{ marginBottom: 'var(--space-4)', color: 'var(--fg)' }}>
            ¡Comencemos ahora!
          </h2>
          <p className="p" style={{ marginTop: 'var(--space-4)', marginBottom: 'var(--space-12)', color: 'var(--fg-muted)' }}>
            Estás a un paso de hacerlo realidad como <strong style={{ color: 'var(--mt-orange)', fontWeight: 'var(--w-bold)' }}>+50 clientes industriales</strong>.
          </p>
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
                Industrias Alimentarias
              </div>
              <div className="qualifier-item">
                <CheckCircle2 color="var(--mt-green-light)" size={22} />
                Experimentados en el Sector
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
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)', margin: 0, lineHeight: '1.3', padding: '0 var(--space-1) var(--space-2)', flexGrow: 1 }}>{item.caption}</p>
                <button 
                  onClick={() => document.getElementById('calculadora')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{
                    background: 'white',
                    color: 'var(--fg-muted)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    padding: 'var(--space-1) var(--space-3)',
                    fontSize: '11px',
                    fontWeight: 'var(--w-medium)',
                    cursor: 'pointer',
                    marginTop: 'var(--space-2)',
                    marginBottom: 'var(--space-1)',
                    width: 'fit-content',
                    alignSelf: 'center',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={e => e.currentTarget.style.borderColor = 'var(--mt-orange)'}
                  onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  Cotizá
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FRANJA 5.5: CATÁLOGO */}
      <section style={{ background: 'linear-gradient(to right, #0008A6, #498CDE)', color: 'var(--mt-white)', padding: 'var(--space-8) var(--container-pad)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h2 className="h2" style={{ color: 'var(--mt-white)', marginBottom: 'var(--space-2)', fontSize: 'var(--text-3xl)' }}>
            ¿Te gustaría conocer más detalles?
          </h2>
          <p className="p" style={{ color: 'rgba(255,255,255,0.9)', marginBottom: 'var(--space-6)', fontSize: 'var(--text-lg)' }}>
            Consultanos más información, te asistimos con años de experiencia.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-4)', flexWrap: 'wrap', alignItems: 'center' }}>

            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ padding: 'var(--space-3) var(--space-6)', boxShadow: 'var(--shadow-soft)' }}>
              <MessageCircle size={24} style={{ marginRight: 'var(--space-2)' }} />
              <span className="mt-btn-label">Contactar por WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* FRANJA 5.7: PASO A PASO */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: 'var(--space-20) var(--container-pad)' }}>
        {/* Background image */}
        <img
          src="/images/contenedor-logistico.png"
          alt=""
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
        />
        {/* Dark overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,8,80,0.88) 0%, rgba(0,8,40,0.78) 100%)' }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--mt-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', margin: '0 auto var(--space-8)', animation: 'bounce 2s infinite' }}>
              <ArrowDown size={32} />
            </div>
            <h2 className="h2" style={{ marginBottom: 'var(--space-4)', color: 'white' }}>As&iacute; trabajamos</h2>
            <p className="p" style={{ color: 'rgba(255,255,255,0.75)' }}>Solo ten&eacute;s que elegir el modelo y nos encargamos del resto.</p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start', gap: '0' }}>
            {[
              { icon: <Calculator size={28} />, step: '01', verb: 'Cotizamos', label: 'An\u00e1lisis de Costo', desc: 'Analizamos tu necesidad y te presentamos un presupuesto cerrado, sin costos ocultos.' },
              { icon: <Ship size={28} />, step: '02', verb: 'Embarcamos', label: 'Gesti\u00f3n Log\u00edstica', desc: 'Coordinamos el embarque desde f\u00e1brica en China con seguimiento en tiempo real.' },
              { icon: <FileCheck2 size={28} />, step: '03', verb: 'Nacionalizamos', label: 'Despacho de Aduana', desc: 'Nos encargamos por vos de todos los tr\u00e1mites en Aduana con un s\u00f3lido respaldo documental.' },
              { icon: <Warehouse size={28} />, step: '04', verb: 'Entregamos', label: 'Tu Dep\u00f3sito', desc: 'La m\u00e1quina llega directamente a tu planta, lista para instalar.' }
            ].map((item, index, arr) => (
              <div key={index} style={{ display: 'flex', alignItems: 'flex-start', flex: '1 1 200px' }}>
                {/* Card */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: 'var(--space-6) var(--space-4)' }}>
                  {/* Number */}
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--w-bold)', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.5)', marginBottom: 'var(--space-3)' }}>
                    PASO {item.step}
                  </div>
                  {/* Icon disc */}
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--mt-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', marginBottom: 'var(--space-4)', boxShadow: '0 8px 20px rgba(232,81,18,0.4)' }}>
                    {item.icon}
                  </div>
                  {/* Verb */}
                  <h3 className="h3" style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-1)', color: 'white' }}>{item.verb}</h3>
                  {/* Label */}
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--w-bold)', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mt-orange)', marginBottom: 'var(--space-3)' }}>
                    {item.label}
                  </div>
                  {/* Description */}
                  <p className="p" style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.72)', lineHeight: '1.6', maxWidth: '180px' }}>{item.desc}</p>
                </div>
                {/* Arrow connector — hide on last item */}
                {index < arr.length - 1 && (
                  <div style={{ display: 'flex', alignItems: 'center', paddingTop: '52px', color: 'var(--mt-orange)', flexShrink: 0 }}>
                    <ArrowRight size={20} strokeWidth={2.5} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FRANJA: VISITAS A CHINA */}
      <section className="section bg-alt">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <div style={{ width: '64px', height: '2px', backgroundColor: 'var(--mt-orange)', margin: '0 auto var(--space-8)' }}></div>
            <h3 className="h3">Te mostramos nuestras visitas a fábricas de China</h3>
          </div>
          
          <div style={{ display: 'grid', gap: 'var(--space-6)', gridTemplateColumns: 'repeat(3, 1fr)', maxWidth: '1200px', margin: '0 auto' }}>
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
                  title={`Video Instagram ${i + 1}`}
                />
              </div>
            ))}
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
            ¿Tenés dudas?
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
            {[
              {
                q: "¿Es realmente más rentable que comprar local?",
                a: <>Sí. A igual inversión, traés <strong style={{ color: 'var(--mt-orange)', fontWeight: 'var(--w-bold)' }}>más capacidad</strong>. Calculamos todos los costos –impuestos, flete y gestión– por adelantado.</>
              },
              {
                q: "¿Qué pasa si tengo problemas técnicos, repuestos o necesito garantía?",
                a: <>Solo trabajamos con marcas líderes, certificadas internacionalmente. Contás con <strong style={{ color: 'var(--mt-orange)', fontWeight: 'var(--w-bold)' }}>soporte permanente</strong> en Argentina, asistencia en instalación y repuestos asegurados.</>
              },
              {
                q: "¿Tiempos y riesgos en la importación?",
                a: <>El plazo es claro desde el primer día (dependiendo el caso, entre 3-6 meses) y gestionamos cada paso local e internacional, con seguimiento real y <strong style={{ color: 'var(--mt-orange)', fontWeight: 'var(--w-bold)' }}>oficina propia en China</strong>.</>
              },
              {
                q: "¿Cómo sé que mi pago está seguro?",
                a: <>Mingta está físicamente en <strong style={{ color: 'var(--mt-orange)', fontWeight: 'var(--w-bold)' }}>ambos extremos</strong> de la operación. Documentamos todo, protegemos tus pagos y auditamos la calidad antes del embarque.</>
              },
              {
                q: "¿Mi empresa tiene la capacidad mínima?",
                a: <>Si necesitás producir <strong style={{ color: 'var(--mt-orange)', fontWeight: 'var(--w-bold)' }}>1 tonelada/día o más</strong>, el proceso es viable y escalable. Si tu volumen es menor, preferimos recomendarte proveedores locales para que tu inversión rinda.</>
              }
            ].map((item, i) => (
              <div key={i} className="grid-2" style={{ alignItems: 'flex-start', paddingBottom: 'var(--space-6)', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <h4 className="h4" style={{ fontSize: 'var(--text-lg)', margin: 0, paddingRight: 'var(--space-4)', fontFamily: 'Poppins, sans-serif', fontWeight: 'var(--w-bold)' }}>{item.q}</h4>
                </div>
                <div>
                  <div className="p" style={{ margin: 0, color: 'var(--fg-muted)', lineHeight: '1.6' }}>{item.a}</div>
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

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-8)', marginBottom: 'var(--space-16)', maxWidth: '1000px', margin: '0 auto var(--space-16)' }}>
            <div style={{ textAlign: 'center' }}>
              <img 
                src="/images/equipo-china.webp" 
                alt="Oficina en China" 
                style={{ width: '100%', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-card)', marginBottom: 'var(--space-3)', height: '280px', objectFit: 'cover' }} 
                onError={(e) => { e.currentTarget.style.display = 'none' }}
              />
              <p className="p" style={{ fontWeight: 'var(--w-bold)', fontSize: 'var(--text-sm)', color: 'var(--fg-strong)' }}>Oficina en China</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <img 
                src="/images/equipo-argentina.webp" 
                alt="Oficina en Argentina" 
                style={{ width: '100%', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-card)', marginBottom: 'var(--space-3)', height: '280px', objectFit: 'cover' }} 
                onError={(e) => { e.currentTarget.style.display = 'none' }}
              />
              <p className="p" style={{ fontWeight: 'var(--w-bold)', fontSize: 'var(--text-sm)', color: 'var(--fg-strong)' }}>Oficina en Argentina</p>
            </div>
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
              La decisión que tomes en mayo define tu verano.
            </h2>
            <p className="p" style={{ marginBottom: 'var(--space-12)', maxWidth: '600px', margin: '0 auto var(--space-12)', fontSize: 'var(--text-xl)' }}>
              Importá tu máquina ahora y recibila exactamente cuando empieza la temporada de mayor venta.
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
