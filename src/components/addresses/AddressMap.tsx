import { useEffect } from "react";
import L from "leaflet";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
  useMapEvents,
} from "react-leaflet";

import markerIconUrl from "leaflet/dist/images/marker-icon.png";
import markerShadowUrl from "leaflet/dist/images/marker-shadow.png";

interface IAddressMapProps {
  position: { lat: number; lng: number } | null;
  onPositionChange: (position: { lat: number; lng: number }) => void;
}

const markerIcon = L.icon({
  iconUrl: markerIconUrl,
  shadowUrl: markerShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const MapClickHandler = ({
  onPositionChange,
}: Pick<IAddressMapProps, "onPositionChange">) => {
  useMapEvents({
    click: (event) => {
      onPositionChange({
        lat: event.latlng.lat,
        lng: event.latlng.lng,
      });
    },
  });

  return null;
};

const MapCenterUpdater = ({ position }: Pick<IAddressMapProps, "position">) => {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo([position.lat, position.lng], 16);
    }
  }, [position, map]);

  return null;
};

const AddressMap = ({ position, onPositionChange }: IAddressMapProps) => {
  const defaultCenter: [number, number] = [35.7374, 51.445];

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium text-slate-700">
        Select your delivery location
      </p>

      <MapContainer
        center={defaultCenter}
        zoom={13}
        scrollWheelZoom
        className="h-[280px] w-full rounded-lg"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler onPositionChange={onPositionChange} />

        <MapCenterUpdater position={position} />

        {position && (
          <Marker
            position={[position.lat, position.lng]}
            icon={markerIcon}
            draggable
            eventHandlers={{
              dragend: (event) => {
                const marker = event.target;
                const { lat, lng } = marker.getLatLng();

                onPositionChange({ lat, lng });
              },
            }}
          />
        )}
      </MapContainer>

      <p className="text-xs text-slate-500">
        Click on the map or drag the marker to select your address.
      </p>
    </div>
  );
};

export default AddressMap;
