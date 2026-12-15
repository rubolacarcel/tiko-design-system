import type { Meta, StoryObj } from "@storybook/react-vite";
import { semanticTokens, TokenName } from "./TokenTable";

const meta = { title: "Fundamentos/Tipografía", parameters: { layout: "padded" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

// Las clases se escriben completas para que Tailwind las detecte.
const sample: Record<string, string> = {
  display: "text-display",
  "title-lg": "text-title-lg",
  "title-md": "text-title-md",
  "title-sm": "text-title-sm",
  body: "text-body",
  "body-sm": "text-body-sm",
  label: "text-label",
  "large-title": "text-large-title",
  footnote: "text-footnote",
  caption: "text-caption",
  "caption-sm": "text-caption-sm",
};

export const Escala: Story = {
  render: () => (
    <div className="flex flex-col gap-stack-lg">
      {semanticTokens("typography").map((t) => {
        const name = t.path.split(".")[1];
        return (
          <div key={t.path} className="grid gap-stack-sm border-b border-line-default pb-stack-md tablet:grid-cols-2">
            <p className={sample[name]}>Tu PS5 está en garantía</p>
            <div className="flex flex-col gap-stack-xs">
              <TokenName token={t} />
              <span className="text-caption font-mono text-content-muted">{t.value}</span>
            </div>
          </div>
        );
      })}
    </div>
  ),
};
