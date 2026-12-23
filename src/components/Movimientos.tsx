import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import { useMemo, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { useTransactions } from '../hooks/useTransactions';

ChartJS.register(ArcElement, Legend, Tooltip);

export default function Movimientos() {
  const { transactions } = useTransactions();
  const currentMonth = new Date().getMonth();
  const [month, setMonth] = useState(currentMonth);
  const year = new Date().getFullYear();
  const months = Array.from({ length: 12 }, (_, index) =>
    new Intl.DateTimeFormat('es', { month: 'long' }).format(
      new Date(year, index, 1),
    ),
  );
  const expenses = useMemo(
    () =>
      transactions.filter((transaction) => {
        const date = new Date(transaction.transaction_date);
        return (
          transaction.type === 'expense' &&
          date.getFullYear() === year &&
          date.getMonth() === month
        );
      }),
    [month, transactions, year],
  );
  const totals = useMemo(
    () =>
      transactions
        .filter((transaction) => {
          const date = new Date(transaction.transaction_date);
          return date.getFullYear() === year && date.getMonth() === month;
        })
        .reduce(
          (result, transaction) => {
            result[transaction.type] += Number(transaction.amount);
            return result;
          },
          { income: 0, expense: 0 },
        ),
    [month, transactions, year],
  );

  const data = {
    labels: ['Ingresos', 'Gastos'],
    datasets: [
      {
        data: [totals.income, totals.expense],
        backgroundColor: ['#22c55e', '#ef4444'],
        borderWidth: 0,
      },
    ],
  };

  return (
    <section className="w-full max-w-5xl rounded-xl border p-4">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-xl font-bold">Movimientos del mes</h2>
        <label className="flex items-center gap-2" htmlFor="movement-month">
          <span className="sr-only">Mes</span>
          <select
            className="select"
            id="movement-month"
            value={month}
            onChange={(event) => setMonth(Number(event.target.value))}
          >
            {months.map((monthName, index) => (
              <option key={monthName} value={index}>
                {monthName}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)]">
        <div className="min-w-0">
          <h3 className="mb-3 text-lg font-semibold">Gastos detallados</h3>
          {expenses.length === 0 ? (
            <p className="rounded-lg border border-dashed p-4 text-center opacity-70">
              No hay gastos registrados en este mes.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-lg border">
              <table className="table w-full">
                <thead>
                  <tr>
                    <th>Descripción</th>
                    <th>Fecha</th>
                    <th className="text-right">Monto</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((expense) => (
                    <tr key={expense.id}>
                      <td className="max-w-56 truncate">
                        {expense.description ?? 'Gasto sin descripción'}
                      </td>
                      <td>
                        {new Date(expense.transaction_date).toLocaleDateString(
                          'es-AR',
                        )}
                      </td>
                      <td className="text-right font-semibold text-error">
                        {Number(expense.amount).toLocaleString('es-AR', {
                          style: 'currency',
                          currency: 'ARS',
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th colSpan={2}>Total</th>
                    <th className="text-right">
                      {totals.expense.toLocaleString('es-AR', {
                        style: 'currency',
                        currency: 'ARS',
                      })}
                    </th>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>
        <div className="mx-auto w-full max-w-sm">
          <Doughnut
            data={data}
            options={{
              plugins: {
                legend: { position: 'bottom' },
              },
            }}
          />
        </div>
      </div>
    </section>
  );
}
