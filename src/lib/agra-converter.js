export const agraPostBaseMatras = new Set([
  "ा",
  "ि",
  "ी",
  "ु",
  "ू",
  "ृ",
  "ॄ",
  "ॅ",
  "े",
  "ै",
  "ॉ",
  "ो",
  "ौ",
  "ं",
  "ँ",
  "ः",
  "़",
]);

export function createAgraState(
  text = "",
  pendingMatra = "",
  pendingComposition = false,
) {
  return {
    text,
    cursor: text.length,
    pendingMatra,
    pendingComposition,
    history: [{ text, cursor: text.length, pendingMatra, pendingComposition }],
  };
}

function cloneSnapshot(state) {
  return {
    text: state.text,
    cursor: state.cursor,
    pendingMatra: state.pendingMatra,
    pendingComposition: state.pendingComposition,
  };
}

export function applyAgraUnicodeState(state, output) {
  if (!output) return state;

  let nextText = state.text;
  let nextPending = state.pendingMatra;
  let nextPendingComposition = false;

  if (state.pendingMatra === "ि") {
    if (output === " " || output === "\n") {
      nextText = `${state.text}${output}`;
      nextPending = "";
    } else if (["ं", "ँ", "ः", "़"].includes(output)) {
      nextText = `${state.text}ि${output}`;
      nextPending = "";
    } else if (output === "ी") {
      nextText = state.text.endsWith("ि")
        ? `${state.text.slice(0, -1)}ी`
        : `${state.text}${output}`;
      nextPending = "";
    } else if (agraPostBaseMatras.has(output)) {
      nextPending = "";
      nextText = state.text;
    } else {
      nextText = `${state.text}${output}ि`;
      nextPending = "";
    }
  } else if (output === "ि") {
    if (state.text.endsWith("अ")) {
      nextText = `${state.text.slice(0, -1)}इ`;
    } else if (state.text && !/\s$/u.test(state.text)) {
      nextText = `${state.text}ि`;
    } else {
      nextPending = "ि";
    }
  } else if (
    state.text.endsWith("अ") &&
    ["ी", "ु", "ू", "े", "ै"].includes(output)
  ) {
    const independentVowels = {
      "ी": "ई",
      "ु": "उ",
      "ू": "ऊ",
      "े": "ए",
      "ै": "ऐ",
    };
    nextText = `${state.text.slice(0, -1)}${independentVowels[output]}`;
  } else if (output === "ा") {
    nextText = state.text.endsWith("अ")
      ? `${state.text.slice(0, -1)}आ`
      : `${state.text}${output}`;
    nextPendingComposition = true;
  } else if (output === "े") {
    if (state.pendingComposition && state.text.endsWith("आ")) {
      nextText = `${state.text.slice(0, -1)}ओ`;
    } else if (state.pendingComposition && state.text.endsWith("ा")) {
      nextText = `${state.text.slice(0, -1)}ो`;
    } else {
      nextText = `${state.text}${output}`;
    }
  } else if (output === "ै") {
    if (state.pendingComposition && state.text.endsWith("आ")) {
      nextText = `${state.text.slice(0, -1)}औ`;
    } else if (state.pendingComposition && state.text.endsWith("ा")) {
      nextText = `${state.text.slice(0, -1)}ौ`;
    } else {
      nextText = `${state.text}${output}`;
    }
  } else if (output === "ी" && state.text.endsWith("ि")) {
    nextText = `${state.text.slice(0, -1)}ी`;
  } else if (agraPostBaseMatras.has(output) && state.text) {
    nextText = `${state.text}${output}`;
  } else {
    nextText = `${state.text}${output}`;
  }

  const snapshot = cloneSnapshot({
    text: nextText,
    cursor: nextText.length,
    pendingMatra: nextPending,
    pendingComposition: nextPendingComposition,
  });
  return {
    text: snapshot.text,
    cursor: snapshot.cursor,
    pendingMatra: snapshot.pendingMatra,
    pendingComposition: snapshot.pendingComposition,
    history: [...state.history, snapshot],
  };
}

export function applyAgraUnicodeAtSelection(state, output, start, end = start) {
  const selectionStart = Math.max(0, Math.min(start, state.text.length));
  const selectionEnd = Math.max(selectionStart, Math.min(end, state.text.length));
  if (
    selectionStart === state.text.length &&
    selectionEnd === selectionStart
  ) {
    return applyAgraUnicodeState(state, output);
  }

  const prefix = state.text.slice(0, selectionStart);
  const suffix = state.text.slice(selectionEnd);
  const preservePending =
    selectionStart === selectionEnd && selectionStart === state.cursor;
  const converted = applyAgraUnicodeState(
    {
      text: prefix,
      pendingMatra: preservePending ? state.pendingMatra : "",
      pendingComposition: preservePending ? state.pendingComposition : false,
      history: [],
    },
    output,
  );
  const snapshot = {
    text: `${converted.text}${suffix}`,
    cursor: converted.text.length,
    pendingMatra: converted.pendingMatra,
    pendingComposition: converted.pendingComposition,
  };
  return {
    ...snapshot,
    history: [...state.history, snapshot],
  };
}

export function deleteAgraUnicodeAtSelection(state, start, end = start) {
  const selectionStart = Math.max(0, Math.min(start, state.text.length));
  const selectionEnd = Math.max(selectionStart, Math.min(end, state.text.length));
  const prefix = state.text.slice(0, selectionStart);
  const suffix = state.text.slice(selectionEnd);
  let nextPrefix = prefix;
  if (selectionStart === selectionEnd) {
    const graphemes =
      typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
        ? Array.from(
            new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(
              prefix,
            ),
          ).map((part) => part.segment)
        : Array.from(prefix);
    if (graphemes.length) {
      nextPrefix = prefix.slice(0, -graphemes.at(-1).length);
    }
  }
  if (nextPrefix === prefix && suffix === state.text.slice(selectionStart)) {
    return state;
  }
  const snapshot = {
    text: `${nextPrefix}${suffix}`,
    cursor: nextPrefix.length,
    pendingMatra: "",
    pendingComposition: false,
  };
  return {
    ...snapshot,
    history: [snapshot],
  };
}

export function backspaceAgraState(state) {
  if (state.history.length <= 1) {
    return deleteAgraUnicodeAtSelection(state, state.cursor);
  }

  const history = state.history.slice(0, -1);
  const snapshot = history.at(-1);
  return {
    text: snapshot.text,
    cursor: snapshot.cursor,
    pendingMatra: snapshot.pendingMatra,
    pendingComposition: snapshot.pendingComposition,
    history,
  };
}
