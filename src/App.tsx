import "./App.css";
import Addgastos from "./components/Addgastos";
import Addventas from "./components/Addventas";
import Resume from "./components/Resume";
import Ventas from "./components/Ventas";

const App = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-cen gap-8 py-6">
      <div className="flex gap-4">
        <Resume />
        <Ventas />
      </div>
      <Addgastos />
      <Addventas />
    </main>
  );
};

export default App;
