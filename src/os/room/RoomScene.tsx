import styled from 'styled-components';
import { Canvas } from '@react-three/fiber';
import CameraRig from './CameraRig';
import type { CameraRigProps } from './CameraRig';
import Room from './Room';
import { FOV } from './layout';

const PIXEL_RATIO = 0.4;

const Holder = styled.div`
  position: fixed;
  inset: 0;
  z-index: 0;
  background: var(--ground-deep);
  cursor: grab;
  canvas {
    image-rendering: pixelated;
  }
`;

interface RoomSceneProps extends CameraRigProps {
  onScreenClick: () => void;
}

const RoomScene = ({ onScreenClick, ...rig }: RoomSceneProps) => (
  <Holder>
    <Canvas dpr={PIXEL_RATIO} gl={{ antialias: false }} camera={{ fov: FOV, near: 0.02, far: 30 }}>
      <CameraRig {...rig} />
      <Room onScreenClick={onScreenClick} />
    </Canvas>
  </Holder>
);

export default RoomScene;
