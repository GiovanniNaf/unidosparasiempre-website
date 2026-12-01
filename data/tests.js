// Tests de orientación (contenido original de unidosparasiempre.org).
// Se responden en /Tests/<slug>; las respuestas NO se guardan ni se envían.
//
// Campos:
//  - options:  respuestas posibles y su puntaje
//  - results:  rangos de puntaje → interpretación. Si es null, solo se
//              muestra el puntaje y una recomendación general.
//  - alertQuestion: índice (desde 0) de una pregunta sensible; si se responde
//              con puntaje > 0 se muestra un aviso de ayuda inmediata.
//  - recommendations: lista opcional que se muestra junto al resultado.

export const tests = [
  {
    slug: 'personalidad-adictiva',
    title: 'Test de personalidad adictiva',
    shortTitle: 'Personalidad adictiva',
    description:
      '4 preguntas para reconocer creencias y rasgos de la personalidad adictiva, con recomendaciones para estar menos expuesto a las adicciones.',
    instructions: 'Responde con sinceridad pensando en cómo sueles reaccionar.',
    options: [
      { label: 'Sí', value: 1 },
      { label: 'No', value: 0 },
    ],
    scoreLabel: 'respuestas afirmativas',
    note: null,
    results: [
      {
        min: 0,
        max: 0,
        level: 'ok',
        title: 'No hay señales en tus respuestas',
        text: 'No respondiste “Sí” a ninguna pregunta. Aun así, estas recomendaciones te ayudan a mantener una personalidad menos expuesta a las adicciones.',
      },
      {
        min: 1,
        max: 4,
        level: 'alert',
        title: 'Atiende estas recomendaciones',
        text: 'Si has respondido que sí a los puntos anteriores, atiende a estas recomendaciones para desarrollar una personalidad menos expuesta a las adicciones.',
      },
    ],
    recommendations: [
      'Desarrolla tu capacidad de tolerancia frente a la frustración.',
      'Expresa tus sentimientos sin censurarte y evita “anestesiarlos” por tu temor a demostrarlos.',
      'Asegura tu ética personal marcando los límites que te proponen tus valores y principios.',
      'Conserva tu autonomía de pensamiento y de acción ante las situaciones cotidianas. Haz lo mismo frente a las situaciones problemáticas.',
      'Oriéntate a proyectos posibles y evita los que sientas excesivos o fantasiosos. No creas que realizar lo posible es ser “poco exitoso”.',
      'Controla tus deseos de poder y control de todas las situaciones para ponerlos al servicio de tus aspiraciones y de tus necesidades. No te transformes en esclavo de esos deseos.',
      'Mantén el contacto con tu propio interior y no te olvides de quién eres.',
    ],
    alertQuestion: null,
    questions: [
      'Cuando te propones un proyecto, ¿piensas que siempre debes alcanzar la perfección, asegurarte el poder a cualquier costo, conseguir inmediatamente todo lo que quieres y te exiges responder al 100% los 365 días del año?',
      'Cuando fallan tus expectativas o tropiezas con pequeños errores, ¿te recriminas planteándote que no eres lo bastante capaz o te sientes insignificante?',
      '¿Consideras a tus emociones como algo peligroso, que sólo son útiles para arriesgar tu imagen ante los demás?',
      '¿Piensas que nada puedes hacer por ti mismo para resolver esa situación determinada y que siempre dependerás de los otros?',
    ],
  },
  {
    slug: 'consumo-de-drogas',
    title: 'Test de detección de consumo de drogas',
    shortTitle: 'Consumo de drogas',
    description:
      'Una guía para madres, padres y familiares: 24 señales que pueden indicar que un hijo está consumiendo drogas.',
    instructions: 'Responda cada pregunta pensando en su hijo o familiar. Marque “Sí” si ha observado la señal.',
    options: [
      { label: 'Sí', value: 1 },
      { label: 'No', value: 0 },
    ],
    scoreLabel: 'respuestas positivas',
    note:
      'Debe tenerse en cuenta que algunos de estos síntomas pueden aparecer en jóvenes que no se droguen. No por usar un arito o dejarse el cabello largo, un joven utiliza drogas. Se trata de síntomas a tener en cuenta que deben sumarse a los otros.',
    results: [
      { min: 0, max: 3, level: 'ok', title: 'No hay problema a la vista.', text: 'De 0 a 3 respuestas positivas.' },
      {
        min: 4,
        max: 10,
        level: 'alert',
        title: 'Alerta',
        text: 'Esté atento a la conducta de su hijo y controle sus pertenencias. Consulte, si cree necesario, con un centro especializado.',
      },
      {
        min: 11,
        max: 14,
        level: 'warning',
        title: 'Consulte con un centro especializado',
        text: 'Es probable que su hijo necesite ayuda.',
      },
      {
        min: 15,
        max: 24,
        level: 'danger',
        title: 'Seguramente su hijo tiene un problema con las drogas',
        text: 'Necesita un tratamiento. Llámenos: podemos orientarle hoy mismo.',
      },
    ],
    alertQuestion: null,
    questions: [
      "¿Su hijo parece retraído, deprimido, cansado y descuidado en su aspecto?",
      "¿Lo nota hostil y falto de cooperación?",
      "¿Se han deteriorado las relaciones de su hijo con otros miembros de la familia?",
      "¿Ha dejado a sus antiguos amigos?",
      "¿No le va bien en la escuela? ¿Ha empeorado las notas o la asistencia es irregular?",
      "¿Ha perdido interés por los pasatiempos, los deportes u otras actividades?",
      "¿Han cambiado sus hábitos de comer o de dormir?",
      "¿Usa desodorantes o perfumes para tapar algún olor?",
      "¿Tiene actitudes beligerantes ante sus preguntas o reclamos?",
      "¿Tiene las pupilas dilatadas? ¿Tiene los ojos colorados?",
      "¿Tiene conversaciones telefónicas o encuentros con desconocidos?",
      "¿En su casa faltan objetos de valor? ¿Tiene su hijo una necesidad creciente de dinero?",
      "¿Está más pálido de lo habitual? ¿Se dejó el pelo descuidado?",
      "¿Encuentra usted cajas de cerillas agujereadas en el centro del lomo del envase o cualquier otro artefacto (pinzas, llaves o tubitos) que servirían para fumar la colilla de un cigarrillo sin filtro hasta el final sin quemarse?",
      "¿Tiene su hijo papel para liar cigarrillos (en cajita o sueltos)?",
      "¿Utiliza colirios para los ojos?",
      "¿Tiene manchas de cigarrillos en los dedos?",
      "¿Tiene mal olor, incluso en la vestimenta y en las sábanas?",
      "¿Tiene elementos que permitan picar la droga como, por ejemplo, hojas de afeitar, tarjetas duras o cuchillos?",
      "¿Tiene elementos que permitan aspirar la droga como, por ejemplo, bolígrafos sin tapas ni tinta, tubitos, pajitas o billetes enrollados?",
      "¿Ha encontrado cigarrillos de tabaco desarmados, jeringas o algún recipiente pequeño, como cucharas o tapones de bebidas? (Si su hijo se estuviera inyectando, se utilizan el filtro del cigarrillo y estos objetos para preparar la droga.)",
      "¿La nariz le sangra o gotea a menudo?",
      "¿Tiene dificultad para hablar?",
      "¿Tiene marcas de pinchazos en brazos o piernas?",
    ],
  },
  {
    slug: 'codependencia',
    title: 'Test de codependencia',
    shortTitle: 'Codependencia',
    description:
      '36 preguntas para reconocer patrones de codependencia en la relación con un ser querido.',
    instructions: 'Elija la opción que mejor describa con qué frecuencia le ocurre cada situación.',
    options: [
      { label: 'No se aplica o rara vez', value: 0 },
      { label: 'Ocasionalmente', value: 1 },
      { label: 'Frecuentemente', value: 2 },
    ],
    scoreLabel: 'puntos',
    note: null,
    // TODO: el sitio original no incluye tabla de interpretación del puntaje.
    results: null,
    alertQuestion: 35,
    questions: [
      "Usted cree y siente que es responsable por otras personas; ¿por sus sentimientos, pensamientos, acciones, decisiones, deseos, necesidades, bienestar o malestar, incluso por lo que les ocurra en el futuro?",
      "¿Se siente usted instintivamente impulsado a ayudar a otras personas a resolver sus problemas, aun cuando ellos no le hayan pedido ayuda?",
      "¿Se encuentra a usted mismo diciendo sí, cuando en realidad quería decir no, haciendo cosas que realmente no desea hacer, haciendo más que lo que se consideraría una repartición justa del trabajo, o haciendo cosas para otras personas que ellos pueden hacer por ellos mismos y entonces sintiéndote resentido y victimizado?",
      "¿Se siente aburrido, vacío y sin valor, si no existe una crisis en su vida, un problema que resolver, o alguien a quien ayudar?",
      "¿Usted cree que alguien es responsable de cuidarlo y de hacerlo feliz?",
      "¿Usted cree y siente que alguien, o el problema de alguien está controlando su vida?",
      "¿Es el sentimiento de culpa quien determina sus prioridades? (Por ejemplo, ¿hace usted lo que quiere hacer y piensa que es bueno para usted, o hace lo que piensa que debe hacer para minimizar la culpa y crear autoestima?)",
      "¿Se siente usted culpable por lo que piensa y siente y lo niega?",
      "¿Se preocupa usted por una persona hasta el punto donde pierde sueño y no puede relajarse y disfrutar de la vida?",
      "¿Piensa usted acerca de otra persona y acerca de sus problemas más de tres veces por día?",
      "¿Está usted tan preocupado por alguien que se ha deprimido y enfermado físicamente?",
      "¿Está usted tan preocupado por alguien que está tomando sedantes, o está ingiriendo alcohol para poder manejar la ansiedad resultante?",
      "¿Cree usted que no puede ser feliz hasta que otra persona —padre, hijo, amigo, amante o pareja— cambie su conducta? ¿Está usted esperando que otra persona cambie para poder ser feliz?",
      "¿Usted abandona su rutina abruptamente y dejas de vivir su vida, porque está muy molesto con alguien?",
      "¿Usted trata de controlar los eventos y a las personas, a través de retirar el afecto, producir sentimientos de culpa, coaccionar, amenazar, dar consejos no solicitados, ejercer manipulación, o dominación?",
      "¿Se siente confundido, desamparado, o algunas veces piensa que se volverá loco a causa de la forma en que se ha involucrado en la vida de otra persona?",
      "¿Le permite usted a alguien que lo abuse física o emocionalmente?",
      "¿Está usted abusando emocional y físicamente a alguien?",
      "¿Se siente atacado y defensivo cuando otras personas hablan de usted?",
      "¿Se siente que tiene que ponerse furioso y gritar para que lo oigan?",
      "¿Busca usted la aprobación de otras personas por su conducta o decisiones?",
      "¿Trata de probar que usted es suficientemente bueno para otras personas, pero se olvida de preguntarse si esas personas son suficientemente buenas para usted?",
      "¿Se siente usted atrapado en las relaciones?",
      "¿Culpa a otras personas de las circunstancias de su vida?",
      "¿Usualmente usted no dice lo que siente?",
      "¿Usted pide lo que necesita de manera indirecta o muchas veces no habla de eso?",
      "¿Miente para proteger y cubrir a las personas que quiere?",
      "¿Está tolerando conductas que usted ha dicho que nunca toleraría?",
      "¿Lo ha herido alguien tan profundamente que usted ha perdido su fe espiritual?",
      "¿Alguien lo ha herido tan profundamente que ha estado usted pensando en hacer, y haciendo cosas para castigar y vengarse de esa persona?",
      "¿Está la ira de alguien controlando sus acciones? (Por ejemplo, ¿invierte mucho tiempo y energía pensando y escogiendo la conducta que menos provocará la ira de esa persona?)",
      "¿Tiene sexo con alguien aunque no lo quiera tener?",
      "¿Tiene usted dificultades para relajarse y divertirse?",
      "¿Se siente estancado, atrapado y desesperanzado, pero te dices a ti mismo que tu problema no es tan serio como para necesitar ayuda?",
      "¿Ha hecho el problema de otra persona que usted se separe y se aísle de las cosas y las personas que usted disfruta?",
      "¿Ha pensado en el suicidio o ha deseado la muerte como un escape a una relación intolerable?",
    ],
  },
];

export const getTestBySlug = (slug) => tests.find((test) => test.slug === slug) ?? null;

export const maxScore = (test) =>
  test.questions.length * Math.max(...test.options.map((option) => option.value));
