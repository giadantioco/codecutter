"use client";
import { useState } from "react";
import { countTokens } from "./lib/tokens";
import { removeIndentation } from "./lib/rules";
import { parseCode } from "./lib/parser";
import { Mode } from "./lib/parser";

export default function Home() {
  const [code, setCode] = useState("");
  const [mode, setMode] = useState<Mode>("full-code");
  const inputTokens = countTokens(code);
  const result = parseCode(code, mode);
  const output = removeIndentation(result.code);
  const outputTokens = countTokens(output);
  const savedTokens = inputTokens - outputTokens;
  const savedPercent =
    inputTokens > 0 ? Math.round((savedTokens / inputTokens) * 100) : 0;

  function handleCodeChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const newCode = e.target.value;
    setCode(newCode);
  }

  function handleModeChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newMode = e.target.value as Mode;

    setMode(newMode);
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-neutral-950 px-6 py-12 text-neutral-100">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Codecutter
        </h1>
        <h2 className="mt-2 text-lg text-emerald-400">
          Cut your code, save your tokens
        </h2>
        <p className="mt-4 text-sm text-neutral-400">
          Paste a React component. Keep the styles if your question is about
          layout, remove them if it is about logic.
        </p>
      </div>

      <select
        value={mode}
        onChange={handleModeChange}
        className="rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2 text-sm focus:border-emerald-400 focus:outline-none"
      >
        <option value="full-code">Full code (layout or style questions)</option>
        <option value="logic-only">Logic only (no styles, fewer tokens)</option>
      </select>
      {/*input*/}
      <div className="grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="input-code"
            className="text-xs uppercase tracking-widest text-neutral-500"
          >
            Your code
          </label>
          <textarea
            id="input-code"
            onChange={handleCodeChange}
            value={code}
            placeholder="Paste your component here..."
            className="h-96 w-full resize-none rounded-xl border border-neutral-800 bg-neutral-900 p-4 font-mono text-xs leading-relaxed focus:border-emerald-400 focus:outline-none"
          />
          {result.error ? <p>Error: {result.error}</p> : null}
          {result.errorPosition ? (
            <span>
              Line: {result.errorPosition.line}, Column:{" "}
              {result.errorPosition.column}
            </span>
          ) : null}
          <p>Token count: {inputTokens}</p>
        </div>
        {/*output*/}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="output-code"
            className="text-xs uppercase tracking-widest text-neutral-500"
          >
            Cut code
          </label>
          <textarea
            id="output-code"
            readOnly
            value={output}
            className="h-96 w-full resize-none rounded-xl border border-neutral-800 bg-neutral-900/50 p-4 font-mono text-xs leading-relaxed text-neutral-300 focus:outline-none"
          />
          <p>Token count: {outputTokens}</p>
          <p>Token saving: {savedTokens}</p>
          <p>Percentage: {savedPercent}%</p>
        </div>
      </div>
    </main>
  );
}
