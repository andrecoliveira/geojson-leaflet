import { useState } from "react";

export default function usePopulation() {
  const [population, setPopulation] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  //
  const fetchPopulation = (idGeometria) => {
    setIsLoading(true);
    setIsError(false);

    fetch("/populacao")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (item) => item.id_geometria === idGeometria
        );
        setPopulation(filtered);
      })
      .catch(() => {
        setIsError(true);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return { population, isLoading, isError, fetchPopulation };
}
