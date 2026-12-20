import { Activity } from '../../types/kuko';
import { DemoShell } from './DemoShell';
import {
  ComparisonDemo,
  CountingDemo,
  SequenceDemo,
} from './CountingComparisonSequenceDemo';
import { TracingPathDemo } from './TracingPathDemo';
import { DrawingScenesDemo } from './DrawingScenesDemo';
import { ExpressionsDemo, SpatialDemo } from './ExpressionsSpatialDemo';
import { ExperimentDemo, MovementDemo } from './MovementExperimentDemo';

interface ActivityDemonstrationProps {
  activity: Activity;
  reduceMotion: boolean;
}

export function ActivityDemonstration({
  activity,
  reduceMotion,
}: ActivityDemonstrationProps) {
  const { demonstrationType, demonstrationConfig, characterId } = activity;

  return (
    <DemoShell activity={activity} reduceMotion={reduceMotion}>
      {({ stepIndex, pause }) => {
        switch (demonstrationType) {
          case 'counting':
            return (
              <CountingDemo
                rows={demonstrationConfig.countingRows ?? []}
                stepIndex={stepIndex}
                onInteract={pause}
              />
            );
          case 'comparison':
            return (
              <ComparisonDemo
                rows={demonstrationConfig.comparisonRows ?? []}
                stepIndex={stepIndex}
                onInteract={pause}
              />
            );
          case 'sequence':
            return (
              <SequenceDemo
                rows={demonstrationConfig.sequenceRows ?? []}
                stepIndex={stepIndex}
                onInteract={pause}
              />
            );
          case 'tracing':
            return (
              <TracingPathDemo
                variant={demonstrationConfig.tracingVariant ?? 'ramps'}
                stepIndex={stepIndex}
                reduceMotion={reduceMotion}
                onInteract={pause}
              />
            );
          case 'face-drawing':
            return (
              <DrawingScenesDemo
                scene="face"
                characterId={characterId}
                stepIndex={stepIndex}
                onInteract={pause}
              />
            );
          case 'progressive-drawing':
            return (
              <DrawingScenesDemo
                scene={demonstrationConfig.drawingScene ?? 'flower-simple'}
                characterId={characterId}
                stepIndex={stepIndex}
                onInteract={pause}
              />
            );
          case 'expressions':
            return (
              <ExpressionsDemo
                characterId={characterId}
                mode={demonstrationConfig.expressionMode}
                stepIndex={stepIndex}
                onInteract={pause}
              />
            );
          case 'spatial':
            return (
              <SpatialDemo
                characterId={characterId}
                stepIndex={stepIndex}
                onInteract={pause}
              />
            );
          case 'movement':
            return (
              <MovementDemo
                scene={demonstrationConfig.movementScene ?? 'arms-play'}
                characterId={characterId}
                stepIndex={stepIndex}
                onInteract={pause}
              />
            );
          case 'observation':
          case 'experiment':
          default:
            return (
              <ExperimentDemo
                scene={demonstrationConfig.experimentScene ?? 'leaf-border'}
                stepIndex={stepIndex}
                onInteract={pause}
              />
            );
        }
      }}
    </DemoShell>
  );
}
