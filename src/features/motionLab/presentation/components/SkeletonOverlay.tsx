import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';
import { JointPoint, BoneLine } from '../../domain/motionTypes';

interface SkeletonOverlayProps {
  points: JointPoint[];
  lines: BoneLine[];
  width: number;
  height: number;
}

export const SkeletonOverlay: React.FC<SkeletonOverlayProps> = ({
  points,
  lines,
  width,
  height,
}) => {
  // Map point ID to coordinates for drawing lines
  const pointMap = new Map<string, JointPoint>();
  points.forEach((p) => pointMap.set(p.id, p));

  return (
    <View style={{ width, height, position: 'absolute', top: 0, left: 0 }}>
      <Svg width={width} height={height}>
        {/* Draw Bone Lines */}
        {lines.map((line, idx) => {
          const from = pointMap.get(line.fromId);
          const to = pointMap.get(line.toId);

          if (!from || !to) return null;

          const x1 = (from.x / 100) * width;
          const y1 = (from.y / 100) * height;
          const x2 = (to.x / 100) * width;
          const y2 = (to.y / 100) * height;

          return (
            <Line
              key={`line_${idx}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={line.color || '#38bdf8'}
              strokeWidth="3"
              strokeDasharray="4 2"
              opacity={0.85}
            />
          );
        })}

        {/* Draw Colored Joint Markers */}
        {points.map((point) => {
          const cx = (point.x / 100) * width;
          const cy = (point.y / 100) * height;

          return (
            <React.Fragment key={`point_${point.id}`}>
              {/* Outer Glow Circle */}
              <Circle
                cx={cx}
                cy={cy}
                r="9"
                fill={point.color}
                opacity={0.3}
              />
              {/* Inner Joint Circle */}
              <Circle
                cx={cx}
                cy={cy}
                r="5"
                fill={point.color}
                stroke="#0f172a"
                strokeWidth="2"
              />
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
};
