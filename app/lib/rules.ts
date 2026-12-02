export function removeIndentation(text: string): string {
    const lines = text.split(/\r?\n/);
    const cleanLines = lines.map((line) => line.trimStart());
    return cleanLines.join("\n");

}