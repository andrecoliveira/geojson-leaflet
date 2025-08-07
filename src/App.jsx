import { lazy, Suspense } from "react";
import { Map } from "./components/map";
import useAppModel from "./App.model";

const PopulationPainel = lazy(() => import("./components/PopulationPainel"));

function App() {
  const { state, onEachFeature, isLoading } = useAppModel();

  return (
    <>
      <Map.Root>
        <Map.TyleLayer />
        <Map.GeoJson
          geoLocation={state.geoLocation}
          onEachFeature={onEachFeature}
        />
      </Map.Root>

      {/* Exibe um fallback enquanto o componente está sendo carregado. */}
      <Suspense fallback={<div>Carregando painel...</div>}>
        <PopulationPainel
          isLoading={isLoading}
          neighborhoodSelected={state.neighborhoodSelected}
          population={state.population}
        />
      </Suspense>
    </>
  );
}

export default App;
