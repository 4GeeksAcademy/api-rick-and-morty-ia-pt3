"use client";

import { useEffect, useState } from "react";
import Card from "@/components/card";
import Navbar from "@/components/navbar";
import type { Character } from "@/types/character";

type CharactersApiResponse = {
  results: Character[];
};

export default function Home() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCharacters = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("https://rickandmortyapi.com/api/character");

        if (!response.ok) {
          throw new Error("No se pudieron cargar los personajes.");
        }

        const data: CharactersApiResponse = await response.json();
        setCharacters(data.results ?? []);
      } catch {
        setError("Ocurrio un error al cargar la API de Rick and Morty.");
      } finally {
        setLoading(false);
      }
    };

    loadCharacters();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {loading && (
          <p className="rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            Cargando personajes...
          </p>
        )}

        {error && (
          <p className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-900/20 dark:text-rose-300">
            {error}
          </p>
        )}

        {!loading && !error && (
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {characters.map((character) => (
              <Card key={character.id} character={character} />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
