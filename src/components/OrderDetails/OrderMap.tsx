import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import FormArea from "../common/FormArea";
import type { IOrder } from "../../api/orderApi";

interface IOrderMapProps {
  order: IOrder;
}

const OrderMap = ({ order }: IOrderMapProps) => {
  const { lat, lng, address } = order.shippingAddress;

  const deliveryIcon = L.divIcon({
    className: "",
    html: `
      <div style="
        background-color: #730606;
        width: 36px;
        height: 36px;
        border: 3px solid white;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      "></div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
  });

  return (
    <FormArea className="">
      <div className="h-[300px] w-full overflow-hidden rounded-xl">
        <MapContainer
          center={[lat, lng]}
          zoom={15}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={[lat, lng]} icon={deliveryIcon}>
            <Popup>{address}</Popup>
          </Marker>
        </MapContainer>
      </div>
    </FormArea>
  );
};

export default OrderMap;
