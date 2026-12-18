import { useTransactions } from "../hooks/useTransactions";
import { Data } from "../lib/data";

export default function Resume() {
  const { transactions } = useTransactions();
  const currentMonth = Data();
  const total = transactions
    .filter(
      (transaction) =>
        transaction.type === "income" &&
        transaction.transaction_date.startsWith(currentMonth),
    )
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

  return (
    <div className="w-full rounded-xl border p-4 text-center">
      <h2 className="mb-2.5 text-xl font-bold sm:text-2xl">
        Total vendido del año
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
