import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Polygon, Line, Circle, Text as SvgText } from 'react-native-svg';
import { NutrientRadarData } from '../../domain/mealTypes';

interface NutrientRadarChartProps {
  data: NutrientRadarData;
  size?: number;
  isDark?: boolean;
}

export const NutrientRadarChart: React.FC<NutrientRadarChartProps> = ({
  data,
  size = 260,
  isDark = true,
}) => {
  const center = size / 2;
  const radius = (size - 60) / 2;

  // 6 Axes: Protein, Carbs, Fats, Fiber, Vitamins, Minerals
  const labels = [
    { name: 'Protein', val: data.proteinScore },
    { name: 'Carbs', val: data.carbsScore },
    { name: 'Fats', val: data.fatsScore },
    { name: 'Fiber', val: data.fiberScore },
    { name: 'Vitamins', val: data.vitaminIndex },
    { name: 'Minerals', val: data.mineralIndex },
  ];

  const totalAxes = labels.length;
  const angleStep = (2 * Math.PI) / totalAxes;

  // Helper to compute (x, y) coordinates for a given axis index & radius fraction
  const getCoordinates = (index: number, valueFactor: number) => {
    const angle = index * angleStep - Math.PI / 2; // Start from top
    const r = radius * valueFactor;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  // Concentric spider web rings (25%, 50%, 75%, 100%)
  const webRings = [0.25, 0.5, 0.75, 1.0];

  // Polygon points string for the data fill
  const dataPointsString = labels
    .map((item, idx) => {
      const factor = Math.min(Math.max(item.val, 10), 100) / 100;
      const { x, y } = getCoordinates(idx, factor);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <View className="items-center justify-center my-2">
      <Svg width={size} height={size}>
        {/* Concentric Web Circles */}
        {webRings.map((ringFactor, rIdx) => (
          <Circle
            key={`ring_${rIdx}`}
            cx={center}
            cy={center}
            r={radius * ringFactor}
            stroke={isDark ? '#334155' : '#cbd5e1'}
            strokeWidth="1"
            strokeDasharray={rIdx < 3 ? '3 3' : '0'}
            fill="transparent"
            opacity={0.6}
          />
        ))}

        {/* Radial Axis Lines & Labels */}
        {labels.map((item, idx) => {
          const { x: endX, y: endY } = getCoordinates(idx, 1.0);
          const { x: labelX, y: labelY } = getCoordinates(idx, 1.2);

          return (
            <React.Fragment key={`axis_${idx}`}>
              <Line
                x1={center}
                y1={center}
                x2={endX}
                y2={endY}
                stroke={isDark ? '#475569' : '#94a3b8'}
                strokeWidth="1"
                opacity={0.7}
              />
              <SvgText
                x={labelX}
                y={labelY + 4}
                fill={isDark ? '#38bdf8' : '#0284c7'}
                fontSize="10"
                fontWeight="bold"
                textAnchor="middle"
              >
                {item.name} ({item.val})
              </SvgText>
            </React.Fragment>
          );
        })}

        {/* Data Radar Polygon */}
        <Polygon
          points={dataPointsString}
          fill="rgba(14, 165, 233, 0.35)"
          stroke="#0ea5e9"
          strokeWidth="2.5"
        />

        {/* Data Points Markers */}
        {labels.map((item, idx) => {
          const factor = Math.min(Math.max(item.val, 10), 100) / 100;
          const { x, y } = getCoordinates(idx, factor);

          return (
            <Circle
              key={`dot_${idx}`}
              cx={x}
              cy={y}
              r="4"
              fill="#38bdf8"
              stroke="#0f172a"
              strokeWidth="1.5"
            />
          );
        })}
      </Svg>
    </View>
  );
};
