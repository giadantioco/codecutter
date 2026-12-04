# ✂️ Codecutter

**Cut your code, save your tokens.**

Trim your React and Tailwind components before pasting them into ChatGPT, Claude or any AI assistant — and use fewer tokens.

👉 **Try it: [codecutter.vercel.app](https://codecutter.vercel.app)**

![Codecutter screenshot](public/screenshot.png)

## Why

When you ask an AI about a component, you often paste much more than it needs.
Tailwind classes alone can be **35–45% of the tokens** in a typical component.
If your question is about logic, the AI doesn't need them.

## What it does

- **Full code mode** — removes indentation (keeps everything else). Good for layout or style questions.
- **Logic only mode** — also removes all `className` attributes and adds a `// styles removed` note, so the AI knows the component _is_ styled. Around **−50% tokens** on a real component.
- Shows tokens **before / after** and the percentage saved.
- Shows **parse errors** with line and column.

## Privacy

Everything runs **in your browser**. Your code is never uploaded anywhere.

## How it works

- [Babel](https://babeljs.io/) parses the code into an AST, removes what's not needed and generates it back
- [js-tiktoken](https://github.com/dqbd/tiktoken) counts the tokens (`o200k_base` encoding)
- Built with Next.js, React, TypeScript and Tailwind CSS

> Token counts are an estimate: every AI uses its own tokenizer. What matters is the before/after difference.

## Roadmap

- [ ] Remove comments
- [ ] Smarter rules for keeping useful comments
- [ ] CLI / VS Code extension

## Run locally

```bash
npm install
npm run dev
```

---

Made by [Giada](https://giadaantioco.it)
