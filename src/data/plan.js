// ---------- PLAN: 7 SEMANAS · 30 DIC 2026 → 14 FEB 2027 ----------
// Dos carreras de 21K: Ultravolcanes (trail, 24 ene) y Maratón El Salvador 21K (asfalto, 14 feb).
// Semana tipo: LUN superior A · MAR calidad + piernas cortas · MIÉ fácil · JUE fácil o trail
// VIE superior B · SÁB largo · DOM superior C (opcional, es el descanso si lo necesitas)
import { easy, trail, quality, longRoad, shakeout, cross, trailRace, halfRace, rest, strength } from "./workouts.js";
import { routineFor } from "./strength.js";

export const PHASES = {
  trail: { label: "ESPECÍFICO TRAIL", color: "#3D6B4F" },
  peak: { label: "PICO TRAIL", color: "#E4572E" },
  race: { label: "SEMANA DE CARRERA", color: "#C9A227" },
  rec: { label: "RECUPERACIÓN", color: "#8A9B8A" },
  road: { label: "ESPECÍFICO 21K ASFALTO", color: "#2E6F8E" },
};

const PM = { when: "Tarde" };
const OPT = { optional: true };
const up = (r, v = "normal", o) => strength(r, v, o);

const RAW = [
  {
    n: 1, phase: "trail", focus: "Volver a la montaña",
    note: "El plan arranca el miércoles 30. Vienes de un mes en asfalto: tu motor está listo, pero tus cuádriceps perdieron costumbre de bajar. Esta semana se reintroduce el desnivel. Si el sábado 2 no puedes por Año Nuevo, pásalo al domingo 3 y acorta el del miércoles 6 a 13 km con 600 m.",
    days: {
      mon: [],
      tue: [],
      wed: [easy(8, { strides: true })],
      thu: [trail("Regreso al trail", 8, 250, {
        purpose: "Volver a poner desnivel con una dosis pequeña. La primera sesión de bajadas protege a los músculos en las siguientes.",
        steps: [
          "Ritmo fácil por pulso ({FC_E}). Camina lo empinado.",
          "En el recorrido: 5 subidas de 60 s a RPE 8; baja trotando suave.",
          "Cierra con 2 bajadas de 2 min fluidas, sin frenar.",
        ],
        claves: ["Hazlo temprano: es 31 de diciembre."],
      })],
      fri: [up("upperB")],
      sat: [trail("Largo de montaña", 15, 600, {
        purpose: "Primer largo con desnivel. Buscas tiempo de pie y ritmo de subida, no velocidad.",
        steps: [
          "Todo a RPE 5-6. Trota lo suave y camina fuerte lo empinado.",
          "Bajadas controladas al 70 %: hoy no se atacan.",
          "NUTRICIÓN: 1 gel cada 30 min desde el minuto 30. Lleva el chaleco cargado como en la carrera.",
        ],
        claves: ["Sin El Espino, sirve cualquier subida larga conocida y segura. Ve acompañado."],
      })],
      sun: [up("upperC", "normal", OPT)],
    },
  },
  {
    n: 2, phase: "trail", focus: "El largo con más desnivel · Guatemala",
    note: "Viajas a Guatemala del 7 al 10 de enero, así que lo importante va antes: el largo grande es el miércoles 6. Durante el viaje todo es opcional.",
    days: {
      mon: [up("upperA"), up("legsLight", "normal", PM)],
      tue: [easy(8, { strides: true })],
      wed: [trail("LARGO CLAVE", 17, 900, {
        purpose: "La sesión más importante para Ultravolcanes: 80 % de su desnivel, 18 días antes. Después de hoy solo se afina.",
        steps: [
          "Primeros 45 min a RPE 5.",
          "Luego 3 subidas de 8-10 min a RPE 7 ({FC_T} como techo), alternando trote y caminata fuerte.",
          "Bajadas a ritmo de carrera, fluidas: aquí se prepara el cuádriceps.",
          "ENSAYO: 1 gel cada 25 min, chaleco con 1.5 L y todo el equipo obligatorio.",
        ],
        claves: ["Si el lunes aún te dolían los cuádriceps al bajar escaleras, haz 13 km con 600 m."],
      })],
      thu: [rest("Descanso · viaje", "Día de viaje después del largo. Camina e hidrátate.")],
      fri: [up("upperTravel", "normal", OPT)],
      sat: [easy(10, { optional: true, title: "8-10 km fáciles por donde estés", purpose: "Mantener el hábito durante el viaje. Si no se puede, no pasa nada.", extra: ["Si hay cuestas, súbelas caminando fuerte."] })],
      sun: [rest("Descanso · regreso", "Regreso del viaje. Llega descansado al pico de la próxima semana.")],
    },
  },
  {
    n: 3, phase: "peak", focus: "Semana más fuerte",
    note: "El mayor volumen antes de Ultravolcanes. El sábado es el último entreno con bajadas serias, 8 días antes: suficiente para que el músculo se recupere y conserve la protección.",
    days: {
      mon: [up("upperA")],
      tue: [
        trail("6 × 4 min en subida", 11, 400, {
          purpose: "Potencia aeróbica en subida: de lo que más pesa en el rendimiento de un trail corto.",
          warmup: "2-3 km fáciles + movilidad + 3 strides cuesta arriba.",
          steps: [
            "6 × 4 min en pendiente corrible (6-10 %) a RPE 8. Pulso hacia {FC_T} al final de cada una.",
            "Recupera bajando con trote suave (~3 min).",
            "Enfriamiento: 2 km muy suaves.",
          ],
          claves: ["La sexta debe llegar igual de lejos que la primera."],
        }),
        up("legsMaint", "normal", PM),
      ],
      wed: [easy(9)],
      thu: [easy(8, { strides: true })],
      fri: [up("upperB")],
      sat: [trail("Simulación controlada", 16, 800, {
        purpose: "Ensayo general: misma hora, ropa, zapatillas, desayuno y geles que el 24 de enero.",
        steps: [
          "Sal a las 6:30 am, como en la carrera.",
          "Subidas a RPE 6-7, con el cambio de trote a caminata que usarás ese día.",
          "Bajadas fluidas pero con reserva: NO al 100 %.",
          "1 gel cada 25 min y 400-600 ml por hora.",
        ],
        claves: ["Terminas con ganas de más. Si te vacías hoy, lo pagas en la carrera."],
      })],
      sun: [up("upperC", "normal", OPT), cross(30)],
    },
  },
  {
    n: 4, phase: "race", focus: "Descarga + Ultravolcanes",
    note: "El volumen baja a la mitad; la intensidad se mantiene en dosis cortas. Sin piernas en el gimnasio. Confirma en el organizador la entrega de kits, el transporte y el equipo obligatorio de 2027.",
    days: {
      mon: [up("upperA", "taper")],
      tue: [quality("4 × 3 min en cuesta a umbral", 8, "T", {
        dplus: 120,
        purpose: "Recordarle a las piernas la subida fuerte sin generar fatiga.",
        steps: ["4 × 3 min cuesta arriba a RPE 7 ({FC_T}).", "Recupera bajando suave, casi caminando."],
      })],
      wed: [easy(6)],
      thu: [easy(5, { strides: true })],
      fri: [rest("Descanso · carga de carbohidratos", "7-8 g de carbohidratos por kg hoy y mañana (≈540-620 g al día). Poca fibra y grasa. Es la noche de sueño que más cuenta.")],
      sat: [shakeout(3, { claves: ["Revisa el equipo obligatorio pieza por pieza y deja el chaleco listo.", "Si puedes, duerme cerca de Cerro Verde: te ahorras el bus de madrugada."] })],
      sun: [trailRace()],
    },
  },
  {
    n: 5, phase: "rec", focus: "Recuperar de verdad",
    note: "Aquí se gana o se pierde la segunda carrera. No hay calidad en toda la semana. Prueba para volver a correr: bajar escaleras sin dolor en el cuádriceps. Si el miércoles no la pasas, espera al jueves o al sábado.",
    days: {
      mon: [rest("Descanso total", "Camina 20-30 min, come bien y duerme.")],
      tue: [cross(35, { optional: false, title: "35 min de bici muy suave", purpose: "Mover las piernas sin impacto para llegar suelto al miércoles." }), up("upperA", "deload")],
      wed: [easy(5, { optional: true, title: "5 km muy suaves · solo si no duele al bajar escaleras" })],
      thu: [easy(7)],
      fri: [up("upperB")],
      sat: [longRoad("Largo suave 14 km · plano", 14, "E", {
        purpose: "Volver al asfalto con volumen cómodo.",
        steps: ["Todo a {E}, pulso {FC_E}. Sin ningún tramo rápido.", "Si a los 5 km las piernas siguen pesadas, termina en 10."],
      })],
      sun: [up("upperC", "normal", OPT)],
    },
  },
  {
    n: 6, phase: "road", focus: "Afinar el ritmo de 21K",
    note: "La única semana de carga para el asfalto. No hace falta construir: tu bloque de maratón ya te dio el fondo. Solo hay que recordar el ritmo.",
    days: {
      mon: [up("upperA")],
      tue: [
        quality("5 × 1.6 km a ritmo umbral (T)", 13, "T", {
          purpose: "Umbral: el factor que más pesa en una media maratón.",
          steps: ["5 × 1.6 km a {T} (pulso {FC_T}) con 90 s de trote suave.", "RPE 7: frases cortas, no conversación."],
          claves: ["Si no sostienes {T} en la cuarta, tu ritmo de 21K es más lento: ajusta la marca en la pestaña Ritmos."],
        }),
        up("legsLight", "normal", PM),
      ],
      wed: [easy(9)],
      thu: [easy(8, { strides: true })],
      fri: [up("upperB")],
      sat: [longRoad("17 km con 3 × 3 km a ritmo de 21K", 17, "H", {
        purpose: "Ensayo general del 21K: hora, desayuno, geles, zapatillas y ritmo.",
        steps: [
          "Km 1-4 fáciles.",
          "3 × 3 km a {H} con 1 km fácil entre bloques (km 5-15).",
          "Km 16-17 fáciles.",
          "1 gel 10 min antes de salir y otro en el minuto 40.",
        ],
        claves: ["Si puedes, hazlo a las 4:30 am en la carretera de La Libertad: aprendes el recorrido y te acostumbras a la humedad.", "Si {H} se siente controlado en el tercer bloque, {HGOAL} es realista."],
      })],
      sun: [up("upperC", "normal", OPT), cross(30)],
    },
  },
  {
    n: 7, phase: "race", focus: "Descarga + 21K Maratón El Salvador",
    note: "Mitad de volumen, mismo ritmo. Adelanta la hora de dormir 30 min cada noche: el domingo la alarma suena a la 1:45 am.",
    days: {
      mon: [up("upperA", "taper")],
      tue: [quality("3 × 1.6 km a ritmo de 21K", 8, "H", {
        purpose: "Grabar el ritmo de carrera sin costo de fatiga.",
        steps: ["3 × 1.6 km a {H} con 2 min de trote suave."],
        claves: ["Debe sentirse fácil. Si te emocionas, frena."],
      })],
      wed: [easy(6)],
      thu: [easy(5, { strides: true })],
      fri: [rest("Descanso · come bien", "Sube los carbohidratos hoy y mañana (≈7 g/kg, unos 540 g al día). Poca fibra. Es la noche de sueño que más cuenta.")],
      sat: [shakeout(3, { claves: ["Cena temprano (5:30-6:00 pm) y acuéstate a las 7:30-8:00 pm.", "Deja listos dorsal, geles, zapatillas y desayuno."] })],
      sun: [halfRace()],
    },
  },
];

const slug = (s) => (s.kind === "strength" ? s.routine : s.kind);

// Asigna ids estables y títulos de fuerza
export const WEEKS = RAW.map((w) => ({
  ...w,
  days: Object.fromEntries(
    Object.entries(w.days).map(([day, list]) => [
      day,
      list.map((s) => ({
        ...s,
        id: `w${w.n}-${day}-${slug(s)}`,
        title: s.kind === "strength" ? routineFor(s.routine, s.variant).title : s.title,
      })),
    ])
  ),
}));

export const TOTAL_WEEKS = WEEKS.length;
