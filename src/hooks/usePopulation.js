import { useState } from "react";

export default function usePopulation() {
  const [population, setPopulation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const fetchPopulation = async (idGeometria) => {
    setIsLoading(true);
    setIsError(false);

    try {
      const res = await fetch("/populacao");
      if (!res.ok) throw new Error("Erro ao buscar dados");
      const data = await res.json();
      const filtered = data.filter((item) => item.id_geometria === idGeometria);
      setPopulation(filtered);
    } catch (error) {
      console.error(error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return { population, isLoading, isError, fetchPopulation };
}
