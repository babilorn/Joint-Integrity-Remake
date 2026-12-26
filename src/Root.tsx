import React from 'react';
import { Composition } from 'remotion';
import './style.css';
import timings from './timings.json';
import timingsFull from './timings_full.json';
import timingsPart2 from './timings_part2.json';
import timingsPart3 from './timings_part3.json';
import timingsPart4 from './timings_part4.json';
import { JointIntegrityPilot } from './JointIntegrityPilot';
import { JointIntegrity3D } from './JointIntegrity3D';
import { JointIntegrityHybrid } from './JointIntegrityHybrid';
import { JointIntegrityPart1Full } from './JointIntegrityPart1Full';
import { JointIntegrityPart2Full } from './JointIntegrityPart2Full';
import { JointIntegrityPart3Full } from './JointIntegrityPart3Full';
import { JointIntegrityPart4Full } from './JointIntegrityPart4Full';

const totalFrames = timings.reduce((acc, s) => acc + s.durationInFrames, 0);
const totalFullFrames = timingsFull.reduce((acc, s) => acc + s.durationInFrames, 0);
const totalPart2Frames = timingsPart2.reduce((acc, s) => acc + s.durationInFrames, 0);
const totalPart3Frames = timingsPart3.reduce((acc, s) => acc + s.durationInFrames, 0);
const totalPart4Frames = timingsPart4.reduce((acc, s) => acc + s.durationInFrames, 0);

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
      <Composition
        id="JointIntegrityPart2Full"
        component={JointIntegrityPart2Full}
        durationInFrames={totalPart2Frames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="JointIntegrityPart3Full"
        component={JointIntegrityPart3Full}
        durationInFrames={totalPart3Frames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="JointIntegrityPart4Full"
        component={JointIntegrityPart4Full}
        durationInFrames={totalPart4Frames}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
