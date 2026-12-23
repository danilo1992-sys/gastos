import './App.css';
import Addgastos from './components/Addgastos';
import Addventas from './components/Addventas';
import Balance from './components/Balance';
import Grafica from './components/Grafica';
import Login from './components/Login';
import Movimientos from './components/Movimientos';
import Resume from './components/Resume';
import Ventas from './components/Ventas';

const App = () => {
  return (
    <Login>
      <main className="flex min-h-screen flex-col items-center gap-8 px-4 py-6 sm:px-6">
        <div className="grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2">
          <Resume />
          <Ventas />
        </div>
        <div className="w-full max-w-5xl">
          <Addgastos />
        </div>
        <Addventas />
        <Grafica />
        <Balance />
        <Movimientos />
      </main>
    </Login>
  );
};

export default App;
