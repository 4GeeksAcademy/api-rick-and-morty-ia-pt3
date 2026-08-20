"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type Dispatch,
  type ReactNode,
} from "react";
import type { Character } from "@/types/character";

const FAVORITES_STORAGE_KEY = "favorites";

type FavoritesState = {
  favoritos: Character[];
};

type FavoritesAction =
  | { type: "ADD_FAVORITE"; payload: Character }
  | { type: "REMOVE_FAVORITE"; payload: number }
  | { type: "HYDRATE_FAVORITES"; payload: Character[] };

type FavoritesContextValue = {
  state: FavoritesState;
  dispatch: Dispatch<FavoritesAction>;
};

const initialState: FavoritesState = {
  favoritos: [],
};

function favoritesReducer(state: FavoritesState, action: FavoritesAction): FavoritesState {
  switch (action.type) {
    case "ADD_FAVORITE": {
      const exists = state.favoritos.some((favorite) => favorite.id === action.payload.id);

      if (exists) {
        return state;
      }

      return {
        ...state,
        favoritos: [...state.favoritos, action.payload],
      };
    }
    case "REMOVE_FAVORITE": {
      return {
        ...state,
        favoritos: state.favoritos.filter((favorite) => favorite.id !== action.payload),
      };
    }
    case "HYDRATE_FAVORITES": {
      return {
        ...state,
        favoritos: action.payload,
      };
    }
    default:
      return state;
  }
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(favoritesReducer, initialState);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);

      if (storedFavorites) {
        const parsedFavorites = JSON.parse(storedFavorites) as Character[];

        dispatch({ type: "HYDRATE_FAVORITES", payload: parsedFavorites });
      }
    } catch {
      localStorage.removeItem(FAVORITES_STORAGE_KEY);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(state.favoritos));
  }, [state.favoritos, isHydrated]);

  const value = useMemo(() => ({ state, dispatch }), [state, dispatch]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavoritesStore() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavoritesStore must be used inside FavoritesProvider");
  }

  return context;
}
