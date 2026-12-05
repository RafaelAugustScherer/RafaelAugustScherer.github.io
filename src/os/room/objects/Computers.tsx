import { INK } from '../colors';
import { Box, Cable, Tube } from '../RoomObjects';
import type { Triple } from '../RoomObjects';

const CASE = '#cfc8b4';
const PANEL = '#dcd6c4';
const BAY = '#bdb6a2';
const SHADE = '#8a8474';
const GREEN = '#92e42e';
const AMBER = '#ffb340';
const NETWORK = '#2aa5c8';

const CASE_FRONT = 0.239;
const VENTS = [0.06, 0.08, 0.1, 0.12, 0.14];
const FEET = [-0.18, 0.18];

export const PcTower = ({ at, turn = 0 }: { at: Triple; turn?: number }) => (
  <group position={at} rotation={[0, turn, 0]}>
    <Box at={[0, 0.24, 0]} size={[0.2, 0.46, 0.46]} color={CASE} />
    <Box at={[0, 0.24, 0.232]} size={[0.2, 0.46, 0.012]} color={PANEL} />
    {FEET.map((z) => (
      <Box key={z} at={[0, 0.005, z]} size={[0.2, 0.01, 0.03]} color={SHADE} />
    ))}
    <Box at={[0, 0.415, CASE_FRONT]} size={[0.15, 0.04, 0.004]} color={BAY} />
    <Box at={[0, 0.412, CASE_FRONT + 0.001]} size={[0.13, 0.004, 0.004]} color={SHADE} />
    <Box at={[0.055, 0.402, CASE_FRONT + 0.002]} size={[0.014, 0.008, 0.004]} color={SHADE} />
    <Box at={[0, 0.365, CASE_FRONT]} size={[0.15, 0.04, 0.004]} color="#c6bfab" />
    <Box at={[0, 0.315, CASE_FRONT]} size={[0.1, 0.026, 0.004]} color={BAY} />
    <Box at={[0, 0.317, CASE_FRONT + 0.001]} size={[0.076, 0.005, 0.004]} color={INK} />
    <Tube from={[-0.05, 0.25, CASE_FRONT]} to={[-0.05, 0.25, CASE_FRONT + 0.005]} radius={0.013} color="#a9a290" />
    <Tube from={[-0.018, 0.25, CASE_FRONT]} to={[-0.018, 0.25, CASE_FRONT + 0.004]} radius={0.006} color="#c0392b" />
    <Box at={[0.03, 0.25, CASE_FRONT]} size={[0.012, 0.007, 0.004]} color={GREEN} glow={GREEN} />
    <Box at={[0.052, 0.25, CASE_FRONT]} size={[0.012, 0.007, 0.004]} color={AMBER} glow={AMBER} />
    <Box at={[0.06, 0.195, CASE_FRONT]} size={[0.022, 0.022, 0.004]} color="#2f6fb5" />
    {VENTS.map((y) => (
      <Box key={y} at={[0, y, CASE_FRONT]} size={[0.13, 0.007, 0.004]} color={SHADE} />
    ))}
  </group>
);

const CLONED_TOWERS = [-1, -0.45, 0.1];
const TOWERS_X = 1.76;
const TOWER_TOP = 0.47;
const SWITCH_LIGHTS = [-0.51, -0.47, -0.43, -0.39];

export const ClonedTowers = () => (
  <>
    {CLONED_TOWERS.map((z) => (
      <PcTower key={z} at={[TOWERS_X, 0, z]} turn={-Math.PI / 2} />
    ))}
    <Tube from={[TOWERS_X, TOWER_TOP, -1]} to={[TOWERS_X, TOWER_TOP + 0.03, -1]} radius={0.062} color="#d9dde6" />
    <Tube from={[TOWERS_X, TOWER_TOP, -1]} to={[TOWERS_X, TOWER_TOP + 0.045, -1]} radius={0.012} color={INK} />
    <Box at={[TOWERS_X, TOWER_TOP + 0.015, -0.45]} size={[0.12, 0.03, 0.2]} color="#2b2e3a" />
    {SWITCH_LIGHTS.map((z) => (
      <Box
        key={z}
        at={[TOWERS_X - 0.061, TOWER_TOP + 0.015, z]}
        size={[0.004, 0.008, 0.014]}
        color={GREEN}
        glow={GREEN}
      />
    ))}
    <Cable
      points={[
        [TOWERS_X + 0.02, TOWER_TOP + 0.015, -0.55],
        [TOWERS_X + 0.08, 0.38, -0.72],
        [TOWERS_X + 0.17, TOWER_TOP, -0.92],
      ]}
      color={NETWORK}
    />
    <Cable
      points={[
        [TOWERS_X + 0.02, TOWER_TOP + 0.015, -0.35],
        [TOWERS_X + 0.08, 0.38, -0.17],
        [TOWERS_X + 0.17, TOWER_TOP, 0.02],
      ]}
      color={NETWORK}
    />
    <Box at={[TOWERS_X, TOWER_TOP + 0.015, 0.1]} size={[0.13, 0.03, 0.09]} color={INK} />
    <Box at={[TOWERS_X - 0.066, TOWER_TOP + 0.015, 0.13]} size={[0.004, 0.008, 0.014]} color={AMBER} glow={AMBER} />
  </>
);

const RACK_FRONT = 0.255;
const RACK_POSTS = [-0.2375, 0.2375];
const RACK_FEET = [
  [-0.2, -0.2],
  [-0.2, 0.2],
  [0.2, -0.2],
  [0.2, 0.2],
] satisfies [number, number][];
const DISK_UNITS = [0.25, 0.36, 0.47];
const DISK_BAYS = [-0.1, -0.02, 0.06, 0.14];
const SWITCH_PORTS = [-0.17, -0.125, -0.08, -0.035, 0.01, 0.055, 0.1, 0.145];
const POWER_VENTS = [0.1, 0.115, 0.13, 0.145, 0.16];
const PATCH_CABLES = [
  { port: -0.17, to: [-0.185, 0.47], color: '#ffe14a' },
  { port: -0.08, to: [-0.185, 0.36], color: NETWORK },
  { port: 0.055, to: [-0.185, 0.25], color: '#ff7ac8' },
] satisfies { port: number; to: [number, number]; color: string }[];

const DiskUnit = ({ height }: { height: number }) => (
  <>
    <Box at={[0, height, RACK_FRONT]} size={[0.43, 0.1, 0.008]} color="#454a5c" />
    <Box at={[-0.17, height + 0.025, RACK_FRONT + 0.004]} size={[0.014, 0.012, 0.004]} color={GREEN} glow={GREEN} />
    {DISK_BAYS.map((x) => (
      <group key={x} position={[x, height, RACK_FRONT + 0.005]}>
        <Box at={[0, 0, 0]} size={[0.068, 0.072, 0.006]} color="#6b7186" />
        <Box at={[0, -0.02, 0.002]} size={[0.05, 0.007, 0.006]} color="#2b2e3a" />
        <Box at={[0.022, 0.024, 0.002]} size={[0.008, 0.006, 0.006]} color={AMBER} glow={AMBER} />
      </group>
    ))}
  </>
);

export const Server = () => (
  <group position={[1.35, 0, -1.7]}>
    <Box at={[0, 0.37, 0]} size={[0.5, 0.7, 0.5]} color="#2b2e3a" />
    {RACK_FEET.map(([x, z]) => (
      <Box key={`${x}:${z}`} at={[x, 0.01, z]} size={[0.06, 0.02, 0.06]} color={INK} />
    ))}
    {RACK_POSTS.map((x) => (
      <Box key={x} at={[x, 0.37, RACK_FRONT]} size={[0.025, 0.68, 0.012]} color="#555a6c" />
    ))}
    <Box at={[0, 0.13, RACK_FRONT]} size={[0.43, 0.1, 0.008]} color="#3a3f52" />
    {POWER_VENTS.map((y) => (
      <Box key={y} at={[-0.08, y, RACK_FRONT + 0.004]} size={[0.2, 0.007, 0.004]} color={INK} />
    ))}
    <Box at={[0.13, 0.135, RACK_FRONT + 0.004]} size={[0.08, 0.035, 0.004]} color="#1d3a12" glow="#3fd24a" />
    {DISK_UNITS.map((height) => (
      <DiskUnit key={height} height={height} />
    ))}
    <Box at={[0, 0.585, RACK_FRONT]} size={[0.43, 0.09, 0.008]} color="#3a3f52" />
    {SWITCH_PORTS.map((x) => (
      <Box key={x} at={[x, 0.585, RACK_FRONT + 0.004]} size={[0.032, 0.022, 0.004]} color={INK} />
    ))}
    {PATCH_CABLES.map(({ port, to, color }) => (
      <Cable
        key={color}
        points={[
          [port, 0.585, RACK_FRONT + 0.006],
          [port - 0.02, 0.54, RACK_FRONT + 0.05],
          [to[0], to[1] + 0.04, RACK_FRONT + 0.04],
          [to[0], to[1] - 0.02, RACK_FRONT + 0.008],
        ]}
        color={color}
      />
    ))}
  </group>
);
