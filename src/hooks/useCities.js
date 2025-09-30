import { useContext } from "react";
import CitiesContext from "../contexts/CitiesContext";

function useCities() {
  const context = useContext(CitiesContext);
  if (context === undefined)
    throw new Error("CitiesContext Was Used Outside of the Provider:)");
  return context;
}

export default useCities;
