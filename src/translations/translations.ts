import { Language } from '@/contexts/LanguageContext';

export const translations = {
  pt: {
    // Header
    header: {
      brand: 'VIVA KITE EXPERIENCE',
      nav: {
        home: 'INÍCIO',
        classes: 'AULAS',
        downwinds: 'DOWNWINDS',
        kitetrips: 'KITETRIPS',
        store: 'LOJA',
        contact: 'CONTATO',
      },
    },

    // Hero Section
    hero: {
      title: 'APRENDA KITESURF COM OS MELHORES',
      subtitle: 'Sua aventura de kitesurf começa aqui',
      cta: 'Reserve sua Aula',
    },

    // Services Overview
    services: {
      title: 'NOSSOS SERVIÇOS',
      classes: {
        title: 'AULAS',
        description: 'Pacotes de aulas individuais ou em grupo com instrutores certificados IKO',
        cta: 'Ver Pacotes',
      },
      downwinds: {
        title: 'DOWNWINDS',
        description: 'Experiências guiadas de downwind para todos os níveis',
        cta: 'Saber Mais',
      },
      kitetrips: {
        title: 'KITETRIPS',
        description: 'Viagens organizadas para os melhores destinos de kitesurf',
        cta: 'Ver Destinos',
      },
    },

    // About Section
    about: {
      title: 'SOBRE NÓS',
      paragraph1: 'Bem-vindo à Viva Kite Experience, onde transformamos sonhos em realidade através do kitesurf. Com instrutores certificados IKO e equipamentos de última geração, oferecemos a melhor experiência de aprendizado para iniciantes e riders experientes.',
      subtitle: 'JUNTOS SOMOS MAIS FORTES',
      paragraph2: 'Ao contrário do que muitos pensam, não é necessário ser jovem e atlético para praticar kitesurf. O importante é ter disposição e aceitar a ajuda de instrutores qualificados que estarão ao seu lado. Para alcançar o domínio do esporte, você precisa de cerca de 15 horas de aula.',
      instagram: 'Siga-nos no Instagram',
      why: {
        title: 'POR QUE ESCOLHER A VIVA?',
        reason1: {
          title: 'Instrutores Certificados IKO',
          description: 'Nossa equipe possui certificação internacional e anos de experiência',
        },
        reason2: {
          title: 'Equipamentos Premium',
          description: 'Usamos apenas equipamentos de marcas líderes, sempre bem mantidos',
        },
        reason3: {
          title: 'Localização Privilegiada',
          description: 'Operamos nos melhores spots do Ceará com condições ideais',
        },
        reason4: {
          title: 'Método Comprovado',
          description: 'Técnica de ensino progressiva que garante evolução rápida e segura',
        },
      },
    },

    // Community Section
    community: {
      title: 'NUESTRA COMUNIDAD',
      description: 'Más que una escuela, somos una familia de amantes del kitesurf. Únete a nuestra comunidad y vive experiencias inolvidables.',
    },

    // Classes Section
    classes: {
      title: 'NOSSAS AULAS',
      subtitle: 'Pacotes personalizados para todos os níveis',
      viewPackages: 'Ver Pacotes',
      learnMore: 'Saber Mais',
      packages: {
        beginner: {
          name: 'INICIANTE',
          hours: '10 horas',
          price: 'R$ 2.200',
          description: 'Pacote ideal para iniciantes',
          includes: ['10 horas de aula', 'Equipamento incluído', 'Instrutor certificado IKO', 'Material didático'],
          cta: 'Reservar',
        },
        intermediate: {
          name: 'INTERMEDIÁRIO',
          hours: '15 horas',
          price: 'R$ 3.300',
          description: 'O pacote mais popular',
          includes: ['15 horas de aula', 'Equipamento incluído', 'Instrutor certificado IKO', 'Material didático', '1 Downwind grátis'],
          cta: 'Reservar',
        },
        advanced: {
          name: 'AVANÇADO',
          hours: '20 horas',
          price: 'R$ 4.400',
          description: 'Pacote completo para dominar o kitesurf',
          includes: ['20 horas de aula', 'Equipamento incluído', 'Instrutor certificado IKO', 'Material didático', '2 Downwinds grátis'],
          cta: 'Reservar',
        },
      },
      kids: {
        title: 'AULAS PARA CRIANÇAS',
        subtitle: 'Ensine seu filho a amar o mar com segurança',
        forKidsTitle: 'PARA CRIANÇAS E ADOLESCENTES',
        forKidsDesc: 'Sem conhecimento ou experiência prévia. Nossos instrutores certificados são especializados em ensinar os mais jovens com métodos seguros e divertidos.',
        requirements: 'REQUISITOS:',
        requirement1: '40 quilos ou 99 libras de peso',
        requirement1Desc: 'Peso mínimo para segurança',
        requirement2: '9-10 anos',
        requirement2Desc: 'Idade recomendada',
        requirement3: 'Motivação, entusiasmo e energia!',
        requirement3Desc: 'Atitude positiva',
        available: 'Disponível',
        schedule: 'SEGUNDA A\nDOMINGO',
        location: 'Localização',
        locationName: 'PREA,\nCE',
        funGuaranteed: 'Diversão garantizada!',
        funGuaranteedDesc: 'Equipamentos adaptados e métodos de ensino especializados para crianças',
        whyKidsLove: 'Por que as crianças amam nossas aulas?',
        icons: {
          playful: { title: 'Método\nLúdico', description: 'Aprender brincando' },
          safety: { title: 'Segurança\nTotal', description: 'Equipamentos certificados' },
          family: { title: 'Ambiente\nFamiliar', description: 'Pais bem-vindos' },
          progress: { title: 'Progresso\nRápido', description: 'Resultados visíveis' },
        },
        features: {
          fun: { title: 'Diversão', description: 'Aprender brincando' },
          friends: { title: 'Amizades', description: 'Conhecer novos amigos' },
          adventure: { title: 'Aventura', description: 'Viver novas experiências' },
          confidence: { title: 'Confiança', description: 'Superar desafios' },
        },
        happinessGuaranteed: 'Felicidade Garantizada!',
        equipmentAdapted: 'Equipamentos adaptados para crianças com total segurança',
        personalizedAttention: 'Atenção Personalizada',
        specializedInstructors: 'Instrutores especializados em ensino infantil',
        playfulMethod: 'Método\nLúdico',
        feature1: {
          title: 'Equipamentos Especiais',
          description: 'Kites, pranchas e coletes adaptados ao tamanho e peso da criança',
        },
        feature2: {
          title: 'Instrutores Especializados',
          description: 'Profissionais com experiência em ensinar crianças com paciência e didática',
        },
        feature3: {
          title: 'Diversão Garantida',
          description: 'Método lúdico que transforma aprendizado em brincadeira',
        },
        ageInfo: 'Recomendado para crianças a partir de 8 anos',
        cta: 'Reservar Aula para Crianças',
      },
    },

    // Downwinds Section
    downwinds: {
      title: 'DOWNWINDS',
      subtitle: 'Aventuras épicas navegando pela costa',
      description: 'Experimente a emoção de navegar por quilômetros pelas praias paradisíacas do Ceará. Downwinds guiados com suporte completo.',
      routes: {
        route1: {
          name: 'Jeri - Preá',
          distance: '15km',
          duration: '2-3 horas',
          difficulty: 'Intermediário',
        },
        route2: {
          name: 'Icaraí - Cumbuco',
          distance: '25km',
          duration: '3-4 horas',
          difficulty: 'Avançado',
        },
        route3: {
          name: 'Cumbuco - Lagoinha',
          distance: '18km',
          duration: '2.5-3.5 horas',
          difficulty: 'Intermediário',
        },
      },
      features: {
        support: 'Apoio em barco',
        snack: 'Lanche e água',
        photos: 'Fotos profissionais',
        insurance: 'Seguro incluído',
      },
      cta: 'Agendar Downwind',
      ctaSubtext: 'Viva a experiência completa do kitesurf!',
    },

    // Kitetrips Section
    kitetrips: {
      title: 'KITETRIPS',
      subtitle: 'Viagens inesquecíveis para os melhores spots',
      destinations: {
        jeri: {
          name: 'Jericoacoara',
          duration: '5 dias / 4 noites',
          description: 'Ventos constantes, lagoas cristalinas e pôr do sol na duna. O paraíso dos kiters!',
          includes: 'Hospedagem, café da manhã, transporte e aulas',
          price: 'A partir de R$ 2.500',
          cta: 'Ver detalhes',
        },
        icarai: {
          name: 'Icaraí de Amontada',
          duration: '4 dias / 3 noites',
          description: 'Praia deserta, vento forte e flat water perfeito para evoluir rapidamente.',
          includes: 'Hospedagem, café da manhã e acompanhamento',
          price: 'A partir de R$ 1.800',
          cta: 'Ver detalhes',
        },
        cumbuco: {
          name: 'Cumbuco',
          duration: '3 dias / 2 noites',
          description: 'Lagoas, dunas e infraestrutura completa. Ideal para família e amigos.',
          includes: 'Hospedagem, café da manhã e passeios',
          price: 'A partir de R$ 1.300',
          cta: 'Ver detalhes',
        },
      },
    },

    // Testimonials Section
    testimonials: {
      title: 'O QUE NOSSOS ALUNOS DIZEM',
      subtitle: 'Depoimentos reais de quem viveu a experiência',
      items: [
        {
          name: 'kikwasnicka',
          location: '',
          text: 'Sensacional! Vicente é professor de kite do meu filho há 3 anos e ele ama! Não só aprendeu a velejar como a amar o esporte e pede pra voltar todos os anos. Ficamos muito felizes com o todo o atendimento desde agendamento, comunicação, professores e apoio. Agora só esperar a nossa próxima temporada!',
        },
        {
          name: 'Renato Debarbieri Neubauer',
          location: '',
          text: 'Cheguei nesta escola de kitesurf por recomendação de amigos, e foi a melhor coisa que pude fazer! Desde o primeiro momento me receberam como se eu fosse parte da família, com atenção próxima e muito autêntica. Os instrutores são super profissionais, pacientes e apaixonados pelo kite.',
        },
        {
          name: 'Familia Feliz',
          location: '',
          text: 'As melhores férias!!! Mais que escola de kite na realidade, se preocuparam com toda a viagem para Jeri e Prea. Traslados, hospedagem e dicas e dados para conhecer. A infraestrutura sobretudo em Prea para famílias é tremendamente boa. Muito recomendável ficar nas mãos de Alvaro e sua equipe.',
        },
      ],
    },

    // Contact Section
    contact: {
      title: 'ENTRE EM CONTATO',
      subtitle: 'Estamos prontos para te ajudar',
      form: {
        name: 'Nome completo',
        email: 'E-mail',
        phone: 'Telefone (WhatsApp)',
        service: 'Serviço de Interesse',
        selectService: 'Selecione um serviço',
        serviceOptions: {
          classes: 'Aulas de Kitesurf',
          kidsClasses: 'Aulas para Crianças',
          downwinds: 'Downwinds',
          kitetrips: 'Kitetrips',
          products: 'Produtos / Loja',
          other: 'Outro',
        },
        message: 'Mensagem',
        send: 'Enviar mensagem',
        sending: 'Enviando...',
        success: 'Mensagem enviada! Entraremos em contato em breve.',
      },
      whatsapp: 'Fale conosco no WhatsApp',
      whatsappCard: {
        title: 'WhatsApp',
        description: 'Entre em contato diretamente,\nrespondemos rápido!',
        cta: 'Abrir WhatsApp',
      },
      emailCard: {
        title: 'Email',
        description: 'Respondemos em 24 horas',
        cta: 'Enviar email',
      },
      locationCard: {
        title: 'Localização',
        line3: 'Praia do Preá - Brasil',
      },
      socialCard: {
        title: 'Redes Sociais',
        description: 'Siga-nos para ver nossas\naventuras diárias!',
      },
      hoursCard: {
        title: 'Horário de Atendimento',
        weekdays: 'Segunda - Sexta',
        weekend: 'Sábado - Domingo',
        holidays: 'Feriados',
        open: 'Aberto',
      },
      findUs: 'Encontre-nos',
    },

    // Footer
    footer: {
      about: 'Sobre Nós',
      aboutText: 'A Viva Kite Experience é uma escola especializada em kitesurf, oferecendo aulas, downwinds e kitetrips nos melhores destinos do Ceará.',
      quickLinks: 'Links Rápidos',
      social: 'Redes Sociais',
      copyright: '© 2026 Viva Kite Experience. Todos os direitos reservados.',
    },

    // Booking Modal
    booking: {
      title: 'Reserve Sua Aula',
      subtitle: 'Sistema de Reserva Online',
      steps: ['Pacote', 'Datas', 'Horários', 'Seus Dados', 'Confirmação'],
      selectPackage: 'Selecione seu Pacote',
      selectPackageDesc: 'Escolha o pacote que melhor se adapta ao seu nível',
      selectDates: 'Selecione suas Datas',
      selectDatesDesc: 'Selecione o primeiro e último dia do período de',
      selectTimeSlots: 'Selecione o Horário',
      selectTimeSlotsDesc: 'Este horário se aplicará a todos os dias da sua reserva',
      yourInfo: 'Seus Dados',
      yourInfoDesc: 'Informação necessária para a reserva',
      confirmation: 'Confirme sua Reserva',
      confirmationDesc: 'Revise todos os detalhes antes de confirmar',
      packageInfo: 'Informações do Pacote',
      requiredDays: 'dias necessários',
      requiredHours: 'horas de aula',
      days: 'dias',
      hours: 'horas',
      periodMust: 'O período deve ser exatamente',
      currently: 'Atualmente',
      daysSelectedCorrectly: 'dias selecionados corretamente',
      selectedDates: 'Datas selecionadas',
      selectedTimeSlot: 'Horário selecionado',
      forAllDays: 'para todos os dias',
      selectTimeSlot: 'Selecione o horário para',
      morning: 'Manhã',
      afternoon: 'Tarde',
      selectLevel: 'Selecione seu nível',
      important: 'Importante',
      importantMessage: 'Sua reserva será revisada por nossa equipe e você receberá uma confirmação por email em até 24 horas.',
      processing: 'Processando sua Reserva...',
      bookingReceived: 'Reserva Recebida!',
      bookingReceivedMessage: 'Recebemos sua solicitação de reserva. Enviaremos uma confirmação por email em breve.',
      bookingNumber: 'Número da Reserva',
      guarantee: 'Garantimos que o cronograma de',
      guaranteeMessage: 'será cumprido dentro do número de aulas contratadas no seu pacote.',
      form: {
        name: 'Nome completo',
        email: 'E-mail',
        phone: 'Telefone (WhatsApp)',
        experience: 'Nível de experiência',
        levels: {
          beginner: 'Iniciante - Primeira vez',
          intermediate: 'Intermediário - Já naveguei',
          advanced: 'Avançado - Quero aperfeiçoar',
        },
        notes: 'Observações adicionais (opcional)',
      },
      summary: {
        title: 'Resumo da Reserva',
        package: 'Pacote',
        dates: 'Datas',
        timeSlots: 'Horários',
        name: 'Nome',
        email: 'E-mail',
        phone: 'Telefone',
        experience: 'Experiência',
        notes: 'Observações',
        total: 'Total',
      },
      success: {
        title: 'Reserva Confirmada!',
        message: 'Sua reserva foi confirmada com sucesso. Enviamos um e-mail de confirmação com todos os detalhes.',
        whatsapp: 'Se tiver dúvidas, entre em contato pelo WhatsApp.',
      },
      buttons: {
        next: 'Próximo',
        back: 'Voltar',
        confirm: 'Confirmar Reserva',
        close: 'Fechar',
        backToSite: 'Voltar ao site',
      },
    },

    // Downwind Booking Modal
    downwindBooking: {
      title: 'Agendar Downwind',
      steps: ['Data', 'Horário', 'Seus Dados', 'Confirmação'],
      selectDate: 'Selecione a data do downwind',
      selectTime: 'Escolha o melhor horário',
      yourInfo: 'Seus dados',
      confirmation: 'Confirmação',
      form: {
        name: 'Nome completo',
        email: 'E-mail',
        phone: 'Telefone (WhatsApp)',
        experience: 'Nível de experiência',
        levels: {
          beginner: 'Iniciante',
          intermediate: 'Intermediário',
          advanced: 'Avançado',
        },
        participants: 'Número de participantes',
      },
      summary: {
        title: 'Resumo do Downwind',
        date: 'Data',
        time: 'Horário',
        participants: 'Participantes',
        name: 'Nome',
        email: 'E-mail',
        phone: 'Telefone',
        experience: 'Experiência',
      },
      success: {
        title: 'Downwind Agendado!',
        message: 'Seu downwind foi agendado com sucesso. Enviamos um e-mail de confirmação.',
        whatsapp: 'Entre em contato pelo WhatsApp para mais informações.',
      },
      buttons: {
        next: 'Próximo',
        back: 'Voltar',
        confirm: 'Confirmar Agendamento',
        close: 'Fechar',
      },
    },

    common: {
      loading: 'Carregando...',
      error: 'Erro',
      success: 'Sucesso',
      cancel: 'Cancelar',
      save: 'Salvar',
      edit: 'Editar',
      delete: 'Excluir',
      viewMore: 'Ver mais',
      viewLess: 'Ver menos',
    },
  },

  es: {
    // Header
    header: {
      brand: 'VIVA KITE EXPERIENCE',
      nav: {
        home: 'INICIO',
        classes: 'CLASES',
        downwinds: 'DOWNWINDS',
        kitetrips: 'KITETRIPS',
        store: 'TIENDA',
        contact: 'CONTACTO',
      },
    },

    // Hero Section
    hero: {
      title: 'APRENDE KITESURF CON LOS MEJORES',
      subtitle: 'Tu aventura de kitesurf comienza aquí',
      cta: 'Reserva tu Clase',
    },

    // Services Overview
    services: {
      title: 'NUESTROS SERVICIOS',
      classes: {
        title: 'CLASES',
        description: 'Paquetes de clases individuales o grupales con instructores certificados IKO',
        cta: 'Ver Paquetes',
      },
      downwinds: {
        title: 'DOWNWINDS',
        description: 'Experiencias guiadas de downwind para todos los niveles',
        cta: 'Saber Más',
      },
      kitetrips: {
        title: 'KITETRIPS',
        description: 'Viajes organizados a los mejores destinos de kitesurf',
        cta: 'Ver Destinos',
      },
    },

    // About Section
    about: {
      title: 'SOBRE NOSOTROS',
      paragraph1: 'Bienvenido a Viva Kite Experience, donde transformamos sueños en realidad a través del kitesurf. Con instructores certificados IKO y equipos de última generación, ofrecemos la mejor experiencia de aprendizaje para principiantes y riders experimentados.',
      subtitle: 'JUNTOS SOMOS MÁS FUERTES',
      paragraph2: 'Al contrario de lo que muchos piensan, no es necesario ser joven y atlético para practicar kitesurf. Lo importante es tener disposición y aceptar la ayuda de instructores calificados que estarán a tu lado. Para alcanzar el dominio del deporte, necesitas unas 15 horas de clase.',
      instagram: 'Síguenos en Instagram',
      why: {
        title: '¿POR QUÉ ELEGIR VIVA?',
        reason1: {
          title: 'Instructores Certificados IKO',
          description: 'Nuestro equipo posee certificación internacional y años de experiencia',
        },
        reason2: {
          title: 'Equipos Premium',
          description: 'Usamos solo equipos de marcas líderes, siempre bien mantenidos',
        },
        reason3: {
          title: 'Ubicación Privilegiada',
          description: 'Operamos en los mejores spots de Ceará con condiciones ideales',
        },
        reason4: {
          title: 'Método Comprobado',
          description: 'Técnica de enseñanza progresiva que garantiza evolución rápida y segura',
        },
      },
    },

    // Community Section
    community: {
      title: 'NUESTRA COMUNIDAD',
      description: 'Más que una escuela, somos una familia de amantes del kitesurf. Únete a nuestra comunidad y vive experiencias inolvidables.',
    },

    // Classes Section
    classes: {
      title: 'NUESTRAS CLASES',
      subtitle: 'Paquetes personalizados para todos los niveles',
      viewPackages: 'Ver Paquetes',
      learnMore: 'Saber Más',
      packages: {
        beginner: {
          name: 'PRINCIPIANTE',
          hours: '10 horas',
          price: '€ 400',
          description: 'Paquete ideal para principiantes',
          includes: ['10 horas de clase', 'Equipo incluido', 'Instructor certificado IKO', 'Material didáctico'],
          cta: 'Reservar',
        },
        intermediate: {
          name: 'INTERMEDIO',
          hours: '15 horas',
          price: '€ 600',
          description: 'El paquete más popular',
          includes: ['15 horas de clase', 'Equipo incluido', 'Instructor certificado IKO', 'Material didáctico', '1 Downwind gratis'],
          cta: 'Reservar',
        },
        advanced: {
          name: 'AVANZADO',
          hours: '20 horas',
          price: '€ 800',
          description: 'Paquete completo para dominar el kitesurf',
          includes: ['20 horas de clase', 'Equipo incluido', 'Instructor certificado IKO', 'Material didáctico', '2 Downwinds gratis'],
          cta: 'Reservar',
        },
      },
      kids: {
        title: 'LECCIONES PARA NIÑOS',
        subtitle: 'Enseña a tu hijo a amar el mar con seguridad',
        forKidsTitle: 'PARA CRIANÇAS Y ADOLESCENTES',
        forKidsDesc: 'Sin conocimiento o experiencia previa. Nuestros instructores certificados son especializados en enseñar a los más jóvenes con métodos seguros y divertidos.',
        requirements: 'REQUISITOS:',
        requirement1: '40 kilos o 99 libras de peso',
        requirement1Desc: 'Peso mínimo para seguridad',
        requirement2: '9-10 años',
        requirement2Desc: 'Edad recomendada',
        requirement3: 'Motivación, entusiasmo y energía!',
        requirement3Desc: 'Actitud positiva',
        available: 'Disponible',
        schedule: 'SEGUNDA A\nDOMINGO',
        location: 'Localización',
        locationName: 'PREA,\nCE',
        funGuaranteed: 'Diversión garantizada!',
        funGuaranteedDesc: 'Equipos adaptados y métodos de enseñanza especializados para niños',
        whyKidsLove: '¿Por qué los niños aman nuestras clases?',
        icons: {
          playful: { title: 'Método\nLúdico', description: 'Aprender jugando' },
          safety: { title: 'Seguridad\nTotal', description: 'Equipos certificados' },
          family: { title: 'Ambiente\nFamiliar', description: 'Padres bienvenidos' },
          progress: { title: 'Progreso\nRápido', description: 'Resultados visibles' },
        },
        features: {
          fun: { title: 'Diversión', description: 'Aprender jugando' },
          friends: { title: 'Amistades', description: 'Conocer nuevos amigos' },
          adventure: { title: 'Aventura', description: 'Vivir nuevas experiencias' },
          confidence: { title: 'Confianza', description: 'Superar desafíos' },
        },
        happinessGuaranteed: 'Felicidad Garantizada!',
        equipmentAdapted: 'Equipos adaptados para niños con total seguridad',
        personalizedAttention: 'Atención Personalizada',
        specializedInstructors: 'Instructores especializados en enseñanza infantil',
        playfulMethod: 'Método\nLúdico',
        feature1: {
          title: 'Equipos Especiales',
          description: 'Kites, tablas y chalecos adaptados al tamaño y peso del niño',
        },
        feature2: {
          title: 'Instructores Especializados',
          description: 'Profesionales con experiencia en enseñar a niños con paciencia y didáctica',
        },
        feature3: {
          title: 'Diversión Garantizada',
          description: 'Método lúdico que transforma el aprendizaje en juego',
        },
        ageInfo: 'Recomendado para niños a partir de 8 años',
        cta: 'Agendar Clase Infantil',
      },
    },

    // Downwinds Section
    downwinds: {
      title: 'DOWNWINDS',
      subtitle: 'Aventuras épicas navegando por la costa',
      description: 'Experimenta la emoción de navegar por kilómetros por las playas paradisíacas de Ceará. Downwinds guiados con soporte completo.',
      routes: {
        route1: {
          name: 'Jeri - Preá',
          distance: '15km',
          duration: '2-3 horas',
          difficulty: 'Intermedio',
        },
        route2: {
          name: 'Icaraí - Cumbuco',
          distance: '25km',
          duration: '3-4 horas',
          difficulty: 'Avanzado',
        },
        route3: {
          name: 'Cumbuco - Lagoinha',
          distance: '18km',
          duration: '2.5-3.5 horas',
          difficulty: 'Intermedio',
        },
      },
      features: {
        support: 'Apoyo en barco',
        snack: 'Refrigerio y agua',
        photos: 'Fotos profesionales',
        insurance: 'Seguro incluido',
      },
      cta: 'Agendar Downwind',
      ctaSubtext: '¡Vive la experiencia completa del kitesurf!',
    },

    // Kitetrips Section
    kitetrips: {
      title: 'KITETRIPS',
      subtitle: 'Viajes inolvidables a los mejores spots',
      destinations: {
        jeri: {
          name: 'Jericoacoara',
          duration: '5 días / 4 noches',
          description: 'Vientos constantes, lagunas cristalinas y puesta de sol en la duna. ¡El paraíso de los kiters!',
          includes: 'Alojamiento, desayuno, transporte y clases',
          price: 'Desde € 380',
          cta: 'Ver detalles',
        },
        icarai: {
          name: 'Icaraí de Amontada',
          duration: '4 días / 3 noches',
          description: 'Playa desierta, viento fuerte y flat water perfecto para evolucionar rápidamente.',
          includes: 'Alojamiento, desayuno y acompañamiento',
          price: 'Desde € 250',
          cta: 'Ver detalles',
        },
        cumbuco: {
          name: 'Cumbuco',
          duration: '3 días / 2 noches',
          description: 'Lagunas, dunas e infraestructura completa. Ideal para familia y amigos.',
          includes: 'Alojamiento, desayuno y paseos',
          price: 'Desde € 190',
          cta: 'Ver detalles',
        },
      },
    },

    // Testimonials Section
    testimonials: {
      title: 'LO QUE DICEN NUESTROS ALUMNOS',
      subtitle: 'Testimonios reales de quienes vivieron la experiencia',
      items: [
        {
          name: 'kikwasnicka',
          location: '',
          text: 'Sensacional! Vicente é professor de kite do meu filho há 3 anos e ele ama! Não só aprendeu a velejar como a amar o esporte e pede pra voltar todos os anos. Ficamos muito felizes com o todo o atendimento desde agendamento, comunicação, professores e apoio. Agora só esperar a nossa próxima temporada!',
        },
        {
          name: 'Renato Debarbieri Neubauer',
          location: '',
          text: 'Llegué a esta escuela de kitesurf por recomendación de amigos, ¡y fue lo mejor que pude hacer! Desde el primer momento me recibieron como si fuera parte de su familia, con una atención cercana y muy auténtica. Los instructores son súper profesionales, pacientes y apasionados por el kite.',
        },
        {
          name: 'Familia Feliz',
          location: '',
          text: 'Las mejores vacaciones!!! Mas que escuela de kite en realidad, se preocuparon por todo el viaje a Jeri y Prea. Traslados, alojamiento y tips y datos para ir a conocer. La infraestructura sobretodo en Prea para familias es tremendamente bueno. Muy recomendable quedar en manos de Alvaro y su equipo.',
        },
      ],
    },

    // Contact Section
    contact: {
      title: 'CONTACTO',
      subtitle: 'Estamos listos para ayudarte',
      form: {
        name: 'Nombre completo',
        email: 'Correo electrónico',
        phone: 'Teléfono (WhatsApp)',
        service: 'Servicio de Interés',
        selectService: 'Selecciona un servicio',
        serviceOptions: {
          classes: 'Clases de Kitesurf',
          kidsClasses: 'Clases para Niños',
          downwinds: 'Downwinds',
          kitetrips: 'Kitetrips',
          products: 'Productos / Tienda',
          other: 'Otro',
        },
        message: 'Mensaje',
        send: 'Enviar mensaje',
        sending: 'Enviando...',
        success: '¡Mensaje enviado! Nos pondremos en contacto pronto.',
      },
      whatsapp: 'Contáctanos por WhatsApp',
      whatsappCard: {
        title: 'WhatsApp',
        description: 'Contáctanos directamente,\nrespondemos rápido!',
        cta: 'Abrir WhatsApp',
      },
      emailCard: {
        title: 'Email',
        description: 'Respondemos en 24 horas',
        cta: 'Enviar email',
      },
      locationCard: {
        title: 'Ubicación',
        line3: 'Praia do Preá - Brasil',
      },
      socialCard: {
        title: 'Redes Sociales',
        description: 'Síguenos para ver nuestras\naventuras diarias!',
      },
      hoursCard: {
        title: 'Horario de Atención',
        weekdays: 'Lunes - Viernes',
        weekend: 'Sábado - Domingo',
        holidays: 'Feriados',
        open: 'Abierto',
      },
      findUs: 'Encuéntranos',
    },

    // Footer
    footer: {
      about: 'Sobre Nosotros',
      aboutText: 'Viva Kite Experience es una escuela especializada en kitesurf, ofreciendo clases, downwinds y kitetrips en los mejores destinos de Ceará.',
      quickLinks: 'Enlaces Rápidos',
      social: 'Redes Sociales',
      copyright: '© 2026 Viva Kite Experience. Todos los derechos reservados.',
    },

    // Booking Modal
    booking: {
      title: 'Reserva Tu Clase',
      subtitle: 'Sistema de Reserva Online',
      steps: ['Paquete', 'Fechas', 'Horarios', 'Tus Datos', 'Confirmación'],
      selectPackage: 'Elige tu paquete',
      selectPackageDesc: 'Elige el paquete que mejor se adapta a tu nivel',
      selectDates: 'Selecciona las fechas',
      selectDatesDesc: 'Selecciona el primer y último día del período de',
      selectTimeSlots: 'Elige los horarios',
      selectTimeSlotsDesc: 'Este horario se aplicará a todos los días de tu reserva',
      yourInfo: 'Tus datos',
      yourInfoDesc: 'Información necesaria para la reserva',
      confirmation: 'Confirma tu Reserva',
      confirmationDesc: 'Revisa todos los detalles antes de confirmar',
      packageInfo: 'Información del Paquete',
      requiredDays: 'días necesarios',
      requiredHours: 'horas de clase',
      days: 'días',
      hours: 'horas',
      periodMust: 'El período debe ser exactamente',
      currently: 'Actualmente',
      daysSelectedCorrectly: 'días seleccionados correctamente',
      selectedDates: 'Fechas seleccionadas',
      selectedTimeSlot: 'Horario seleccionado',
      forAllDays: 'para todos los días',
      selectTimeSlot: 'Selecciona el horario para',
      morning: 'Mañana',
      afternoon: 'Tarde',
      selectLevel: 'Selecciona tu nivel',
      important: 'Importante',
      importantMessage: 'Tu reserva será revisada por nuestro equipo y recibirás una confirmación por email en hasta 24 horas.',
      processing: 'Procesando tu Reserva...',
      bookingReceived: 'Reserva Recibida!',
      bookingReceivedMessage: 'Hemos recibido tu solicitud de reserva. Enviaremos una confirmación por email pronto.',
      bookingNumber: 'Número de Reserva',
      guarantee: 'Garantizamos que el cronograma de',
      guaranteeMessage: 'se cumplirá dentro del número de clases contratadas en tu paquete.',
      form: {
        name: 'Nombre completo',
        email: 'Correo electrónico',
        phone: 'Teléfono (WhatsApp)',
        experience: 'Nivel de experiencia',
        levels: {
          beginner: 'Principiante - Primera vez',
          intermediate: 'Intermedio - Ya navegué',
          advanced: 'Avanzado - Quiero perfeccionar',
        },
        notes: 'Observaciones adicionales (opcional)',
      },
      summary: {
        title: 'Resumen de la Reserva',
        package: 'Paquete',
        dates: 'Fechas',
        timeSlots: 'Horarios',
        name: 'Nombre',
        email: 'Correo',
        phone: 'Teléfono',
        experience: 'Experiencia',
        notes: 'Observaciones',
        total: 'Total',
      },
      success: {
        title: '¡Reserva Confirmada!',
        message: 'Tu reserva ha sido confirmada con éxito. Hemos enviado un correo de confirmación con todos los detalles.',
        whatsapp: 'Si tienes dudas, contáctanos por WhatsApp.',
      },
      buttons: {
        next: 'Siguiente',
        back: 'Volver',
        confirm: 'Confirmar Reserva',
        close: 'Cerrar',
        backToSite: 'Volver al sitio',
      },
    },

    // Downwind Booking Modal
    downwindBooking: {
      title: 'Agendar Downwind',
      steps: ['Fecha', 'Horario', 'Tus Datos', 'Confirmación'],
      selectDate: 'Selecciona la fecha del downwind',
      selectTime: 'Elige el mejor horario',
      yourInfo: 'Tus datos',
      confirmation: 'Confirmación',
      form: {
        name: 'Nombre completo',
        email: 'Correo electrónico',
        phone: 'Teléfono (WhatsApp)',
        experience: 'Nivel de experiencia',
        levels: {
          beginner: 'Principiante',
          intermediate: 'Intermedio',
          advanced: 'Avanzado',
        },
        participants: 'Número de participantes',
      },
      summary: {
        title: 'Resumen del Downwind',
        date: 'Fecha',
        time: 'Horario',
        participants: 'Participantes',
        name: 'Nombre',
        email: 'Correo',
        phone: 'Teléfono',
        experience: 'Experiencia',
      },
      success: {
        title: '¡Downwind Agendado!',
        message: 'Tu downwind ha sido agendado con éxito. Hemos enviado un correo de confirmación.',
        whatsapp: 'Contáctanos por WhatsApp para más información.',
      },
      buttons: {
        next: 'Siguiente',
        back: 'Volver',
        confirm: 'Confirmar Agendamiento',
        close: 'Cerrar',
      },
    },

    common: {
      loading: 'Cargando...',
      error: 'Error',
      success: 'Éxito',
      cancel: 'Cancelar',
      save: 'Guardar',
      edit: 'Editar',
      delete: 'Eliminar',
      viewMore: 'Ver más',
      viewLess: 'Ver menos',
    },
  },

  en: {
    // Header
    header: {
      brand: 'VIVA KITE EXPERIENCE',
      nav: {
        home: 'HOME',
        classes: 'CLASSES',
        downwinds: 'DOWNWINDS',
        kitetrips: 'KITETRIPS',
        store: 'STORE',
        contact: 'CONTACT',
      },
    },

    // Hero Section
    hero: {
      title: 'LEARN KITESURFING WITH THE BEST',
      subtitle: 'Your kitesurfing adventure begins here',
      cta: 'Book your Class',
    },

    // Services Overview
    services: {
      title: 'OUR SERVICES',
      classes: {
        title: 'CLASSES',
        description: 'Individual or group class packages with IKO certified instructors',
        cta: 'View Packages',
      },
      downwinds: {
        title: 'DOWNWINDS',
        description: 'Guided downwind experiences for all levels',
        cta: 'Learn More',
      },
      kitetrips: {
        title: 'KITETRIPS',
        description: 'Organized trips to the best kitesurfing destinations',
        cta: 'View Destinations',
      },
    },

    // About Section
    about: {
      title: 'ABOUT US',
      paragraph1: 'Welcome to Viva Kite Experience, where we transform dreams into reality through kitesurfing. With IKO certified instructors and state-of-the-art equipment, we offer the best learning experience for beginners and experienced riders.',
      subtitle: 'TOGETHER WE ARE STRONGER',
      paragraph2: 'Contrary to what many think, you don\'t need to be young and athletic to practice kitesurfing. What matters is having willingness and accepting the help of qualified instructors who will be by your side. To master the sport, you need about 15 hours of lessons.',
      instagram: 'Follow us on Instagram',
      why: {
        title: 'WHY CHOOSE VIVA?',
        reason1: {
          title: 'IKO Certified Instructors',
          description: 'Our team has international certification and years of experience',
        },
        reason2: {
          title: 'Premium Equipment',
          description: 'We use only equipment from leading brands, always well maintained',
        },
        reason3: {
          title: 'Privileged Location',
          description: 'We operate at the best spots in Ceará with ideal conditions',
        },
        reason4: {
          title: 'Proven Method',
          description: 'Progressive teaching technique that ensures fast and safe evolution',
        },
      },
    },

    // Community Section
    community: {
      title: 'OUR COMMUNITY',
      description: 'More than a school, we are a family of kitesurf lovers. Join our community and live unforgettable experiences.',
    },

    // Classes Section
    classes: {
      title: 'OUR CLASSES',
      subtitle: 'Customized packages for all levels',
      viewPackages: 'View Packages',
      learnMore: 'Learn More',
      packages: {
        beginner: {
          name: 'BEGINNER',
          hours: '10 hours',
          price: '$ 250',
          description: 'Ideal package for beginners',
          includes: ['10 hours of class', 'Equipment included', 'IKO certified instructor', 'Educational materials'],
          cta: 'Book now',
        },
        intermediate: {
          name: 'INTERMEDIATE',
          hours: '15 hours',
          price: '$ 375',
          description: 'The most popular package',
          includes: ['15 hours of class', 'Equipment included', 'IKO certified instructor', 'Educational materials', '1 Free downwind'],
          cta: 'Book now',
        },
        advanced: {
          name: 'ADVANCED',
          hours: '20 hours',
          price: '$ 500',
          description: 'Complete package to master kitesurfing',
          includes: ['20 hours of class', 'Equipment included', 'IKO certified instructor', 'Educational materials', '2 Free downwinds'],
          cta: 'Book now',
        },
      },
      kids: {
        title: 'KIDS LESSONS',
        subtitle: 'Teach your child to love the sea safely',
        forKidsTitle: 'FOR KIDS AND TEENS',
        forKidsDesc: 'No prior knowledge or experience. Our certified instructors are specialized in teaching the youngest with safe and fun methods.',
        requirements: 'REQUIREMENTS:',
        requirement1: '40 kg or 99 lbs weight',
        requirement1Desc: 'Minimum weight for safety',
        requirement2: '9-10 years',
        requirement2Desc: 'Recommended age',
        requirement3: 'Motivation, enthusiasm and energy!',
        requirement3Desc: 'Positive attitude',
        available: 'Available',
        schedule: 'MONDAY TO\nSUNDAY',
        location: 'Location',
        locationName: 'PREA,\nCE',
        funGuaranteed: 'Fun Guaranteed!',
        funGuaranteedDesc: 'Adapted equipment and specialized teaching methods for kids',
        whyKidsLove: 'Why kids love our classes?',
        icons: {
          playful: { title: 'Playful\nMethod', description: 'Learning through play' },
          safety: { title: 'Total\nSafety', description: 'Certified equipment' },
          family: { title: 'Family\nEnvironment', description: 'Parents welcome' },
          progress: { title: 'Fast\nProgress', description: 'Visible results' },
        },
        features: {
          fun: { title: 'Fun', description: 'Learning through play' },
          friends: { title: 'Friends', description: 'Meet new friends' },
          adventure: { title: 'Adventure', description: 'Live new experiences' },
          confidence: { title: 'Confidence', description: 'Overcome challenges' },
        },
        happinessGuaranteed: 'Happiness Guaranteed!',
        equipmentAdapted: 'Adapted equipment for kids with total safety',
        personalizedAttention: 'Personalized Attention',
        specializedInstructors: 'Instructors specialized in children\'s teaching',
        playfulMethod: 'Playful\nMethod',
        feature1: {
          title: 'Special Equipment',
          description: 'Kites, boards and vests adapted to the child\'s size and weight',
        },
        feature2: {
          title: 'Specialized Instructors',
          description: 'Professionals with experience teaching children with patience and didactics',
        },
        feature3: {
          title: 'Fun Guaranteed',
          description: 'Playful method that transforms learning into play',
        },
        ageInfo: 'Recommended for children from 8 years old',
        cta: 'Schedule Kids Class',
      },
    },

    // Downwinds Section
    downwinds: {
      title: 'DOWNWINDS',
      subtitle: 'Epic adventures sailing along the coast',
      description: 'Experience the thrill of sailing for miles along the paradisiacal beaches of Ceará. Guided downwinds with full support.',
      routes: {
        route1: {
          name: 'Jeri - Preá',
          distance: '15km',
          duration: '2-3 hours',
          difficulty: 'Intermediate',
        },
        route2: {
          name: 'Icaraí - Cumbuco',
          distance: '25km',
          duration: '3-4 hours',
          difficulty: 'Advanced',
        },
        route3: {
          name: 'Cumbuco - Lagoinha',
          distance: '18km',
          duration: '2.5-3.5 hours',
          difficulty: 'Intermediate',
        },
      },
      features: {
        support: 'Boat support',
        snack: 'Snacks and water',
        photos: 'Professional photos',
        insurance: 'Insurance included',
      },
      cta: 'Schedule Downwind',
      ctaSubtext: 'Live the complete kitesurfing experience!',
    },

    // Kitetrips Section
    kitetrips: {
      title: 'KITETRIPS',
      subtitle: 'Unforgettable trips to the best spots',
      destinations: {
        jeri: {
          name: 'Jericoacoara',
          duration: '5 days / 4 nights',
          description: 'Constant winds, crystal-clear lagoons and sunset on the dune. The paradise of kiters!',
          includes: 'Accommodation, breakfast, transport and classes',
          price: 'From $ 380',
          cta: 'View details',
        },
        icarai: {
          name: 'Icaraí de Amontada',
          duration: '4 days / 3 nights',
          description: 'Deserted beach, strong wind and perfect flat water to evolve quickly.',
          includes: 'Accommodation, breakfast and monitoring',
          price: 'From $ 250',
          cta: 'View details',
        },
        cumbuco: {
          name: 'Cumbuco',
          duration: '3 days / 2 nights',
          description: 'Lagoons, dunes and complete infrastructure. Ideal for family and friends.',
          includes: 'Accommodation, breakfast and tours',
          price: 'From $ 190',
          cta: 'View details',
        },
      },
    },

    // Testimonials Section
    testimonials: {
      title: 'WHAT OUR STUDENTS SAY',
      subtitle: 'Real testimonials from those who lived the experience',
      items: [
        {
          name: 'kikwasnicka',
          location: '',
          text: 'Sensacional! Vicente é professor de kite do meu filho há 3 anos e ele ama! Não só aprendeu a velejar como a amar o esporte e pede pra voltar todos os anos. Ficamos muito felizes com o todo o atendimento desde agendamento, comunicação, professores e apoio. Agora só esperar a nossa próxima temporada!',
        },
        {
          name: 'Renato Debarbieri Neubauer',
          location: '',
          text: 'I came to this kitesurfing school on a friend\'s recommendation, and it was the best thing I could have done! From the first moment they welcomed me as if I were part of their family, with close and very authentic attention. The instructors are super professional, patient and passionate about kiting.',
        },
        {
          name: 'Familia Feliz',
          location: '',
          text: 'The best vacation!!! More than just a kite school really, they took care of the whole trip to Jeri and Prea. Transfers, accommodation and tips and information to get to know the area. The infrastructure especially in Prea for families is tremendously good. Highly recommendable to be in Alvaro and his team\'s hands.',
        },
      ],
    },

    // Contact Section
    contact: {
      title: 'GET IN TOUCH',
      subtitle: 'We are ready to help you',
      form: {
        name: 'Full name',
        email: 'Email',
        phone: 'Phone (WhatsApp)',
        service: 'Service of Interest',
        selectService: 'Select a service',
        serviceOptions: {
          classes: 'Kitesurfing Classes',
          kidsClasses: 'Kids Classes',
          downwinds: 'Downwinds',
          kitetrips: 'Kitetrips',
          products: 'Products / Store',
          other: 'Other',
        },
        message: 'Message',
        send: 'Send message',
        sending: 'Sending...',
        success: 'Message sent! We will get in touch soon.',
      },
      whatsapp: 'Contact us on WhatsApp',
      whatsappCard: {
        title: 'WhatsApp',
        description: 'Contact us directly,\nwe respond fast!',
        cta: 'Open WhatsApp',
      },
      emailCard: {
        title: 'Email',
        description: 'We respond within 24 hours',
        cta: 'Send email',
      },
      locationCard: {
        title: 'Location',
        line3: 'Praia do Preá - Brazil',
      },
      socialCard: {
        title: 'Social Media',
        description: 'Follow us to see our\ndaily adventures!',
      },
      hoursCard: {
        title: 'Operating Hours',
        weekdays: 'Monday - Friday',
        weekend: 'Saturday - Sunday',
        holidays: 'Holidays',
        open: 'Open',
      },
      findUs: 'Find Us',
    },

    // Footer
    footer: {
      about: 'About Us',
      aboutText: 'Viva Kite Experience is a school specialized in kitesurfing, offering classes, downwinds and kitetrips in the best destinations of Ceará.',
      quickLinks: 'Quick Links',
      social: 'Social Media',
      copyright: '© 2026 Viva Kite Experience. All rights reserved.',
    },

    // Booking Modal
    booking: {
      title: 'Book Your Class',
      subtitle: 'Online Booking System',
      steps: ['Package', 'Dates', 'Times', 'Your Info', 'Confirmation'],
      selectPackage: 'Choose your package',
      selectPackageDesc: 'Choose the package that best fits your level',
      selectDates: 'Select the dates',
      selectDatesDesc: 'Select the first and last day of the period of',
      selectTimeSlots: 'Choose the times',
      selectTimeSlotsDesc: 'This time will apply to all days of your booking',
      yourInfo: 'Your info',
      yourInfoDesc: 'Information necessary for the booking',
      confirmation: 'Confirm your Booking',
      confirmationDesc: 'Review all details before confirming',
      packageInfo: 'Package Information',
      requiredDays: 'days required',
      requiredHours: 'hours of class',
      days: 'days',
      hours: 'hours',
      periodMust: 'The period must be exactly',
      currently: 'Currently',
      daysSelectedCorrectly: 'days selected correctly',
      selectedDates: 'Selected dates',
      selectedTimeSlot: 'Selected time',
      forAllDays: 'for all days',
      selectTimeSlot: 'Select time for',
      morning: 'Morning',
      afternoon: 'Afternoon',
      selectLevel: 'Select your level',
      important: 'Important',
      importantMessage: 'Your booking will be reviewed by our team and you will receive a confirmation email within 24 hours.',
      processing: 'Processing your Booking...',
      bookingReceived: 'Booking Received!',
      bookingReceivedMessage: 'We have received your booking request. We will send a confirmation email soon.',
      bookingNumber: 'Booking Number',
      guarantee: 'We guarantee that the schedule of',
      guaranteeMessage: 'will be fulfilled within the number of classes contracted in your package.',
      form: {
        name: 'Full name',
        email: 'Email',
        phone: 'Phone (WhatsApp)',
        experience: 'Experience level',
        levels: {
          beginner: 'Beginner - First time',
          intermediate: 'Intermediate - Already sailed',
          advanced: 'Advanced - Want to improve',
        },
        notes: 'Additional notes (optional)',
      },
      summary: {
        title: 'Booking Summary',
        package: 'Package',
        dates: 'Dates',
        timeSlots: 'Times',
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        experience: 'Experience',
        notes: 'Notes',
        total: 'Total',
      },
      success: {
        title: 'Booking Confirmed!',
        message: 'Your booking has been successfully confirmed. We have sent a confirmation email with all the details.',
        whatsapp: 'If you have any questions, contact us on WhatsApp.',
      },
      buttons: {
        next: 'Next',
        back: 'Back',
        confirm: 'Confirm Booking',
        close: 'Close',
        backToSite: 'Back to website',
      },
    },

    // Downwind Booking Modal
    downwindBooking: {
      title: 'Schedule Downwind',
      steps: ['Date', 'Time', 'Your Info', 'Confirmation'],
      selectDate: 'Select downwind date',
      selectTime: 'Choose the best time',
      yourInfo: 'Your info',
      confirmation: 'Confirmation',
      form: {
        name: 'Full name',
        email: 'Email',
        phone: 'Phone (WhatsApp)',
        experience: 'Experience level',
        levels: {
          beginner: 'Beginner',
          intermediate: 'Intermediate',
          advanced: 'Advanced',
        },
        participants: 'Number of participants',
      },
      summary: {
        title: 'Downwind Summary',
        date: 'Date',
        time: 'Time',
        participants: 'Participants',
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        experience: 'Experience',
      },
      success: {
        title: 'Downwind Scheduled!',
        message: 'Your downwind has been successfully scheduled. We have sent a confirmation email.',
        whatsapp: 'Contact us on WhatsApp for more information.',
      },
      buttons: {
        next: 'Next',
        back: 'Back',
        confirm: 'Confirm Schedule',
        close: 'Close',
      },
    },

    common: {
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      cancel: 'Cancel',
      save: 'Save',
      edit: 'Edit',
      delete: 'Delete',
      viewMore: 'View more',
      viewLess: 'View less',
    },
  },
};

export function getTranslation(lang: Language) {
  return translations[lang];
}