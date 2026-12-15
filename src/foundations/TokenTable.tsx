// Utilidades para pintar los tokens en Storybook a partir de src/tokens/tokens.json (generado).
import tokens from "../tokens/tokens.json";

export type TokenDoc = (typeof tokens)[number];
export const semanticTokens = (prefix: string): TokenDoc[] =>
  tokens.filter((t) => t.layer === "semantic" && t.path.startsWith(prefix));
export const allTokens = tokens as TokenDoc[];

export function TokenName({ token }: { token: TokenDoc }) {
  return (
    <div className="flex flex-col gap-stack-xs">
      <code className="text-label font-mono text-content-default">{token.path}</code>
      {token.tailwind && <code className="text-caption font-mono text-content-brand">{token.tailwind}</code>}
      {token.description && <span className="text-body-sm text-content-muted">{token.description}</span>}
    </div>
  );
}
