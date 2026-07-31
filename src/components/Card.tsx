import React, { ReactNode } from 'react';
import { View, ViewProps } from 'react-native';

export interface CardProps extends ViewProps {
  children: ReactNode;
  isDark?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  isDark = true,
  className = '',
  style,
  ...rest
}) => {
  return (
    <View
      className={`p-4 rounded-2xl border ${
        isDark
          ? 'bg-slate-900/90 border-slate-800 text-slate-100 shadow-lg'
          : 'bg-white border-slate-200 text-slate-900 shadow-sm'
      } ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </View>
  );
};
