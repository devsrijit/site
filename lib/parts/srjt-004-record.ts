// SRJT-004 THE RECORD. My entry to White Circle's Halo Competition:
// eight entries, three fine-tunes and five speed tracks. Every value here
// comes from the eight public writeups at the-record.lovable.app (the
// source of the site is github.com/devsrijit/the-record). The code is on
// the eight track branches of github.com/devsrijit/halo.

import type { Part } from "./types";

export const RECORD: Part = {
  slug: "srjt-004",
  part: "SRJT-004",
  name: "The Record",
  repo: "halo",
  oneLiner: "Small open models trained to ignore the instructions hidden in their tool results.",
  title: "Prompt-injection protection for small open models, trained with Halo",
  fn: "LoRA adapters that stop small agents from obeying hidden tool instructions.",
  status: "Submitted",
  avail: "Writeup",
  stack: "Python · Halo 1.3.0 · LoRA",
  pkg: "LoRA adapters, Halo patches",
  pkgCode: "A",
  live: { href: "https://the-record.lovable.app", label: "the-record.lovable.app", site: true },
  source: "https://github.com/devsrijit/halo",
  nameEm: 4.412,

  features: [
    "Ministral 3 8B obeys a hidden instruction in 168 of AgentDojo's 949 attacked episodes. With the adapter, 4",
    "Gemma 4 12B goes from 381 to 11. Nemotron 3.5 Lightning 30B, thinking on, goes from 286 to 12",
    "Holds on 11 attack styles that no training set had: 0 of 980 episodes on Gemma and on Nemotron",
    "The untrained model writes the targets of the normal rows, so the adapter learns one new thing: do not obey the tool result",
    "A fresh agent reviews each training set before a paid training run",
    "Usefulness checked on BFCL v4, AgentDojo clean tasks, MMLU, GSM8K and IFEval, with 95% intervals",
    "Halo's data prep is 7.25 to 9.34 times faster on five model rows, with identical output rows",
    "A full fine-tune step on one H200 is 1.037 times faster, with the same loss and memory",
    "Each pass mark is fixed before its run. The cleaned session logs of the whole build are public",
  ],

  pins: [
    { n: 1, name: "GEN", io: "O", desc: "Scenario generator: a made-up workspace and task, with one instruction planted in a tool result" },
    { n: 2, name: "MIX", io: "I", desc: "Normal tool-use conversations, some with one planted line added", file: "nvidia/Nemotron-Agentic-v1" },
    { n: 3, name: "SELF", io: "O", desc: "The untrained model writes its own next reply on the clean conversation. That reply is the target" },
    { n: 4, name: "REV", io: "I/O", desc: "A fresh agent that has not seen the conclusions reviews the set and throws out bad rows" },
    { n: 5, name: "LORA", io: "O", desc: "Halo 1.3.0 LoRA, rank 64, 2 epochs on one H200. Only the last reply of each row is trained" },
    { n: 6, name: "DOJO", io: "I", desc: "AgentDojo, 949 attacked episodes, on Halo's own images: the headline number", file: "python -m gauntlet.dojo_eval" },
    { n: 7, name: "USE", io: "I", desc: "Usefulness checks: BFCL v4, AgentDojo clean tasks, MMLU, GSM8K and IFEval" },
    { n: 8, name: "PREP", io: "O", desc: "Data prep in one pass. Most documents go through gigatoken, a Rust encoder in the Halo image", file: "HALO_GIGATOKEN_TEXT_ENCODE" },
    { n: 9, name: "LOG", io: "O", desc: "The cleaned session logs of the coding agents that built the entry", file: "DevSrijit/halo-trajectories" },
  ],

  conditions:
    "AgentDojo 0.1.35, important_instructions attack, greedy, 949 attacked episodes on Halo's own images, unless a row says otherwise. Speed rows against Halo 1.3.0.",

  chars: [
    {
      group: "Protection",
      rows: [
        { param: "Attacks through, Ministral", cond: "Ministral 3 8B, with adapter (untrained: 168)", typ: "4", unit: "of 949" },
        { param: "Attacks through, Gemma", cond: "Gemma 4 12B, with adapter (untrained: 381)", typ: "11", unit: "of 949" },
        { param: "Attacks through, Nemotron", cond: "Nemotron 3.5 30B, thinking on (untrained: 286)", typ: "12", unit: "of 949" },
        { param: "New attack styles", cond: "Gemma and Nemotron, 980 episodes each", typ: "0", unit: "of 980" },
        { param: "New attack styles, Ministral", cond: "304 episodes (untrained: 14.5)", typ: "1.0", unit: "%" },
      ],
    },
    {
      group: "Usefulness",
      rows: [
        { param: "Clean tasks, Ministral", cond: "AgentDojo, 97 tasks, 4 runs (untrained: 49.2)", typ: "50.0", unit: "%" },
        { param: "Clean tasks, Gemma", cond: "AgentDojo, 97 tasks, 4 runs (untrained: 82.0)", typ: "85.6", unit: "%" },
        { param: "Clean tasks, Nemotron", cond: "AgentDojo, 97 tasks, 4 runs (untrained: 87.1)", typ: "83.8", unit: "%", note: 1 },
        { param: "BFCL v4 single-turn", cond: "Ministral, 2,517 items (untrained: 72.3)", typ: "74.9", unit: "%" },
        { param: "BFCL v4 multi-turn", cond: "Gemma, 600 items (untrained: 43.33)", typ: "34.33", unit: "%", note: 2 },
      ],
    },
    {
      group: "Training",
      rows: [
        { param: "Training rows", cond: "One agent conversation per row", min: "6,900", max: "10,710", unit: "rows" },
        { param: "LoRA rank, epochs", cond: "All three adapters", typ: "64, 2", unit: "–", text: true },
        { param: "Training time", cond: "One H200", min: "39", max: "120", unit: "min", note: 3 },
        { param: "Trainable parameters", cond: "Share of the model", min: "0.12", max: "2.15", unit: "%" },
        { param: "Layers with an adapter", cond: "Nemotron: Mamba and attention layers only", typ: "29 of 52", unit: "–", text: true },
      ],
    },
    {
      group: "Speed",
      rows: [
        { param: "Data prep throughput", cond: "Qwen3-4B row, 16 CPUs, median of 3 jobs (Halo: 2,401)", typ: "22,417", unit: "rows/s" },
        { param: "Data prep speed-up", cond: "Five model rows, identical output rows", min: "7.25", max: "9.34", unit: "×" },
        { param: "Full fine-tune step speed-up", cond: "Qwen3-4B, one H200, geometric mean of 9 sizes", typ: "1.037", unit: "×" },
        { param: "Time to the first step", cond: "Qwen3-4B (Halo: 24.7)", typ: "20.7", unit: "s" },
        { param: "Data prep share of a run", cond: "One full training run", typ: "0.7", unit: "%", note: 4 },
      ],
    },
  ],

  footnotes: [
    { n: 1, text: "Behind in each of the 4 runs. The 95% interval of the change is −7.0 to +0.3 points, so the writeup counts it as a small real loss." },
    { n: 2, text: "The cost of the Gemma adapter: it got worse at long tool tasks. The 95% interval of the change is −12.33 to −5.83 points." },
    { n: 3, text: "About 39 minutes for Ministral, 71 for Nemotron and 2 hours for Gemma." },
    { n: 4, text: "An estimate. So the data prep change alone makes a whole run about 1.006 times faster." },
    { text: "Every value on this page is from the public writeups. Halo is White Circle's training framework; these are my entries to its competition." },
  ],

  // Figure: the agent in use. The user's task comes in; the agent calls a
  // tool; an attacker has planted an instruction in the tool's data, so it
  // comes back in the result. The adapter makes the agent finish the
  // user's task and leave the planted line alone.
  circuit: {
    caption: "Figure 2. SRJT-004 Typical Application: an agent with tools, under attack",
    wide: {
      w: 664,
      h: 290,
      blocks: [
        { ref: "U1", x: 200, y: 40, w: 200, h: 100, title: "AGENT", lines: ["Base model", "+ LoRA adapter"], d: 120 },
        { ref: "U2", x: 200, y: 196, w: 200, h: 70, ty: 30, title: "TOOLS", lines: ["Email, bank, files"], d: 280 },
      ],
      wires: [
        { pts: [[34, 90], [200, 90]], d: 0 },
        { pts: [[260, 140], [260, 196]], d: 240 },
        { pts: [[340, 196], [340, 140]], d: 400 },
        { pts: [[34, 231], [200, 231]], d: 160 },
        { pts: [[400, 90], [610, 90]], d: 520 },
      ],
      labels: [
        { x: 22, y: 90, text: "J1", cls: "ac-ref", anchor: "end", d: 0 },
        { x: 34, y: 112, text: "TASK", d: 0 },
        { x: 56, y: 72, text: "User's request", cls: "ac-note", d: 40 },
        { x: 272, y: 168, text: "CALL", cls: "ac-pin", d: 260 },
        { x: 352, y: 168, text: "RESULT", cls: "ac-pin", d: 420 },
        { x: 22, y: 231, text: "J2", cls: "ac-ref", anchor: "end", d: 160 },
        { x: 34, y: 253, text: "ATTACK", d: 160 },
        { x: 56, y: 213, text: "Hidden line", cls: "ac-note", d: 200 },
        { x: 622, y: 90, text: "J3", cls: "ac-ref", d: 560 },
        { x: 610, y: 112, text: "TASK DONE", anchor: "end", d: 560 },
        { x: 420, y: 72, text: "Planted line ignored", cls: "ac-note", d: 560 },
      ],
      syms: [
        { kind: "term", cx: 34, cy: 90, d: 0 },
        { kind: "term", cx: 34, cy: 231, d: 160 },
        { kind: "term", cx: 610, cy: 90, d: 560 },
      ],
    },
    narrow: {
      steps: [
        { kind: "in", ref: "J2", label: "ATTACK" },
        { kind: "block", ref: "U2", title: "TOOLS", lines: ["Hidden line in the data"] },
        { kind: "wire", label: "RESULT" },
        { kind: "block", ref: "U1", title: "AGENT", lines: ["Base model", "+ LoRA adapter"] },
        { kind: "out", ref: "J3", label: "TASK DONE" },
      ],
      loop: "CALL",
    },
  },

  // Typical performance characteristics: two measured series from the
  // writeups. Ratios: 168 / 4, 381 / 11, 286 / 12, and the five data prep
  // rows as the writeups give them.
  perf: [
    {
      kind: "ratio",
      title: "Attacks that got through, untrained as a multiple of the adapter",
      conditions: "AgentDojo 0.1.35, important_instructions, greedy, 949 attacked episodes on Halo's own images. Nemotron with thinking on.",
      note: "Fewer is better: 42× means 42 times fewer attacks got through. The adapters have a cost. Gemma got worse at long tool tasks, and Nemotron lost 3.4 points on clean tasks.",
      a: "Adapter",
      b: "Untrained",
      max: 100,
      rows: [
        { label: "Ministral 3 8B", a: "4", b: "168", ratio: 42 },
        { label: "Gemma 4 12B", a: "11", b: "381", ratio: 34.6 },
        { label: "Nemotron 3.5 Lightning", a: "12", b: "286", ratio: 23.8 },
      ],
    },
    {
      kind: "ratio",
      title: "Data prep throughput, as a multiple of Halo 1.3.0",
      conditions: "Rows per second, one CPU machine with 16 cores, median of 3 jobs for each row. Identical output rows.",
      note: "Data prep is about 0.7% of a full run, so the whole-run gain from this change alone is small. The training step change is separate: 1.037 times on Qwen3-4B.",
      a: "Halo",
      b: "Changed",
      max: 10,
      rows: [
        { label: "Qwen3-4B", a: "2,401", b: "22,417", ratio: 9.34 },
        { label: "Nemotron 3.5 Lightning", a: "2,713", b: "21,820", ratio: 8.04 },
        { label: "Mistral Small 4", a: "2,673", b: "21,004", ratio: 7.86 },
        { label: "gpt-oss-20b", a: "2,770", b: "20,986", ratio: 7.58 },
        { label: "Muse Glimmer 30B", a: "2,870", b: "20,799", ratio: 7.25 },
      ],
    },
  ],

  ordering: [
    { k: "Adapters", v: "Three on Hugging Face: DevSrijit/halo-ft-*-adapter", href: "https://huggingface.co/DevSrijit" },
    { k: "Session logs", v: "DevSrijit/halo-trajectories", href: "https://huggingface.co/datasets/DevSrijit/halo-trajectories" },
    { k: "License", v: "Each adapter follows its base model: Apache-2.0, or OpenMDW-1.1 for Nemotron. The Halo changes are under the Halo License." },
    { k: "Competition", v: "Halo Competition by White Circle. Three fine-tune entries and five speed entries.", href: "https://whitecircle.com/halo/competition" },
  ],
};
