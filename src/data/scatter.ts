/**
 * Așezarea chip-urilor pe desktop: o grilă invizibilă de 4 coloane, cu decalaje mici.
 *
 * Chip-urile late ocupă mai multe coloane. Decalajele pornesc dintr-un seed calculat din nume,
 * deci sunt aceleași la fiecare build și refresh. Fiecare chip se mișcă doar în celula lui,
 * așa că distanța minimă dintre două chip-uri e mereu cel puțin spațiul dintre celule.
 */
export interface PlacedChip {
  label: string;
  /** Poziția din layers.ts. Lista rămâne în ordinea asta, ca pe telefon să fie ordonată. */
  order: number;
  row: number;
  column: number;
  span: number;
  /** Poziția în celulă, în procente din spațiul liber: stânga-dreapta și sus-jos. */
  x: number;
  y: number;
}

export const GRID_COLUMNS = 4;
const MIN_ROWS = 4;

// Estimări în „em" de chip. Dacă un text iese totuși mai lat decât celula, trece pe două rânduri.
const COLUMN_WIDTH = 7.3;
const COLUMN_GAP = 0.7;
const CHIP_PADDING = 1.7;
const WIDE_CHAR = 0.66;
const NARROW_CHAR = 0.48;

/** FNV-1a pentru seed + mulberry32 pentru șirul de numere între 0 și 1. */
function seededRandom(text: string): () => number {
  let seed = 2166136261;
  for (const char of text) {
    seed = Math.imul(seed ^ char.codePointAt(0)!, 16777619);
  }
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Câte coloane îi trebuie unui chip. `scale` < 1 = chip cu text mai mic, deci mai îngust. */
function columnsFor(label: string, scale: number): number {
  const width = [...label].reduce(
    (sum, char) => sum + (/[A-Z0-9]/.test(char) ? WIDE_CHAR : NARROW_CHAR),
    CHIP_PADDING,
  );
  return Math.min(
    GRID_COLUMNS,
    Math.ceil((width * scale + COLUMN_GAP) / (COLUMN_WIDTH + COLUMN_GAP)),
  );
}

interface Cell {
  label: string;
  order: number;
  span: number;
}

const usedColumns = (row: Cell[]) => row.reduce((sum, cell) => sum + cell.span, 0);

/** Peste atâtea rânduri, stratul nu mai încape pe un ecran de laptop. */
const MAX_ROWS = 6;
/** Cât de mic poate ajunge textul chip-urilor față de mărimea normală. */
const MIN_SCALE = 0.75;

/**
 * Așază chip-urile. Dacă la mărimea normală ies prea multe rânduri, micșorează chip-urile
 * în pași mici până încap în `MAX_ROWS`. `scale` spune cât de mic e textul (1 = normal).
 */
export function scatter(layerName: string, labels: string[]) {
  let scale = 1;
  let field = place(layerName, labels, scale);
  while (field.rowCount > MAX_ROWS && scale > MIN_SCALE) {
    scale = Math.round((scale - 0.05) * 100) / 100;
    field = place(layerName, labels, scale);
  }
  return { ...field, scale };
}

function place(layerName: string, labels: string[], scale: number) {
  const random = seededRandom(layerName);
  const cells = labels.map(
    (label, order): Cell => ({ label, order, span: columnsFor(label, scale) }),
  );

  const rowCount = Math.max(MIN_ROWS, Math.ceil(usedColumns(cells) / GRID_COLUMNS));
  const rows: Cell[][] = Array.from({ length: rowCount }, () => []);

  // Cele mai late își aleg primele rândul, mereu pe cel mai liber, ca să iasă echilibrat.
  for (const cell of shuffle(cells, random).sort((a, b) => b.span - a.span)) {
    const emptiest = rows.reduce((best, row) => (usedColumns(row) < usedColumns(best) ? row : best));
    if (usedColumns(emptiest) + cell.span <= GRID_COLUMNS) emptiest.push(cell);
    else rows.push([cell]);
  }

  const chips = shuffle(rows, random).flatMap((cellsInRow, rowIndex) => {
    const row = shuffle(cellsInRow, random);
    // Coloanele rămase libere se împart între chip-uri, ca rândul să acopere toată lățimea.
    for (let free = GRID_COLUMNS - usedColumns(row); free > 0; free--) {
      row.reduce((best, cell) => (cell.span < best.span ? cell : best)).span += 1;
    }

    let column = 1;
    return row.map(({ label, order, span }): PlacedChip => {
      const offset = seededRandom(`${layerName} ${label}`);
      const placed = {
        label,
        order,
        row: rowIndex + 1,
        column,
        span,
        x: Math.round(25 + offset() * 50),
        y: Math.round(20 + offset() * 60),
      };
      column += span;
      return placed;
    });
  });

  return { rowCount: rows.length, chips: chips.sort((a, b) => a.order - b.order) };
}
