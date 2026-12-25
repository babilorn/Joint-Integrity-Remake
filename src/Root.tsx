import React from 'react';
import { Composition } from 'remotion';
import './style.css';
import timings from './timings.json';
import timingsFull from './timings_full.json';
import { JointIntegrityPilot } from './JointIntegrityPilot';
import { JointIntegrity3D } from './JointIntegrity3D';
import { JointIntegrityHybrid } from './JointIntegrityHybrid';
import { JointIntegrityPart1Full } from './JointIntegrityPart1Full';

const totalFrames = timings.reduce((acc, s) => acc + s.durationInFrames, 0);
const totalFullFrames = timingsFull.reduce((acc, s) => acc + s.durationInFrames, 0);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="JointIntegrityPilot"
        component={JointIntegrityPilot}
        durationInFrames={totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="JointIntegrity3D"
        component={JointIntegrity3D}
        durationInFrames={totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="JointIntegrityHybrid"
        component={JointIntegrityHybrid}
        durationInFrames={totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="JointIntegrityPart1Full"
        component={JointIntegrityPart1Full}
        durationInFrames={totalFullFrames}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
