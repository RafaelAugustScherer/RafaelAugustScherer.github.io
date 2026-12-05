import { Fragment } from 'react';
import { Quaternion, Vector3 } from 'three';
import { Box } from './RoomObjects';
import type { Triple } from './RoomObjects';

const FRAME = '#01fbfb';
const METAL = '#cfc8b4';
const STEEL = '#8a8698';
const RUBBER = '#17132a';

const WHEEL_RADIUS = 0.34;
const TYRE_THICKNESS = 0.02;
const RIM_RADIUS = 0.295;
const SPOKE_ANGLES = [0, 1, 2, 3, 4, 5].map((spoke) => (spoke * Math.PI) / 6);

const REAR_AXLE: Triple = [0, WHEEL_RADIUS, -0.5];
const FRONT_AXLE: Triple = [0, WHEEL_RADIUS, 0.54];
const CRANK_AXLE: Triple = [0, 0.28, -0.09];
const SEAT_JOINT: Triple = [0, 0.72, -0.225];
const SEAT_TUBE_TOP: Triple = [0, 0.758, -0.236];
const SADDLE_CLAMP: Triple = [0, 0.9, -0.28];
const HEAD_TOP: Triple = [0, 0.8, 0.33];
const HEAD_BOTTOM: Triple = [0, 0.676, 0.37];
const STEERER_TOP: Triple = [0, 0.857, 0.311];
const BAR_CLAMP: Triple = [0, 0.875, 0.4];

const REAR_DROPOUT = 0.06;
const FORK_DROPOUT = 0.05;
const CHAIN_LINE = -0.044;
const CHAINRING_RADIUS = 0.085;
const COG_RADIUS = 0.035;
const CRANK_SIDE = 0.06;
const PEDAL_SIDE = 0.11;
const BAR_HALF_WIDTH = 0.27;
const GRIP_START = 0.17;
const SIDES = [-1, 1];

const UP = new Vector3(0, 1, 0);
const STEERING_AXIS = new Vector3(...HEAD_TOP).sub(new Vector3(...HEAD_BOTTOM)).normalize();
const STEERING = new Quaternion().setFromAxisAngle(STEERING_AXIS, 0.4);
const STEERING_OFFSET = new Vector3(...HEAD_TOP).sub(new Vector3(...HEAD_TOP).applyQuaternion(STEERING));

interface TubeProps {
  from: Triple;
  to: Triple;
  radius: number;
  color: string;
}

const Tube = ({ from, to, radius, color }: TubeProps) => {
  const start = new Vector3(...from);
  const end = new Vector3(...to);
  const middle = start.clone().lerp(end, 0.5);
  const direction = end.clone().sub(start).normalize();

  return (
    <mesh position={middle} quaternion={new Quaternion().setFromUnitVectors(UP, direction)}>
      <cylinderGeometry args={[radius, radius, start.distanceTo(end), 10]} />
      <meshLambertMaterial color={color} />
    </mesh>
  );
};

const Wheel = ({ at, hubHalfWidth }: { at: Triple; hubHalfWidth: number }) => (
  <group position={at}>
    <group rotation={[0, Math.PI / 2, 0]}>
      <mesh>
        <torusGeometry args={[WHEEL_RADIUS - TYRE_THICKNESS, TYRE_THICKNESS, 6, 24]} />
        <meshLambertMaterial color={RUBBER} />
      </mesh>
      <mesh>
        <torusGeometry args={[RIM_RADIUS, 0.01, 4, 24]} />
        <meshLambertMaterial color={METAL} />
      </mesh>
      {SPOKE_ANGLES.map((angle) => (
        <mesh key={angle} rotation={[0, 0, angle]}>
          <cylinderGeometry args={[0.003, 0.003, RIM_RADIUS * 2, 3]} />
          <meshLambertMaterial color={METAL} />
        </mesh>
      ))}
    </group>
    <Tube from={[-hubHalfWidth, 0, 0]} to={[hubHalfWidth, 0, 0]} radius={0.016} color={STEEL} />
  </group>
);

const Frame = () => (
  <>
    <Tube from={CRANK_AXLE} to={SEAT_TUBE_TOP} radius={0.016} color={FRAME} />
    <Tube from={SEAT_JOINT} to={HEAD_TOP} radius={0.015} color={FRAME} />
    <Tube from={CRANK_AXLE} to={HEAD_BOTTOM} radius={0.018} color={FRAME} />
    <Tube from={HEAD_TOP} to={HEAD_BOTTOM} radius={0.021} color={FRAME} />
    {SIDES.map((side) => (
      <Fragment key={side}>
        <Tube
          from={[side * REAR_DROPOUT, REAR_AXLE[1], REAR_AXLE[2]]}
          to={[side * 0.014, SEAT_JOINT[1], SEAT_JOINT[2]]}
          radius={0.008}
          color={FRAME}
        />
        <Tube
          from={[side * REAR_DROPOUT, REAR_AXLE[1], REAR_AXLE[2]]}
          to={[side * 0.025, CRANK_AXLE[1], CRANK_AXLE[2]]}
          radius={0.008}
          color={FRAME}
        />
      </Fragment>
    ))}
    <Tube from={SEAT_TUBE_TOP} to={SADDLE_CLAMP} radius={0.011} color={METAL} />
  </>
);

const Saddle = () => (
  <group position={SADDLE_CLAMP}>
    <Box at={[0, 0.015, -0.07]} size={[0.14, 0.03, 0.1]} color={RUBBER} />
    <Box at={[0, 0.015, 0.015]} size={[0.09, 0.03, 0.07]} color={RUBBER} />
    <Box at={[0, 0.015, 0.1]} size={[0.045, 0.03, 0.1]} color={RUBBER} />
  </group>
);

const Drivetrain = () => {
  const [, crankY, crankZ] = CRANK_AXLE;
  const [, rearY, rearZ] = REAR_AXLE;

  return (
    <>
      <Tube from={[-CRANK_SIDE, crankY, crankZ]} to={[CRANK_SIDE, crankY, crankZ]} radius={0.014} color={STEEL} />
      <Tube
        from={[CHAIN_LINE - 0.003, crankY, crankZ]}
        to={[CHAIN_LINE + 0.003, crankY, crankZ]}
        radius={CHAINRING_RADIUS}
        color={STEEL}
      />
      <Tube
        from={[CHAIN_LINE - 0.003, rearY, rearZ]}
        to={[CHAIN_LINE + 0.003, rearY, rearZ]}
        radius={COG_RADIUS}
        color={STEEL}
      />
      <Tube
        from={[CHAIN_LINE, crankY + CHAINRING_RADIUS, crankZ]}
        to={[CHAIN_LINE, rearY + COG_RADIUS, rearZ]}
        radius={0.004}
        color={RUBBER}
      />
      <Tube
        from={[CHAIN_LINE, crankY - CHAINRING_RADIUS, crankZ]}
        to={[CHAIN_LINE, rearY - COG_RADIUS, rearZ]}
        radius={0.004}
        color={RUBBER}
      />
      {SIDES.map((side) => {
        const pedalY = crankY + side * 0.05;
        const pedalZ = crankZ - side * 0.157;

        return (
          <Fragment key={side}>
            <Tube
              from={[side * CRANK_SIDE, crankY, crankZ]}
              to={[side * CRANK_SIDE, pedalY, pedalZ]}
              radius={0.009}
              color={METAL}
            />
            <Box at={[side * PEDAL_SIDE, pedalY, pedalZ]} size={[0.08, 0.018, 0.06]} color={RUBBER} />
          </Fragment>
        );
      })}
    </>
  );
};

const Steering = () => {
  const [, crownY, crownZ] = HEAD_BOTTOM;
  const [, barY, barZ] = BAR_CLAMP;

  return (
    <group position={STEERING_OFFSET} quaternion={STEERING}>
      <Tube from={HEAD_TOP} to={STEERER_TOP} radius={0.016} color={RUBBER} />
      <Tube from={STEERER_TOP} to={BAR_CLAMP} radius={0.014} color={RUBBER} />
      <Tube from={[-BAR_HALF_WIDTH, barY, barZ]} to={[BAR_HALF_WIDTH, barY, barZ]} radius={0.011} color={METAL} />
      <Tube from={[-FORK_DROPOUT, crownY, crownZ]} to={[FORK_DROPOUT, crownY, crownZ]} radius={0.014} color={FRAME} />
      {SIDES.map((side) => (
        <Fragment key={side}>
          <Tube
            from={[side * GRIP_START, barY, barZ]}
            to={[side * BAR_HALF_WIDTH, barY, barZ]}
            radius={0.016}
            color={RUBBER}
          />
          <Tube
            from={[side * FORK_DROPOUT, crownY, crownZ]}
            to={[side * FORK_DROPOUT, FRONT_AXLE[1], FRONT_AXLE[2]]}
            radius={0.01}
            color={FRAME}
          />
        </Fragment>
      ))}
      <Wheel at={FRONT_AXLE} hubHalfWidth={FORK_DROPOUT} />
    </group>
  );
};

export const Bike = () => (
  <group position={[1.585, 0, 0.35]} rotation={[0, 0, -0.14]}>
    <Wheel at={REAR_AXLE} hubHalfWidth={REAR_DROPOUT} />
    <Frame />
    <Saddle />
    <Drivetrain />
    <Steering />
  </group>
);
