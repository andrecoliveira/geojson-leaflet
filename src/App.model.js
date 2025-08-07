import { useState } from "react";
import useGeoLocation from "./hooks/useGeoLocation";
import usePopulation from "./hooks/usePopulation";

export default function useAppModel() {
  const [neighborhoodSelected, setNeighborhoodSelected] = useState(null);
  const { geoLocation } = useGeoLocation();
  const { population, fetchPopulation, isLoading } = usePopulation();

  function onEachFeature(feature, layer) {
    layer.on("click", () => {
      const selected = {
        id: feature.properties.id,
        name: feature.properties.name,
      };
      setNeighborhoodSelected(selected);
      fetchPopulation(selected.id);
    });
  }

  return {
    state: { neighborhoodSelected, geoLocation, population },
    actions: { setNeighborhoodSelected },
    onEachFeature,
    isLoading,
  };
}
