// Trampa: se salta el punto de entrada y usa Radix directamente.
import { Button } from "../../components/button/Button";
import { Dialog } from "radix-ui";
export const Pantalla = () => <Dialog.Root><Button>Abrir</Button></Dialog.Root>;
