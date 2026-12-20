import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { useTransactions } from '../hooks/useTransactions';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Grafica() {
  const { transactions } = useTransactions();
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const availableYears = Array.from(
    new Set([
      currentYear,
      ...transactions.map((transaction) =>
        new Date(transaction.transaction_date).getFullYear(),
      ),
    ]),
  ).sort((firstYear, secondYear) => secondYear - firstYear);
  const months = Array.from({ length: 12 }, (_, month) =>
    new Intl.DateTimeFormat('es', { month: 'short' }).format(
      new Date(selectedYear, month, 1),
    ),
  );
  const totals = Array.from({ length: 12 }, () => ({
    income: 0,
    expense: 0,
  }));

  transactions.forEach((transaction) => {
    const date = new Date(transaction.transaction_date);
    if (date.getFullYear() !== selectedYear) return;

    const month = totals[date.getMonth()];
    if (transaction.type === 'income') {
      month.income += Number(transaction.amount);
    } else {
      month.expense += Number(transaction.amount);
    }
  });

  const data = {
    labels: months,
    datasets: [
      {
        label: 'Vendido',
        data: totals.map(({ income }) => income),
        backgroundColor: '#22c55e',
        borderColor: '#16a34a',
        borderWidth: 1,
      },
      {
        label: 'Gastado',
        data: totals.map(({ expense }) => expense),
        backgroundColor: '#ef4444',
        borderColor: '#dc2626',
        borderWidth: 1,
      },
    ],
  };

  return (
    <section className="w-full max-w-5xl rounded-xl border p-4">
      <div className="mb-4 flex-col items-center gap-2">
        <h2 className="flex text-center text-xl font-bold">Balance mensual</h2>
        <label className="flex w-fit gap-2" htmlFor="year-select">
          <span>Año:</span>
          <select
            className="select"
            id="year-select"
            value={selectedYear}
            onChange={(event) => setSelectedYear(Number(event.target.value))}
          >
            {availableYears.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </label>
      </div>
      <Bar
        data={data}
        options={{
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        }}
      />
    </section>
  );
}
