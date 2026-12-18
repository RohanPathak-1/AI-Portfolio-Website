import type { ReactNode } from "react";

function inline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*[^*]+\*\*)/g).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (link) return <a href={link[2]} key={index}>{link[1]}</a>;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

export function ArticleMarkdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\r?\n\s*\r?\n/);
  return <div className="approved-article">
    {blocks.map((block, index) => {
      const lines = block.split(/\r?\n/);
      if (block.startsWith("# ")) return null; // The shared article header renders the H1.
      if (block.startsWith("### ")) return <h3 key={index}>{inline(block.slice(4))}</h3>;
      if (block.startsWith("## ")) return <h2 key={index}>{inline(block.slice(3))}</h2>;
      if (lines.every((line) => line.startsWith("- "))) return <ul key={index}>{lines.map((line) => <li key={line}>{inline(line.slice(2))}</li>)}</ul>;
      if (lines.every((line) => /^\d+\. /.test(line))) return <ol key={index}>{lines.map((line) => <li key={line}>{inline(line.replace(/^\d+\. /, ""))}</li>)}</ol>;
      if (block.startsWith("| ")) {
        const rows = lines.filter((line) => !/^\|[-| ]+\|$/.test(line)).map((line) => line.slice(1, -1).split("|").map((cell) => cell.trim()));
        return <div className="approved-article-table" key={index}><table><thead><tr>{rows[0].map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead><tbody>{rows.slice(1).map((row) => <tr key={row[0]}>{row.map((cell, column) => <td key={column}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>;
      }
      return <p key={index}>{inline(block)}</p>;
    })}
  </div>;
}
