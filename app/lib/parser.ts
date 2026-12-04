import { parse } from "@babel/parser";
import { generate } from "@babel/generator";

type ParseResult = {
    code: string;
    error: string | null;
    errorPosition: { line: number; column: number } | null;
};

export function parseCode(text: string): ParseResult {
    try {
        const ast = parse(text, {
            sourceType: "module",
            plugins: ["jsx", "typescript"],
        });
        const output = generate(ast);
        return { code: output.code, error: null, errorPosition: null };
    } catch (error) {
        if (error instanceof Error && "loc" in error) {
            const loc = error.loc as { line: number; column: number }
            return { code: text, error: error.message, errorPosition: { line: loc.line, column: loc.column + 1 } }
        }
        {
            return { code: text, error: "Invalid input. Please retry", errorPosition: null };
        }
    }
}
