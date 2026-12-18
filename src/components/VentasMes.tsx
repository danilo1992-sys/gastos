import { useTransactions } from '../hooks/useTransactions';

export default function VentasMes() {
  const { transactions } = useTransactions();
  const currentMonth = new Date().toISOString().slice(0, 7);
  const total = transactions
    .filter(
      (transaction) =>
        transaction.type === 'income' &&
        transaction.transaction_date.startsWith(currentMonth),
    )
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);
  return (
    <span className="badge badge-info badge-outline">
      Total vendido en el mes:
      {total.toLocaleString('es-AR', {
        style: 'currency',
        currency: 'ARS',
      })}
    </span>
  );
}
