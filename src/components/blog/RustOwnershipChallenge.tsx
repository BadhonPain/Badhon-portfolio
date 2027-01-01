"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Mode = "broken" | "fixed";

type Step = {
  id: string;
  label: string;
  codeLine: number;
  summary: string;
  detail: string;
  vector: number[];
  output: string[];
  bindingState: "available" | "moved" | "reborrowed";
  bindingNote: string;
  iteratorState:
    "none" | "consumes-binding" | "temporary-reborrow" | "immutable-borrow";
  iteratorNote: string;
  error: string | null;
};

type ModeConfig = {
  label: string;
  badge: string;
  title: string;
  description: string;
  steps: Step[];
};

const INITIAL_VECTOR = [2, 4, 6, 8] as const;
const AFTER_PUSH = [2, 4, 6, 8, 100] as const;
const AFTER_REMOVE = [2, 4, 6, 100] as const;
const AFTER_DOUBLE = [4, 8, 12, 200] as const;

const BROKEN_CODE = [
  "fn process_numbers(numbers: &mut Vec<i32>) {",
  "    numbers.push(100);",
  "",
  "    if numbers.len() > 1 {",
  "        numbers.remove(numbers.len() - 2);",
  "    }",
  "",
  "    for number in numbers {",
  "        *number *= 2;",
  "    }",
  "",
  "    for number in numbers {",
  '        println!("{}", *number);',
  "    }",
  "}",
];

const FIXED_CODE = [
  "fn process_numbers(numbers: &mut Vec<i32>) {",
  "    numbers.push(100);",
  "",
  "    if numbers.len() > 1 {",
  "        numbers.remove(numbers.len() - 2);",
  "    }",
  "",
  "    for number in numbers.iter_mut() {",
  "        *number *= 2;",
  "    }",
  "",
  "    for number in numbers.iter() {",
  '        println!("{}", number);',
  "    }",
  "}",
];

const BROKEN_STEPS: Step[] = [
  {
    id: "entry",
    label: "Function entry",
    codeLine: 1,
    summary: "`numbers` is a mutable reference binding.",
    detail:
      "The function receives a mutable reference to the vector. The binding `numbers` is usable, and the underlying vector is [2, 4, 6, 8].",
    vector: [...INITIAL_VECTOR],
    output: [],
    bindingState: "available",
    bindingNote: "`numbers: &mut Vec<i32>` is available.",
    iteratorState: "none",
    iteratorNote: "No iterator exists yet.",
    error: null,
  },
  {
    id: "push",
    label: "push(100)",
    codeLine: 2,
    summary: "The vector grows through the mutable reference.",
    detail:
      "`push(100)` appends a value to the end. This mutates the underlying vector through `numbers`.",
    vector: [...AFTER_PUSH],
    output: [],
    bindingState: "available",
    bindingNote: "`numbers` is still available after the call.",
    iteratorState: "none",
    iteratorNote: "No iterator exists yet.",
    error: null,
  },
  {
    id: "remove",
    label: "remove(len - 2)",
    codeLine: 5,
    summary: "The second-to-last element is removed.",
    detail:
      "For this sample input, `len - 2` is index 3, so the value `8` is removed. This is true for [2, 4, 6, 8, 100]; in general, `remove(len - 2)` removes whichever element is second-to-last.",
    vector: [...AFTER_REMOVE],
    output: [],
    bindingState: "available",
    bindingNote: "`numbers` is still available after the call.",
    iteratorState: "none",
    iteratorNote: "No iterator exists yet.",
    error: null,
  },
  {
    id: "first-loop",
    label: "First iteration",
    codeLine: 8,
    summary: "The `for` loop moves the mutable reference binding.",
    detail:
      "`for number in numbers` calls `IntoIterator::into_iter(numbers)`. The mutable reference is moved into the iterator. `&mut Vec<i32>` is not `Copy`, so the original `numbers` binding is no longer usable. The loop can still double elements through the mutable references it receives.",
    vector: [...AFTER_DOUBLE],
    output: [],
    bindingState: "moved",
    bindingNote: "`numbers` was moved into the iterator. The binding is gone.",
    iteratorState: "consumes-binding",
    iteratorNote:
      "The iterator consumed the original mutable reference binding (not the underlying vector).",
    error: null,
  },
  {
    id: "second-loop",
    label: "Second iteration",
    codeLine: 12,
    summary: "Using `numbers` again is a compile error.",
    detail:
      "The second `for` loop tries to use `numbers` after it was moved. The underlying vector was not destroyed, but the moved binding cannot be used again. Rust reports E0382.",
    vector: [...AFTER_DOUBLE],
    output: [],
    bindingState: "moved",
    bindingNote:
      "`numbers` is still unavailable because its binding was moved.",
    iteratorState: "consumes-binding",
    iteratorNote:
      "The previous move is the reason the compiler rejects this line.",
    error:
      "error[E0382]: use of moved value: `numbers`\n  --> src/main.rs:12:18\n   |\n 8 |     for number in numbers {\n   |                   ------- value moved here\n12 |     for number in numbers {\n   |                   ^^^^^^^ value used here after move\n   |\n   = note: move occurs because `numbers` has type `&mut Vec<i32>`, which does not implement the `Copy` trait",
  },
];

const FIXED_STEPS: Step[] = [
  {
    id: "entry",
    label: "Function entry",
    codeLine: 1,
    summary: "`numbers` is a mutable reference binding.",
    detail:
      "The function receives a mutable reference to the vector. The binding `numbers` is usable, and the underlying vector is [2, 4, 6, 8].",
    vector: [...INITIAL_VECTOR],
    output: [],
    bindingState: "available",
    bindingNote: "`numbers: &mut Vec<i32>` is available.",
    iteratorState: "none",
    iteratorNote: "No iterator exists yet.",
    error: null,
  },
  {
    id: "push",
    label: "push(100)",
    codeLine: 2,
    summary: "The vector grows through the mutable reference.",
    detail:
      "`push(100)` appends a value to the end. This mutates the underlying vector through `numbers`.",
    vector: [...AFTER_PUSH],
    output: [],
    bindingState: "available",
    bindingNote: "`numbers` is still available after the call.",
    iteratorState: "none",
    iteratorNote: "No iterator exists yet.",
    error: null,
  },
  {
    id: "remove",
    label: "remove(len - 2)",
    codeLine: 5,
    summary: "The second-to-last element is removed.",
    detail:
      "For this sample input, `len - 2` is index 3, so the value `8` is removed. This is true for [2, 4, 6, 8, 100]; in general, `remove(len - 2)` removes whichever element is second-to-last.",
    vector: [...AFTER_REMOVE],
    output: [],
    bindingState: "available",
    bindingNote: "`numbers` is still available after the call.",
    iteratorState: "none",
    iteratorNote: "No iterator exists yet.",
    error: null,
  },
  {
    id: "first-loop",
    label: "First iteration",
    codeLine: 8,
    summary: "`iter_mut()` uses a temporary mutable reborrow.",
    detail:
      "`numbers.iter_mut()` creates an iterator over mutable references using a temporary mutable reborrow. The iterator consumes that temporary borrow, not the original `numbers` binding. After the loop ends, the reborrow ends and `numbers` is usable again.",
    vector: [...AFTER_DOUBLE],
    output: [],
    bindingState: "reborrowed",
    bindingNote:
      "`numbers` is temporarily reborrowed for the loop, then available again when it ends.",
    iteratorState: "temporary-reborrow",
    iteratorNote:
      "The iterator consumes a temporary mutable reborrow. The underlying vector stays in place.",
    error: null,
  },
  {
    id: "second-loop",
    label: "Second iteration",
    codeLine: 12,
    summary: "`iter()` borrows immutably and prints the result.",
    detail:
      "`numbers.iter()` performs immutable iteration. It borrows the elements for reading, prints each value, and leaves the original binding usable. The program compiles and produces the expected output.",
    vector: [...AFTER_DOUBLE],
    output: ["4", "8", "12", "200"],
    bindingState: "available",
    bindingNote:
      "`numbers` remains usable; this loop only takes an immutable borrow.",
    iteratorState: "immutable-borrow",
    iteratorNote: "The iterator reads elements through immutable references.",
    error: null,
  },
];

const MODES: Record<Mode, ModeConfig> = {
  broken: {
    label: "Broken code (E0382)",
    badge: "Compile error",
    title: "The original version",
    description:
      "The first `for` loop consumes the mutable reference binding, so the second loop cannot use it.",
    steps: BROKEN_STEPS,
  },
  fixed: {
    label: "Fixed code",
    badge: "Compiles",
    title: "The corrected version",
    description:
      "`iter_mut()` and `iter()` borrow temporarily, so the original binding remains usable.",
    steps: FIXED_STEPS,
  },
};

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

function tokenClass(kind: string): string {
  switch (kind) {
    case "keyword":
      return "text-[#ff7b72]";
    case "fn":
      return "text-[#d2a8ff]";
    case "type":
      return "text-[#79c0ff]";
    case "macro":
      return "text-[#ffa657]";
    case "number":
      return "text-[#79c0ff]";
    case "string":
      return "text-[#a5d6ff]";
    case "comment":
      return "text-[#8b949e]";
    case "muted":
      return "text-[#8b949e]";
    default:
      return "text-[#e6edf3]";
  }
}

type Token = { text: string; kind?: string };

function tokenizeLine(line: string): Token[] {
  const patterns: Array<{ kind: string; re: RegExp }> = [
    { kind: "comment", re: /^\/\/.*$/ },
    { kind: "keyword", re: /^(fn|let|if|for|in)\b/ },
    { kind: "macro", re: /^(println!)/ },
    { kind: "type", re: /^(Vec|i32)\b/ },
    { kind: "number", re: /^\b\d+\b/ },
    { kind: "string", re: /^"(?:[^"\\]|\\.)*"/ },
    { kind: "fn", re: /^\b(process_numbers|push|remove|len|iter_mut|iter)\b/ },
    { kind: "muted", re: /^[(){}\[\]:;&*,.<>]/ },
  ];

  const tokens: Token[] = [];
  let rest = line;
  while (rest.length > 0) {
    const space = rest.match(/^\s+/);
    if (space) {
      tokens.push({ text: space[0] });
      rest = rest.slice(space[0].length);
      continue;
    }
    let matched = false;
    for (const pattern of patterns) {
      const m = rest.match(pattern.re);
      if (m) {
        tokens.push({ text: m[0], kind: pattern.kind });
        rest = rest.slice(m[0].length);
        matched = true;
        break;
      }
    }
    if (!matched) {
      const ident = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/);
      if (ident) {
        tokens.push({ text: ident[0] });
        rest = rest.slice(ident[0].length);
      } else {
        tokens.push({ text: rest[0] });
        rest = rest.slice(1);
      }
    }
  }
  return tokens;
}

function CodePanel({
  code,
  activeLine,
  mode,
}: {
  code: string[];
  activeLine: number;
  mode: Mode;
}) {
  return (
    <div className="overflow-hidden rounded-sm border border-border/80 bg-[#0d1117]">
      <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-surface/40 px-4 py-2">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]"
            aria-hidden="true"
          />
          <span
            className="h-2.5 w-2.5 rounded-full bg-[#febc2e]"
            aria-hidden="true"
          />
          <span
            className="h-2.5 w-2.5 rounded-full bg-[#28c840]"
            aria-hidden="true"
          />
          <p className="ml-2 font-mono text-[0.6875rem] tracking-[0.12em] text-muted uppercase">
            main.rs
          </p>
        </div>
        <p className="font-mono text-[0.6875rem] tracking-[0.08em] text-orange-300/90 uppercase">
          {mode === "broken" ? "original" : "corrected"}
        </p>
      </div>
      <div className="overflow-x-auto">
        <pre className="m-0 min-w-[34rem] p-0 text-[0.8125rem] leading-7 sm:text-[0.875rem]">
          <code className="block font-mono">
            {code.map((line, index) => {
              const lineNumber = index + 1;
              const active = lineNumber === activeLine;
              return (
                <div
                  key={`${lineNumber}-${line}`}
                  className={
                    active
                      ? "grid grid-cols-[3.25rem_minmax(0,1fr)] bg-orange-400/10"
                      : "grid grid-cols-[3.25rem_minmax(0,1fr)]"
                  }
                >
                  <span
                    className={
                      active
                        ? "border-r border-orange-400/30 px-3 py-0.5 text-right text-orange-300/90 select-none"
                        : "border-r border-border/50 px-3 py-0.5 text-right text-muted/70 select-none"
                    }
                  >
                    {lineNumber}
                  </span>
                  <span className="px-4 py-0.5 whitespace-pre">
                    {line.length === 0
                      ? " "
                      : tokenizeLine(line).map((token, tokenIndex) => (
                          <span
                            key={`${lineNumber}-${tokenIndex}`}
                            className={
                              token.kind
                                ? tokenClass(token.kind)
                                : "text-[#e6edf3]"
                            }
                          >
                            {token.text}
                          </span>
                        ))}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}

function StatePill({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "good" | "warn" | "bad" | "neutral";
}) {
  const toneClass =
    tone === "good"
      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
      : tone === "warn"
        ? "border-orange-400/30 bg-orange-400/10 text-orange-200"
        : tone === "bad"
          ? "border-red-400/30 bg-red-400/10 text-red-200"
          : "border-border/70 bg-surface/50 text-muted";

  return (
    <div className={`rounded-sm border px-3 py-2 ${toneClass}`}>
      <p className="font-mono text-[0.625rem] tracking-[0.12em] uppercase opacity-80">
        {label}
      </p>
      <p className="mt-1 text-sm leading-6">{value}</p>
    </div>
  );
}

function VectorView({
  values,
  highlight,
}: {
  values: number[];
  highlight: boolean;
}) {
  return (
    <div className="rounded-sm border border-border/70 bg-[#0b0f14] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-muted uppercase">
          Underlying vector (heap data)
        </p>
        <p className="font-mono text-[0.6875rem] text-muted">
          len = {values.length}
        </p>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" aria-label="Vector values">
        {values.map((value, index) => (
          <div
            key={`${index}-${value}`}
            className={
              highlight
                ? "min-w-[3rem] rounded-sm border border-orange-400/40 bg-orange-400/10 px-3 py-2 text-center"
                : "min-w-[3rem] rounded-sm border border-border/70 bg-surface/50 px-3 py-2 text-center"
            }
          >
            <p className="font-mono text-[0.625rem] text-muted">[{index}]</p>
            <p className="font-mono text-sm text-foreground">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function OutputPanel({
  output,
  error,
}: {
  output: string[];
  error: string | null;
}) {
  return (
    <div className="rounded-sm border border-border/70 bg-[#0b0f14] p-4">
      <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-muted uppercase">
        Program result
      </p>
      {error ? (
        <div className="mt-3 rounded-sm border border-red-400/25 bg-red-400/5 p-3">
          <p className="font-mono text-[0.6875rem] tracking-[0.1em] text-red-300 uppercase">
            Compile-time error (E0382)
          </p>
          <pre className="mt-2 overflow-x-auto font-mono text-[0.75rem] leading-6 whitespace-pre-wrap text-red-100/90">
            {error}
          </pre>
        </div>
      ) : output.length > 0 ? (
        <div className="mt-3 rounded-sm border border-emerald-400/25 bg-emerald-400/5 p-3">
          <p className="font-mono text-[0.6875rem] tracking-[0.1em] text-emerald-300 uppercase">
            Successful compilation — printed output
          </p>
          <pre className="mt-2 font-mono text-sm leading-7 text-emerald-100/90">
            {output.join("\n")}
          </pre>
        </div>
      ) : (
        <p className="mt-3 text-sm leading-7 text-muted">
          No output yet. Step through the code to see what happens.
        </p>
      )}
    </div>
  );
}

function bindingTone(state: Step["bindingState"]): "good" | "warn" | "bad" {
  if (state === "available") return "good";
  if (state === "reborrowed") return "warn";
  return "bad";
}

function iteratorTone(
  state: Step["iteratorState"],
): "good" | "warn" | "bad" | "neutral" {
  if (state === "none") return "neutral";
  if (state === "immutable-borrow") return "good";
  if (state === "temporary-reborrow") return "warn";
  return "bad";
}

export function RustOwnershipChallenge() {
  const [revealed, setRevealed] = useState(false);
  const [mode, setMode] = useState<Mode>("broken");
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const config = MODES[mode];
  const steps = config.steps;
  const step = steps[stepIndex];
  const code = mode === "broken" ? BROKEN_CODE : FIXED_CODE;
  const atEnd = stepIndex >= steps.length - 1;

  const status = useMemo(() => {
    if (step.error)
      return { label: "Compile error (E0382)", tone: "bad" as const };
    if (mode === "fixed" && step.id === "second-loop") {
      return { label: "Compiles and runs", tone: "good" as const };
    }
    return {
      label: mode === "broken" ? "Tracing the bug" : "Tracing the fix",
      tone: "warn" as const,
    };
  }, [mode, step]);

  const effectiveIsPlaying = isPlaying && !reducedMotion;

  const stopAutoplay = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!effectiveIsPlaying) return;

    timerRef.current = window.setInterval(() => {
      setStepIndex((current) => {
        if (current >= steps.length - 1) {
          if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          setIsPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, 2200);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [effectiveIsPlaying, steps.length]);

  const handleModeChange = (nextMode: Mode) => {
    stopAutoplay();
    setMode(nextMode);
    setStepIndex(0);
  };

  const handleReset = () => {
    stopAutoplay();
    setStepIndex(0);
  };

  const handlePrev = () => {
    stopAutoplay();
    setStepIndex((current) => Math.max(0, current - 1));
  };

  const handleNext = () => {
    stopAutoplay();
    setStepIndex((current) => Math.min(steps.length - 1, current + 1));
  };

  const handleToggleAutoplay = () => {
    if (effectiveIsPlaying) {
      stopAutoplay();
      return;
    }
    if (reducedMotion) {
      return;
    }
    if (atEnd) {
      setStepIndex(0);
    }
    setIsPlaying(true);
  };

  return (
    <section
      aria-label="Interactive Rust ownership challenge"
      className="my-8 overflow-hidden rounded-sm border border-border/80 bg-surface/25"
    >
      <div className="border-b border-border/70 bg-surface/40 px-5 py-5 sm:px-6">
        <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-orange-300/90 uppercase">
          Interactive challenge
        </p>
        <h3 className="mt-3 font-heading text-2xl font-semibold tracking-[-0.02em] text-foreground">
          Spot the ownership bug
        </h3>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
          Read the code, make a guess, then step through the broken and fixed
          versions. The visualizer focuses on what moves, what is borrowed, and
          what the compiler rejects.
        </p>
      </div>

      <div className="px-5 py-5 sm:px-6 sm:py-6">
        {!revealed ? (
          <div className="rounded-sm border border-border/70 bg-[#0d1117] p-5">
            <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-muted uppercase">
              Your turn
            </p>
            <p className="mt-3 text-base leading-7 text-foreground/90">
              The function compiles in your head until the second loop. Where
              does ownership go wrong?
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">
              Hint: pay attention to what the first{" "}
              <span className="font-mono text-orange-200">for</span> loop
              receives.
            </p>
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-sm border border-orange-400/40 bg-orange-400/10 px-4 py-2 font-mono text-[0.75rem] tracking-[0.08em] text-orange-100 uppercase transition-colors hover:bg-orange-400/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              See the solution
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-muted uppercase">
                  Visualizer mode
                </p>
                <div
                  className="mt-2 inline-flex flex-wrap gap-2"
                  role="group"
                  aria-label="Code mode"
                >
                  {(Object.keys(MODES) as Mode[]).map((value) => {
                    const active = value === mode;
                    return (
                      <button
                        key={value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleModeChange(value)}
                        className={
                          active
                            ? "min-h-10 rounded-sm border border-orange-400/40 bg-orange-400/10 px-3 py-2 font-mono text-[0.6875rem] tracking-[0.08em] text-orange-100 uppercase"
                            : "min-h-10 rounded-sm border border-border/70 bg-surface/30 px-3 py-2 font-mono text-[0.6875rem] tracking-[0.08em] text-muted uppercase transition-colors hover:text-foreground"
                        }
                      >
                        {MODES[value].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className={
                  status.tone === "bad"
                    ? "rounded-sm border border-red-400/30 bg-red-400/10 px-3 py-2 font-mono text-[0.6875rem] tracking-[0.1em] text-red-200 uppercase"
                    : "rounded-sm border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 font-mono text-[0.6875rem] tracking-[0.1em] text-emerald-200 uppercase"
                }
                aria-live="polite"
              >
                {status.label}
              </div>
            </div>

            <p className="max-w-3xl text-sm leading-7 text-muted">
              {config.description}
            </p>

            <div className="grid gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <CodePanel code={code} activeLine={step.codeLine} mode={mode} />

              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <StatePill
                    label="Original binding"
                    value={step.bindingNote}
                    tone={bindingTone(step.bindingState)}
                  />
                  <StatePill
                    label="Iterator / borrow"
                    value={step.iteratorNote}
                    tone={iteratorTone(step.iteratorState)}
                  />
                </div>

                <VectorView
                  values={step.vector}
                  highlight={
                    step.id === "first-loop" || step.id === "second-loop"
                  }
                />

                <div className="rounded-sm border border-border/70 bg-[#0b0f14] p-4">
                  <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-muted uppercase">
                    Sample input transformation
                  </p>
                  <div className="mt-3 grid gap-2 font-mono text-[0.75rem] leading-6 text-muted sm:grid-cols-2">
                    <p>
                      <span className="text-foreground/80">Initial:</span> [2,
                      4, 6, 8]
                    </p>
                    <p>
                      <span className="text-foreground/80">After push:</span>{" "}
                      [2, 4, 6, 8, 100]
                    </p>
                    <p>
                      <span className="text-foreground/80">After remove:</span>{" "}
                      [2, 4, 6, 100]
                    </p>
                    <p>
                      <span className="text-foreground/80">
                        After doubling:
                      </span>{" "}
                      [4, 8, 12, 200]
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-6 text-muted">
                    Note: <span className="font-mono">remove(len - 2)</span>{" "}
                    removes the second-to-last element for this sample.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-border/70 bg-surface/30 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-orange-300/90 uppercase">
                    Step {stepIndex + 1} of {steps.length}
                  </p>
                  <p className="mt-2 font-heading text-lg font-semibold text-foreground">
                    {step.label}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={stepIndex === 0}
                    className="min-h-10 rounded-sm border border-border/70 bg-surface/40 px-3 py-2 font-mono text-[0.6875rem] tracking-[0.08em] text-muted uppercase transition-colors hover:text-foreground disabled:opacity-45"
                    aria-label="Previous step"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleAutoplay}
                    className="min-h-10 rounded-sm border border-orange-400/35 bg-orange-400/10 px-3 py-2 font-mono text-[0.6875rem] tracking-[0.08em] text-orange-100 uppercase transition-colors hover:bg-orange-400/15 disabled:opacity-45"
                    aria-label={
                      effectiveIsPlaying ? "Pause autoplay" : "Autoplay steps"
                    }
                    aria-pressed={effectiveIsPlaying}
                    disabled={reducedMotion}
                  >
                    {effectiveIsPlaying ? "Pause" : "Auto"}
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={atEnd}
                    className="min-h-10 rounded-sm border border-border/70 bg-surface/40 px-3 py-2 font-mono text-[0.6875rem] tracking-[0.08em] text-muted uppercase transition-colors hover:text-foreground disabled:opacity-45"
                    aria-label="Next step"
                  >
                    Next
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-10 rounded-sm border border-border/70 bg-transparent px-3 py-2 font-mono text-[0.6875rem] tracking-[0.08em] text-muted uppercase transition-colors hover:text-foreground"
                    aria-label="Reset visualizer"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <p className="mt-4 text-base leading-7 text-foreground/90">
                {step.summary}
              </p>
              <p className="mt-2 text-sm leading-7 text-muted">{step.detail}</p>

              <div
                className="mt-4 h-1.5 overflow-hidden rounded-full bg-border/60"
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full bg-orange-400/80 transition-[width] duration-300 motion-reduce:transition-none"
                  style={{
                    width: `${((stepIndex + 1) / steps.length) * 100}%`,
                  }}
                />
              </div>
              <p className="sr-only" aria-live="polite">
                Showing step {stepIndex + 1} of {steps.length}: {step.label}.
              </p>
            </div>

            <OutputPanel output={step.output} error={step.error} />

            <p className="text-xs leading-6 text-muted">
              This visualizer is a teaching aid for the ownership story. It does
              not execute Rust in the browser.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
