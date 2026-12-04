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
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 py-12">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl font-display tracking-wider font-bold md:text-7xl">
          Codecutter
        </h1>

        <h2 className="mt-2 text-lg text-accent">
          Cut your code, save your tokens
        </h2>
        <p className="mt-4 text-sm text-foreground/70">
          Trim your React and Tailwind components before pasting them into
          ChatGPT, Claude or any AI assistant, and save tokens. Runs entirely in
          your browser — nothing is uploaded.
        </p>
        <p className="mt-2 text-sm text-foreground/50">
          Keep the styles if your question is about layout, remove them if it is
          about logic.
        </p>
      </div>

      <select
        value={mode}
        onChange={handleModeChange}
        className="rounded-lg border border-foreground/20 bg-foreground/5 px-4 py-2 text-sm focus:border-accent focus:outline-none"
      >
        <option value="full-code">Full code (layout or style questions)</option>
        <option value="logic-only">Logic only (no styles, fewer tokens)</option>
      </select>
      {/*input*/}
      <div className="grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="input-code"
            className="text-xs uppercase tracking-widest text-foreground/50"
          >
            Your code
          </label>
          <textarea
            id="input-code"
            onChange={handleCodeChange}
            value={code}
            placeholder="Paste your component here..."
            className="h-96 w-full resize-none rounded-xl border border-foreground/10 bg-foreground/5 p-4 font-mono text-xs leading-relaxed focus:border-accent focus:outline-none"
          />
          {result.error ? (
            <p className="text-sm text-red-400">Error: {result.error}</p>
          ) : null}
          {result.errorPosition ? (
            <span className="text-sm text-red-400">
              Line: {result.errorPosition.line}, Column:{" "}
              {result.errorPosition.column}
            </span>
          ) : null}
          <p className="text-sm text-foreground/70">
            Token count: {inputTokens}
          </p>
        </div>
        {/*output*/}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="output-code"
            className="text-xs uppercase tracking-widest text-foreground/50"
          >
            Cut code
          </label>
          <textarea
            id="output-code"
            readOnly
            value={output}
            className="h-96 w-full resize-none rounded-xl border border-foreground/10 bg-foreground/[0.03] p-4 font-mono text-xs leading-relaxed text-foreground/80 focus:outline-none"
          />
          <p className="text-sm text-foreground/70">
            Token count: {outputTokens}
          </p>
          <p className="text-sm text-foreground/70">
            Token saving: {savedTokens}
          </p>
          <p className="text-2xl font-bold text-accent">
            Percentage: {savedPercent}%
          </p>
        </div>
      </div>
    </main>
  );
}
