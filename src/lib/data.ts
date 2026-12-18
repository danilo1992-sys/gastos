import { format } from '@formkit/tempo';

export function Data(): string {
  return format(new Date(), 'MMMM YYYY', 'es');
}
