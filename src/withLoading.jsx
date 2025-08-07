import PropTypes from "prop-types";

export default function withLoading(Component) {
  function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) return <div>Carregando dados...</div>;
    return <Component {...props} />;
  }

  WithLoadingComponent.propTypes = {
    isLoading: PropTypes.bool.isRequired,
  };

  return WithLoadingComponent;
}

withLoading;
