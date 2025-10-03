import { useParams } from "react-router-dom";
import room_single from "../assets/images/room_single.jpg";
import room_deluxe from "../assets/images/room_deluxe.jpg";
import room_double from "../assets/images/room_double.jpg";

const rooms = [
  {
    id: 1,
    name: "Single Room",
    price: 99,
    type: "Single Room",
    image: room_single,
    size: "15m²",
  },
  {
    id: 2,
    name: "Double Room",
    price: 149,
    type: "Couple Room",
    image: room_deluxe,
    size: "25m²",
  },
  {
    id: 3,
    name: "Deluxe Room",
    price: 199,
    type: "Family Room",
    image: room_double,
    size: "40m²",
  },
];

export default function InfoRoomPage() {
  const { id } = useParams();
  const room = rooms.find((r) => r.id === parseInt(id));

  if (!room) {
    return (
      <div className="w3-container w3-padding-32">
        <h2>Room not found</h2>
        <p>No room matches the ID: {id}</p>
      </div>
    );
  }

  return (
    <div className="w3-container w3-padding-32">
      <h2>{room.name}</h2>
      <img src={room.image} alt={room.name} style={{ width: "100%", maxWidth: "600px" }} />
      <p><strong>Type:</strong> {room.type}</p>
      <p><strong>Size:</strong> {room.size}</p>
      <p><strong>Price:</strong> ${room.price} / night</p>
    </div>
  );
}
