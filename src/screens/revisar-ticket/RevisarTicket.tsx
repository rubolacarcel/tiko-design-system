// Pantalla 2: revisar los datos que Tiko ha detectado en el ticket antes de guardarlo.
import { useState } from "react";
import { ScanText } from "lucide-react";
import { Badge, Button, List, ListItem, NavigationBar, NavigationBarButton, Switch, TextField } from "../../index";

export function RevisarTicket({ onSave, onBack }: { onSave?: () => void; onBack?: () => void }) {
  const [saving, setSaving] = useState(false);

  return (
    <>
      <NavigationBar
        variant="inline"
        title="Revisar ticket"
        backLabel="Cámara"
        onBack={onBack}
        actions={<NavigationBarButton label="Volver a escanear" icon={<ScanText />} onClick={onBack} />}
      />
      <main className="flex flex-1 flex-col gap-stack-lg overflow-auto px-screen-gutter pt-stack-md pb-safe-bottom">
        <div className="flex flex-col gap-stack-sm">
          <div>
            <Badge tone="success">Datos leídos del ticket</Badge>
          </div>
          <p className="text-body-sm text-content-muted">Comprueba que todo está bien. Puedes corregir cualquier dato.</p>
        </div>

        <div className="flex flex-col gap-stack-md">
          <TextField label="Producto" defaultValue="PlayStation 5 Slim" required />
          <TextField label="Tienda" defaultValue="MediaMarkt" hint="Detectada por el logo del ticket." />
          <TextField label="Fecha de compra" type="date" defaultValue="2025-03-12" required />
          <TextField label="Precio" defaultValue="449,99 €" inputMode="decimal" />
        </div>

        <List header="Garantía" footer="En España, la garantía legal de un producto nuevo es de 3 años.">
          <ListItem title="Duración" value="3 años" />
          <ListItem title="Fin de la garantía" value="12 mar 2028" />
        </List>

        <div className="pb-stack-lg">
          <Switch label="Avisarme antes de que caduque" description="Te avisamos 30 días antes." defaultChecked />
        </div>
      </main>
      {/* El botón de guardar queda fijo abajo para que siempre se vea, sin tener que bajar. */}
      <div className="border-t border-line-default bg-surface-bar px-screen-gutter pt-stack-sm pb-safe-bottom backdrop-blur-material">
        <div className="pb-stack-sm">
          <Button
            size="lg"
            fullWidth
            loading={saving}
            onClick={() => {
              setSaving(true);
              onSave?.();
            }}
          >
            Guardar ticket
          </Button>
        </div>
      </div>
    </>
  );
}
