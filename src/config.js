// ---------- CONFIGURACIÓN CENTRAL ----------
// Todo el calendario se deriva de START_DATE (siempre un lunes).
// El plan arranca de verdad el miércoles 30 dic 2026: lunes y martes de la semana 1 quedan vacíos.
export const START_DATE = [2026, 11, 28]; // lunes 28 dic 2026 (mes 0-indexado)

export const ATHLETE = {
  name: "Alvaro",
  age: 27,
  heightCm: 176,
  weightKg: 77.1, // 170 lb
};

export const RACES = [
  {
    id: "trail",
    name: "Ultravolcanes 21K · La Dupla",
    short: "VOLCANES",
    date: [2027, 0, 24],
    km: 20.8,
    dplus: 1113, // edición 2026, sitio del organizador (UTMB Index: 1,306 m)
    start: "6:30 am",
    surface: "trail",
    priority: "A1",
    goal: "Correrla fuerte pero controlada (RPE 7): subir a esfuerzo parejo y llegar con cuádriceps al último descenso",
  },
  {
    id: "half",
    name: "Maratón El Salvador · 21K",
    short: "21K ASFALTO",
    date: [2027, 1, 14],
    km: 21.1,
    dplus: 56, // calculado del GPX oficial 2026
    start: "4:30 am",
    surface: "asfalto",
    priority: "A2",
    goal: "A buscar tu mejor marca",
  },
];

// Ajustes por defecto de ritmos y pulso (editables en la pestaña Ritmos)
export const DEFAULT_SETTINGS = {
  testDist: 21097.5,
  testTime: "1:53:26",
  testLabel: "Predicción Garmin 21K",
  hrRest: 43,
  hrMax: 181,
  goalOverride: "",
};

export const PROTEIN = {
  min: Math.round(ATHLETE.weightKg * 1.6),
  max: Math.round(ATHLETE.weightKg * 2.0),
};
