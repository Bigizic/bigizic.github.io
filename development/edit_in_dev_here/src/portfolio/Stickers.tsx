import React from 'react';

// Hobby stickers in a zigzag across the whole screen, fixed behind the content.
// Each row steps up and down, and the middle row is shifted half a step sideways.
// It stays put while the page scrolls over it.
// x, y: centre of the sticker as a % of the screen width and height, r: tilt (deg), z: which ones sit on top.
type Spot = { name: string; label: string; x: number; y: number; r: number; z: number };

const spots: Spot[] = [
  { name: 'boxing', label: 'Boxing', x: 6, y: 10, r: -8, z: 3 },
  { name: 'lifting', label: 'Lifting weights', x: 31, y: 24, r: 5, z: 2 },
  { name: 'jogging', label: 'Jogging', x: 57, y: 10, r: -4, z: 4 },
  { name: 'drawing', label: 'Drawing', x: 83, y: 24, r: 8, z: 1 },
  { name: 'singing', label: 'Singing', x: 18, y: 46, r: 6, z: 2 },
  { name: 'reading', label: 'Reading', x: 44, y: 60, r: -6, z: 5 },
  { name: 'anime', label: 'Watching anime', x: 70, y: 46, r: 4, z: 3 },
  { name: 'eating', label: 'Eating', x: 95, y: 60, r: -7, z: 4 },
  { name: 'gaming', label: 'Video games', x: 6, y: 78, r: -5, z: 4 },
  { name: 'coding', label: 'Coding', x: 31, y: 92, r: 7, z: 2 },
  { name: 'studying', label: 'Studying', x: 57, y: 78, r: -3, z: 5 },
  { name: 'soldering', label: 'Soldering electronics', x: 83, y: 92, r: 6, z: 3 },
];

export const Stickers: React.FC = () => (
  <div className="stickers" aria-hidden="true">
    <div className="collage">
      {spots.map((spot) => (
        <div
          key={spot.name}
          className="sticker"
          style={{ left: `${spot.x}%`, top: `${spot.y}%`, rotate: `${spot.r}deg`, zIndex: spot.z }}
        >
          <img src={`/art/stickers/day/${spot.name}.webp`} alt={spot.label} />
          <img className="night" src={`/art/stickers/night/${spot.name}.webp`} alt="" />
        </div>
      ))}
    </div>
  </div>
);
