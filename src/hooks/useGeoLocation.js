import { useState, useEffect } from "react";

export default function useGeoLocation() {
  const [geoLocation, setGeoLocation] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/bairros-geojson");
        if (!res.ok) throw new Error("Erro ao buscar dados");
        const data = await res.json();
        setGeoLocation(data);
      } catch (error) {
        console.error(error);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return { geoLocation, isLoading, isError };
}

// Usando bibliotecas externas

// const ONE_MINUTE = 60 * 1000
// export default function useGeoLocation() {
//   return useQuery({
//     queryKey: ["geoLocation"],
//     queryFn: () =>
//       fetch("/bairros-geojson").then((res) => {
//         if (!res.ok) throw new Error("Erro ao buscar geo");
//         return res.json();
//       }),
//     staleTime: ONE_MINUTE * 10, // 10 minutos sem refetch (dados frescos)
//     cacheTime: ONE_MINUTE * 60, // 1 hora na memória
//   });
// }

// refetchInterval: ONE_MINUTE * 10, // refetch a cada 10 minutos
