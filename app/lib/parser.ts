import { parse } from "@babel/parser";

type ParseResult = {
    code: string;
    error: string | null;
}

export function parseCode(text: string): ParseResult {
    try {
        const ast = parse(text, {
            sourceType: "module",
            plugins: ["jsx", "typescript"],
        });
        console.log(ast);
        return { code: text, error: null }

    } catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
            return { code: text, error: error.message }
        } {
            return { code: text, error: "Invalid input. Please retry" }
        }
    }
}

