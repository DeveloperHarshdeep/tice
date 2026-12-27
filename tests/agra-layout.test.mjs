import assert from "node:assert/strict";
import test from "node:test";
import { agraNormal, agraShift, getAgraMappedOutput } from "../src/data/agra-layout.js";
import {
  applyAgraUnicodeAtSelection,
  applyAgraUnicodeState,
  backspaceAgraState,
  createAgraState,
  deleteAgraUnicodeAtSelection,
} from "../src/lib/agra-converter.js";
import { hindiParagraphsByChapter } from "../src/data/typing/paragraphs/hindi.js";

const normalCode = {
  "`": "Backquote",
  ...Object.fromEntries(Array.from({ length: 10 }, (_, index) => {
    const digit = String((index + 1) % 10);
    return [digit, `Digit${digit}`];
  })),
  "-": "Minus",
  "=": "Equal",
  "[": "BracketLeft",
  "]": "BracketRight",
  "\\": "Backslash",
  ";": "Semicolon",
  "'": "Quote",
  ",": "Comma",
  ".": "Period",
  "/": "Slash",
  ...Object.fromEntries(
    [..."abcdefghijklmnopqrstuvwxyz"].map((letter) => [
      letter,
      `Key${letter.toUpperCase()}`,
    ]),
  ),
};

const shiftedPhysicalKey = {
  "~": "`",
  "!": "1",
  "@": "2",
  "#": "3",
  "$": "4",
  "%": "5",
  "^": "6",
  "&": "7",
  "*": "8",
  "(": "9",
  ")": "0",
  _: "-",
  "+": "=",
  "{": "[",
  "}": "]",
  "|": "\\",
  ":": ";",
  '"': "'",
  "<": ",",
  ">": ".",
  "?": "/",
};

function keyboardEvent(key, { shift = false, altGraph = false } = {}) {
  if (key === " ") {
    return {
      code: "Space",
      key,
      shiftKey: shift,
      altKey: altGraph,
      ctrlKey: altGraph,
      getModifierState: () => false,
    };
  }

  const physicalKey = shift
    ? shiftedPhysicalKey[key] || key.toLowerCase()
    : key;
  const code = normalCode[physicalKey];
  if (!code) throw new Error(`No physical code for ${key}`);
  return {
    code,
    key,
    shiftKey: shift,
    altKey: altGraph,
    ctrlKey: altGraph,
    getModifierState: (modifier) =>
      modifier === "AltGraph" && altGraph,
  };
}

function typeKeys(keys) {
  return keys.reduce(
    (state, key) =>
      applyAgraUnicodeState(
        state,
        getAgraMappedOutput(
          keyboardEvent(key.key, {
            shift: key.shift,
            altGraph: key.altGraph,
          }),
        ),
      ),
    createAgraState(),
  );
}

const normalKeys = Object.keys(agraNormal);
const shiftKeys = Object.keys(agraShift);

test("Agra exposes all 47 physical key positions in each layer", () => {
  assert.equal(normalKeys.length, 47);
  assert.equal(shiftKeys.length, 47);
  assert.equal(new Set(normalKeys).size, 47);
  assert.equal(new Set(shiftKeys).size, 47);
});

test("Agra map output matches physical keyboard events for each chart key", () => {
  for (const [key, expected] of Object.entries(agraNormal)) {
    assert.equal(
      getAgraMappedOutput(keyboardEvent(key)),
      expected,
      `normal ${key}`,
    );
  }
  for (const [key, expected] of Object.entries(agraShift)) {
    assert.equal(
      getAgraMappedOutput(keyboardEvent(key, { shift: true })),
      expected,
      `shift ${key}`,
    );
  }
});

test("Agra combines matras and conjuncts in Unicode and can undo each key", () => {
  const sequences = [
    { keys: [{ key: "d" }, { key: "k" }], expected: "का" },
    { keys: [{ key: "d" }, { key: "s" }], expected: "के" },
    { keys: [{ key: "d" }, { key: "S", shift: true }], expected: "कै" },
    { keys: [{ key: "d" }, { key: "k" }, { key: "s" }], expected: "को" },
    {
      keys: [{ key: "d" }, { key: "k" }, { key: "S", shift: true }],
      expected: "कौ",
    },
    { keys: [{ key: "v" }, { key: "k" }, { key: "s" }], expected: "ओ" },
    {
      keys: [{ key: "v" }, { key: "k" }, { key: "S", shift: true }],
      expected: "औ",
    },
    { keys: [{ key: "f" }, { key: "d" }], expected: "कि" },
    { keys: [{ key: "f" }, { key: "d" }, { key: "h" }], expected: "की" },
    { keys: [{ key: "v" }, { key: "f" }], expected: "इ" },
    { keys: [{ key: "v" }, { key: "h" }], expected: "ई" },
    { keys: [{ key: "v" }, { key: "q" }], expected: "उ" },
    { keys: [{ key: "v" }, { key: "w" }], expected: "ऊ" },
    { keys: [{ key: "v" }, { key: "s" }], expected: "ए" },
    { keys: [{ key: "v" }, { key: "S", shift: true }], expected: "ऐ" },
    { keys: [{ key: "J", shift: true }], expected: "श्र" },
    { keys: [{ key: "K", shift: true }], expected: "ज्ञ" },
    { keys: [{ key: "=" }], expected: "त्र" },
    {
      keys: [
        { key: "e" },
        { key: "k" },
        { key: "S", shift: true },
        { key: "l" },
        { key: "e" },
      ],
      expected: "मौसम",
    },
    {
      keys: [
        { key: "d" },
        { key: "k" },
        { key: "S", shift: true },
        { key: "'", },
        { key: "y" },
      ],
      expected: "कौशल",
    },
    { keys: [{ key: "g" }, { key: "f" }, { key: "a" }, { key: "n" }, { key: "h" }], expected: "हिंदी" },
    { keys: [{ key: "e" }, { key: "k" }, { key: "n", altGraph: true }], expected: "माँ" },
    {
      keys: [
        { key: "d" },
        { key: "N", shift: true, altGraph: true },
        { key: "y" },
        { key: "e" },
      ],
      expected: "क़लम",
    },
  ];

  for (const { keys, expected } of sequences) {
    assert.equal(typeKeys(keys).text.normalize("NFC"), expected.normalize("NFC"));
  }

  let state = typeKeys([
    { key: "d" },
    { key: "k" },
    { key: "S", shift: true },
  ]);
  assert.equal(state.text, "कौ");
  state = backspaceAgraState(state);
  assert.equal(state.text, "का");
  state = backspaceAgraState(state);
  assert.equal(state.text, "क");

  assert.equal(typeKeys([{ key: "d" }, { key: "k" }, { key: "s" }, { key: " " }]).text, "को ");
});

test("Agra typing replaces selections and composes at the caret", () => {
  const selected = applyAgraUnicodeAtSelection(
    createAgraState("कX"),
    "ा",
    1,
  );
  assert.equal(selected.text, "काX");
  assert.equal(selected.cursor, 2);

  const replaced = applyAgraUnicodeAtSelection(
    createAgraState("तX"),
    "क",
    0,
    1,
  );
  assert.equal(replaced.text, "कX");

  const deleted = deleteAgraUnicodeAtSelection(
    createAgraState("कX"),
    0,
    1,
  );
  assert.equal(deleted.text, "X");
  assert.equal(deleted.cursor, 0);

  const deletedConjunct = deleteAgraUnicodeAtSelection(
    createAgraState("श्रX"),
    "श्र".length,
  );
  assert.equal(deletedConjunct.text, "X");
  assert.equal(deletedConjunct.cursor, 0);
});

test("Hindi chapter paragraph data is audited for clusters absent from the chart", () => {
  const knownOutputs = new Set([
    ...Object.values(agraNormal),
    ...Object.values(agraShift),
    "ो",
    "ौ",
    "ओ",
    "औ",
    "आ",
    "इ",
    "ई",
    "उ",
    "ऊ",
    "ए",
    "ऐ",
    "कि",
    "की",
    "के",
    "कै",
    "का",
    "त्र",
    "श्र",
    "ज्ञ",
    "क्ष",
    "ँ",
    "़",
    " ",
  ]);
  const publishedText = Object.values(hindiParagraphsByChapter).flat().join("");
  const unmapped = [...new Set(publishedText)].filter(
    (character) => !knownOutputs.has(character),
  );

  assert.ok(!unmapped.includes("श"), "the chart's apostrophe key maps to श");
  assert.ok(unmapped.includes("ॆ"), "the short-e sign is not available on the chart");
  assert.ok(unmapped.includes("ञ"), "the chapter contains an unmapped consonant");
  assert.ok(unmapped.includes("०"), "Devanagari digits have no Agra chart mappings");
  assert.ok(unmapped.includes("०"), "Devanagari digits have no Agra chart mappings");
  assert.ok(typeKeys([
    { key: "e" },
    { key: "k" },
    { key: "S", shift: true },
    { key: "l" },
    { key: "e" },
  ]).text === "मौसम");
});
