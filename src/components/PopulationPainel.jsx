import PropTypes from "prop-types";
import { useState } from "react";
import withLoading from "../withLoading";

function PopulationPainel({ neighborhoodSelected, population }) {
  const [isOpen, setIsOpen] = useState(true);
  if (!isOpen || !population) return null;

  return (
    <div
      className="overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
    >
      <div className="popup">
        {neighborhoodSelected && <h1>{neighborhoodSelected.name}</h1>}
        {population.map((item) => (
          <div key={item.ano}>
            <h2>Ano: {item.ano}</h2>
            <span>
              População: {item.populacao.toLocaleString("pt-BR")} pessoas
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const PopulationPainelWithLoading = withLoading(PopulationPainel);
export default PopulationPainelWithLoading;

PopulationPainel.propTypes = {
  neighborhoodSelected: PropTypes.shape({
    name: PropTypes.string.isRequired,
  }),
  population: PropTypes.oneOfType([
    PropTypes.arrayOf(
      PropTypes.shape({
        ano: PropTypes.string.isRequired,
        populacao: PropTypes.number.isRequired,
      })
    ),
    PropTypes.oneOf([null]),
  ]),
};
