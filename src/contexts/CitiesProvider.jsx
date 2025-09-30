/* eslint-disable react/prop-types */
import { useCallback, useEffect, useReducer } from "react";
import CitiesContext from "./CitiesContext";

const STORAGE_KEY = "worldwise_cities";

function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, isLoading: true };

    case "cities/loaded":
      return { ...state, isLoading: false, cities: action.payload };

    case "city/loaded":
      return { ...state, isLoading: false, currentCity: action.payload };

    case "city/created":
      return {
        ...state,
        isLoading: false,
        cities: [...state.cities, action.payload],
      };

    case "city/deleted":
      return {
        ...state,
        isLoading: false,
        cities: state.cities.filter((city) => city.id !== action.payload),
        currentCity: {},
      };

    case "rejected":
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    default:
      return state;
  }
}

const initialState = {
  cities: [],
  isLoading: false,
  currentCity: {},
  error: "",
};

function CitiesProvider({ children }) {
  const [{ cities, isLoading, currentCity, error }, dispatch] = useReducer(
    reducer,
    initialState
  );

  useEffect(function () {
    dispatch({ type: "loading" });
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      dispatch({ type: "cities/loaded", payload: parsed });
    } catch (err) {
      dispatch({ type: "rejected", payload: "Failed to load local cities." });
    }
  }, []);

  const getCity = useCallback(
    function getCity(id) {
      if (currentCity.id === id) return;
      dispatch({ type: "loading" });
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        const city = parsed.find((c) => String(c.id) === String(id)) || {};
        dispatch({ type: "city/loaded", payload: city });
      } catch {
        dispatch({
          type: "rejected",
          payload: "Failed to read city from local storage.",
        });
      }
    },
    [currentCity.id]
  );

  function createCity(newCity) {
    dispatch({ type: "loading" });
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      const id = newCity.id ?? crypto.randomUUID?.() ?? String(Date.now());
      const cityToSave = { ...newCity, id };
      const updated = [...parsed, cityToSave];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      dispatch({ type: "city/created", payload: cityToSave });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error on creating city.",
      });
    }
  }

  function deleteCity(id) {
    dispatch({ type: "loading" });
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      const updated = parsed.filter((c) => c.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      dispatch({ type: "city/deleted", payload: id });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error on deleting city.",
      });
    }
  }

  return (
    <CitiesContext.Provider
      value={{
        cities,
        isLoading,
        currentCity,
        getCity,
        error,
        createCity,
        deleteCity,
      }}
    >
      {children}
    </CitiesContext.Provider>
  );
}

export default CitiesProvider;
