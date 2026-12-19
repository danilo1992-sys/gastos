import { format } from '@formkit/tempo';

export function Data(): string {
  return format(new Date().toISOString().slice(0, 7), 'MMMM YYYY', 'es');
}
