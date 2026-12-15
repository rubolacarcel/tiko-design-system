import type { Meta, StoryObj } from "@storybook/react-vite";
import { semanticTokens, TokenName } from "./TokenTable";

const meta = { title: "Fundamentos/Colores", parameters: { layout: "padded" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const groups = [
  ["Superficies", "color.surface"],
  ["Contenido (texto e iconos)", "color.content"],
  ["Líneas y bordes", "color.line"],
  ["Acciones", "color.action"],
  ["Feedback", "color.feedback"],
] as const;

/** Colores semánticos. Cambia a modo oscuro en la barra superior para ver sus valores. */
export const Semanticos: Story = {
  name: "Semánticos",
  render: () => (
    <div className="flex flex-col gap-stack-xl">
      {groups.map(([title, prefix]) => (
        <section key={prefix} className="flex flex-col gap-stack-md">
          <h2 className="text-title-md">{title}</h2>
          <div className="grid gap-stack-md tablet:grid-cols-2">
            {semanticTokens(prefix).map((t) => (
              <div key={t.path} className="flex items-start gap-inline-md">
                {/* El color se pinta desde su variable CSS para que respete el modo activo. */}
                <div className="size-control-lg shrink-0 rounded-control border border-line-default" style={{ background: `var(${t.cssVar})` }} />
                <TokenName token={t} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};
