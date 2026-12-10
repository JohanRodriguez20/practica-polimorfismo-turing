export interface iPlataforma {
  onNuevaSesion(callback: () => void): void;
  reportarSesion({codigo, materia, total, gananciaTutor}: {
    codigo: string; materia: string; total: number; gananciaTutor: number;}): void;
  
    reportar({totalComisiones, codigoMayorGanancia}: {
    totalComisiones: number; codigoMayorGanancia: string;}): void;
}
