import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle, Line, Text as SvgText } from 'react-native-svg';
import { CorrelationAnalysis } from '../../domain/analyticsTypes';

interface ScatterPlotChartProps {
  analysis: CorrelationAnalysis;
  width?: number;
  height?: number;
  isDark?: boolean;
}

export const ScatterPlotChart: React.FC<ScatterPlotChartProps> = ({
  analysis,
  width = 310,
  height = 220,
  isDark = true,
}) => {
  const points = analysis.dataPoints;
  if (!points || points.length === 0) return null;

  const padding = 45;
  const plotWidth = width - padding * 2;
  const plotHeight = height - padding * 2;

  // Min & Max bounds for X and Y
  const xValues = points.map((p) => p.x);
  const yValues = points.map((p) => p.y);

  const minX = Math.min(...xValues) * 0.9;
  const maxX = Math.max(...xValues) * 1.1;
  const minY = Math.min(...yValues) * 0.9;
  const maxY = Math.max(...yValues) * 1.1;

  // Map data coordinates to SVG pixel coordinates
  const getSvgCoords = (x: number, y: number) => {
    const svgX = padding + ((x - minX) / (maxX - minX)) * plotWidth;
    const svgY = height - padding - ((y - minY) / (maxY - minY)) * plotHeight;
    return { x: svgX, y: svgY };
  };

  // Linear Regression Line Math (y = mx + b)
  const n = points.length;
  const sumX = xValues.reduce((a, b) => a + b, 0);
  const sumY = yValues.reduce((a, b) => a + b, 0);
  const sumXY = points.reduce((a, p) => a + p.x * p.y, 0);
  const sumX2 = points.reduce((a, p) => a + p.x * p.x, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  // Regression start & end coordinates
  const regStart = getSvgCoords(minX, slope * minX + intercept);
  const regEnd = getSvgCoords(maxX, slope * maxX + intercept);

  return (
    <View className="items-center justify-center my-2">
      <Svg width={width} height={height}>
        {/* Grid Lines & Axis */}
        <Line
          x1={padding}
          y1={height - padding}
          x2={width - padding / 2}
          y2={height - padding}
          stroke={isDark ? '#334155' : '#cbd5e1'}
          strokeWidth="1.5"
        />
        <Line
          x1={padding}
          y1={padding / 2}
          x2={padding}
          y2={height - padding}
          stroke={isDark ? '#334155' : '#cbd5e1'}
          strokeWidth="1.5"
        />

        {/* Regression Trendline */}
        <Line
          x1={regStart.x}
          y1={regStart.y}
          x2={regEnd.x}
          y2={regEnd.y}
          stroke="#0ea5e9"
          strokeWidth="2"
          strokeDasharray="5 3"
        />

        {/* Scatter Data Dots */}
        {points.map((p, idx) => {
          const { x, y } = getSvgCoords(p.x, p.y);
          return (
            <React.Fragment key={idx}>
              {/* Glowing Outer Ring */}
              <Circle cx={x} cy={y} r="8" fill="#38bdf8" opacity={0.25} />
              {/* Data Dot */}
              <Circle cx={x} cy={y} r="4.5" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.5" />
            </React.Fragment>
          );
        })}

        {/* X & Y Axis Label Titles */}
        <SvgText
          x={width / 2}
          y={height - 8}
          fill={isDark ? '#94a3b8' : '#64748b'}
          fontSize="9"
          fontWeight="bold"
          textAnchor="middle"
        >
          {analysis.xAxisLabel}
        </SvgText>

        <SvgText
          x={12}
          y={height / 2}
          fill={isDark ? '#94a3b8' : '#64748b'}
          fontSize="9"
          fontWeight="bold"
          textAnchor="middle"
          transform={`rotate(-90 12 ${height / 2})`}
        >
          {analysis.yAxisLabel}
        </SvgText>
      </Svg>
    </View>
  );
};
