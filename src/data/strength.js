// ---------- RUTINAS DE FUERZA ----------
// Base: Spiering et al. 2021. La masa y la fuerza se mantienen con poco volumen
// si la CARGA se mantiene. Por eso en descargas y taper bajan las series, nunca el peso.
// RIR = repeticiones en reserva (cuántas más podrías hacer al terminar la serie).

export const ROUTINES = {
  upperA: {
    title: "Tren superior A · Fuerza",
    minutes: 45,
    objetivo:
      "Mantener (y si se puede, ganar) fuerza y masa en espalda, hombros, pecho y brazos con cargas altas y pocas repeticiones. Es la sesión que más protege tu masa muscular.",
    calentamiento:
      "5 min: círculos de hombro, 10 escápulas en barra (colgado, solo mover escápulas), 10 flexiones fáciles y 1 serie de aproximación de dominadas y fondos sin peso.",
    claves: [
      "Descanso: 2-3 min entre series de dominadas y fondos; 90 s en el resto.",
      "Progresión: cuando completes todas las series en el tope del rango de repeticiones con RIR 2, sube 5 lb en el cinturón o en las mancuernas.",
      "Va el lunes. Si el fin de semana te dejó muy cargado, quita una serie a cada ejercicio, no peso.",
    ],
    exercises: [
      { id: "pullw", name: "Dominadas lastradas (agarre prono)", sets: 4, reps: "5-6", load: "+25 lb", note: "RIR 2. Pecho a la barra, bajada controlada de 2 s. Cuando hagas 4×6 limpias: +5 lb." },
      { id: "dipw", name: "Fondos lastrados", sets: 4, reps: "6-8", load: "+25 lb", note: "Baja hasta que el hombro quede a la altura del codo. Torso ligeramente inclinado." },
      { id: "ohp", name: "Press de hombro con mancuernas", sets: 3, reps: "8-10", load: "RIR 2", note: "Abdomen y glúteos apretados: sin arquear la zona lumbar." },
      { id: "row1", name: "Remo a una mano con mancuerna", sets: 3, reps: "8-10 por lado", load: "RIR 2", note: "Apoya mano y rodilla en un banco o silla firme. Lleva el codo hacia la cadera." },
      { id: "curl", name: "Curl de bíceps con mancuernas", sets: 3, reps: "8-10", load: "RIR 1-2", note: "Sin balanceo. Bajada de 2-3 s." },
      { id: "lat", name: "Elevaciones laterales", sets: 2, reps: "12-15", load: "RIR 1", note: "Codos ligeramente flexionados, sube hasta la altura del hombro." },
    ],
  },
  upperB: {
    title: "Tren superior B · Volumen + abdomen",
    minutes: 45,
    objetivo:
      "Estímulo de hipertrofia con más repeticiones y tiempo bajo tensión, más dos ejercicios de abdomen. Complementa la sesión A sin cargas máximas.",
    calentamiento: "5 min: movilidad de hombro, 10 escápulas en barra y 10 flexiones.",
    claves: [
      "Descanso: 60-90 s entre series.",
      "Va el viernes, el día antes del largo: nada al fallo y termina sintiéndote fresco.",
      "Incluye el trabajo de abdomen de la semana (elevaciones de piernas y crunch).",
    ],
    exercises: [
      { id: "chin", name: "Dominadas supinas (chin-ups)", sets: 3, reps: "8-10", load: "Peso corporal", note: "RIR 2. Si pasas de 10 limpias, añade 10 lb." },
      { id: "dipbw", name: "Fondos con bajada lenta", sets: 3, reps: "10-15", load: "Peso corporal", note: "3 s de bajada, 1 s de pausa abajo, subida normal." },
      { id: "row2", name: "Remo inclinado con dos mancuernas", sets: 3, reps: "10-12", load: "RIR 2", note: "Torso a ~45°, espalda neutra." },
      { id: "lat2", name: "Elevaciones laterales", sets: 3, reps: "15", load: "RIR 1", note: "Última serie: al terminar, 10 parciales." },
      { id: "rear", name: "Pájaros (deltoide posterior)", sets: 3, reps: "15", load: "Ligero", note: "Clave para la postura en los km finales." },
      { id: "hammer", name: "Curl martillo", sets: 3, reps: "10-12", load: "RIR 1-2", note: "Alterna brazos." },
      { id: "hlr", name: "Elevaciones de piernas colgado", sets: 3, reps: "10-12", load: "Peso corporal", note: "Sin balanceo: sube la pelvis, no solo las piernas." },
      { id: "wcrunch", name: "Crunch con mancuerna en el pecho", sets: 3, reps: "12-15", load: "Moderado", note: "Exhala al subir, 1 s de contracción arriba." },
    ],
  },
  upperC: {
    title: "Tren superior C · Hombro, brazos y core",
    minutes: 35,
    objetivo: "Tercer estímulo de la semana para hombro y brazos, más el core que estabiliza tu pelvis al bajar. Corta y sin fatiga general.",
    calentamiento: "5 min de movilidad de hombro y 10 flexiones.",
    claves: [
      "Va el domingo y es opcional: si el largo del sábado te dejó cargado, descansa.",
      "Hazla en superseries (press + pájaros, curl + tríceps) con 60 s de pausa. Nada al fallo.",
    ],
    exercises: [
      { id: "arnold", name: "Press Arnold con mancuernas", sets: 3, reps: "10-12", load: "RIR 2", note: "Sentado, espalda apoyada." },
      { id: "rear", name: "Pájaros (deltoide posterior)", sets: 3, reps: "15", load: "Ligero", note: "" },
      { id: "incurl", name: "Curl inclinado", sets: 3, reps: "10-12", load: "RIR 1-2", note: "Bajada de 3 s." },
      { id: "tri", name: "Extensión de tríceps sobre la cabeza", sets: 3, reps: "10-12", load: "RIR 1-2", note: "Codos quietos." },
      { id: "deadbug", name: "Dead bug", sets: 3, reps: "8 por lado", load: "Peso corporal", note: "Zona lumbar pegada al suelo." },
      { id: "sideplank", name: "Plancha lateral", sets: 2, reps: "30-45 s por lado", load: "Peso corporal", note: "Cadera alta." },
      { id: "suitcase", name: "Caminata con mancuerna en una mano", sets: 2, reps: "30-40 m por lado", load: "Pesado", note: "Hombros nivelados." },
    ],
  },
  upperTravel: {
    title: "Tren superior · Viaje (sin equipo)",
    minutes: 20,
    objetivo: "Mantener el estímulo de empuje, tracción y core en el hotel.",
    calentamiento: "2 min de movilidad de hombro.",
    claves: ["Circuito de 4 vueltas con 60 s de pausa. Si no se puede, sáltala sin culpa."],
    exercises: [
      { id: "pushup", name: "Flexiones con pies elevados", sets: 4, reps: "12-20", load: "Peso corporal", note: "RIR 2." },
      { id: "bprow", name: "Remo a una mano con mochila cargada", sets: 4, reps: "12-15 por lado", load: "Mochila", note: "" },
      { id: "pike", name: "Flexiones en pica (hombro)", sets: 3, reps: "8-12", load: "Peso corporal", note: "" },
      { id: "hollow", name: "Hollow hold", sets: 3, reps: "20-40 s", load: "Peso corporal", note: "" },
    ],
  },
  legsMaint: {
    title: "Piernas · Mantenimiento",
    minutes: 25,
    objetivo:
      "Mantener la fuerza ganada con el mínimo costo de fatiga en la semana más fuerte, sin dejar de cuidar las tibias.",
    calentamiento: "5 min dinámicos + 2 × 10 de pie corto.",
    claves: [
      "Misma carga pesada, la mitad de series.",
      "Sin saltos mientras te duelan las tibias. Sóleo y tibial no se negocian.",
      "En la tarde del martes, 6 h después de correr. Si vienes cargado, haz solo pantorrilla, sóleo, tibial y glúteo medio.",
    ],
    exercises: [
      { id: "bulg", name: "Sentadilla búlgara con mancuernas", sets: 2, reps: "5 por lado", load: "Pesado (RIR 2)", note: "" },
      { id: "rdl", name: "Peso muerto rumano", sets: 2, reps: "6", load: "Pesado (RIR 2)", note: "" },
      { id: "stepdown", name: "Step-down excéntrico", sets: 2, reps: "6 por lado", load: "Mancuerna ligera", note: "Bajada de 3-4 s." },
      { id: "calf", name: "Elevación de talones a una pierna (rodilla recta)", sets: 2, reps: "10-12 por lado", load: "Pesado", note: "" },
      { id: "soleus", name: "Elevación de talones con rodilla flexionada (sóleo)", sets: 3, reps: "12-15", load: "Pesado", note: "La serie extra es a propósito: es tu ejercicio clave para las tibias." },
      { id: "tib", name: "Elevación de puntas contra la pared (tibial anterior)", sets: 2, reps: "15-20", load: "Peso corporal", note: "" },
      { id: "hipab", name: "Caminata lateral con banda (glúteo medio)", sets: 2, reps: "12 pasos por lado", load: "Banda media", note: "" },
    ],
  },
  legsLight: {
    title: "Piernas · Ligera",
    minutes: 20,
    objetivo: "Mantener el patrón de movimiento y la protección de las tibias sin generar agujetas antes de las sesiones clave.",
    calentamiento: "5 min dinámicos + 2 × 10 de pie corto.",
    claves: ["Carga moderada, lejos del fallo (RIR 4). Debes salir más suelto de como entraste.", "Sin saltos."],
    exercises: [
      { id: "bulg", name: "Sentadilla búlgara", sets: 2, reps: "6 por lado", load: "Moderado (RIR 4)", note: "" },
      { id: "rdl", name: "Peso muerto rumano", sets: 2, reps: "6", load: "Moderado (RIR 4)", note: "" },
      { id: "calf", name: "Elevación de talones (rodilla recta)", sets: 2, reps: "12 por lado", load: "Peso corporal", note: "" },
      { id: "soleus", name: "Elevación de talones con rodilla flexionada (sóleo)", sets: 2, reps: "15", load: "Moderado", note: "" },
      { id: "tib", name: "Elevación de puntas contra la pared (tibial anterior)", sets: 2, reps: "15-20", load: "Peso corporal", note: "" },
    ],
  },
};

// Variantes: misma carga, menos series (descarga) o mínimo (taper)
export function routineFor(id, variant = "normal") {
  const base = ROUTINES[id];
  if (!base) throw new Error(`Rutina desconocida: ${id}`);
  if (variant === "normal") return { ...base, variant };
  const factor = variant === "deload" ? 2 / 3 : 0.5;
  const exercises = base.exercises.map((e) => ({ ...e, sets: Math.max(1, Math.round(e.sets * factor)) }));
  const extra =
    variant === "deload"
      ? "SEMANA DE DESCARGA: misma carga, ~1/3 menos de series. Así se mantiene la masa sin acumular fatiga."
      : "TAPER: misma carga, la mitad de series y nada al fallo. Solo mantener el estímulo.";
  return {
    ...base,
    variant,
    title: `${base.title} · ${variant === "deload" ? "descarga" : "taper"}`,
    minutes: Math.round(base.minutes * (variant === "deload" ? 0.75 : 0.6)),
    exercises,
    claves: [extra, ...base.claves],
  };
}
