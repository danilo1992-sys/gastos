type Item = {
  title: string;
  tipo?: string;
  precio: string;
};

type List = {
  title: string;
  status: string;
};

const items: Item[] = [
  { title: "Titulo" },
  { title: "Tipo" },
  { title: "Status" },
  { title: "Precio" },
  { title: "Action" },
];

const list: List[] = [{ title: "Tarjeta" }];

export default function List() {
  return (
    <div className="border-base-content/25 w-full overflow-x-auto border">
      <table className="table">
        <thead>
          <tr>
            {items.map(({ title }) => (
              <th key={title}>{title}</th>
            ))}
          </tr>
        </thead>
      </table>
      <tbody>
        {list.map({ title }) => (
          <td>{title}</td>
        )}
        <tr></tr>
      </tbody>
    </div>
  );
}
