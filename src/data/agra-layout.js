export const agraNormal = {
  "`": null,
  "1": "1",
  "2": "2",
  "3": "3",
  "4": "4",
  "5": "5",
  "6": "6",
  "7": "7",
  "8": "8",
  "9": "9",
  "0": "0",
  "-": ".",
  "=": "त्र",
  q: "ु",
  w: "ू",
  e: "म",
  r: "त",
  t: "ज",
  y: "ल",
  u: "न",
  i: "प",
  o: "व",
  p: "च",
  "[": "ख",
  "]": ",",
  "\\": "?",
  a: "ं",
  s: "े",
  d: "क",
  f: "ि",
  g: "ह",
  h: "ी",
  j: "र",
  k: "ा",
  l: "स",
  ";": "य",
  "'": "श",
  z: "्",
  x: "ग",
  c: "ब",
  v: "अ",
  b: "इ",
  n: "द",
  m: "उ",
  ",": "ए",
  ".": "ण",
  "/": "ध",
};

export const agraShift = {
  "~": null,
  "!": "!",
  "@": "/",
  "#": "रू",
  "$": "+",
  "%": ":",
  "^": null,
  "&": "-",
  "*": null,
  "(": ";",
  ")": "क्ष",
  _: "ज्ञ",
  "+": ".",
  Q: "फ",
  W: "ॅ",
  E: "म्",
  R: "त्",
  T: "ज्",
  Y: "ल्",
  U: "न्",
  I: "प्",
  O: "व्",
  P: "च्",
  "{": "ष",
  "}": null,
  "|": "घ",
  A: "।",
  S: "ै",
  D: "क्",
  F: "थ",
  G: "ळ",
  H: "भ",
  J: "श्र",
  K: "ज्ञ",
  L: "र्",
  ":": "रू",
  '"': null,
  Z: null,
  X: "ग्",
  C: "ब्",
  V: "ट",
  B: "ठ",
  N: "छ",
  M: "ड",
  "<": "ढ",
  ">": "झ",
  "?": "ष",
};

const physicalKeysByCode = {
  Backquote: "`",
  Digit1: "1",
  Digit2: "2",
  Digit3: "3",
  Digit4: "4",
  Digit5: "5",
  Digit6: "6",
  Digit7: "7",
  Digit8: "8",
  Digit9: "9",
  Digit0: "0",
  Minus: "-",
  Equal: "=",
  BracketLeft: "[",
  BracketRight: "]",
  Backslash: "\\",
  Semicolon: ";",
  Quote: "'",
  Comma: ",",
  Period: ".",
  Slash: "/",
};

export function getAgraMappedOutput(event) {
  if (event.code === "Space") return " ";
  if (event.code === "Enter") return "\n";

  const altGraph =
    event.getModifierState?.("AltGraph") ||
    (event.altKey && event.ctrlKey);
  if (altGraph && event.code === "KeyN") {
    return event.shiftKey ? "़" : "ँ";
  }

  const capsLock = event.getModifierState?.("CapsLock") || false;
  const isLetter = /^Key[A-Z]$/.test(event.code);
  const shift = isLetter
    ? Boolean(event.shiftKey) !== Boolean(capsLock)
    : Boolean(event.shiftKey);
  const key =
    physicalKeysByCode[event.code] ||
    (isLetter
      ? event.code.slice(3).toLowerCase()
      : event.code.startsWith("Digit")
        ? event.code.slice(5)
        : null);
  if (!key) return null;

  const layer = shift ? agraShift : agraNormal;
  const keyLabel =
    shift && key.length === 1 && /[a-z]/.test(key)
      ? key.toUpperCase()
      : shift && key === "["
        ? "{"
        : shift && key === "]"
          ? "}"
          : shift && key === "\\"
            ? "|"
            : shift && key === ";"
              ? ":"
              : shift && key === "'"
                ? '"'
                : shift && key === ","
                  ? "<"
                  : shift && key === "."
                    ? ">"
                    : shift && key === "/"
                      ? "?"
                      : shift && key === "-"
                        ? "_"
                        : shift && key === "="
                          ? "+"
                          : shift && /^[0-9]$/.test(key)
                            ? "!@#$%^&*()"[Number(key) === 0 ? 9 : Number(key) - 1]
                            : key;

  return Object.hasOwn(layer, keyLabel) ? layer[keyLabel] : null;
}

export const agraNormalKeyMap = agraNormal;
export const agraShiftKeyMap = agraShift;
export const agraKeyMap = { ...agraNormal, ...agraShift };
