import { TileLayer as Layer } from "react-leaflet/TileLayer";

export default function TyleLayer() {
  return (
    <Layer
      url="https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=BcCw9iWXRyBExU9XfTBr"
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    />
  );
}
