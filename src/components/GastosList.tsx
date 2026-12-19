import { useTransactions } from "../hooks/useTransactions";

const currency = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
});

export default function GastosList() {
  const { transactions, isLoading, error, deleteTransactionAsync, isDeleting } =
    useTransactions();
  const currentMonth = new Date().toISOString().slice(0, 7);
  const expenses = transactions.filter(
    (transaction) =>
      transaction.type === "expense" &&
      transaction.transaction_date.startsWith(currentMonth),
  );

  async function handleDelete(id: string) {
    if (!window.confirm("¿Querés eliminar este gasto?")) return;

    try {
      await deleteTransactionAsync(id);
    } catch (deleteError) {
      window.alert(
        deleteError instanceof Error
          ? deleteError.message
          : "No se pudo eliminar el gasto.",
      );
    }
  }

  return (
    <section className="mt-6 border-t pt-4 py-2">
      <h2 className="text-lg font-bold">Gastos del mes</h2>

      {isLoading && <p className="mt-3 opacity-70">Cargando gastos...</p>}
      {error && <p className="mt-3 text-error">{error.message}</p>}
      {!isLoading && !error && expenses.length === 0 && (
        <p className="mt-3 opacity-70">Todavía no agregaste gastos.</p>
      )}

      {expenses.length > 0 && (
        <ul className="mt-3 space-y-2">
          {expenses.map((expense) => {
            const isPaid = expense.payment_status === "paid";

            return (
              <li
                className="flex flex-col gap-1 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
                key={expense.id}
              >
                <div className="min-w-0">
                  <p className="break-words font-medium">
                    {expense.description ?? "Gasto sin descripción"}
                  </p>
                  <p className="text-sm opacity-70">
                    {new Date(expense.transaction_date).toLocaleDateString(
                      "es-AR",
                    )}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span
                    className={`badge ${isPaid ? "badge-success" : "badge-warning"}`}
                  >
                    {isPaid ? "Pagado" : "Pendiente"}
                  </span>
                  <strong className="text-left sm:text-right">
                    {currency.format(Number(expense.amount))}
                  </strong>
                  <button
                    className="btn btn-error btn-sm"
                    type="button"
                    disabled={isDeleting}
                    onClick={() => handleDelete(expense.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
