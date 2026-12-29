import { describe, it, expect } from "vitest";
import { totals, weekKmDone, kmDoneFor, paceFromLog, plannedKm, dashboard } from "./stats.js";
import { loadState, saveState, parseBackup, emptyState } from "./storage.js";
import { locate } from "./dates.js";
import { WEEKS } from "../data/plan.js";

const w1 = WEEKS[0];
const run = w1.days.sat[0];
const opt = WEEKS[1].days.sat.find((s) => s.optional);

describe("estadísticas", () => {
  it("usa los km reales registrados si existen", () => {
    const st = { ...emptyState(), done: { [run.id]: true }, logs: { [run.id]: { km: "13,5" } } };
    expect(kmDoneFor(run, st)).toBe(13.5);
    expect(kmDoneFor(run, { ...st, logs: {} })).toBe(run.km);
    expect(kmDoneFor(run, emptyState())).toBe(0);
  });

  it("las opcionales suman km como extra pero no cuentan en el total de sesiones", () => {
    const base = totals(WEEKS, emptyState());
    const withOpt = totals(WEEKS, { ...emptyState(), done: { [opt.id]: true } });
    expect(withOpt.req).toBe(base.req);
    expect(withOpt.reqDone).toBe(0);
    expect(withOpt.optDone).toBe(1);
    expect(weekKmDone(WEEKS[1], { ...emptyState(), done: { [opt.id]: true } })).toBe(opt.km);
    expect(plannedKm(WEEKS[1])).not.toBeCloseTo(plannedKm(WEEKS[1]) + opt.km);
  });

  it("los días de descanso no cuentan como sesiones", () => {
    const t = totals(WEEKS, emptyState());
    const rests = WEEKS.flatMap((w) => Object.values(w.days).flat()).filter((s) => s.kind === "rest").length;
    const all = WEEKS.flatMap((w) => Object.values(w.days).flat()).filter((s) => !s.optional).length;
    expect(t.req).toBe(all - rests);
  });

  it("calcula el ritmo medio del registro", () => {
    expect(paceFromLog({ km: "10", time: "55:40" })).toBe("5:34/km");
    expect(paceFromLog({ km: "21.1", time: "1:53:26" })).toBe("5:23/km");
    expect(paceFromLog({ km: "", time: "50:00" })).toBeNull();
    expect(paceFromLog({ km: "5", time: "abc" })).toBeNull();
  });
});

describe("almacenamiento", () => {
  const fakeStore = () => {
    const m = new Map();
    return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
  };

  it("guarda y recupera el estado", () => {
    const store = fakeStore();
    const st = { ...emptyState(), done: { a: true }, logs: { a: { km: "5" } } };
    expect(saveState(st, store)).toBe(true);
    const back = loadState(store);
    expect(back.done).toEqual({ a: true });
    expect(back.logs.a.km).toBe("5");
    expect(back.updatedAt).toBeTruthy();
  });

  it("un almacenamiento corrupto no rompe la app", () => {
    const store = fakeStore();
    store.setItem("plan21k-v1", "{no es json");
    expect(loadState(store)).toEqual(emptyState());
  });

  it("hereda ritmos de la app anterior, sin el objetivo de 42K ni el progreso", () => {
    const store = fakeStore();
    store.setItem("maraton27-v1", JSON.stringify({ done: { a: true }, logs: {}, settings: { testDist: 10000, testTime: "50:00", goalOverride: "3:50:00" } }));
    const st = loadState(store);
    expect(st.settings).toMatchObject({ testDist: 10000, testTime: "50:00", goalOverride: "" });
    expect(st.done).toEqual({});
  });

  it("parseBackup valida el archivo", () => {
    expect(() => parseBackup('{"foo":1}')).toThrow();
    expect(() => parseBackup("[]")).toThrow();
    expect(parseBackup('{"done":{"x":true}}').done).toEqual({ x: true });
  });
});

describe("ubicación en el calendario", () => {
  it("antes, durante y después del plan", () => {
    expect(locate(new Date(2026, 11, 27), 7)).toMatchObject({ status: "before", daysToStart: 1 });
    expect(locate(new Date(2026, 11, 30), 7)).toMatchObject({ status: "during", week: 1, day: "wed" });
    expect(locate(new Date(2027, 0, 24), 7)).toMatchObject({ status: "during", week: 4, day: "sun" });
    expect(locate(new Date(2027, 1, 14), 7)).toMatchObject({ status: "during", week: 7, day: "sun" });
    expect(locate(new Date(2027, 1, 15), 7)).toMatchObject({ status: "after" });
  });
});

describe("dashboard", () => {
  const [run1] = WEEKS[0].days.wed;
  const legs = WEEKS[1].days.mon[1];
  const st = { ...emptyState(), done: { [run1.id]: true }, logs: { [run1.id]: { km: "8.2", rpe: 4 }, [legs.id]: { ex: { bulg: "2×12 kg" } } } };
  it("adherencia, últimos 7 días y última carga", () => {
    const d = dashboard(WEEKS, st, new Date(2027, 0, 1));
    expect(d.due).toBe(2);
    expect(d.dueDone).toBe(1);
    expect(d.last7).toMatchObject({ km: 8.2, sessions: 1, rpe: 4 });
    expect(d.lastLoad("bulg").value).toBe("2×12 kg");
  });
  it("antes de empezar no hay adherencia", () => {
    expect(dashboard(WEEKS, emptyState(), new Date(2026, 11, 29)).adherence).toBeNull();
  });
});
