import { parse } from "@babel/parser";
import { generate } from "@babel/generator";
import traverse from "@babel/traverse";

type ParseResult = {
  code: string;
  error: string | null;
  errorPosition: { line: number; column: number } | null;
};

export type Mode = "full-code" | "logic-only";

export function parseCode(text: string, mode: Mode): ParseResult {
  try {
    const ast = parse(text, {
      sourceType: "module",
      plugins: ["jsx", "typescript"],
    });

    //         traverse(ast, {
    //   enter(path) {
    //     if (path.isIdentifier({ name: "n" })) {
    //       path.node.name = "x";
    //     }
    //   },
    // });

    if (mode === "logic-only") {
      traverse(ast, {
        JSXAttribute(path) {
          if (path.node.name.name === "className") {
            path.remove();
          }
        },
      });
    }

    const output = generate(ast);

    const finalCode =
      mode === "logic-only" ? "// stili rimossi\n" + output.code : output.code;

    return { code: finalCode, error: null, errorPosition: null };
  } catch (error) {
    if (error instanceof Error && "loc" in error) {
      const loc = error.loc as { line: number; column: number };
      return {
        code: text,
        error: error.message,
        errorPosition: { line: loc.line, column: loc.column + 1 },
      };
    }
    {
      return {
        code: text,
        error: "Invalid input. Please retry",
        errorPosition: null,
      };
    }
  }
}
