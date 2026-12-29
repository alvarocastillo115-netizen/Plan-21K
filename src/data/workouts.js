// ---------- GENERADORES DE SESIONES ----------
// Los textos usan tokens que se reemplazan con tus ritmos y zonas reales:
// {E} fácil · {H} ritmo de 21K · {T} umbral
// {FC_R} {FC_E} {FC_H} {FC_T} zonas de pulso · {HGOAL} tiempo objetivo de 21K en asfalto

const run = (o) => ({ kind: "run", optional: false, dplus: 0, ...o });

// ---------- FÁCILES ----------
export const easy = (km, o = {}) =>
  run({
    surface: "asfalto",
    title: o.title || `${km} km fáciles${o.strides ? " + 6 strides" : ""}`,
    km,
    optional: !!o.optional,
    intensity: "E",
    det: {
      objetivo: o.purpose || `Rodaje aeróbico de ${km} km: suma base sin fatiga que comprometa las sesiones clave.`,
      calentamiento: "No necesita: los primeros 10 minutos, más lentos que el resto.",
      ejecucion: [
        "Ritmo fácil {E} o pulso {FC_E}. Debes poder hablar en frases completas.",
        o.strides
          ? "Al terminar: 6 strides de 20 s, acelerando hasta ~90 % con técnica suelta. Camina 40-60 s entre cada uno."
          : "Termina sintiéndote mejor que cuando empezaste.",
        ...(o.extra || []),
      ],
      claves: ["Si dudas entre dos ritmos, elige el lento.", "Con calor manda el pulso: 10-20 s/km más lento está bien.", ...(o.claves || [])],
    },
  });

// ---------- TRAIL ----------
const TRAIL_CLAVES = [
  "Pulso y RPE, nunca ritmo por km.",
  "Bajada: pasos cortos, cadencia alta, mirada 3-4 m adelante, tronco sin echarse hacia atrás.",
];

export const trail = (title, km, dplus, o) =>
  run({
    surface: "trail",
    title: `${title} · ${km} km · ~${dplus} m D+`,
    km,
    dplus,
    intensity: o.easy ? "E" : "mix",
    optional: !!o.optional,
    det: {
      objetivo: o.purpose,
      calentamiento: o.warmup || "Los primeros 2 km muy fáciles.",
      ejecucion: o.steps,
      claves: [...(o.claves || []), ...TRAIL_CLAVES],
    },
  });

// ---------- CALIDAD EN ASFALTO ----------
export const quality = (title, km, intensity, o) =>
  run({
    surface: "asfalto",
    title,
    km,
    intensity,
    dplus: o.dplus || 0,
    det: {
      objetivo: o.purpose,
      calentamiento: o.warmup || "2-3 km fáciles + movilidad de cadera y tobillo + 4 strides.",
      ejecucion: [...o.steps, "Enfriamiento: 1.5-2 km muy suaves."],
      claves: o.claves || ["Todas las repeticiones al mismo ritmo: terminas sintiendo que podías hacer una más."],
    },
  });

export const longRoad = (title, km, intensity, o) =>
  run({
    surface: "asfalto",
    title,
    km,
    intensity,
    det: {
      objetivo: o.purpose,
      calentamiento: "Los primeros 3 km claramente más lentos de lo que te pide el cuerpo.",
      ejecucion: o.steps,
      claves: ["Hidratación: 400-800 ml por hora según el calor, con electrolitos.", ...(o.claves || [])],
    },
  });

export const shakeout = (km, o = {}) =>
  run({
    surface: "asfalto",
    title: `${km} km de soltura + 4 strides`,
    km,
    intensity: "E",
    det: {
      objetivo: "Soltar las piernas el día antes de la carrera.",
      calentamiento: "No necesita.",
      ejecucion: ["Trote muy suave por pulso ({FC_R}).", "4 strides de 15 s al final, sin cansarte."],
      claves: o.claves || ["Prepara todo hoy: dorsal, ropa, geles, zapatillas y desayuno."],
    },
  });

// ---------- CARDIO SIN IMPACTO ----------
export const cross = (minutes, o = {}) => ({
  kind: "cross",
  surface: "cardio",
  title: o.title || `${minutes} min de bici o elíptica suave`,
  minutes,
  km: 0,
  dplus: 0,
  optional: o.optional ?? true,
  intensity: null,
  det: {
    objetivo: o.purpose || "Sumar volumen aeróbico sin golpear las piernas. Es el único cardio extra que vale la pena en este plan.",
    calentamiento: "5 min muy suaves.",
    ejecucion: [`${minutes} min en Z2 baja, conversando sin esfuerzo.`, "Bici, elíptica, natación o caminata. No la cambies por otro rodaje."],
    claves: ["Es la primera sesión que se elimina si dormiste mal, tienes agujetas o te molestan las tibias."],
  },
});

// ---------- CARRERAS ----------
export const trailRace = () =>
  run({
    kind: "race",
    surface: "trail",
    title: "ULTRAVOLCANES 21K · LA DUPLA",
    km: 20.8,
    dplus: 1113,
    intensity: "mix",
    det: {
      objetivo:
        "Carrera 1. Tiempo estimado: entre 3 h 20 min y 4 h. Es una estimación a partir de tu ritmo en asfalto y del tiempo del ganador de 2026 (2:24:52); el terreno del día manda.",
      calentamiento: "10 min de trote suave y movilidad de tobillo. Hace frío al amanecer: quítate la capa justo antes de salir.",
      ejecucion: [
        "PRIMER TERCIO (RPE 6): sal más lento de lo que te pide el cuerpo. Pulso por debajo de {FC_T}. Si jadeas en la primera subida, ya vas pasado.",
        "SUBIDAS: trota lo suave y camina fuerte lo empinado, con manos en los muslos. Cambia a caminar antes de que se dispare el pulso, no después.",
        "BAJADAS: en la primera, 80 % de lo que podrías. Suelto, sin frenar con el talón. Ahí se decide cómo llegas al final.",
        "ÚLTIMO TERCIO (RPE 8): si los cuádriceps responden, aprieta aquí.",
        "NUTRICIÓN: 1 gel cada 25 min desde el minuto 25 (~50 g/h) y 400-600 ml por hora con electrolitos. Sal con 1.5 L y rellena en los puestos.",
      ],
      claves: [
        "Desayuno 2.5-3 h antes: 80-115 g de carbohidratos.",
        "Equipo obligatorio en 2026 (confirma el de 2027): 1.5 L de hidratación, cortavientos, zapatillas de trail, manta térmica, venda, silbato, reloj GPS, teléfono, nutrición y dorsal/chip.",
        "Dolor en un punto de la tibia o que te cambia la zancada: retírate. En 3 semanas tienes otra carrera.",
      ],
    },
  });

export const halfRace = () =>
  run({
    kind: "race",
    surface: "asfalto",
    title: "MARATÓN EL SALVADOR · 21K",
    km: 21.1,
    dplus: 56,
    intensity: "H",
    det: {
      objetivo: "Carrera 2. Objetivo: {HGOAL} a {H}. Ida y vuelta por la costa, casi plano (~56 m D+ según el GPX oficial de 2026).",
      calentamiento: "10-12 min de trote suave + 4 strides, terminando 10 min antes de la salida.",
      ejecucion: [
        "KM 1-3: 5-10 s/km MÁS LENTO que {H}. A oscuras y con adrenalina es fácil salir rápido.",
        "KM 4-10: ritmo {H}. Hay una subida corta alrededor del km 7-8: mantén el esfuerzo, no el ritmo.",
        "RETORNO (~km 10.5): da la vuelta con los de 21K aunque tu dorsal sea de 42K. Si puedes decir una frase corta, vas bien.",
        "KM 11-16: es el tramo donde se pierde la carrera. Concéntrate en cadencia. Pulso de referencia {FC_H}.",
        "KM 17-21: lo que quede. Aprieta 3-5 s/km por kilómetro.",
        "NUTRICIÓN: 1 gel 10 min antes, otro en el minuto 35 y otro en el 70, siempre con agua. Bebe en cada puesto.",
      ],
      claves: [
        "Si hay mucha humedad o pasas de 26 °C, sal 5-10 s/km más lento y corre por pulso.",
        "Desayuno a las 2:00 am: 80-115 g de carbohidratos, el mismo que ensayaste el 6 de febrero.",
        "Nada nuevo hoy: ni zapatillas, ni geles, ni ropa.",
      ],
    },
  });

export const rest = (title = "Descanso", text) => ({
  kind: "rest",
  surface: "descanso",
  title,
  km: 0,
  dplus: 0,
  optional: false,
  intensity: null,
  det: {
    objetivo: text || "El descanso es donde el cuerpo asimila la carga.",
    calentamiento: "—",
    ejecucion: ["Caminar o movilidad suave.", "Duerme 7.5-8 h."],
    claves: ["Si te sobra energía, guárdala para la próxima sesión clave."],
  },
});

export const strength = (routine, variant = "normal", o = {}) => ({
  kind: "strength",
  surface: "fuerza",
  routine,
  variant,
  km: 0,
  dplus: 0,
  optional: !!o.optional,
  intensity: null,
  when: o.when || null,
});
