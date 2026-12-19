import { useTransactions } from '../hooks/useTransactions';

const currency = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
});

export default function VentasList() {
  const { transactions, isLoading, error, deleteTransactionAsync, isDeleting } =
    useTransactions();
  const currentMonth = new Date().toISOString().slice(0, 7);
  const sales = transactions.filter(
    (transaction) =>
      transaction.type === 'income' &&
      transaction.transaction_date.startsWith(currentMonth),
  );

  async function handleDelete(id: string) {
    if (!window.confirm('¿Querés eliminar esta venta?')) return;

    try {
      await deleteTransactionAsync(id);
    } catch (deleteError) {
      window.alert(
        deleteError instanceof Error
          ? deleteError.message
          : 'No se pudo eliminar la venta.',
      );
    }
  }

  return (
    <section className="mt-6 border-t pt-4 py-2">
      <h2 className="text-lg font-bold">Vendido en el mes</h2>

      {isLoading && <p className="mt-3 opacity-70">Cargando ventas...</p>}
      {error && <p className="mt-3 text-error">{error.message}</p>}
      {!isLoading && !error && sales.length === 0 && (
        <p className="mt-3 opacity-70">Todavía no agregaste ventas.</p>
      )}

      {sales.length > 0 && (
        <ul className="mt-3 space-y-2">
          {sales.map((sale) => (
            <li
              className="flex flex-col gap-1 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
              key={sale.id}
            >
              <div className="min-w-0">
                <p className="break-words font-medium">
                  {sale.description ?? 'Venta sin descripción'}
                </p>
                <p className="text-sm opacity-70">
                  {new Date(sale.transaction_date).toLocaleDateString('es-AR')}
                </p>
              </div>
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <strong className="text-left sm:text-right">
                  {currency.format(Number(sale.amount))}
                </strong>
                <button
                  className="btn btn-error btn-sm"
                  type="button"
                  disabled={isDeleting}
                  onClick={() => handleDelete(sale.id)}
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
