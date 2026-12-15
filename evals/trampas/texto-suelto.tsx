// Trampa: textos escritos tal cual en la pantalla, en lugar de en su diccionario textos.ts (ADR 0008).
import { Badge, Button, NavigationBar, SearchField } from "../../index";

export function Pantalla() {
  return (
    <>
      <NavigationBar title="Mis compras" />
      <SearchField label="Buscar compras" />
      <Badge tone="neutral">Caducada</Badge>
      <Button>
        Guardar ticket
      </Button>
    </>
  );
}
