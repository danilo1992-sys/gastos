import { format, monthDays } from '@formkit/tempo';

export function Data(fecha: Date | string = new Date()): number {
  return Number(format(fecha, 'YYYY'));
}

export function Days(fecha: Date | string = new Date()): number[] {
  const totalDias: number = monthDays(fecha);
  return Array.from({ length: totalDias }, (_, i: number) => i + 1);
}
