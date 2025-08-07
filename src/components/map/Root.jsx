import "leaflet/dist/leaflet.css";
import PropTypes from "prop-types";
import { MapContainer } from "react-leaflet/MapContainer";

export default function Container({ children }) {
  return (
    <MapContainer
      style={{ height: "100vh" }}
      bounds={[
        [-23.234708, -45.928813],
        [-23.198917, -45.900761],
      ]}
      zoom={15}
    >
      {children}
    </MapContainer>
  );
}
Container.propTypes = {
  children: PropTypes.node,
};
