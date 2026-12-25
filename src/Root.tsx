import React from 'react';
import {Composition} from 'remotion';
import {XiaokeEditor} from './XiaokeEditor';

export const Root: React.FC = () => {
  return (
    <Composition
      id="XiaokeEditor"
      component={XiaokeEditor}
      durationInFrames={900}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
