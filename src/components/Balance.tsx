import { useMemo } from 'react';
import { useTransactions } from '../hooks/useTransactions';

const getMonths = (locale = 'es') =>
  Array.from({ length: 12 }, (_, i) => {
    const name = new Intl.DateTimeFormat(locale, { month: 'long' }).format(
      new Date(2000, i, 1),
    );
    return {
      value: i + 1,
      name: name.charAt(0).toLowerCase() + name.slice(1),
    };
  });

const opciones = [
  { value: 'Mes', label: 'Mes' },
  { value: 'Vendido', label: 'Vendido' },
  { value: 'Gastado', label: 'Gastado' },
  { value: 'Balance', label: 'Balance' },
];

const currency = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
});

export default function Balance({ locale = 'es' }) {
  const months = useMemo(() => getMonths(locale), [locale]);
  const { transactions } = useTransactions();
  const currentYear = new Date().getFullYear();

  return (
    <div className="border-base-content/25 w-full max-w-5xl overflow-x-auto rounded-lg border">
      <table className="table-striped-columns table">
        <thead>
          <tr>
            {opciones.map((opcion) => (
              <th key={opcion.value}>{opcion.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {months.map(({ value, name }) => {
            const monthTransactions = transactions.filter((transaction) => {
              const date = new Date(transaction.transaction_date);
              return (
                date.getFullYear() === currentYear &&
                date.getMonth() === value - 1
              );
            });
            const vendido = monthTransactions
              .filter((transaction) => transaction.type === 'income')
              .reduce(
                (sum, transaction) => sum + Number(transaction.amount),
                0,
              );
            const gastado = monthTransactions
              .filter((transaction) => transaction.type === 'expense')
              .reduce(
                (sum, transaction) => sum + Number(transaction.amount),
                0,
              );

            return (
              <tr key={value}>
                <td className="capitalize">{name}</td>
                <td>{currency.format(vendido)}</td>
                <td>{currency.format(gastado)}</td>
                <td>{currency.format(vendido - gastado)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
