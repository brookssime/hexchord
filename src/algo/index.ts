type RGB = {
  r: number;
  g: number;
  b: number;
};

const validateHex = (hex: string) => {
  let validate = new RegExp("^#[a-fA-F0-9]{6}|[a-zA-Z0-9]{3}$");

  if (!hex || !validate.test(hex)) {
    throw new Error(`Invalid hex code: ${hex}`);
  }
  return hex;
};

const hexToDec = (h: string) => {
  return parseInt(h, 16);
};

export const hexToRGB = (hex: string): RGB => {
  let _hex = validateHex(hex);

  _hex = _hex.slice(1);

  if (_hex.length === 3) {
    _hex = _hex + _hex;
  }

  let red = _hex.slice(0, 2);
  let green = _hex.slice(2, 4);
  let blue = _hex.slice(4, 6);

  return {
    r: hexToDec(red),
    g: hexToDec(green),
    b: hexToDec(blue),
  };
};

interface Chord {
  rootNote: string;
  chordType: string;
  extension: string;
}

export const RGBtoChord = ({ r, g, b }: RGB): Chord => {
  const notes = [
    "C",
    "C#",
    "D",
    "D#",
    "E",
    "F",
    "F#",
    "G",
    "G#",
    "A",
    "A#",
    "B",
  ];
  const rootNote = notes[Math.floor((r / 255) * 11)];

  const chordTypes = ["major", "minor", "diminished", "augmented"];
  const chordType = chordTypes[Math.floor((g / 255) * 3)];

  const inversions = ["", "7", "9", "11"];
  const extension = inversions[Math.floor((b / 255) * 3)];

  return { rootNote, chordType, extension };
};

export const buildChordStr = ({ rootNote, chordType, extension }: Chord) => {
  let chordStr = rootNote;

  switch (chordType) {
    case "major":
      chordStr += "";
      break;
    case "minor":
      chordStr += "-";
      break;
    case "diminished":
      chordStr += "o";
      break;
    case "augmented":
      chordStr += "aug";
  }

  if (chordType !== "augmented" && chordType !== "diminished") {
    chordStr += extension;
  }

  return chordStr;
};

export const transformHexCode = (hex: string) => {
  if (hex === "") {
    return hex;
  }
  const rgb = hexToRGB(hex);
  const chord = RGBtoChord(rgb);
  return buildChordStr(chord);
};
