import React from 'react';
import Forms from './Forms';
import Room from './Room';
import room_single from '../assets/images/room_single.jpg';
import room_deluxe from '../assets/images/room_deluxe.jpg';
import room_double from '../assets/images/room_double.jpg';

export const rooms = [
  {
    id: 1,
    name: 'Single Room',
    price: 99,
    type: 'Single Room',
    image: room_single,
    size: '15m²',
  },
  {
    id: 2,
    name: 'Double Room',
    price: 149,
    type: 'Couple Room',
    image: room_deluxe,
    size: '25m²',
  },
  {
    id: 3,
    name: 'Deluxe Room',
    price: 199,
    type: 'Family Room',
    image: room_double,
    size: '40m²',
  },
];

export default function Rooms() {
  return (
    <>
      <div className="w3-container w3-margin-top" id="rooms">
        <h3>Rooms</h3>
        <p>
          Make yourself at home is our slogan. We offer the best beds in the
          industry. Sleep well and rest well.
        </p>
      </div>

      <div className="w3-row-padding">
        <Forms />
      </div>

      <div className="w3-row-padding w3-padding-16">
        {rooms.map((room) => (
          <Room key={room.id} dataRoom={room} />
        ))}
      </div>
    </>
  );
}
