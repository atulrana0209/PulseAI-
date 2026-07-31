import React from 'react';
import { View, Dimensions } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Circle } from 'react-native-svg';

export interface DataPoint {
  x: number;
  y: number;
}

export interface LineChartProps {
  data: DataPoint[];
  height?: number;
  strokeColor?: string;
  isDark?: boolean;
}

export const LineChart: React.FC<LineChartProps> = ({
  data,
  height = 180,
  strokeColor = '#0ea5e9',
}) => {
  const screenWidth = Dimensions.get('window').width - 48; // Padding offset

  if (!data || data.length === 0) {
    return <View style={{ height }} className="w-full bg-slate-800/30 rounded-xl" />;
  }

  const maxY = Math.max(...data.map((d) => d.y), 1);
  const minY = Math.min(...data.map((d) => d.y), 0);
  const rangeY = maxY - minY || 1;

  const points = data.map((d, index) => {
    const x = (index / (data.length - 1 || 1)) * screenWidth;
    const y = height - ((d.y - minY) / rangeY) * (height - 30) - 15;
    return `${x},${y}`;
  });

  const pathD = `M ${points.join(' L ')}`;
  const areaD = `${pathD} L ${screenWidth},${height} L 0,${height} Z`;

  return (
    <View className="w-full overflow-hidden rounded-xl">
      <Svg width={screenWidth} height={height}>
        <Defs>
          <LinearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={strokeColor} stopOpacity="0.4" />
            <Stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
          </LinearGradient>
        </Defs>
        <Path d={areaD} fill="url(#gradient)" />
        <Path d={pathD} fill="none" stroke={strokeColor} strokeWidth="3" />
        {data.map((d, index) => {
          const x = (index / (data.length - 1 || 1)) * screenWidth;
          const y = height - ((d.y - minY) / rangeY) * (height - 30) - 15;
          return <Circle key={index} cx={x} cy={y} r="4" fill={strokeColor} />;
        })}
      </Svg>
    </View>
  );
};
