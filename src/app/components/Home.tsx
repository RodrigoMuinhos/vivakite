import { Header } from "@/app/components/Header";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { BookingModal } from "@/app/components/BookingModal";
import { DownwindBookingModal } from "@/app/components/DownwindBookingModal";
import { Calendar, Users, MapPin, Wind, Instagram, Mail, Lightbulb, Heart, Sparkles, Scale, Cake, Zap, Gamepad2, Shield, Home as HomeIcon, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslation } from "@/translations/translations";
import instructorImage from "@/assets/998ae534c05b1f43a19ee2b55700c6207587fbe9.png";
import groupImage from "@/assets/e3e6bb8f1135b47a2beeb18e68ccb1f174fc9df8.png";
import kidImage1 from "@/assets/01ec0727fd22c340cc86048adb45903997e7dc13.png";
import kidImage2 from "@/assets/451ce778139cb4fa0052fd7b4f21aafd3b6d34d1.png";
import kidsLessonsFlyer from "@/assets/056a5ed4592ccce5963faeb8ef70d7720499b230.png";
import downwindImage from "@/assets/6139321ecb75aa35a89fc53e4ff29605e71f47b3.png";

export function Home() {
  const { language } = useLanguage();
  const t = getTranslation(language);
  
  const heroImage = "https://images.unsplash.com/photo-1634615115765-393b1c5d3aca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRlc3VyZmluZyUyMGJyYXppbCUyMGJlYWNoJTIwYmx1ZSUyMHNreXxlbnwxfHx8fDE3Njk1NjI5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080";
  const lessonImage = "https://images.unsplash.com/photo-1589199491948-a40743931a9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRlc3VyZiUyMGxlc3NvbiUyMGJlYWNoJTIwaW5zdHJ1Y3RvcnxlbnwxfHx8fDE3Njk1NjI5NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080";
  const tripImage = "https://images.unsplash.com/photo-1763656443861-b5ee8278fb72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRlc3VyZiUyMHRyYXZlbCUyMGdyb3VwJTIwZnJpZW5kc3xlbnwxfHx8fDE3Njk1NjI5NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080";
  const kitesurfImage = "https://images.unsplash.com/photo-1727190559029-9b024bbf0812?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRlc3VyZmluZyUyMGFlcmlhbCUyMGp1bXB8ZW58MXx8fHwxNzY5NTQ3OTc1fDA&ixlib=rb-4.1.0&q=80&w=1080";
  const sunsetImage = "https://images.unsplash.com/photo-1678403497498-0592e8e7aa5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRlc3VyZmluZyUyMHN1bnNldCUyMGJlYWNofGVufDF8fHx8MTc2OTU0Nzk3NXww&ixlib=rb-4.1.0&q=80&w=1080";

  // Downwind translations (inline)
  const downwindTexts = {
    pt: {
      windLabel: 'Ventos constantes', windUnit: 'nós',
      desc1: 'Na VIVA KITEXPERIENCE, o kite trip vai muito além do esporte. Oferecemos uma experiência completa, guiada e imersiva, criada para quem quer viver o kitesurf em sua forma mais pura, com segurança, evolução técnica e conexão total com a natureza.',
      desc2: 'Estamos no Preá (CE), um dos melhores destinos de kitesurf do mundo, conhecido por seus ventos constantes, água morna e condições perfeitas durante a alta temporada, de julho a janeiro.',
      departures: { title: 'Saídas Semanais', desc: 'Sábados e domingos, com condições favoráveis' },
      groups: { title: 'Grupos de até 8 pessoas', desc: 'Acompanhamento personalizado' },
      routes: { title: 'Diversos Trajetos', desc: 'Rotas adaptadas ao nível dos participantes' },
      howWorks: 'COMO FUNCIONA O KITE TRIP',
      routeTitle: '📍 ROTA DO DOWNWIND',
      departure: 'Saída:', departureLocation: 'Preá — Ponto Base VIVA KITEXPERIENCE',
      arrival: 'Chegada:', arrivalLocation: 'Dunas da Barrinha ou outros pontos definidos no dia',
      chosenBy: 'As rotas são escolhidas diariamente segundo:',
      factor1: 'Direção e intensidade do vento', factor2: 'Condições do mar e da maré', factor3: 'Nível técnico do grupo',
      conclusion: 'Cada kite trip é planejado para ser seguro, fluido e inesquecível.',
      onTheWay: '🌊 O QUE VOCÊ ENCONTRA NO CAMINHO',
      feat1: { title: 'Vento Constante', desc: 'Trechos de mar aberto com vento side-onshore constante' },
      feat2: { title: 'Água Lisa', desc: 'Áreas de água mais lisa para descanso e controle' },
      feat3: { title: 'Ondas Ideais', desc: 'Pequenas ondas (chop) ideais para manobras e saltos' },
      feat4: { title: 'Paisagens Naturais', desc: 'Dunas, lagoas naturais e paisagens preservadas' },
      feat5: { title: 'Paradas Estratégicas', desc: 'Para hidratação, fotos e suporte técnico' },
      feat6: { title: 'Acompanhamento', desc: 'Tudo acompanhado de perto pela nossa equipe' },
      ourExp: 'NOSSA EXPERIÊNCIA',
      expDesc: 'A VIVA KITEXPERIENCE é formada por instrutores certificados (IKO), com profundo conhecimento do Preá, das rotas e do comportamento do vento.',
      weOffer: 'Oferecemos:',
      offer1: 'Briefing completo antes da navegação', offer2: 'Acompanhamento técnico durante o percurso',
      offer3: 'Suporte terrestre e resgate', offer4: 'Organização e comunicação constante do grupo',
      offer5: 'Foco total em segurança, evolução e diversão',
      modalities: 'Modalidades atendidas:',
      struct: 'ESTRUTURA & VIBE',
      struct1: 'Guarita com estrutura completa', struct2: 'Apoio logístico em terra',
      struct3: 'Parcerias com hospedagens "pé na areia"', struct4: 'Restaurantes e beach clubs no entorno',
      struct5: 'Clima leve, acolhedor e a verdadeira vibe da vila do vento',
      structConc1: 'Aqui, você só se preocupa em navegar.', structConc2: 'O resto é com a gente. 🤝',
      values: '💎 NOSSOS VALORES',
      val1: { title: 'Segurança em Primeiro Lugar', desc: 'Protocolos rigorosos e equipamentos certificados' },
      val2: { title: 'Grupos Reduzidos', desc: 'Atenção individual e personalizada' },
      val3: { title: 'Respeito Total', desc: 'Ao mar, ao vento e à cultura local' },
      val4: { title: 'Experiências Reais', desc: 'Sem pressa e sem estresse' },
      forWho: 'Nosso kite trip é para quem busca:',
      goal1: 'Evolução Técnica Rápida', goal2: 'Conforto e Suporte', goal3: 'Natureza e Liberdade', goal4: 'Vento Todos os Dias',
      cta: 'Reservar Downwind',
    },
    es: {
      windLabel: 'Ventos constantes', windUnit: 'nudos',
      desc1: 'Na VIVA KITEXPERIENCE, o kite trip vai muito além do esporte. Oferecemos uma experiência completa, guiada e imersiva, criada para quem quer viver o kitesurf em sua forma mais pura, com segurança, evolução técnica e conexão total com a natureza.',
      desc2: 'Estamos no Preá (CE), um dos melhores destinos de kitesurf do mundo, conhecido por seus ventos constantes, água morna e condições perfeitas durante a alta temporada, de julho a janeiro.',
      departures: { title: 'Salidas Semanales', desc: 'Sábados y domingos, con condiciones favorables' },
      groups: { title: 'Grupos de hasta 8 personas', desc: 'Acompañamiento personalizado' },
      routes: { title: 'Diversos Trayectos', desc: 'Rutas adaptadas al nivel de los participantes' },
      howWorks: 'CÓMO FUNCIONA EL KITE TRIP',
      routeTitle: '📍 ROTA DO DOWNWIND',
      departure: 'Saída:', departureLocation: 'Preá — Ponto Base VIVA KITEXPERIENCE',
      arrival: 'Chegada:', arrivalLocation: 'Dunas da Barrinha ou otros puntos definidos en el día',
      chosenBy: 'Las rutas son elegidas diariamente según:',
      factor1: 'Dirección e intensidad del viento', factor2: 'Condiciones del mar y de la marea', factor3: 'Nivel técnico del grupo',
      conclusion: 'Cada kite trip es planeado para ser seguro, fluido e inolvidable.',
      onTheWay: '🌊 LO QUE ENCUENTRAS EN EL CAMINO',
      feat1: { title: 'Viento Constante', desc: 'Trechos de mar aberto con viento side-onshore constante' },
      feat2: { title: 'Agua Lisa', desc: 'Áreas de agua más lisa para descanso y control' },
      feat3: { title: 'Ondas Ideais', desc: 'Pequeñas olas (chop) ideales para manobras y saltos' },
      feat4: { title: 'Paisagens Naturais', desc: 'Dunas, lagoas naturales y paisajes preservados' },
      feat5: { title: 'Paradas Estratégicas', desc: 'Para hidratación, fotos y suporte técnico' },
      feat6: { title: 'Acompañamiento', desc: 'Todo acompañado de cerca por nuestro equipo' },
      ourExp: 'NUESTRA EXPERIENCIA',
      expDesc: 'La VIVA KITEXPERIENCE está formada por instructores certificados (IKO), con profundo conocimiento del Preá, de las rutas y del comportamiento del viento.',
      weOffer: 'Ofrecemos:',
      offer1: 'Briefing completo antes del velejo', offer2: 'Acompañamiento técnico durante el recorrido',
      offer3: 'Suporte terrestre y rescate', offer4: 'Organización y comunicación constante del grupo',
      offer5: 'Foco total en seguridad, evolución y diversión',
      modalities: 'Modalidades atendidas:',
      struct: 'ESTRUCTURA & VIBE',
      struct1: 'Guardería con estructura completa', struct2: 'Apoyo logístico en tierra',
      struct3: 'Parcerias con hospedajes "pie en la arena"', struct4: 'Restaurantes y beach clubs en el entorno',
      struct5: 'Clima leve, acogedor y la verdadera vibe da vila do vento',
      structConc1: 'Aquí, tú solo te preocupas en navegar.', structConc2: 'El resto es con nosotros. 🤝',
      values: '💎 NUESTROS VALORES',
      val1: { title: 'Seguridad en Primer Lugar', desc: 'Protocolos rigurosos y equipos certificados' },
      val2: { title: 'Grupos Reducidos', desc: 'Atención individual y personalizada' },
      val3: { title: 'Respeto Total', desc: 'Al mar, al viento y a la cultura local' },
      val4: { title: 'Experiencias Reales', desc: 'Sin prisa y sin estrés' },
      forWho: 'Nuestro kite trip es para quien busca:',
      goal1: 'Evolución Técnica Rápida', goal2: 'Confort y Soporte', goal3: 'Naturaleza y Libertad', goal4: 'Viento Todos los Días',
      cta: 'Reservar Downwind',
    },
    en: {
      windLabel: 'Constant winds', windUnit: 'knots',
      desc1: 'At VIVA KITEXPERIENCE, the kite trip goes far beyond the sport. We offer a complete, guided and immersive experience, created for those who want to live kitesurfing in its purest form, with safety, technical evolution and total connection with nature.',
      desc2: 'We are in Preá (CE), one of the best kitesurfing destinations in the world, known for its constant winds, warm water and perfect conditions during the high season, from July to January.',
      departures: { title: 'Weekly Departures', desc: 'Saturdays and Sundays, with favorable conditions' },
      groups: { title: 'Groups of up to 8 people', desc: 'Personalized support' },
      routes: { title: 'Various Routes', desc: 'Routes adapted to the participants\' level' },
      howWorks: 'HOW THE KITE TRIP WORKS',
      routeTitle: '📍 DOWNWIND ROUTE',
      departure: 'Departure:', departureLocation: 'Preá — VIVA KITEXPERIENCE Base Point',
      arrival: 'Arrival:', arrivalLocation: 'Barrinha Dunes or other points defined on the day',
      chosenBy: 'Routes are chosen daily according to:',
      factor1: 'Wind direction and intensity', factor2: 'Sea and tide conditions', factor3: 'Technical level of the group',
      conclusion: 'Each kite trip is planned to be safe, smooth and unforgettable.',
      onTheWay: '🌊 WHAT YOU FIND ON THE WAY',
      feat1: { title: 'Constant Wind', desc: 'Stretches of open sea with constant side-onshore wind' },
      feat2: { title: 'Smooth Water', desc: 'Smoother water areas for rest and control' },
      feat3: { title: 'Ideal Waves', desc: 'Small waves (chop) ideal for maneuvers and jumps' },
      feat4: { title: 'Natural Landscapes', desc: 'Dunes, natural lagoons and preserved landscapes' },
      feat5: { title: 'Strategic Stops', desc: 'For hydration, photos and technical support' },
      feat6: { title: 'Accompaniment', desc: 'Everything closely accompanied by our team' },
      ourExp: 'OUR EXPERIENCE',
      expDesc: 'VIVA KITEXPERIENCE is formed by certified instructors (IKO), with deep knowledge of Preá, routes and wind behavior.',
      weOffer: 'We offer:',
      offer1: 'Complete briefing before sailing', offer2: 'Technical support during the route',
      offer3: 'Land support and rescue', offer4: 'Constant group organization and communication',
      offer5: 'Total focus on safety, evolution and fun',
      modalities: 'Modalities served:',
      struct: 'STRUCTURE & VIBE',
      struct1: 'Guard house with complete structure', struct2: 'Logistical support on land',
      struct3: 'Partnerships with "beachfront" accommodations', struct4: 'Restaurants and beach clubs around',
      struct5: 'Light, welcoming atmosphere and the true vibe of the wind village',
      structConc1: 'Here, you only worry about sailing.', structConc2: 'The rest is with us. 🤝',
      values: '💎 OUR VALUES',
      val1: { title: 'Safety First', desc: 'Rigorous protocols and certified equipment' },
      val2: { title: 'Small Groups', desc: 'Individual and personalized attention' },
      val3: { title: 'Total Respect', desc: 'To the sea, the wind and local culture' },
      val4: { title: 'Real Experiences', desc: 'No rush and no stress' },
      forWho: 'Our kite trip is for those seeking:',
      goal1: 'Fast Technical Evolution', goal2: 'Comfort and Support', goal3: 'Nature and Freedom', goal4: 'Wind Every Day',
      cta: 'Book Downwind',
    },
  };
  const dt = downwindTexts[language];

  // Kitetrips translations (inline)
  const kiteTripTexts = {
    pt: {
      days: 'dias',
      jeri: { feat1: 'Ventos constantes o ano todo', feat2: 'Águas cristalinas e lagoa azul', feat3: '7 noites de hospedagem incluída', feat4: 'Guia e transporte incluídos' },
      icarai: { feat1: 'Praia tranquila ideal para aprender', feat2: 'Ambiente familiar e acolhedor', feat3: '7 noites de hospedagem incluída', feat4: 'Downwinds em direção a Jericoacoara' },
      cumbuco: { feat1: 'Perto de Fortaleza, fácil acesso', feat2: 'Lagoa de Parnamirim incluída', feat3: '7 noites de hospedagem incluída', feat4: 'Passeio de buggy pelas dunas' },
      whyUs: { title: 'Por que viajar conosco?', feat1: 'Mais de 10 anos de experiência organizando kitetrips', feat2: 'Atendimento personalizado e grupos pequenos', feat3: 'Hospedagem em pousadas selecionadas', feat4: 'Transporte de/para o aeroporto incluído', ready: 'Pronto para sua próxima aventura?', cta: 'Consultar Disponibilidade' },
    },
    es: {
      days: 'días',
      jeri: { feat1: 'Vientos constantes todo el año', feat2: 'Aguas cristalinas y laguna azul', feat3: '7 noches de hospedaje incluido', feat4: 'Guía y transporte incluidos' },
      icarai: { feat1: 'Playa tranquila ideal para aprender', feat2: 'Ambiente familiar y acogedor', feat3: '7 noches de hospedaje incluido', feat4: 'Downwinds hacia Jericoacoara' },
      cumbuco: { feat1: 'Cerca de Fortaleza, fácil acceso', feat2: 'Laguna de Parnamirim incluida', feat3: '7 noches de hospedaje incluido', feat4: 'Paseo en buggy por las dunas' },
      whyUs: { title: '¿Por qué viajar con nosotros?', feat1: 'Más de 10 años de experiencia organizando kitetrips', feat2: 'Atención personalizada y grupos pequeños', feat3: 'Hospedaje en pousadas seleccionadas', feat4: 'Transporte desde/hasta el aeropuerto incluido', ready: '¿Listo para tu próxima aventura?', cta: 'Consultar Disponibilidad' },
    },
    en: {
      days: 'days',
      jeri: { feat1: 'Constant winds all year round', feat2: 'Crystal clear waters and blue lagoon', feat3: '7 nights accommodation included', feat4: 'Guide and transport included' },
      icarai: { feat1: 'Quiet beach ideal for learning', feat2: 'Family-friendly and welcoming atmosphere', feat3: '7 nights accommodation included', feat4: 'Downwinds towards Jericoacoara' },
      cumbuco: { feat1: 'Close to Fortaleza, easy access', feat2: 'Parnamirim Lagoon included', feat3: '7 nights accommodation included', feat4: 'Buggy ride through the dunes' },
      whyUs: { title: 'Why travel with us?', feat1: 'Over 10 years of experience organizing kitetrips', feat2: 'Personalized attention and small groups', feat3: 'Accommodation in selected guesthouses', feat4: 'Airport transfer included', ready: 'Ready for your next adventure?', cta: 'Check Availability' },
    },
  };
  const kt = kiteTripTexts[language];

  const contactEmail = 'vivakiteexperience@gmail.com';

  // Google Maps embed: keep API keys out of source control.
  // Configure locally via .env: VITE_GOOGLE_MAPS_API_KEY=...
  const mapsApiKey = (import.meta as any)?.env?.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const mapsQuery = encodeURIComponent('Praia do Prea Cruz CE Brazil');
  const mapsSrc = mapsApiKey && mapsApiKey.trim().length > 0
    ? `https://www.google.com/maps/embed/v1/place?key=${mapsApiKey}&q=${mapsQuery}&zoom=14`
    : `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

  // Handle scroll to section when there's a hash in the URL
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      // Remove the # from the hash
      const id = hash.replace('#', '');
      // Wait a bit for the page to render
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, []);

  // State to control the booking modals
  const [isBookingModalOpen, setBookingModalOpen] = useState(false);
  const [isDownwindModalOpen, setDownwindModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF5E0]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[70svh] min-h-[420px] max-h-[680px] sm:h-[600px] [@media(orientation:landscape)and(max-height:500px)]:h-[420px]">
        <ImageWithFallback 
          src={heroImage} 
          alt="Kitesurfing" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 tracking-tight">{t.hero.title}</h1>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-8">
              {t.hero.subtitle}
            </p>
            <button 
              onClick={() => setBookingModalOpen(true)}
              className="bg-[#E68B67] text-white px-8 py-3 rounded-full text-lg hover:bg-[#d67a56] transition-colors font-bold shadow-lg"
            >
              {t.hero.cta}
            </button>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center text-[#087167]">{t.services.title}</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all border border-[#E68B67]/10">
              <div className="bg-[#86C7D6]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#087167]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t.services.classes.title}</h3>
              <p className="text-gray-600 mb-4">
                {t.services.classes.description}
              </p>
              <a href="#clases" className="text-[#087167] font-semibold hover:text-[#075b54]">
                {t.services.classes.cta} →
              </a>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all border border-[#E68B67]/10">
              <div className="bg-[#E68B67]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wind className="w-8 h-8 text-[#E68B67]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t.services.downwinds.title}</h3>
              <p className="text-gray-600 mb-4">
                {t.services.downwinds.description}
              </p>
              <a href="#downwinds" className="text-[#E68B67] font-semibold hover:text-[#d67a56]">
                {t.services.downwinds.cta} →
              </a>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all border border-[#E68B67]/10">
              <div className="bg-[#86C7D6]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-[#86C7D6]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t.services.kitetrips.title}</h3>
              <p className="text-gray-600 mb-4">
                {t.services.kitetrips.description}
              </p>
              <a href="#kitetrips" className="text-[#86C7D6] font-semibold hover:text-[#6fa8b5]">
                {t.services.kitetrips.cta} →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section with Real Image */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">{t.about.title}</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {t.about.paragraph1}
              </p>
              
              <h3 className="text-2xl font-bold mb-4">{t.about.subtitle}</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                {t.about.paragraph2}
              </p>
              
              <a 
                href="https://www.instagram.com/viva_kitexperience/" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#087167] px-8 py-4 rounded-full font-bold hover:bg-[#FAF5E0] transition-all hover:scale-105 shadow-lg"
              >
                <Instagram className="w-5 h-5" />
                {t.about.instagram}
              </a>
            </div>
            
            <div className="relative">
              <img 
                src={instructorImage}
                alt="Instructora Viva Kite Experience" 
                className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="clases" className="py-20 bg-gradient-to-br from-[#087167] to-[#075b54] text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4 text-center tracking-tight">{t.classes.title}</h2>
          <p className="text-center text-xl mb-12 opacity-90">{t.classes.subtitle}</p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Pacote Iniciante */}
            <div className="bg-white text-gray-900 rounded-xl p-8 shadow-2xl hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-4">{t.classes.packages.beginner.name}</h3>
              <div className="text-4xl font-bold mb-6 text-[#087167]">{t.classes.packages.beginner.price}</div>
              <ul className="space-y-3 mb-8">
                {t.classes.packages.beginner.includes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setBookingModalOpen(true)}
                className="w-full bg-[#087167] text-white py-3 rounded-full hover:bg-[#075b54] transition-colors font-bold"
              >
                {t.classes.packages.beginner.cta}
              </button>
            </div>

            {/* Pacote Intermediário */}
            <div className="bg-white text-gray-900 rounded-xl p-8 shadow-2xl transform md:scale-105 border-4 border-[#E68B67]">
              <div className="bg-[#E68B67] text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
                {language === 'en' ? 'MOST POPULAR' : language === 'pt' ? 'MAIS POPULAR' : 'MÁS POPULAR'}
              </div>
              <h3 className="text-2xl font-bold mb-4">{t.classes.packages.intermediate.name}</h3>
              <div className="text-4xl font-bold mb-6 text-[#087167]">{t.classes.packages.intermediate.price}</div>
              <ul className="space-y-3 mb-8">
                {t.classes.packages.intermediate.includes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setBookingModalOpen(true)}
                className="w-full bg-[#E68B67] text-white py-3 rounded-full hover:bg-[#d67a56] transition-colors font-bold"
              >
                {t.classes.packages.intermediate.cta}
              </button>
            </div>

            {/* Pacote Avançado */}
            <div className="bg-white text-gray-900 rounded-xl p-8 shadow-2xl hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-4">{t.classes.packages.advanced.name}</h3>
              <div className="text-4xl font-bold mb-6 text-[#087167]">{t.classes.packages.advanced.price}</div>
              <ul className="space-y-3 mb-8">
                {t.classes.packages.advanced.includes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setBookingModalOpen(true)}
                className="w-full bg-[#087167] text-white py-3 rounded-full hover:bg-[#075b54] transition-colors font-bold"
              >
                {t.classes.packages.advanced.cta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Kids Lessons Section */}
      <section className="py-20 bg-gradient-to-br from-sky-200 via-[#86C7D6] to-cyan-400">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 text-white" />
              <h2 className="text-4xl font-bold text-white">{t.classes.kids.title}</h2>
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              {t.classes.kids.subtitle}
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Information Card - Full Width */}
            <div className="bg-white rounded-3xl p-10 shadow-2xl mb-12 max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-10">
                <div>
                  <h3 className="text-3xl font-bold mb-4 text-gray-900">
                    {t.classes.kids.forKidsTitle}
                  </h3>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {t.classes.kids.forKidsDesc}
                  </p>

                  <h4 className="text-xl font-bold mb-4 text-[#E68B67]">{t.classes.kids.requirements}</h4>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="bg-[#E68B67]/10 p-2 rounded-full shrink-0">
                        <Scale className="w-5 h-5 text-[#E68B67]" />
                      </div>
                      <div>
                        <span className="font-bold text-gray-900 text-sm">{t.classes.kids.requirement1}</span>
                        <p className="text-xs text-gray-600">{t.classes.kids.requirement1Desc}</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-[#E68B67]/10 p-2 rounded-full shrink-0">
                        <Cake className="w-5 h-5 text-[#E68B67]" />
                      </div>
                      <div>
                        <span className="font-bold text-gray-900 text-sm">{t.classes.kids.requirement2}</span>
                        <p className="text-xs text-gray-600">{t.classes.kids.requirement2Desc}</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-[#E68B67]/10 p-2 rounded-full shrink-0">
                        <Zap className="w-5 h-5 text-[#E68B67]" />
                      </div>
                      <div>
                        <span className="font-bold text-gray-900 text-sm">{t.classes.kids.requirement3}</span>
                        <p className="text-xs text-gray-600">{t.classes.kids.requirement3Desc}</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col">
                  <div className="bg-gradient-to-r from-[#E68B67] to-[#d67a56] rounded-2xl p-6 text-white mb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs opacity-90">{t.classes.kids.available}</p>
                        <p className="text-lg font-bold" dangerouslySetInnerHTML={{ __html: t.classes.kids.schedule.replace('\\n', '<br />') }}></p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs opacity-90">{t.classes.kids.location}</p>
                        <p className="text-lg font-bold" dangerouslySetInnerHTML={{ __html: t.classes.kids.locationName.replace('\\n', '<br />') }}></p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-[#087167] to-[#075b54] rounded-2xl p-8 text-white text-center mb-6 flex-1 flex flex-col justify-center">
                    <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-90" />
                    <h4 className="text-2xl font-bold mb-2">{t.classes.kids.funGuaranteed}</h4>
                    <p className="text-sm opacity-90">
                      {t.classes.kids.funGuaranteedDesc}
                    </p>
                  </div>

                  <button className="w-full bg-gradient-to-r from-[#087167] to-[#075b54] text-white py-4 rounded-full hover:from-[#075b54] hover:to-[#064d47] transition-colors font-bold text-lg shadow-xl">
                    {t.classes.kids.cta}
                  </button>
                </div>
              </div>
            </div>

            {/* Real Kids Photos - 2 photos */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white rounded-3xl overflow-hidden shadow-2xl group">
                <div className="relative h-72 sm:h-96 overflow-hidden">
                  <img 
                    src={kidImage1}
                    alt="Niño feliz con kitesurf" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="w-6 h-6 text-[#E68B67] fill-[#E68B67]" />
                      <span className="font-bold text-lg">{t.classes.kids.happinessGuaranteed}</span>
                    </div>
                    <p className="text-sm opacity-90">
                      {t.classes.kids.equipmentAdapted}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl overflow-hidden shadow-2xl group">
                <div className="relative h-72 sm:h-96 overflow-hidden">
                  <img 
                    src={kidImage2}
                    alt="Instructor con niño" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-6 h-6 text-[#86C7D6]" />
                      <span className="font-bold text-lg">{t.classes.kids.personalizedAttention}</span>
                    </div>
                    <p className="text-sm opacity-90">
                      {t.classes.kids.specializedInstructors}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Why Kids Love Section - Minimal Icons */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-2xl">
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10 text-center text-gray-900">
                {t.classes.kids.whyKidsLove}
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                <div className="text-center">
                  <div className="bg-[#E68B67]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Gamepad2 className="w-8 h-8 text-[#E68B67]" />
                  </div>
                  <h4 className="font-bold mb-2 text-gray-900" dangerouslySetInnerHTML={{ __html: t.classes.kids.icons.playful.title.replace('\n', '<br />') }}></h4>
                  <p className="text-sm text-gray-600">{t.classes.kids.icons.playful.description}</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-[#087167]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-[#087167]" />
                  </div>
                  <h4 className="font-bold mb-2 text-gray-900" dangerouslySetInnerHTML={{ __html: t.classes.kids.icons.safety.title.replace('\n', '<br />') }}></h4>
                  <p className="text-sm text-gray-600">{t.classes.kids.icons.safety.description}</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-[#86C7D6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-[#86C7D6]" />
                  </div>
                  <h4 className="font-bold mb-2 text-gray-900" dangerouslySetInnerHTML={{ __html: t.classes.kids.icons.family.title.replace('\n', '<br />') }}></h4>
                  <p className="text-sm text-gray-600">{t.classes.kids.icons.family.description}</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-[#E68B67]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-[#E68B67]" />
                  </div>
                  <h4 className="font-bold mb-2 text-gray-900" dangerouslySetInnerHTML={{ __html: t.classes.kids.icons.progress.title.replace('\n', '<br />') }}></h4>
                  <p className="text-sm text-gray-600">{t.classes.kids.icons.progress.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Downwinds Section - Complete Kite Trip Experience */}
      <section id="downwinds" className="py-14 sm:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-10 sm:mb-16">
              <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <Wind className="w-7 h-7 sm:w-10 sm:h-10 text-[#087167]" />
                <h2 className="text-3xl sm:text-5xl font-bold text-[#087167]">{t.downwinds.title}</h2>
                <Wind className="w-7 h-7 sm:w-10 sm:h-10 text-[#087167]" />
              </div>
              <p className="text-lg sm:text-2xl text-gray-600 max-w-3xl mx-auto font-light">
                KITE TRIP PREÁ | CEARÁ
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              {/* Image */}
              <div className="relative">
                <img 
                  src={downwindImage}
                  alt="Downwind en grupo" 
                  className="w-full h-[320px] sm:h-[420px] lg:h-[500px] [@media(orientation:landscape)and(max-height:500px)]:h-[260px] object-cover rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-[#E68B67] text-white p-4 sm:p-6 rounded-2xl shadow-xl">
                  <p className="text-xs sm:text-sm font-semibold mb-1">{dt.windLabel}</p>
                  <p className="text-3xl sm:text-4xl font-bold">25-35</p>
                  <p className="text-xs sm:text-sm">{dt.windUnit}</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  {dt.desc1}
                </p>
                
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  {dt.desc2}
                </p>

                {/* Quick Info Cards */}
                <div className="space-y-4">
                  <div className="flex items-start gap-4 bg-[#FAF5E0] p-4 rounded-xl">
                    <div className="bg-[#087167] p-3 rounded-full shrink-0">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#087167] mb-1">{dt.departures.title}</h4>
                      <p className="text-gray-700 text-sm">{dt.departures.desc}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-[#FAF5E0] p-4 rounded-xl">
                    <div className="bg-[#E68B67] p-3 rounded-full shrink-0">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#087167] mb-1">{dt.groups.title}</h4>
                      <p className="text-gray-700 text-sm">{dt.groups.desc}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-[#FAF5E0] p-4 rounded-xl">
                    <div className="bg-[#86C7D6] p-3 rounded-full shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#087167] mb-1">{dt.routes.title}</h4>
                      <p className="text-gray-700 text-sm">{dt.routes.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* How It Works Section */}
            <div className="bg-gradient-to-br from-[#087167] to-[#075b54] rounded-3xl p-6 sm:p-12 mb-12 sm:mb-16 text-white">
              <div className="max-w-5xl mx-auto">
                <div className="flex items-center gap-3 mb-6 sm:mb-8">
                  <div className="bg-white/20 p-3 rounded-full">
                    <Wind className="w-6 h-6 sm:w-8 sm:h-8" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold">{dt.howWorks}</h3>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl sm:text-2xl font-bold mb-4 text-[#FAF5E0]">{dt.routeTitle}</h4>
                    <div className="space-y-4 text-white/90">
                      <div className="flex items-start gap-3">
                        <span className="font-bold text-[#FAF5E0]">{dt.departure}</span>
                        <span>{dt.departureLocation}</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="font-bold text-[#FAF5E0]">{dt.arrival}</span>
                        <span>{dt.arrivalLocation}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg sm:text-xl font-bold mb-4 text-[#FAF5E0]">{dt.chosenBy}</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <span className="text-[#E68B67] text-xl">✓</span>
                        <span>{dt.factor1}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#E68B67] text-xl">✓</span>
                        <span>{dt.factor2}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#E68B67] text-xl">✓</span>
                        <span>{dt.factor3}</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <p className="mt-6 sm:mt-8 text-base sm:text-xl text-center font-semibold text-[#FAF5E0]">
                  {dt.conclusion}
                </p>
              </div>
            </div>

            {/* What's on the Way */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-center mb-12 text-[#087167]">{dt.onTheWay}</h3>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white border-2 border-[#087167]/20 rounded-2xl p-6 hover:shadow-xl transition-shadow">
                  <div className="bg-[#087167]/10 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <Wind className="w-7 h-7 text-[#087167]" />
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-gray-900">{dt.feat1.title}</h4>
                  <p className="text-gray-600 text-sm">{dt.feat1.desc}</p>
                </div>

                <div className="bg-white border-2 border-[#86C7D6]/20 rounded-2xl p-6 hover:shadow-xl transition-shadow">
                  <div className="bg-[#86C7D6]/10 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <span className="text-3xl">💧</span>
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-gray-900">{dt.feat2.title}</h4>
                  <p className="text-gray-600 text-sm">{dt.feat2.desc}</p>
                </div>

                <div className="bg-white border-2 border-[#E68B67]/20 rounded-2xl p-6 hover:shadow-xl transition-shadow">
                  <div className="bg-[#E68B67]/10 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <span className="text-3xl">🌊</span>
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-gray-900">{dt.feat3.title}</h4>
                  <p className="text-gray-600 text-sm">{dt.feat3.desc}</p>
                </div>

                <div className="bg-white border-2 border-[#087167]/20 rounded-2xl p-6 hover:shadow-xl transition-shadow">
                  <div className="bg-[#087167]/10 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <span className="text-3xl">🏜️</span>
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-gray-900">{dt.feat4.title}</h4>
                  <p className="text-gray-600 text-sm">{dt.feat4.desc}</p>
                </div>

                <div className="bg-white border-2 border-[#86C7D6]/20 rounded-2xl p-6 hover:shadow-xl transition-shadow">
                  <div className="bg-[#86C7D6]/10 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <span className="text-3xl">📸</span>
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-gray-900">{dt.feat5.title}</h4>
                  <p className="text-gray-600 text-sm">{dt.feat5.desc}</p>
                </div>

                <div className="bg-white border-2 border-[#E68B67]/20 rounded-2xl p-6 hover:shadow-xl transition-shadow">
                  <div className="bg-[#E68B67]/10 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <Shield className="w-7 h-7 text-[#E68B67]" />
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-gray-900">{dt.feat6.title}</h4>
                  <p className="text-gray-600 text-sm">{dt.feat6.desc}</p>
                </div>
              </div>
            </div>

            {/* Our Experience */}
            <div className="grid md:grid-cols-2 gap-12 mb-16">
              <div className="bg-[#FAF5E0] rounded-3xl p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-[#087167] p-3 rounded-full">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-[#087167]">{dt.ourExp}</h3>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  {dt.expDesc}
                </p>

                <h4 className="font-bold text-xl mb-4 text-[#087167]">{dt.weOffer}</h4>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167] text-xl">✓</span>
                    <span className="text-gray-700">{dt.offer1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167] text-xl">✓</span>
                    <span className="text-gray-700">{dt.offer2}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167] text-xl">✓</span>
                    <span className="text-gray-700">{dt.offer3}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167] text-xl">✓</span>
                    <span className="text-gray-700">{dt.offer4}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167] text-xl">✓</span>
                    <span className="text-gray-700">{dt.offer5}</span>
                  </li>
                </ul>

                <div className="bg-white rounded-2xl p-6">
                  <h4 className="font-bold text-lg mb-4 text-[#087167]">{dt.modalities}</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center bg-[#087167]/5 py-3 rounded-lg font-semibold text-sm">
                      🪁 Kite Freeride
                    </div>
                    <div className="text-center bg-[#087167]/5 py-3 rounded-lg font-semibold text-sm">
                      🤸 Kite Freestyle
                    </div>
                    <div className="text-center bg-[#087167]/5 py-3 rounded-lg font-semibold text-sm">
                      🌊 Kite Wave
                    </div>
                    <div className="text-center bg-[#087167]/5 py-3 rounded-lg font-semibold text-sm">
                      🏄 Wing Foil
                    </div>
                  </div>
                </div>
              </div>

              {/* Structure & Vibe */}
              <div className="bg-gradient-to-br from-[#E68B67] to-[#d67a56] rounded-3xl p-10 text-white">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-white/20 p-3 rounded-full">
                    <HomeIcon className="w-7 h-7" />
                  </div>
                  <h3 className="text-3xl font-bold">{dt.struct}</h3>
                </div>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">🏠</span>
                    <span className="text-lg">{dt.struct1}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">🚐</span>
                    <span className="text-lg">{dt.struct2}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">🏖️</span>
                    <span className="text-lg">{dt.struct3}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">🍽️</span>
                    <span className="text-lg">{dt.struct4}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">✨</span>
                    <span className="text-lg">{dt.struct5}</span>
                  </li>
                </ul>

                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                  <p className="text-xl font-semibold mb-2">{dt.structConc1}</p>
                  <p className="text-2xl font-bold">{dt.structConc2}</p>
                </div>
              </div>
            </div>

            {/* Our Values */}
            <div className="bg-white border-4 border-[#087167] rounded-3xl p-12 mb-16">
              <h3 className="text-3xl font-bold text-center mb-8 text-[#087167]">{dt.values}</h3>
              
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="flex items-start gap-4">
                  <div className="bg-[#087167] p-3 rounded-full shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{dt.val1.title}</h4>
                    <p className="text-gray-600">{dt.val1.desc}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#E68B67] p-3 rounded-full shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{dt.val2.title}</h4>
                    <p className="text-gray-600">{dt.val2.desc}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#86C7D6] p-3 rounded-full shrink-0">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{dt.val3.title}</h4>
                    <p className="text-gray-600">{dt.val3.desc}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#087167] p-3 rounded-full shrink-0">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{dt.val4.title}</h4>
                    <p className="text-gray-600">{dt.val4.desc}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#FAF5E0] to-[#E68B67]/20 rounded-2xl p-8 text-center">
                <p className="text-xl font-bold text-gray-900 mb-4">{dt.forWho}</p>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="bg-white rounded-xl p-4">
                    <TrendingUp className="w-8 h-8 text-[#087167] mx-auto mb-2" />
                    <p className="font-semibold text-sm">{dt.goal1}</p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <Shield className="w-8 h-8 text-[#E68B67] mx-auto mb-2" />
                    <p className="font-semibold text-sm">{dt.goal2}</p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <Sparkles className="w-8 h-8 text-[#86C7D6] mx-auto mb-2" />
                    <p className="font-semibold text-sm">{dt.goal3}</p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <Wind className="w-8 h-8 text-[#087167] mx-auto mb-2" />
                    <p className="font-semibold text-sm">{dt.goal4}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center">
              <button 
                onClick={() => setDownwindModalOpen(true)}
                className="bg-[#E68B67] text-white px-12 py-5 rounded-full hover:bg-[#d67a56] transition-all font-bold text-xl shadow-2xl hover:shadow-3xl hover:scale-105"
              >
                {dt.cta}
              </button>
              <p className="text-gray-600 mt-4">{language === 'pt' ? 'Viva a experiência completa do kitesurf!' : language === 'en' ? 'Live the complete kitesurfing experience!' : '¡Vive la experiencia completa del kitesurf!'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Kitetrips Section */}
      <section id="kitetrips" className="py-20 bg-[#FAF5E0]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6 text-center text-[#087167]">{t.kitetrips.title}</h2>
          <p className="text-center text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            {t.kitetrips.subtitle}
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Jericoacoara */}
            <div className="bg-white rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:scale-105 group">
              <div className="relative h-80">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1641517827875-2bb2f73339d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXJpY29hY29hcmElMjBiZWFjaCUyMGJyYXppbCUyMGtpdGVzdXJmfGVufDF8fHx8MTc2OTU2MzkwOHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Jericoacoara" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-[#E68B67] text-white px-4 py-2 rounded-full font-bold shadow-lg">
                  7 {kt.days}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-3xl font-bold mb-2">Jericoacoara</h3>
                  <p className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4" />
                    Ceará, Brasil
                  </p>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-2 mb-6 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167]">✓</span>
                    <span>{kt.jeri.feat1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167]">✓</span>
                    <span>{kt.jeri.feat2}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167]">✓</span>
                    <span>{kt.jeri.feat3}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167]">✓</span>
                    <span>{kt.jeri.feat4}</span>
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-[#E68B67]">$3.500</span>
                  <button className="bg-[#087167] text-white p-3 rounded-full hover:bg-[#075b54] transition-all shadow-lg hover:shadow-xl group">
                    <Lightbulb className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </div>

            {/* Icaraí de Amontada */}
            <div className="bg-white rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:scale-105 group">
              <div className="relative h-80">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1642889352356-bc193a9157c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmF6aWwlMjBiZWFjaCUyMHBhcmFkaXNlJTIwa2l0ZXN1cmYlMjBibHVlJTIwd2F0ZXJ8ZW58MXx8fHwxNzY5NTYzOTEwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Icaraí de Amontada" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-[#E68B67] text-white px-4 py-2 rounded-full font-bold shadow-lg">
                  7 {kt.days}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-3xl font-bold mb-2">Icaraí de Amontada</h3>
                  <p className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4" />
                    Ceará, Brasil
                  </p>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-2 mb-6 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167]">✓</span>
                    <span>{kt.icarai.feat1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167]">✓</span>
                    <span>{kt.icarai.feat2}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167]">✓</span>
                    <span>{kt.icarai.feat3}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167]">✓</span>
                    <span>{kt.icarai.feat4}</span>
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-[#E68B67]">$3.200</span>
                  <button className="bg-[#087167] text-white p-3 rounded-full hover:bg-[#075b54] transition-all shadow-lg hover:shadow-xl group">
                    <Lightbulb className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </div>

            {/* Cumbuco */}
            <div className="bg-white rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:scale-105 group">
              <div className="relative h-80">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1644415893402-28b9bdd4331b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwYnJhemlsJTIwcGFsbSUyMHRyZWVzJTIwa2l0ZXxlbnwxfHx8fDE3Njk1NjM5MTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Cumbuco" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-[#E68B67] text-white px-4 py-2 rounded-full font-bold shadow-lg">
                  7 {kt.days}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-3xl font-bold mb-2">Cumbuco</h3>
                  <p className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4" />
                    Ceará, Brasil
                  </p>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-2 mb-6 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167]">✓</span>
                    <span>{kt.cumbuco.feat1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167]">✓</span>
                    <span>{kt.cumbuco.feat2}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167]">✓</span>
                    <span>{kt.cumbuco.feat3}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#087167]">✓</span>
                    <span>{kt.cumbuco.feat4}</span>
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-[#E68B67]">$3.800</span>
                  <button className="bg-[#087167] text-white p-3 rounded-full hover:bg-[#075b54] transition-all shadow-lg hover:shadow-xl group">
                    <Lightbulb className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Info Extra */}
          <div className="mt-16 bg-gradient-to-r from-[#E68B67] to-[#d67a56] rounded-2xl p-8 max-w-4xl mx-auto text-white shadow-2xl">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">{kt.whyUs.title}</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-2xl">🏆</span>
                    <span>{kt.whyUs.feat1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-2xl">🤝</span>
                    <span>{kt.whyUs.feat2}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-2xl">🏠</span>
                    <span>{kt.whyUs.feat3}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-2xl">🚐</span>
                    <span>{kt.whyUs.feat4}</span>
                  </li>
                </ul>
              </div>
              <div className="text-center">
                <p className="text-lg mb-4">{kt.whyUs.ready}</p>
                <button className="bg-white text-[#E68B67] px-8 py-4 rounded-full hover:bg-[#FAF5E0] transition-colors font-bold text-lg shadow-xl">
                  {kt.whyUs.cta}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section with Real Group Image */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">{t.community.title}</h2>
          <div className="max-w-4xl mx-auto">
            <img 
              src={groupImage}
              alt="Comunidad Viva Kite Experience" 
              className="w-full h-auto rounded-lg shadow-2xl mb-8"
            />
            <p className="text-center text-xl text-gray-700 leading-relaxed">
              {t.community.description}
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#FAF5E0]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#087167]">{t.testimonials.title}</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {t.testimonials.items.map((testimonial, index) => (
              <div 
                key={index}
                className={`bg-white p-6 rounded-xl shadow-lg border-t-4 hover:shadow-2xl transition-shadow ${
                  index === 1 ? 'border-[#86C7D6]' : 'border-[#E68B67]'
                }`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-yellow-400">
                    {"⭐⭐⭐⭐⭐".split("").map((star, i) => (
                      <span key={i}>{star}</span>
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 mb-4 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <p className="font-bold text-[#087167]">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-[#087167]">{t.contact.title}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Contact Form - Left Side */}
            <div className="bg-[#FAF5E0] rounded-2xl p-5 sm:p-8">
              <h3 className="text-2xl font-bold mb-6 text-[#087167]">{language === 'en' ? 'Send us a Message' : language === 'pt' ? 'Envie-nos uma Mensagem' : 'Envíanos un Mensaje'}</h3>
              <form className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.form.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-[#087167] focus:ring-1 focus:ring-[#087167] outline-none transition-all text-gray-900 placeholder:text-gray-400"
                    placeholder={t.contact.form.name}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.form.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-[#087167] focus:ring-1 focus:ring-[#087167] outline-none transition-all text-gray-900 placeholder:text-gray-400"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.form.phone}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-[#087167] focus:ring-1 focus:ring-[#087167] outline-none transition-all text-gray-900 placeholder:text-gray-400"
                    placeholder="+55 88 9667-1358"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.form.service}
                  </label>
                  <select
                    id="service"
                    className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-[#087167] focus:ring-1 focus:ring-[#087167] outline-none transition-all text-gray-700"
                  >
                    <option value="">{t.contact.form.selectService}</option>
                    <option value="clases">{t.contact.form.serviceOptions.classes}</option>
                    <option value="clases-ninos">{t.contact.form.serviceOptions.kidsClasses}</option>
                    <option value="downwinds">{t.contact.form.serviceOptions.downwinds}</option>
                    <option value="kitetrips">{t.contact.form.serviceOptions.kitetrips}</option>
                    <option value="produtos">{t.contact.form.serviceOptions.products}</option>
                    <option value="otro">{t.contact.form.serviceOptions.other}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-[#087167] focus:ring-1 focus:ring-[#087167] outline-none transition-all resize-none text-gray-900 placeholder:text-gray-400"
                    placeholder="Cuéntanos sobre tu experiencia en kitesurf o qué te gustaría aprender..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#087167] text-white py-3 rounded-full hover:bg-[#075b54] transition-colors font-semibold"
                >
                  {t.contact.form.send}
                </button>
              </form>
            </div>

            {/* Contact Information Cards - Right Side */}
            <div className="space-y-4">
              {/* WhatsApp Card */}
              <div className="bg-[#00D95F] rounded-3xl p-5 sm:p-6 text-white">
                <h4 className="text-2xl font-bold mb-2">{t.contact.whatsappCard.title}</h4>
                <p className="text-base mb-2 font-semibold">Álvaro Marín</p>
                <p className="text-lg mb-4 font-bold">+55 88 9667-1358</p>
                <p className="text-sm mb-4 leading-relaxed opacity-90" dangerouslySetInnerHTML={{ __html: t.contact.whatsappCard.description.replace('\n', '<br />') }}></p>
                <a
                  href="https://wa.me/5588996671358"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-[#00D95F] px-6 py-2.5 rounded-full hover:bg-gray-50 transition-colors font-bold text-sm"
                >
                  {t.contact.whatsappCard.cta}
                </a>
              </div>

              {/* Email Card */}
              <div className="bg-[#087167] rounded-3xl p-5 sm:p-6 text-white">
                <h4 className="text-2xl font-bold mb-2">{t.contact.emailCard.title}</h4>
                <p className="text-sm mb-3 opacity-90">{t.contact.emailCard.description}</p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex items-center gap-2 bg-white text-[#087167] px-6 py-2.5 rounded-full hover:bg-gray-50 transition-colors font-bold text-sm"
                >
                  <Mail className="w-4 h-4" />
                  {contactEmail}
                </a>
              </div>

              {/* Location Card */}
              <div className="bg-[#E68B67] rounded-3xl p-5 sm:p-6 text-white">
                <h4 className="text-2xl font-bold mb-2">{t.contact.locationCard.title}</h4>
                <p className="text-base">R. São José, 373 - Caiçara</p>
                <p className="text-base">Cruz - CE, 62595-000</p>
                <p className="text-sm opacity-80">{t.contact.locationCard.line3}</p>
              </div>

              {/* Social Media Card */}
              <div className="bg-[#B800E6] rounded-3xl p-5 sm:p-6 text-white">
                <h4 className="text-2xl font-bold mb-2">{t.contact.socialCard.title}</h4>
                <p className="text-sm mb-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: t.contact.socialCard.description.replace('\n', '<br />') }}></p>
                <a
                  href="https://www.instagram.com/viva_kitexperience/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#B800E6] px-6 py-2.5 rounded-full hover:bg-gray-50 transition-colors font-bold text-sm"
                >
                  <Instagram className="w-4 h-4" />
                  @viva_kitexperience
                </a>
              </div>

              {/* Operating Hours Card */}
              <div className="bg-[#FAF5E0] rounded-3xl p-5 sm:p-6">
                <h4 className="text-2xl font-bold mb-4 text-[#087167]">{t.contact.hoursCard.title}</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[#087167] font-semibold">{t.contact.hoursCard.weekdays}</span>
                    <span className="text-gray-700">8:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#087167] font-semibold">{t.contact.hoursCard.weekend}</span>
                    <span className="text-gray-700">8:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#087167] font-semibold">{t.contact.hoursCard.holidays}</span>
                    <span className="text-green-600 font-bold">{t.contact.hoursCard.open}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-16 max-w-5xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-center text-[#087167]">{t.contact.findUs}</h3>
            <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg h-72 sm:h-96 [@media(orientation:landscape)and(max-height:500px)]:h-64">
              <iframe
                src={mapsSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Viva Kite Experience - Praia do Prea"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">{t.header.brand}</h3>
              <p className="text-gray-400">
                {t.footer.aboutText}
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">{t.header.nav.home}</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#clases" className="hover:text-white">{t.header.nav.classes}</a></li>
                <li><a href="#downwinds" className="hover:text-white">{t.header.nav.downwinds}</a></li>
                <li><a href="#kitetrips" className="hover:text-white">{t.header.nav.kitetrips}</a></li>
                <li><a href="/productos" className="hover:text-white">{t.header.nav.store}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">{t.header.nav.contact}</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a 
                    href="https://wa.me/5588996671358" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-white flex items-center gap-2"
                  >
                    WhatsApp: +55 88 9667-1358
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">{t.footer.social}</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a 
                    href="https://www.instagram.com/viva_kitexperience/" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white flex items-center gap-2"
                  >
                    <Instagram className="w-4 h-4" />
                    @viva_kitexperience
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>{t.footer.copyright}</p>
          </div>
        </div>
      </footer>
      
      {/* Booking Modals */}
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setBookingModalOpen(false)} 
      />
      
      <DownwindBookingModal 
        isOpen={isDownwindModalOpen} 
        onClose={() => setDownwindModalOpen(false)} 
      />
    </div>
  );
}