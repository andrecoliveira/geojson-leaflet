import PropTypes from "prop-types";
import { GeoJSON } from "react-leaflet";

export default function GeoJson({ geoLocation, onEachFeature }) {
  if (!geoLocation) return null;
  return <GeoJSON data={geoLocation} onEachFeature={onEachFeature} />;
}

GeoJson.propTypes = {
  geoLocation: PropTypes.object,
  onEachFeature: PropTypes.func,
};
