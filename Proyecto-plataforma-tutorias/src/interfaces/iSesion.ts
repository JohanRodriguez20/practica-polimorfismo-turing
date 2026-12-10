export interface iSesion {
  get codigo(): string;
  get materia(): string;
  get horas(): number;
  get tipo(): string;
  get urgencia(): boolean;
  get asistentes(): number;
  get guiaPdf(): boolean;

  mostrar(): void; ocultar(): void;

  onAceptar(callback: () => void): void; onCancelar(callback: () => void): void;
}
