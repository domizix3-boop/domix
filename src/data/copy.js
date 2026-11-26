// Dicionário completo PT / ES. Toda a página lê daqui.
// Portfólio: troque `name` e `url` de cada projeto quando tiver os sites reais.

export const copy = {
  pt: {
    meta: {
      htmlLang: 'pt-BR',
      title: 'Domix — Sites que trazem cliente pelo WhatsApp',
      description:
        'Landing page feita pro seu negócio: abre rápido no celular, leva o cliente direto pro WhatsApp e fica pronta em poucos dias. A partir de R$ 850.',
    },
    a11y: {
      skip: 'Pular para o conteúdo',
      home: 'Domix, voltar ao topo',
      language: 'Idioma',
      mainNav: 'Navegação principal',
      newTab: '(abre em nova aba)',
      placeholder: 'Espaço para imagem ou vídeo do projeto',
      placeholderText: '[Imagem/Vídeo]',
    },
    marquee: 'Sites que vendem',
    whatsappMessage: 'Oi! Vi o site da Domix e quero saber quanto fica um site pro meu negócio.',
    nav: {
      links: [
        { href: '#por-que', label: 'Por que' },
        { href: '#portfolio', label: 'Exemplos' },
        { href: '#processo', label: 'Processo' },
        { href: '#precos', label: 'Preço' },
        { href: '#faq', label: 'Dúvidas' },
      ],
      cta: 'Fale comigo',
    },
    hero: {
      eyebrow: 'Landing pages sob medida',
      titleStart: 'Quem te procura no Google precisa ',
      titleHighlight: 'te achar',
      titleEnd: '.',
      subtitle:
        'Uma página feita pro seu negócio, pensada pro celular e com o WhatsApp a um toque. Você vê o site funcionando antes de pagar o restante.',
      ctaPrimary: 'Começar pelo WhatsApp 💬',
      ctaSecondary: 'Ver sites de exemplo',
      badges: ['Feito pro celular', 'Abre rápido', 'WhatsApp a um toque'],
    },
    problem: {
      title: 'Sem site, quem te procura acha outro.',
      subtitle:
        'Seu cliente pesquisa antes de comprar. Se não te encontra, ele não espera: vai pro próximo da lista.',
      cards: [
        'Posto todo dia no Instagram, ganho curtida… mas quase ninguém me chama pra perguntar preço.',
        'Quando alguém pede meu site, mando o link do Instagram e fico meio sem graça.',
        'Pesquiso o meu serviço no Google e só aparece concorrente.',
      ],
    },
    benefits: {
      title: 'O que muda com o site',
      items: [
        {
          title: 'Feito pro seu negócio',
          text: 'Nada de modelo pronto com seu logo colado. Texto, cores e fotos falam com o seu cliente.',
        },
        {
          title: 'Pensado pro celular',
          text: 'É pelo celular que seu cliente vai te achar. Lá o site abre rápido e se lê sem dar zoom.',
        },
        {
          title: 'WhatsApp a um toque',
          text: 'Gostou, tocou, conversou. Sem formulário pra preencher e sem cliente desistindo no meio.',
        },
        {
          title: 'No ar em poucos dias',
          text: 'Uso IA pra acelerar o trabalho braçal. O design e as decisões continuam comigo.',
        },
      ],
    },
    portfolio: {
      title: 'Sites de exemplo',
      subtitle: 'Modelos que criei pra mostrar o resultado. Abra um e navegue como se fosse cliente.',
      projectLabel: 'Modelo',
      link: 'Abrir site',
      shotAlt: 'Tela inicial do site',
      items: [
        { name: 'Essenza Estética DEMO', url: 'https://essenzaestetica-three.vercel.app/', image: '/portfolio/essenza.webp' },
        { name: "L'Essense Skin DEMO", url: 'https://l-essense-skin-clinic.vercel.app', image: '/portfolio/lessense.webp' },
        { name: 'Raiane Psicóloga DEMO', url: 'https://raianepsicologa.vercel.app', image: '/portfolio/raiane.webp' },
      ],
    },
    process: {
      title: 'Do primeiro oi ao site no ar',
      steps: [
        {
          title: 'Conversa no WhatsApp',
          text: 'Você me conta o que vende, pra quem, e o que mais te perguntam. Sem reunião longa.',
        },
        {
          title: 'Primeira versão',
          text: 'Em poucos dias você abre o link e vê seu site funcionando. Não é rascunho.',
        },
        { title: 'Ajustes', text: 'Você aponta o que mudar. Eu ajusto até você aprovar.' },
        { title: 'No ar', text: 'Publico, ligo o WhatsApp e te entrego tudo pronto pra divulgar.' },
      ],
    },
    pricing: {
      eyebrow: 'Quanto custa',
      price: 'A partir de R$ 850',
      note: 'O valor final depende do tamanho do projeto. Como eu mesmo faço cada site, pego poucos projetos por vez.',
      items: [
        'Design feito do zero pro seu negócio',
        'Site rápido e pensado pro celular',
        'Botão de WhatsApp já configurado',
        'Ajustes até você aprovar; o restante só se paga depois',
      ],
      cta: 'Reservar meu horário 📅',
    },
    faq: {
      title: 'Dúvidas que sempre aparecem',
      items: [
        {
          q: 'Quanto tempo leva pra ficar pronto?',
          a: 'Na maioria dos casos, poucos dias depois da nossa conversa. Se o projeto for maior, te passo o prazo antes de começar.',
        },
        {
          q: 'Preciso pagar hospedagem e domínio à parte?',
          a: 'O domínio (seu endereço .com.br) é pago à parte, direto no registro, e costuma custar pouco por ano. A hospedagem eu configuro pra você.',
        },
        {
          q: 'Depois de pronto, você faz manutenção?',
          a: 'Os ajustes combinados já estão inclusos. Se depois você quiser mudanças com frequência, a gente combina um valor à parte.',
        },
        {
          q: 'Você atende clientes fora do Brasil?',
          a: 'Sim. Todo o atendimento é remoto, pelo WhatsApp, então a distância não muda nada no processo.',
        },
        {
          q: 'Como funciona o pagamento?',
          a: 'Um sinal pra começar e o restante na entrega, depois que você aprovar. A forma de pagamento a gente acerta na conversa.',
        },
      ],
    },
    finalCta: {
      title: 'Seu próximo cliente já está pesquisando. Ele vai te achar?',
      cta: 'Chamar no WhatsApp 💬',
    },
    footer: {
      rights: '© 2026 Domix. Todos os direitos reservados.',
    },
  },

  es: {
    meta: {
      htmlLang: 'es',
      title: 'Domix — Webs que traen clientes por WhatsApp',
      description:
        'Una landing page hecha para tu negocio: carga rápido en el móvil, lleva al cliente directo a WhatsApp y está lista en pocos días. Desde 250 €.',
    },
    a11y: {
      skip: 'Saltar al contenido',
      home: 'Domix, volver al inicio',
      language: 'Idioma',
      mainNav: 'Navegación principal',
      newTab: '(se abre en una pestaña nueva)',
      placeholder: 'Espacio para imagen o vídeo del proyecto',
      placeholderText: '[Imagen/Video]',
    },
    marquee: 'Webs que venden',
    whatsappMessage: '¡Hola! He visto la web de Domix y quiero saber cuánto costaría una web para mi negocio.',
    nav: {
      links: [
        { href: '#por-que', label: 'Por qué' },
        { href: '#portfolio', label: 'Ejemplos' },
        { href: '#processo', label: 'Proceso' },
        { href: '#precos', label: 'Precio' },
        { href: '#faq', label: 'Dudas' },
      ],
      cta: 'Hablemos',
    },
    hero: {
      eyebrow: 'Landing pages a medida',
      titleStart: 'Quien te busca en Google tiene que ',
      titleHighlight: 'encontrarte',
      titleEnd: '.',
      subtitle:
        'Una página hecha para tu negocio, pensada para el móvil y con WhatsApp a un toque. Ves tu web funcionando antes de pagar el resto.',
      ctaPrimary: 'Empezar por WhatsApp 💬',
      ctaSecondary: 'Ver webs de ejemplo',
      badges: ['Pensada para el móvil', 'Carga rápida', 'WhatsApp a un toque'],
    },
    problem: {
      title: 'Sin web, quien te busca encuentra a otro.',
      subtitle:
        'Tu cliente busca antes de comprar. Si no te encuentra, no espera: pasa al siguiente de la lista.',
      cards: [
        'Publico en Instagram cada día, llegan likes… pero casi nadie me escribe para pedir precio.',
        'Cuando alguien me pide la web, le paso el Instagram y me da un poco de apuro.',
        'Busco mi servicio en Google y solo sale la competencia.',
      ],
    },
    benefits: {
      title: 'Lo que cambia con la web',
      items: [
        {
          title: 'Hecha para tu negocio',
          text: 'Nada de plantilla con tu logo pegado. Textos, colores y fotos le hablan a tu cliente.',
        },
        {
          title: 'Pensada para el móvil',
          text: 'Tu cliente te va a encontrar desde el móvil. Ahí la web carga rápido y se lee sin hacer zoom.',
        },
        {
          title: 'WhatsApp a un toque',
          text: 'Le gusta, toca y te escribe. Sin formularios que rellenar y sin clientes que se van a mitad.',
        },
        {
          title: 'Lista en pocos días',
          text: 'Uso IA para acelerar el trabajo mecánico. El diseño y las decisiones siguen siendo cosa mía.',
        },
      ],
    },
    portfolio: {
      title: 'Webs de ejemplo',
      subtitle: 'Modelos que he creado para enseñarte el resultado. Abre uno y navega como si fueras cliente.',
      projectLabel: 'Modelo',
      link: 'Abrir web',
      shotAlt: 'Pantalla de inicio de la web',
      items: [
        { name: 'Essenza Estética DEMO', url: 'https://essenzaestetica-three.vercel.app/', image: '/portfolio/essenza.webp' },
        { name: "L'Essense Skin DEMO", url: 'https://l-essense-skin-clinic.vercel.app', image: '/portfolio/lessense.webp' },
        { name: 'Raiane Psicóloga DEMO', url: 'https://raianepsicologa.vercel.app', image: '/portfolio/raiane.webp' },
      ],
    },
    process: {
      title: 'Del primer hola a tu web online',
      steps: [
        {
          title: 'Charla por WhatsApp',
          text: 'Me cuentas qué vendes, a quién y qué es lo que más te preguntan. Sin reuniones eternas.',
        },
        {
          title: 'Primera versión',
          text: 'En pocos días abres el enlace y ves tu web funcionando. No es un borrador.',
        },
        { title: 'Ajustes', text: 'Me dices qué cambiar. Lo ajusto hasta que le des el visto bueno.' },
        { title: 'Online', text: 'La publico, conecto el WhatsApp y te la entrego lista para compartir.' },
      ],
    },
    pricing: {
      eyebrow: 'Cuánto cuesta',
      price: 'Desde 250 €',
      note: 'El precio final depende del tamaño del proyecto. Como hago cada web yo mismo, acepto pocos proyectos a la vez.',
      items: [
        'Diseño desde cero para tu negocio',
        'Web rápida y pensada para el móvil',
        'Botón de WhatsApp ya configurado',
        'Ajustes hasta tu visto bueno; el resto se paga después',
      ],
      cta: 'Reservar mi hueco 📅',
    },
    faq: {
      title: 'Dudas que siempre salen',
      items: [
        {
          q: '¿Cuánto tarda en estar lista?',
          a: 'En la mayoría de los casos, pocos días después de nuestra charla. Si el proyecto es más grande, te doy el plazo antes de empezar.',
        },
        {
          q: '¿El hosting y el dominio se pagan aparte?',
          a: 'El dominio (tu dirección .es o .com) se paga aparte, directamente en el registro, y suele costar poco al año. El hosting lo configuro yo.',
        },
        {
          q: '¿Haces mantenimiento después de la entrega?',
          a: 'Los ajustes acordados ya están incluidos. Si luego quieres cambios a menudo, acordamos un precio aparte.',
        },
        {
          q: '¿Trabajas a distancia?',
          a: 'Sí. Todo se hace en remoto, por WhatsApp, así que la distancia no cambia nada en el proceso.',
        },
        {
          q: '¿Cómo es el pago?',
          a: 'Una señal para empezar y el resto en la entrega, cuando hayas dado el visto bueno. La forma de pago la cerramos en la charla.',
        },
      ],
    },
    finalCta: {
      title: 'Tu próximo cliente ya está buscando. ¿Te va a encontrar?',
      cta: 'Escríbeme por WhatsApp 💬',
    },
    footer: {
      rights: '© 2026 Domix. Todos los derechos reservados.',
    },
  },
};
