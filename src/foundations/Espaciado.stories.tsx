import type { Meta, StoryObj } from "@storybook/react-vite";
import { semanticTokens, TokenName, type TokenDoc } from "./TokenTable";

const meta = { title: "Fundamentos/Espaciado y formas", parameters: { layout: "padded" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Bar({ t }: { t: TokenDoc }) {
  return (
    <div className="grid items-center gap-inline-md tablet:grid-cols-2">
      <div className="h-icon-sm rounded-selector bg-action-primary" style={{ width: `var(${t.cssVar})` }} />
      <div className="flex items-baseline gap-inline-sm">
        <TokenName token={t} />
        <span className="text-caption font-mono text-content-muted">{t.value}</span>
      </div>
    </div>
  );
}

export const Espaciado: Story = {
  render: () => (
    <div className="flex flex-col gap-stack-lg">
      {["space.inset", "space.stack", "space.inline", "space.screen"].map((g) => (
        <section key={g} className="flex flex-col gap-stack-sm">
          <h2 className="text-title-md">{g}</h2>
          {semanticTokens(g).map((t) => <Bar key={t.path} t={t} />)}
        </section>
      ))}
    </div>
  ),
};

export const Tamaños: Story = {
  render: () => (
    <div className="flex flex-col gap-stack-sm">
      {semanticTokens("size").map((t) => <Bar key={t.path} t={t} />)}
    </div>
  ),
};

export const RadiosYSombras: Story = {
  name: "Radios y sombras",
  render: () => (
    <div className="flex flex-col gap-stack-xl">
      <div className="grid gap-stack-md tablet:grid-cols-3">
        {semanticTokens("radius").map((t) => (
          <div key={t.path} className="flex flex-col gap-stack-sm">
            <div className="size-control-lg bg-surface-brand-subtle border border-line-focus" style={{ borderRadius: `var(${t.cssVar})` }} />
            <TokenName token={t} />
          </div>
        ))}
      </div>
      <div className="grid gap-stack-md bg-surface-subtle p-inset-lg tablet:grid-cols-3">
        {semanticTokens("elevation").map((t) => (
          <div key={t.path} className="flex flex-col gap-stack-sm rounded-container bg-surface-raised p-inset-md" style={{ boxShadow: `var(${t.cssVar})` }}>
            <TokenName token={t} />
          </div>
        ))}
      </div>
    </div>
  ),
};
