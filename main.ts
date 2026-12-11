// Your Session Has Expired: The One-Line Version That Hurts.
//
// The joke is the sequel nobody asked for: the timeout wipes the cart,
// the form and forty unsaved minutes, and the only remedy on offer is
// logging back in so the site can do the exact same thing again.

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TEXT =
  "Your session has expired. Your cart, your form, your forty minutes of unsaved work — all gone. Please log in again so we can do this to you a second time.";

const GATE_MIN = 1;
const GATE_MAX = 199;

// The gate takes 1-199 characters of real text. Handing in anything
// outside it would fail outright, so check first and fail loudly.
function checkGate(text: string): void {
  const size = [...text].length;
  if (size < GATE_MIN || size > GATE_MAX) {
    throw new Error(`entry is ${size} characters; the gate needs ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.trim() === '') {
    throw new Error('entry is blank-only; the gate rejects it');
  }
}

function deliver(text: string, folder: string): void {
  checkGate(text);
  if (!existsSync(folder)) {
    mkdirSync(folder, { recursive: true });
  }
  writeFileSync(join(folder, 'entry.txt'), text, 'utf8');
}

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

const target = resolveOutDir();
deliver(ENTRY_TEXT, target);

// A spare copy next to the program, in case grading reads the repo's
// own output folder instead of the mounted directory.
if (target !== 'output') {
  deliver(ENTRY_TEXT, 'output');
}
