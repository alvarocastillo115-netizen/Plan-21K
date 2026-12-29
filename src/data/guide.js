import { PROTEIN, ATHLETE } from "../config.js";

export const GUIDE = [
  {
    id: "estrategia",
    title: "Estrategia",
    items: [
      { t: "Primero la montaña, luego el ritmo", d: "Hasta el 24 de enero lo que falta es desnivel y bajadas. Entre las dos carreras hay 21 días: una semana para recuperar, una para afinar el ritmo de 21K y una de descarga." },
      { t: "Tu fondo ya está", d: "Con 24 km cómodos, ninguna de las dos distancias es un salto. Por eso ningún largo llega a 21 km: la carga va en el desnivel." },
      { t: "Dos carreras muy distintas", d: "Ultravolcanes: 20.8 km y ~1,113 m D+ según el organizador (edición 2026; UTMB Index registra 1,306 m). Maratón El Salvador 21K: ida y vuelta por la costa, ~56 m D+ según el GPX oficial de 2026." },
      { t: "Si una tiene que ceder", d: "El plan te deja correr fuerte en ambas. Si llegas a Ultravolcanes con molestias, corre a RPE 5-6 y guarda las piernas para el 14 de febrero." },
    ],
  },
  {
    id: "cardio",
    title: "¿Más días de cardio?",
    items: [
      { t: "No: 4 días de carrera bastan", d: "Ya sumas 4 carreras y 2-3 sesiones de fuerza. Con menos de 4 semanas para la primera carrera, un quinto día aporta poca forma y sí más impacto para tus tibias." },
      { t: "Lo que sí puedes sumar", d: "Un día opcional de 30 min de bici o elíptica suave, los domingos de las semanas 3 y 6. Es lo primero que se elimina si estás cansado." },
      { t: "El domingo es flexible", d: "Correr 4 días y hacer upper otros 3 te deja sin descanso. Por eso Superior C es opcional: si el sábado te dejó cargado, el domingo se descansa." },
    ],
  },
  {
    id: "fuerza",
    title: "Upper y piernas",
    items: [
      { t: "Lunes, viernes y domingo", d: "Lunes Superior A (fuerza), viernes Superior B (volumen), domingo Superior C (hombro, brazos y core, corta). Nada al fallo el viernes: el sábado es el largo." },
      { t: "Piernas: poco, pero no cero", d: "20-25 min en la tarde del martes (o del lunes si toca largo el miércoles). Protege cuádriceps y tibias. No hay piernas en las semanas de carrera ni en la de recuperación." },
      { t: `Proteína: ${PROTEIN.min}-${PROTEIN.max} g al día`, d: `1.6-2.0 g por kg (${ATHLETE.weightKg} kg), repartidos en 3-4 comidas.` },
    ],
  },
  {
    id: "montana",
    title: "Subir y bajar",
    items: [
      { t: "Caminar no es rendirse", d: "En pendientes muy empinadas, caminar gasta menos que correr a la misma velocidad vertical. Regla práctica: si trotando no avanzas más que caminando fuerte, camina." },
      { t: "Bajar se entrena", d: "Una sesión de bajadas reduce las agujetas y la pérdida de fuerza de las siguientes durante semanas. Por eso hay cuatro días con bajadas antes de la carrera y el último serio es 8 días antes." },
      { t: "Altura y frío", d: "Se corre alrededor de los 2,000 m (Ilamatepec llega a 2,381 m). El pulso irá más alto con el mismo esfuerzo: guíate por RPE. Al amanecer hace frío y viento." },
    ],
  },
  {
    id: "ritmos",
    title: "Tus ritmos y tu objetivo",
    items: [
      { t: "Entrena con marcas, no con el VO2 máx", d: "Un VO2 máx de 50-53 en el reloj correspondería en las tablas de Daniels a un 21K cercano a 1:30. Tu referencia guardada es 1:53. El plan usa la marca: si hiciste la prueba de 10K de diciembre, ponla en la pestaña Ritmos." },
      { t: "Tres objetivos para el 14 de febrero", d: "A: 1:53 (tu predicción de Garmin). B: menos de 2:00. C: mejorar los 5:47/km de tu media anterior (~2:02)." },
      { t: "Tiempo en Ultravolcanes", d: "Estimado: 3 h 20 min a 4 h. El desnivel cuesta aproximadamente como 11 km planos extra, más el terreno técnico. Úsalo para calcular comida y agua, no como meta." },
    ],
  },
  {
    id: "nutricion",
    title: "Nutrición",
    items: [
      { t: "Ultravolcanes", d: "1 gel cada 25 min (~50 g de carbohidratos por hora) y 400-600 ml por hora con electrolitos. Son 8-9 geles: lleva uno de sobra." },
      { t: "21K en asfalto", d: "1 gel 10 min antes, uno en el minuto 35 y otro en el 70. Agua en cada puesto." },
      { t: "Carga previa", d: "7-8 g de carbohidratos por kg al día (≈540-620 g) los dos días antes de Ultravolcanes; alrededor de 7 g por kg antes del 21K." },
      { t: "Desayuno", d: "80-115 g de carbohidratos fáciles de digerir, 2.5-3 h antes. Para Ultravolcanes, sobre las 3:45 am; para el 21K, a las 2:00 am." },
    ],
  },
  {
    id: "tibias",
    title: "Tibias: semáforo",
    items: [
      { t: "Verde (0-2/10)", d: "Se calienta y desaparece, y al día siguiente estás igual o mejor: sigue el plan." },
      { t: "Amarillo (3-4/10)", d: "O más molestia a la mañana siguiente: cambia la próxima sesión de calidad por bici y acorta el largo un 20-30 %." },
      { t: "Rojo", d: "Más de 4/10, cojeas, duele en UN PUNTO, de noche o al saltar en una pierna: para y ve al médico antes de volver a correr. Puede ser una fractura por estrés." },
    ],
  },
  {
    id: "logistica",
    title: "Logística y por confirmar",
    items: [
      { t: "Dorsal de 42K, carrera de 21K", d: "En las rutas de 2026 ambas distancias comparten los primeros 10.5 km: da la vuelta en el retorno del 21K, no sigas a los de 42K. Confirma dónde está y a qué hora sale el 42K. Al llegar, avisa al staff que terminaste, para que no te busquen en la ruta. Toma tu tiempo con tu reloj: el oficial puede salir como no finalizado." },
      { t: "Hora del 21K", d: "El sitio anuncia 4:30 am para el evento completo, no una hora por distancia. Tu plan anterior decía 4:00 am." },
      { t: "Ultravolcanes 2027", d: "Fecha y salida (24 de enero, 6:30 am, Cerro Verde) vienen de la ficha de Tikete. Distancia, desnivel, 4 puestos de abastecimiento y equipo obligatorio son los publicados para 2026." },
      { t: "Transporte", d: "En 2026 hubo bus desde San Salvador a las 3:30 am, por reserva. Confirma si se repite." },
    ],
  },
  {
    id: "reglas",
    title: "Reglas del plan",
    items: [
      { t: "Sesión perdida = sesión perdida", d: "No la recuperes acumulando. Si solo puedes salvar una por semana, que sea el largo." },
      { t: "Nunca dos duras seguidas", d: "Martes y sábado son los días fuertes. Si mueves uno, deja al menos un día fácil en medio." },
      { t: "Enfermedad", d: "Congestión: rodaje suave. Fiebre o pecho: descanso total." },
      { t: "Sueño", d: "7.5-8 h. Con 6-7 días activos por semana, es lo que hace que el plan funcione." },
    ],
  },
];

export const SOURCES = [
  { t: "Ultra Volcanes · Trail Runners El Salvador (edición 2026)", u: "https://trailrunnerselsalvador.com/ultra-volcanes/" },
  { t: "Ultravolcanes 2027 · Tikete", u: "https://tiketesv.com/evento/ultravolcanes-2027" },
  { t: "Ultravolcanes 21K 2026 · UTMB Index", u: "https://utmb.world/utmb-index/races/60582.ultravolcanesultravolcanes21km.2026" },
  { t: "Maratón El Salvador 2027", u: "https://maratonelsalvador.com/" },
  { t: "GPX oficial 21K 2026 · Maratón El Salvador", u: "https://maratonelsalvador.com/recorridos/21K-MES-2026.gpx" },
  { t: "Schuster Brandt Frandsen 2025 · saltos de distancia en una sesión y lesiones (5,205 corredores)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12421110" },
  { t: "Wang 2023 · descarga en deportes de resistencia (meta-análisis)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10171681/" },
  { t: "Khassetarash · efecto protector de repetir bajadas", u: "https://air.unimi.it/bitstream/2434/919482/2/Khassetarash%20et%20al_The%20repeated%20bout%20effect%20influences%20lower-extremity%20biomechanics%20during%20a%2030-min%20downhill%20run.pdf" },
  { t: "Trail corto: más allá del modelo clásico de resistencia (27 km)", u: "https://pubmed.ncbi.nlm.nih.gov/29077639/" },
  { t: "Predicción del rendimiento en trail corto: VO2máx y composición corporal", u: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6805720/" },
  { t: "Caminar o correr en subidas muy empinadas (Ortiz, Giovanelli y Kram 2017)", u: "https://pubmed.ncbi.nlm.nih.gov/28695271/" },
  { t: "Fuerza y economía de carrera (meta-análisis 2024)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11052887" },
  { t: "Spiering 2021 · dosis mínima para mantener fuerza", u: "https://pubmed.ncbi.nlm.nih.gov/33629972/" },
];
