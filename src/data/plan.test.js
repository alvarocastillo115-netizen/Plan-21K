import { describe, it, expect } from "vitest";
import { WEEKS, PHASES } from "./plan.js";
import { routineFor } from "./strength.js";
import { RACES, DEFAULT_SETTINGS } from "../config.js";
import { computeTraining } from "../lib/paces.js";
import { DAY_KEYS, sessionDate, startDate, fromParts, daysBetween } from "../lib/dates.js";
import { allSessions, plannedKm } from "../lib/stats.js";

const tokens = computeTraining(DEFAULT_SETTINGS).tokens;
const flat = WEEKS.flatMap((w) => DAY_KEYS.flatMap((d) => (w.days[d] || []).map((s) => ({ s, w, d, date: sessionDate(w.n, d) }))));
const hard = (s) => !s.optional && (s.kind === "race" || ["T", "I", "H", "mix"].includes(s.intensity));
const trainingKm = (w) => allSessions(w).filter((s) => s.kind === "run" && !s.optional).reduce((a, s) => a + s.km, 0);

describe("calendario", () => {
  it("empieza un lunes y la primera sesión es el miércoles 30 dic 2026", () => {
    expect(startDate().getDay()).toBe(1);
    expect(flat[0].date.toDateString()).toBe(new Date(2026, 11, 30).toDateString());
  });
  it("las dos carreras caen en su fecha, ambas domingo", () => {
    const races = flat.filter((x) => x.s.kind === "race");
    expect(races).toHaveLength(2);
    races.forEach((r, i) => {
      expect(daysBetween(r.date, fromParts(RACES[i].date))).toBe(0);
      expect(r.date.getDay()).toBe(0);
    });
  });
  it("solo se corre martes, miércoles, jueves y sábado (salvo carreras)", () => {
    for (const { s, d } of flat) if (s.km > 0 && s.kind !== "race") expect(["tue", "wed", "thu", "sat"], s.id).toContain(d);
  });
  it("Guatemala (7-10 ene): nada obligatorio", () => {
    for (const x of flat.filter((y) => y.w.n === 2 && ["thu", "fri", "sat", "sun"].includes(y.d))) expect(x.s.kind === "rest" || x.s.optional).toBe(true);
  });
});

describe("integridad", () => {
  it("ids únicos, fases válidas, rutinas existentes y detalle completo", () => {
    const ids = flat.map((x) => x.s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const w of WEEKS) expect(PHASES[w.phase]).toBeTruthy();
    for (const { s } of flat) {
      if (s.kind === "strength") expect(routineFor(s.routine, s.variant).exercises.length).toBeGreaterThan(0);
      else {
        expect(s.det.objetivo && s.det.calentamiento).toBeTruthy();
        expect(s.det.ejecucion.length && s.det.claves.length).toBeGreaterThan(0);
      }
    }
  });
  it("todos los tokens de ritmo se resuelven", () => {
    const text = JSON.stringify(WEEKS);
    for (const [, k] of text.matchAll(/\{([A-Z_]+)\}/g)) expect(tokens[k], k).toBeDefined();
  });
});

describe("carga", () => {
  it("nunca hay dos días duros seguidos", () => {
    const days = new Set(flat.filter((x) => hard(x.s)).map((x) => daysBetween(startDate(), x.date)));
    for (const i of days) expect(days.has(i + 1)).toBe(false);
  });
  it("ningún entreno supera los 24 km que ya corriste", () => {
    for (const { s } of flat) if (s.kind === "run") expect(s.km).toBeLessThanOrEqual(24);
  });
  it("último entreno con ≥500 m D+ al menos 8 días antes de Ultravolcanes", () => {
    const last = flat.filter((x) => x.s.kind === "run" && x.s.dplus >= 500).at(-1);
    expect(daysBetween(last.date, fromParts(RACES[0].date))).toBeGreaterThanOrEqual(8);
  });
  it("descarga: 40-60 % menos volumen de entreno en cada semana de carrera", () => {
    for (const [race, prev] of [[4, 3], [7, 6]]) {
      const r = trainingKm(WEEKS[race - 1]) / trainingKm(WEEKS[prev - 1]);
      expect(r).toBeGreaterThanOrEqual(0.4);
      expect(r).toBeLessThanOrEqual(0.6);
    }
  });
  it("sin calidad ni piernas en la semana de recuperación; sin piernas en semanas de carrera", () => {
    expect(allSessions(WEEKS[4]).some(hard)).toBe(false);
    for (const n of [4, 5, 7]) expect(allSessions(WEEKS[n - 1]).some((s) => s.routine?.startsWith("legs"))).toBe(false);
    expect(plannedKm(WEEKS[4])).toBeLessThan(25);
  });
  it("la fuerza de piernas nunca va el día antes de una sesión dura", () => {
    for (const x of flat.filter((y) => y.s.routine?.startsWith("legs")))
      expect(flat.some((y) => daysBetween(x.date, y.date) === 1 && hard(y.s)), x.s.id).toBe(false);
  });
});
