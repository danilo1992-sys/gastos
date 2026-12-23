import type { Session } from '@supabase/supabase-js';
import { type FormEvent, type ReactNode, useEffect, useState } from 'react';
import Google from '../components/Icons/Google.tsx';
import { supabase } from '../lib/supabase';

interface LoginProps {
  children?: ReactNode;
}

export default function Login({ children }: LoginProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (isMounted) {
        setSession(session);
        setIsLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');
    setIsSubmitting(true);

    const result = isRegistering
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    setIsSubmitting(false);

    if (result.error) {
      setError(result.error.message);
      return;
    }

    if (isRegistering && !result.data.session) {
      setMessage('Revisa tu correo para confirmar la cuenta.');
    }
  }

  async function handleLogout() {
    setError('');
    const { error } = await supabase.auth.signOut();

    if (error) {
      setError('No se pudo cerrar la sesión.');
    }
  }

  async function handleGoogleLogin() {
    setError('');
    setIsSubmitting(true);

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      setIsSubmitting(false);
      setError(error.message);
    }
  }

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p>Cargando...</p>
      </main>
    );
  }

  if (session) {
    if (children) {
      return (
        <>
          {children}
          <button
            className="btn btn-primary fixed right-4 top-4 z-10"
            type="button"
            onClick={handleLogout}
          >
            Cerrar sesión
          </button>
          {error && (
            <p className="fixed right-4 top-16 z-10 text-sm text-red-400">
              {error}
            </p>
          )}
        </>
      );
    }

    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <section className="w-full max-w-md rounded-xl border border-white/10 bg-slate-900/80 p-6 shadow-xl">
          <h1 className="text-2xl font-bold">Sesión iniciada</h1>
          <p className="mt-2 text-white/70">{session.user.email}</p>
          <button
            className="btn btn-primary mt-6 w-full"
            type="button"
            onClick={handleLogout}
          >
            Cerrar sesión
          </button>
          {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <section className="w-full max-w-md rounded-xl border border-white/10 bg-slate-900/80 p-6 shadow-xl">
        <h1 className="text-2xl font-bold">
          {isRegistering ? 'Crear cuenta' : 'Iniciar sesión'}
        </h1>
        <p className="mt-2 text-sm text-white/70">
          {isRegistering
            ? 'Regístrate para empezar a gestionar tus gastos.'
            : 'Ingresa para ver tus movimientos.'}
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-1 block text-sm">Correo electrónico</span>
            <input
              className="input w-full"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm">Contraseña</span>
            <input
              className="input w-full"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
              autoComplete={isRegistering ? 'new-password' : 'current-password'}
            />
          </label>

          {error && <p className="text-sm text-red-400">{error}</p>}
          {message && <p className="text-sm text-green-400">{message}</p>}

          <button
            className="btn btn-primary w-full"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? 'Procesando...'
              : isRegistering
                ? 'Registrarme'
                : 'Ingresar'}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-sm text-white/50">
          <span className="h-px flex-1 bg-white/10" />
          <span>o</span>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <button
          className="inline-flex w-full items-center justify-center gap-3 rounded-lg px-3.5 py-3.5 text-sm font-medium text-gray-900 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-white dark:ring-gray-600 dark:hover:bg-gray-800 dark:focus-visible:outline-indigo-300"
          type="button"
          onClick={handleGoogleLogin}
          disabled={isSubmitting}
        >
          <Google className="w-9" />
          Continuar con Google
        </button>

        <button
          className="btn btn-ghost mt-4 w-full"
          type="button"
          onClick={() => {
            setIsRegistering((current) => !current);
            setError('');
            setMessage('');
          }}
        >
          {isRegistering
            ? 'Ya tengo una cuenta'
            : '¿No tienes cuenta? Regístrate'}
        </button>
      </section>
    </main>
  );
}
