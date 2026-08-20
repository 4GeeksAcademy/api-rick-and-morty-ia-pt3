"use client";

import { useFavoritesStore } from "@/store/favorites-context";

export default function Navbar() {
  const { state, dispatch } = useFavoritesStore();
  const favoritesCount = state.favoritos.length;

  return (
    <header className="sticky top-0 z-10 w-full border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <h1 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
          Rick and Morty Characters
        </h1>

        <details className="relative">
          <summary className="cursor-pointer list-none rounded-full bg-lime-100 px-3 py-1 text-xs font-semibold text-lime-700 dark:bg-lime-900/40 dark:text-lime-300">
            Favoritos: {favoritesCount}
          </summary>

          <div className="absolute right-0 mt-2 w-72 rounded-xl border border-zinc-200 bg-white p-3 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
            {favoritesCount === 0 ? (
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                Aun no tienes personajes favoritos.
              </p>
            ) : (
              <ul className="max-h-64 space-y-2 overflow-auto">
                {state.favoritos.map((favorite) => (
                  <li
                    key={favorite.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 px-2 py-1.5 text-sm dark:border-zinc-700"
                  >
                    <span className="truncate">{favorite.name}</span>
                    <button
                      type="button"
                      onClick={() =>
                        dispatch({ type: "REMOVE_FAVORITE", payload: favorite.id })
                      }
                      className="rounded-md bg-rose-100 px-2 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-200 dark:bg-rose-900/40 dark:text-rose-300"
                    >
                      Quitar
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </details>
      </div>
    </header>
  );
}