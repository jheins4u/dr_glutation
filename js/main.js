document.addEventListener('DOMContentLoaded', () => {
  // Menú móvil
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  menuToggle?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  // Modal de bienvenida + Consentimiento de Cookies y Datos (localStorage)
  const introModal = document.getElementById('introModal');
  const consentCheck = document.getElementById('consentCheck');
  const enterSiteBtn = document.getElementById('enterSite');
  const closeModalBtn = document.getElementById('closeModal');
  const consentMsg = document.getElementById('consentMsg');
  const CONSENT_KEY = 'drGlutation_consent_accepted';

  const closeIntro = () => {
    introModal?.classList.add('hidden');
    introModal?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  };

  // Si ya aceptó previamente en este navegador, oculta el modal automáticamente
  if (localStorage.getItem(CONSENT_KEY) === 'true') {
    closeIntro();
  }

  // Habilita/deshabilita el botón "Ingresar al sitio" según el checkbox
  consentCheck?.addEventListener('change', () => {
    const accepted = consentCheck.checked;
    if (enterSiteBtn) enterSiteBtn.disabled = !accepted;
    if (accepted) consentMsg?.classList.remove('show');
  });

  enterSiteBtn?.addEventListener('click', () => {
    if (consentCheck && !consentCheck.checked) {
      consentMsg?.classList.add('show');
      return;
    }
    try { localStorage.setItem(CONSENT_KEY, 'true'); } catch (e) {}
    closeIntro();
  });

  closeModalBtn?.addEventListener('click', () => {
    if (consentCheck && !consentCheck.checked) {
      consentMsg?.classList.add('show');
      return;
    }
    try { localStorage.setItem(CONSENT_KEY, 'true'); } catch (e) {}
    closeIntro();
  });

  // Copiar ID de distribuidor
  const copyId = document.getElementById('copyId');
  const memberId = document.getElementById('memberId');
  copyId?.addEventListener('click', async () => {
    const text = memberId.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      const prev = copyId.textContent;
      copyId.textContent = 'ID copiado ✓';
      setTimeout(() => copyId.textContent = prev, 1800);
    } catch (e) {
      alert('Copia manualmente el ID: ' + text);
    }
  });

  // Animación Reveal en Scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Carrusel Bloque 1
  const track = document.getElementById('carouselTrack');
  const dots = [...document.querySelectorAll('#carouselDots button')];
  let slideIndex = 0;
  const total = dots.length;

  function renderSlides() {
    if (!track || !total) return;
    track.style.transform = 'translateX(-' + (slideIndex * 100) + '%)';
    dots.forEach((d, i) => d.classList.toggle('active', i === slideIndex));
  }
  document.getElementById('prevSlide')?.addEventListener('click', () => {
    slideIndex = (slideIndex - 1 + total) % total;
    renderSlides();
  });
  document.getElementById('nextSlide')?.addEventListener('click', () => {
    slideIndex = (slideIndex + 1) % total;
    renderSlides();
  });
  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    slideIndex = i;
    renderSlides();
  }));
  if (total) setInterval(() => {
    slideIndex = (slideIndex + 1) % total;
    renderSlides();
  }, 5000);

  // Hero Slider Principal
  const heroTrack = document.getElementById('heroSliderTrack');
  const heroDots = [...document.querySelectorAll('#heroSliderDots button')];
  let heroIndex = 0;

  function renderHero() {
    if (!heroTrack || !heroDots.length) return;
    heroTrack.style.transform = 'translateX(-' + (heroIndex * 100) + '%)';
    heroDots.forEach((d, i) => d.classList.toggle('active', i === heroIndex));
  }
  heroDots.forEach((dot, i) => dot.addEventListener('click', () => {
    heroIndex = i;
    renderHero();
  }));
  if (heroTrack && heroDots.length) {
    setInterval(() => {
      heroIndex = (heroIndex + 1) % heroDots.length;
      renderHero();
    }, 4600);
  }

  // Modal de Descargo de Responsabilidad
  const disclaimerModal = document.getElementById('disclaimerModal');
  function openDisclaimer() {
    disclaimerModal?.classList.remove('hidden');
    disclaimerModal?.setAttribute('aria-hidden', 'false');
  }
  function closeDisclaimer() {
    disclaimerModal?.classList.add('hidden');
    disclaimerModal?.setAttribute('aria-hidden', 'true');
  }
  document.querySelectorAll('.open-disclaimer').forEach(btn => btn.addEventListener('click', openDisclaimer));
  document.getElementById('closeDisclaimer')?.addEventListener('click', closeDisclaimer);
  document.getElementById('cancelDisclaimer')?.addEventListener('click', closeDisclaimer);
  document.getElementById('acceptDisclaimer')?.addEventListener('click', () => {
    closeDisclaimer();
    document.getElementById('testimonios')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  document.querySelector('#disclaimerModal .disclaimer-backdrop')?.addEventListener('click', closeDisclaimer);

  // =========================================================================
  // ASISTENTE IA ESPECIALIZADO (Base de conocimiento ampliada - 26 intenciones)
  // =========================================================================
  const demoChatLog = document.getElementById('demoChatLog');
  const demoChatForm = document.getElementById('demoChatForm');
  const demoChatInput = document.getElementById('demoChatInput');

  const KNOWLEDGE_BASE = [
    // 1. Saludos y bienvenida
    {
      keywords: ['hola', 'buenos dias', 'buenas tardes', 'buenas noches', 'saludos', 'quien eres', 'que tal', 'hey'],
      weight: 1,
      answer: '¡Hola! Soy el asistente virtual de Dr. Glutatión & MOM Cisteína. Puedo orientarte sobre cómo elevar tus niveles de glutatión, los beneficios de Immunocal (Regular, Platinum y Booster), protocolos de consumo, respaldo científico (PubMed, PDR, CPS), contraindicaciones y cómo comprar con el ID 1472439 (25% de descuento). ¿Qué te gustaría saber?'
    },
    // 2. Despedidas y agradecimientos
    {
      keywords: ['gracias', 'muchas gracias', 'adios', 'chao', 'hasta luego', 'perfecto', 'excelente', 'genial', 'muy amable'],
      weight: 1,
      answer: '¡Con mucho gusto! Estoy aquí siempre que necesites orientación sobre glutatión e Immunocal. Recuerda que para pedidos o asesoría personalizada puedes usar el ID 1472439 en immunotec.com o escribir directo al WhatsApp de Alberto Hoyos (+57 314 580 7239).'
    },
    // 3. Qué es el glutatión y función IDEA
    {
      keywords: ['glutation', 'molecula maestra', 'antioxidante', 'radicales libres', 'estres oxidativo', 'para que sirve', 'idea'],
      weight: 3,
      answer: 'El glutatión es la "molécula maestra" antioxidante que producen tus propias células. Cumple 4 funciones vitales (IDEA):\n• Inmunológico: fortalece tu sistema de defensas.\n• Desintoxicante: limpia toxinas y metales pesados (especialmente en el hígado).\n• Energía celular: protege las mitocondrias aumentando la producción de ATP (12–15% más energía).\n• Antioxidante: neutraliza radicales libres y frena el estrés oxidativo.'
    },
    // 4. Por qué no tomar glutatión en cápsulas/pastillas
    {
      keywords: ['capsula', 'capsulas', 'pastilla', 'pastillas', 'oral', 'inyectado', 'directo', 'otros suplementos', 'absorcion', 'porque no tomar glutation'],
      weight: 4,
      answer: 'El glutatión es una molécula endógena que se fabrica dentro de cada célula. Si lo tomas en cápsulas o pastillas convencionales, los ácidos gástricos lo destruyen en gran medida antes de llegar a la célula. Por eso Immunocal no aporta glutatión ya hecho, sino su precursor exacto (cisteína bioactiva consolidada) para que tu propio cuerpo lo fabrique intracelularmente.'
    },
    // 5. Cisteína bioactiva y leche materna / calostro
    {
      keywords: ['cisteina', 'bioactiva', 'calostro', 'leche materna', 'aminoacido', 'nacimiento', 'mamifero', 'consolidada'],
      weight: 3,
      answer: 'La cisteína es el aminoácido limitante indispensable para que tus células sinteticen glutatión. Al nacer, todos los mamíferos la reciben en alta concentración a través del calostro y la leche materna. Immunocal aporta cisteína bioactiva consolidada (protegida con enlaces naturales) para que sobreviva a la digestión y reponga las reservas que se pierden con la edad.'
    },
    // 6. Caída de glutatión con la edad / envejecimiento
    {
      keywords: ['edad', 'envejecimiento', 'envejecer', 'joven', 'juventud', 'adulto', 'adultez', 'baja', 'disminuye', 'cae'],
      weight: 3,
      answer: 'Durante la infancia y la juventud contamos con niveles altos de glutatión. A partir de los 20–30 años, esas reservas disminuyen de forma progresiva por el paso del tiempo, el estrés, la mala alimentación y la contaminación. Elevar la cisteína bioactiva ayuda a frenar ese desgaste oxidativo y sostener la vitalidad.'
    },
    // 7. Qué es Immunocal (general)
    {
      keywords: ['immunocal', 'que es immunocal', 'suplemento', 'proteina', 'suero', 'aislado', 'canada', 'natural'],
      weight: 2,
      answer: 'Immunocal es un aislado de proteína de suero de leche no desnaturalizado desarrollado en Canadá tras más de 40 años de investigación médica. Está clínicamente comprobado para elevar los niveles de glutatión intracelular y fortalecer el sistema inmune. Es un complemento nutricional natural y no sustituye medicamentos.'
    },
    // 8. Diferencia entre Regular, Platinum y Booster
    {
      keywords: ['regular', 'platinum', 'azul', 'gris', 'verde', 'booster', 'diferencia', 'tipos', 'presentacion', 'cual elegir', 'cual es mejor'],
      weight: 4,
      answer: '• Immunocal Regular (caja azul): cisteína bioactiva pura consolidada. Ideal para todas las edades (niños, jóvenes, adultos y embarazadas bajo supervisión médica) para fortalecer el sistema inmune.\n• Immunocal Platinum (caja gris): añade minerales alcalinizantes (CMP) y creatina (RMF). Recomendado para adultos mayores, deportistas y personas en desgaste físico o recuperación muscular.\n• Immunocal Booster (verde): potencializador antioxidante con sulforafano que multiplica la activación celular (se toma en mantenimiento).'
    },
    // 9. Immunocal Booster (verde) específico
    {
      keywords: ['sulforafano', 'activador', 'verde', 'booster', 'nrf2', 'brocoli'],
      weight: 4,
      answer: 'Immunocal Booster (sobre verde) es un potencializador antioxidante diseñado para acompañar al Regular o Platinum. Ayuda a activar el factor Nrf2 en las células para que aprovechen mejor la cisteína bioactiva y refuercen su defensa antioxidante diaria.'
    },
    // 10. Lactosa e intolerancia a la leche
    {
      keywords: ['lactosa', 'intolerante', 'leche', 'lacteo', 'estomago', 'diarrea', 'inflama', 'alergia leche'],
      weight: 4,
      answer: 'Immunocal contiene menos del 1% de lactosa, por lo que generalmente es bien tolerado por personas con intolerancia a la lactosa. ⚠️ Sin embargo, al ser un aislado de proteína de suero de leche, NO deben consumirlo personas con alergia específica a las proteínas de la leche (caseína/suero).'
    },
    // 11. Cómo se prepara (regla de oro)
    {
      keywords: ['preparar', 'prepara', 'mezclar', 'mezcla', 'agua', 'caliente', 'fria', 'licuadora', 'batidora', 'vaso', 'agitador', 'jugo', 'yogur', 'como se toma'],
      weight: 4,
      answer: '⚠️ Regla de oro para preparar Immunocal:\n• Usa SIEMPRE líquido frío o al clima (agua, jugo natural no ácido o yogur). NUNCA uses agua caliente ni bebidas calientes.\n• NUNCA uses licuadora eléctrica, ya que el calor y la fricción rompen los enlaces de la cisteína bioactiva.\n• Agítalo suavemente en su vaso mezclador durante unos 15–20 segundos y consúmelo al instante.'
    },
    // 12. Protocolo y posología (resumen general y por meses)
    {
      keywords: ['posologia', 'dosis', 'sobres', 'protocolo', 'mes', 'ayunas', 'cuantos sobres', 'etapa', 'fase', 'horario'],
      weight: 3,
      answer: 'Protocolo referencial progresivo:\n• Mes 1 (Choque): 6 sobres/día (2 Regular antes del desayuno, 2 a las 11 AM y 2 a las 5 PM).\n• Meses 2 al 4 (Intensivo): 6 sobres/día (desayuno y 11 AM: 1 Regular + 1 Platinum; 5 PM: 2 Regular).\n• Meses 5 y 6 (Consolidación): 4 sobres/día (desayuno y 11 AM: 1 Regular + 1 Platinum).\n• Desde el Mes 7 (Mantenimiento): 3 sobres en ayunas (1 Regular + 1 Platinum + 1 Booster).\n\nNota: siempre se acompaña del criterio de tu médico tratante.'
    },
    // 13. Cuántos sobres trae la caja / duración
    {
      keywords: ['caja', 'cajas', 'cuantos sobres trae', 'cuanto dura', 'duracion', 'paquete', 'rendimiento', 'presentacion caja'],
      weight: 4,
      answer: 'Cada caja de Immunocal (Regular o Platinum) trae 30 sobres individuales. Dependiendo del objetivo:\n• Prevención/mantenimiento (1 a 2 sobres diarios): 1 a 2 cajas al mes.\n• Protocolo de consolidación (4 sobres diarios): 4 cajas al mes.\n• Protocolo intensivo (6 sobres diarios): 6 cajas al mes.\nPara armar tu paquete ideal con el 25% de descuento, escríbele a Alberto Hoyos (+57 314 580 7239).'
    },
    // 14. Contraindicaciones / Trasplantes / Seguridad
    {
      keywords: ['contraindicacion', 'contraindicaciones', 'efectos secundarios', 'riesgo', 'peligroso', 'daño', 'trasplante', 'inmunosupresor', 'organo'],
      weight: 5,
      answer: 'Immunocal es un alimento nutricional muy seguro, pero tiene 2 contraindicaciones principales:\n1. Personas con trasplante de órganos que estén tomando medicamentos inmunosupresores (porque Immunocal fortalece el sistema inmune).\n2. Personas con alergia comprobada a la proteína de la leche.\n\nEn personas con enfermedad renal avanzada o bajo diálisis, la cantidad de proteína debe ser aprobada previamente por su nefrólogo.'
    },
    // 15. Desintoxicación inicial / crisis curativa
    {
      keywords: ['crisis curativa', 'mareo', 'dolor de cabeza', 'malestar', 'efectos iniciales', 'primera semana', 'desintoxicacion'],
      weight: 4,
      answer: 'En los primeros días algunas personas experimentan una ligera "crisis curativa" (cansancio leve, dolor de cabeza pasajero o cambios digestivos) mientras su cuerpo inicia procesos de desintoxicación celular. Si ocurre, suele recomendarse reducir temporalmente a medio sobre o 1 sobre diario, tomar abundante agua e ir subiendo poco a poco.'
    },
    // 16. Niños, embarazo y lactancia
    {
      keywords: ['niño', 'niños', 'bebe', 'embarazo', 'embarazada', 'lactando', 'lactancia', 'gestante', 'pediatra'],
      weight: 4,
      answer: 'Immunocal Regular (caja azul) es apto para niños, mujeres embarazadas y en etapa de lactancia, ya que aporta cisteína bioactiva natural similar a la que contiene la leche materna. Siempre recomendamos iniciar con supervisión y visto bueno del pediatra o ginecólogo tratante.'
    },
    // 17. Deportistas y rendimiento físico
    {
      keywords: ['deporte', 'deportista', 'atleta', 'gimnasio', 'gym', 'musculo', 'energia', 'fatiga', 'rendimiento', 'recuperacion muscular'],
      weight: 3,
      answer: 'Immunocal Platinum (caja gris) es muy valorado por deportistas porque combina cisteína bioactiva con creatina (RMF) y minerales alcalinizantes (CMP), ayudando a proteger el músculo del estrés oxidativo, acelerar la recuperación física y sostener la energía mitocondrial.'
    },
    // 18. Enfermedades complejas y ética médica
    {
      keywords: ['cancer', 'quimio', 'quimioterapia', 'radio', 'radioterapia', 'enfermedad', 'tratamiento', 'diabetes', 'parkinson', 'alzheimer', 'autoinmune', 'artritis', 'lupus', 'cura', 'medico'],
      weight: 4,
      answer: 'Por ética médica y rigor científico, Immunocal NO se presenta como cura de ninguna enfermedad ni reemplaza medicamentos, quimioterapia, radioterapia o tratamientos prescritos. Su función es ser un complemento de nutrición celular de alto valor biológico que eleva el glutatión para respaldar tus defensas y calidad de vida junto a las indicaciones de tu médico tratante.'
    },
    // 19. Respaldo científico, PubMed, PDR, CPS y Premios Nobel
    {
      keywords: ['pubmed', 'evidencia', 'estudio', 'estudios', 'cientific', 'nobel', 'pdr', 'cps', 'libro', 'bounous', 'kongshavn', 'montagnier', 'gutman', 'verdad', 'funciona', 'respaldo'],
      weight: 3,
      answer: 'Immunocal cuenta con más de 40 años de investigación iniciada por el Dr. Gustavo Bounous y la Dra. Patricia Kongshavn en la Universidad McGill (Canadá). Aparece en el vademécum médico de EE. UU. (PDR) y el compendio farmacéutico de Canadá (CPS), tiene decenas de estudios verificables en PubMed y es analizado en el capítulo 42 del libro editado por el Premio Nobel Dr. Luc Montagnier.'
    },
    // 20. Testimonios y resultados
    {
      keywords: ['testimonio', 'testimonios', 'historia', 'historias', 'caso', 'casos', 'experiencia', 'resultados', 'cuanto tiempo tarda'],
      weight: 3,
      answer: 'En la sección "Testimonios" de esta página encontrarás 4 historias reales en video. Ten presente que los resultados son individuales y varían según cada persona, su constancia con el protocolo y el acompañamiento médico que siga. Nunca se deben suspender tratamientos médicos.'
    },
    // 21. Compra con ID y 25% de descuento
    {
      keywords: ['id', 'comprar', 'compra', 'descuento', 'tienda', 'adquirir', 'pedir', '25%', 'donde compro', 'como compro', 'registro'],
      weight: 4,
      answer: 'Puedes adquirir Immunocal directamente en la tienda oficial (immunotec.com) con un 25% de descuento usando el ID de distribuidor: 1472439.\n\nSolo copia el ID en la sección "Comprar" de esta página, ingrésalo al momento de tu registro o pedido y el beneficio quedará activado. Si necesitas ayuda paso a paso, escribe al WhatsApp de Alberto Hoyos (+57 314 580 7239).'
    },
    // 22. Precios y formas de pago
    {
      keywords: ['precio', 'precios', 'costo', 'cuanto cuesta', 'vale', 'valor', 'pagar', 'pago', 'tarjeta', 'efectivo', 'pse', 'envio'],
      weight: 4,
      answer: 'El precio oficial de Immunocal varía según el país, la moneda local y las promociones del mes en la tienda oficial de Immunotec. Con el ID 1472439 accedes a un 25% de descuento preferencial. Para conocer el valor exacto y las opciones de envío en tu ciudad, escríbenos directo al WhatsApp +57 314 580 7239.'
    },
    // 23. Países y envíos internacionales
    {
      keywords: ['pais', 'paises', 'colombia', 'estados unidos', 'usa', 'eeuu', 'canada', 'mexico', 'espana', 'peru', 'ecuador', 'bolivia', 'portugal', 'italia', 'irlanda', 'reino unido', 'internacional', 'envios'],
      weight: 4,
      answer: 'Immunotec tiene presencia oficial y envíos directos en más de 14 países: Canadá, Estados Unidos, Colombia, México, España, Reino Unido, Irlanda, Portugal, Italia, Ecuador, Perú y Bolivia, entre otros.\n\nEn el pie de página encontrarás los teléfonos oficiales del Call Center de cada país para soporte directo.'
    },
    // 24. Autenticidad / Garantía / Originalidad
    {
      keywords: ['original', 'falso', 'garantia', 'seguro', 'estafa', 'confiable', 'mercado libre', 'amazon', 'autentico'],
      weight: 4,
      answer: 'Para garantizar que recibes producto 100% original, sellado, con fecha de vencimiento vigente y respaldo oficial de laboratorio, siempre debes comprar directamente en immunotec.com usando un ID autorizado (1472439). Evita adquirirlo en plataformas no autorizadas donde no se garantiza su almacenamiento adecuado.'
    },
    // 25. Oportunidad de negocio / ser distribuidor
    {
      keywords: ['negocio', 'distribuidor', 'consultor', 'vender', 'trabajar', 'ingresos', 'ganar', 'afiliar', 'emprender', 'red'],
      weight: 4,
      answer: 'Immunotec también ofrece un modelo de negocio global para quienes desean recomendar salud celular y generar ingresos en más de 14 países. Puedes ver el video "Alcance internacional y modelo de adquisición" en la sección Comprar, o contactar a Alberto Hoyos (+57 314 580 7239) para conocer cómo empezar.'
    },
    // 26. Contacto directo y Call Centers
    {
      keywords: ['whatsapp', 'contacto', 'asesor', 'alberto', 'hoyos', 'telefono', 'llamar', 'call center', 'numero', 'ayuda'],
      weight: 3,
      answer: 'Puedes hablar directamente con Alberto Hoyos (Distribuidor Oficial, ID 1472439) por WhatsApp al +57 314 580 7239 tocando el botón verde flotante en la esquina inferior derecha. También tienes los teléfonos oficiales del Call Center de cada país en el pie de página.'
    }
  ];

  function demoNormalize(s) {
    return (s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿?¡!.,;:()"]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function demoAnswer(question) {
    const q = demoNormalize(question);
    let bestMatch = null;
    let highestScore = 0;

    for (const item of KNOWLEDGE_BASE) {
      let score = 0;
      for (const kw of item.keywords) {
        const normKw = demoNormalize(kw);
        if (q.includes(normKw)) {
          const bonus = normKw.includes(' ') ? 2 : 0;
          score += item.weight + bonus;
        }
      }
      if (score > highestScore) {
        highestScore = score;
        bestMatch = item.answer;
      }
    }

    if (bestMatch && highestScore > 0) {
      return bestMatch;
    }

    return 'Mi especialidad es orientarte sobre el glutatión, la cisteína bioactiva, Immunocal (Regular, Platinum y Booster), su preparación, contraindicaciones, respaldo científico y cómo comprar con el 25% de descuento (ID 1472439).\n\nSi tienes una consulta específica, puedes escribirle directo a Alberto Hoyos al WhatsApp +57 314 580 7239.';
  }

  function demoAddMessage(text, who) {
    if (!demoChatLog) return;
    const div = document.createElement('div');
    div.className = 'demo-msg ' + who;
    div.textContent = text;
    demoChatLog.appendChild(div);
    demoChatLog.scrollTop = demoChatLog.scrollHeight;
  }

  function demoAsk(q) {
    const question = (q || '').trim();
    if (!question) return;
    demoAddMessage(question, 'user');
    setTimeout(() => demoAddMessage(demoAnswer(question), 'bot'), 260);
  }

  demoChatForm?.addEventListener('submit', e => {
    e.preventDefault();
    const q = demoChatInput?.value || '';
    if (demoChatInput) demoChatInput.value = '';
    demoAsk(q);
  });

  document.querySelectorAll('[data-demo-q]').forEach(btn => btn.addEventListener('click', () => demoAsk(btn.getAttribute('data-demo-q'))));

  // =========================================================================
  // MINIATURAS INTELIGENTES PARA VIDEOS DE YOUTUBE (EVITA ERROR 153 Y ACELERA CARGA)
  // =========================================================================
  document.querySelectorAll('.video-card iframe').forEach(iframe => {
    const src = iframe.getAttribute('src') || '';
    const match = src.match(/embed\/([a-zA-Z0-9_-]{11})/);
    if (!match) return;

    const videoId = match[1];
    const title = iframe.getAttribute('title') || 'Reproducir video';

    const facade = document.createElement('div');
    facade.className = 'yt-facade';
    facade.setAttribute('role', 'button');
    facade.setAttribute('tabindex', '0');
    facade.setAttribute('aria-label', 'Reproducir: ' + title);

    const thumb = document.createElement('img');
    thumb.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    thumb.alt = title;
    thumb.loading = 'lazy';

    const playBtn = document.createElement('span');
    playBtn.className = 'yt-play-btn';

    const badge = document.createElement('span');
    badge.className = 'yt-badge';
    badge.textContent = '▶ Ver video';

    facade.append(thumb, playBtn, badge);

    const activateVideo = () => {
      if (window.location.protocol === 'file:') {
        window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank', 'noopener');
        return;
      }
      const newIframe = document.createElement('iframe');
      newIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
      newIframe.title = title;
      newIframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      newIframe.allowFullscreen = true;
      facade.replaceWith(newIframe);
    };

    facade.addEventListener('click', activateVideo);
    facade.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateVideo();
      }
    });

    iframe.replaceWith(facade);
  });
});