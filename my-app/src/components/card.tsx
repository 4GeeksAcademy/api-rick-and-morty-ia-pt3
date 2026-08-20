import Image from "next/image";
import { useFavoritesStore } from "@/store/favorites-context";
import type { Character } from "@/types/character";

type CardProps = {
  character: Character;
};

export default function Card({ character }: CardProps) {
  const { state, dispatch } = useFavoritesStore();

  const isAlive = character.status.toLowerCase() === "alive";
  const isFavorite = state.favoritos.some((favorite) => favorite.id === character.id);

  const statusStyles = isAlive
    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
    : "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300";

  return (
    <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
      <Image
        src={character.image}
        alt={character.name}
        width={300}
        height={300}
        className="h-56 w-full object-cover"
      />

      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="line-clamp-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">
            {character.name}
          </h2>
          <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
            #{character.id}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles}`}>
            {character.status}
          </span>
          <span className="text-sm text-zinc-600 dark:text-zinc-400">
            {character.species}
          </span>
        </div>

        <button
          type="button"
          disabled={isFavorite}
          onClick={() => dispatch({ type: "ADD_FAVORITE", payload: character })}
          className="w-full rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          {isFavorite ? "Ya esta en favoritos" : "Agregar a favoritos"}
        </button>
      </div>
    </article>
  );
}