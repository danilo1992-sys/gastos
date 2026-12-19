import { useTransactions } from "../hooks/useTransactions";

export default function Ventas() {
  const { transactions } = useTransactions();
  const currentMonth = new Date().toISOString().slice(0, 7);
  const total = transactions
    .filter(
      (transaction) =>
        transaction.type === "expense" &&
        transaction.transaction_date.startsWith(currentMonth),
    )
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

  return (
    <div className="w-full rounded-xl border p-4 text-center">
      <h2 className="mb-2.5 text-xl font-bold sm:text-2xl">
        Total gastado del mes
      </h2>
      <h1 className="text-xl font-bold">
        {total.toLocaleString("es-AR", {
          style: "currency",
          currency: "ARS",
        })}
      </h1>
    </div>
  );
}
