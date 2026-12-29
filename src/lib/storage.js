// Persistencia local (por dispositivo) + respaldo exportable/importable en JSON.
const KEY = "plan21k-v1";
const OLD_KEY = "maraton27-v1"; // app del plan de maratón: se heredan sus ritmos y pulsos
const isObj = (o) => !!o && typeof o === "object" && !Array.isArray(o);

export const emptyState = () => ({ version: 1, done: {}, logs: {}, settings: null, updatedAt: null });

export function normalize(obj) {
  if (!isObj(obj)) throw new Error("Formato inválido");
  return {
    version: 1,
    done: isObj(obj.done) ? obj.done : {},
    logs: isObj(obj.logs) ? obj.logs : {},
    settings: isObj(obj.settings) ? obj.settings : null,
    updatedAt: typeof obj.updatedAt === "string" ? obj.updatedAt : null,
  };
}

export function loadState(store = globalThis.localStorage) {
  try {
    const raw = store?.getItem(KEY);
    if (raw) return normalize(JSON.parse(raw));
    const old = store?.getItem(OLD_KEY);
    const prev = old ? normalize(JSON.parse(old)).settings : null;
    // el objetivo manual anterior era de 42K: no se hereda
    return { ...emptyState(), settings: prev ? { ...prev, goalOverride: "" } : null };
  } catch {
    return emptyState();
  }
}

export function saveState(state, store = globalThis.localStorage) {
  try {
    store.setItem(KEY, JSON.stringify({ ...state, updatedAt: new Date().toISOString() }));
    return true;
  } catch {
    return false;
  }
}

export function parseBackup(text) {
  const obj = JSON.parse(text);
  if (!isObj(obj) || (!isObj(obj.done) && !isObj(obj.logs))) {
    throw new Error("El archivo no parece un respaldo de esta app.");
  }
  return normalize(obj);
}

export const backupFileName = (d = new Date()) =>
  `respaldo-plan21k-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}.json`;
