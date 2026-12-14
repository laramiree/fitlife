import { useEffect, useState } from "react";

import {
  getGroceryList,
  getMealsForDay,
  getPlannerDays,
  getWeekSummary,
  getWeeklyPlan,
} from "../services/mealPlannerService";
import { GroceryItem, Meal, MealSlotRow, PlannerDay, WeekSummary } from "../types";

export function useWeekSummary(weekOffset: number) {
  const [data, setData] = useState<WeekSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadedKey, setLoadedKey] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    getWeekSummary(weekOffset)
      .then((result) => {
        if (!active) return;
        setData(result);
        setLoadedKey(weekOffset);
        setError(null);
      })
      .catch(() => {
        if (!active) return;
        setLoadedKey(weekOffset);
        setError("Something went wrong");
      });

    return () => {
      active = false;
    };
  }, [weekOffset]);

  const loading = loadedKey !== weekOffset;

  return { data, loading, error };
}

export function usePlannerDays(weekOffset: number) {
  const [data, setData] = useState<PlannerDay[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadedKey, setLoadedKey] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    getPlannerDays(weekOffset)
      .then((result) => {
        if (!active) return;
        setData(result);
        setLoadedKey(weekOffset);
        setError(null);
      })
      .catch(() => {
        if (!active) return;
        setLoadedKey(weekOffset);
        setError("Something went wrong");
      });

    return () => {
      active = false;
    };
  }, [weekOffset]);

  const loading = loadedKey !== weekOffset;

  return { data, loading, error };
}

export function useDayMeals(dayIndex: number) {
  const [data, setData] = useState<Meal[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadedKey, setLoadedKey] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    getMealsForDay(dayIndex)
      .then((result) => {
        if (!active) return;
        setData(result);
        setLoadedKey(dayIndex);
        setError(null);
      })
      .catch(() => {
        if (!active) return;
        setLoadedKey(dayIndex);
        setError("Something went wrong");
      });

    return () => {
      active = false;
    };
  }, [dayIndex]);

  const loading = loadedKey !== dayIndex;

  return { data, loading, error };
}

export function useGroceryList(token: number) {
  const [data, setData] = useState<GroceryItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadedKey, setLoadedKey] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    getGroceryList()
      .then((result) => {
        if (!active) return;
        setData(result);
        setLoadedKey(token);
        setError(null);
      })
      .catch(() => {
        if (!active) return;
        setLoadedKey(token);
        setError("Something went wrong");
      });

    return () => {
      active = false;
    };
  }, [token]);

  const loading = loadedKey !== token;

  return { data, loading, error };
}

export function useWeeklyPlan() {
  const [data, setData] = useState<MealSlotRow[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    getWeeklyPlan()
      .then((result) => {
        if (!active) return;
        setData(result);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError("Something went wrong");
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { data, loading, error };
}
