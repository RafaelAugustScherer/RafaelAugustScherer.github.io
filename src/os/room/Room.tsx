import { useThree } from '@react-three/fiber';
import { FIRST_PORTFOLIO_YEAR, THIS_YEAR } from '../era';
import { DESK_TOP, SCREEN_CENTER, SCREEN_HEIGHT } from './layout';
import { Box, Pickable } from './RoomObjects';
import type { PickHandlers } from './RoomObjects';
import { Bike } from './objects/Bike';
import { EnglishBooks, Textbooks } from './objects/Books';
import { CommanderDeck } from './objects/CommanderDeck';
import { ClonedTowers, PcTower, Server } from './objects/Computers';
import { FirstProject } from './objects/FirstProject';
import { Backpack, ShippingBoxes } from './objects/FloorObjects';
import { Laptop } from './objects/Laptop';
import { PipBoy } from './objects/PipBoy';
import { Calendar, StickyNotes, Window } from './objects/WallObjects';

const BEZEL = 0.035;
const MONITOR_DEPTH = 0.38;

const surfacesOf = (year: number) => {
  if (year >= FIRST_PORTFOLIO_YEAR) return { floor: '#241d44', ceiling: '#17132a', wall: '#2a2350', sideWall: '#2f2668', rug: '#3b3270' };
  return { floor: '#3a3340', ceiling: '#2b2d3c', wall: '#454c6a', sideWall: '#4c5474', rug: '#5a4a52' };
};

const Room = ({ year, ...pick }: PickHandlers & { year: number }) => {
  const { size } = useThree();
  const screenWidth = (SCREEN_HEIGHT * size.width) / size.height;
  const [screenX, screenY, screenZ] = SCREEN_CENTER.toArray();

  const surfaces = surfacesOf(year);
  const outrun = year >= FIRST_PORTFOLIO_YEAR;
  const roomWindow = <Window outrun={outrun} />;

  return (
    <>
      <pointLight color="#7ff3f3" intensity={2.4} decay={1.2} distance={4} position={[screenX, screenY + 0.1, screenZ + 0.7]} />
      {outrun ? (
        <>
          <ambientLight color="#b9a8ff" intensity={1.5} />
          <pointLight color="#ff5fd0" intensity={7} decay={1.2} distance={6} position={[-1.4, 1.6, -0.4]} />
          <pointLight color="#ffb340" intensity={6} decay={1.2} distance={6} position={[1.2, 2.3, 0.9]} />
        </>
      ) : (
        <>
          <ambientLight color="#fff1dc" intensity={1.7} />
          <pointLight color="#ffe2b0" intensity={8} decay={1.2} distance={6} position={[0.4, 2.4, 0.2]} />
        </>
      )}

      <Box at={[0, -0.05, 0]} size={[4.4, 0.1, 4.4]} color={surfaces.floor} />
      <Box at={[0, 2.75, 0]} size={[4.4, 0.1, 4.4]} color={surfaces.ceiling} />
      <Box at={[0, 1.35, -2.05]} size={[4.4, 2.8, 0.1]} color={surfaces.wall} />
      <Box at={[0, 1.35, 2.05]} size={[4.4, 2.8, 0.1]} color={surfaces.wall} />
      <Box at={[-2.05, 1.35, 0]} size={[0.1, 2.8, 4.4]} color={surfaces.sideWall} />
      <Box at={[2.05, 1.35, 0]} size={[0.1, 2.8, 4.4]} color={surfaces.sideWall} />
      <Box at={[0, 0.005, -0.6]} size={[2.2, 0.01, 1.6]} color={surfaces.rug} />

      <Box at={[0, DESK_TOP - 0.025, -1.55]} size={[1.9, 0.05, 0.8]} color="#6d4a2f" />
      <Box at={[-0.9, (DESK_TOP - 0.05) / 2, -1.55]} size={[0.05, DESK_TOP - 0.05, 0.76]} color="#4f3421" />
      <Box at={[0.9, (DESK_TOP - 0.05) / 2, -1.55]} size={[0.05, DESK_TOP - 0.05, 0.76]} color="#4f3421" />

      <Box
        at={[screenX, screenY, screenZ - MONITOR_DEPTH / 2 - 0.004]}
        size={[screenWidth + BEZEL * 2, SCREEN_HEIGHT + BEZEL * 2, MONITOR_DEPTH]}
        color="#cfc8b4"
      />
      <Box at={[screenX, DESK_TOP + 0.09, screenZ - 0.2]} size={[0.12, 0.18, 0.12]} color="#a9a290" />
      <Box at={[screenX, DESK_TOP + 0.012, screenZ - 0.2]} size={[0.34, 0.024, 0.26]} color="#a9a290" />
      <Pickable id="screen" {...pick}>
        <mesh position={[screenX, screenY, screenZ - 0.002]}>
          <planeGeometry args={[screenWidth, SCREEN_HEIGHT]} />
          <meshBasicMaterial color="#05040a" />
        </mesh>
      </Pickable>

      <Box at={[0, DESK_TOP + 0.012, -1.26]} size={[0.44, 0.024, 0.15]} color="#cfc8b4" />
      <Box at={[0.36, DESK_TOP + 0.014, -1.27]} size={[0.06, 0.028, 0.1]} color="#cfc8b4" />
      {outrun && <Box at={[0.72, DESK_TOP + 0.05, -1.4]} size={[0.08, 0.1, 0.08]} color="#ff00ea" />}

      <Pickable id="tower" {...pick}>
        <PcTower at={[0.66, 0, -1.6]} />
      </Pickable>

      {outrun ? (
        <Pickable id="window" {...pick}>
          {roomWindow}
        </Pickable>
      ) : (
        roomWindow
      )}

      <Calendar year={year} />
      <Pickable id="books" {...pick}>
        <EnglishBooks />
      </Pickable>
      <Pickable id="firstProject" {...pick}>
        <FirstProject />
      </Pickable>
      {year <= 2021 && <Backpack />}
      {year <= 2020 && (
        <Pickable id="server" {...pick}>
          <Server />
        </Pickable>
      )}
      {year >= 2020 && year <= 2021 && (
        <Pickable id="towers" {...pick}>
          <ClonedTowers />
        </Pickable>
      )}
      {year >= 2021 && year <= 2022 && (
        <Pickable id="notes" {...pick}>
          <StickyNotes />
        </Pickable>
      )}
      {year >= 2022 && year <= 2024 && (
        <Pickable id="boxes" {...pick}>
          <ShippingBoxes />
        </Pickable>
      )}
      {year >= 2023 && (
        <Pickable id="textbooks" {...pick}>
          <Textbooks />
        </Pickable>
      )}
      {year >= 2024 && (
        <Pickable id="laptop" {...pick}>
          <Laptop />
        </Pickable>
      )}
      {outrun && (
        <Pickable id="bike" {...pick}>
          <Bike />
        </Pickable>
      )}
      {year === THIS_YEAR && (
        <>
          <Pickable id="pipBoy" {...pick}>
            <PipBoy />
          </Pickable>
          <Pickable id="deck" {...pick}>
            <CommanderDeck />
          </Pickable>
        </>
      )}
    </>
  );
};

export default Room;
