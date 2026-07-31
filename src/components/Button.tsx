import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, TouchableOpacityProps } from 'react-native';

export interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  isDark?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  isDark = true,
  disabled,
  style,
  onPress,
  ...rest
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return isDark ? 'bg-slate-800 text-slate-100 border border-slate-700' : 'bg-slate-200 text-slate-900';
      case 'outline':
        return isDark ? 'bg-transparent border border-sky-500 text-sky-400' : 'bg-transparent border border-sky-600 text-sky-600';
      case 'danger':
        return 'bg-rose-600 text-white';
      case 'primary':
      default:
        return 'bg-sky-500 text-white active:bg-sky-600';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'py-2 px-3 text-xs';
      case 'lg':
        return 'py-4 px-6 text-lg';
      case 'md':
      default:
        return 'py-3 px-4 text-base';
    }
  };

  const isDisabled = disabled || isLoading;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: isLoading }}
      accessibilityLabel={title}
      className={`rounded-xl items-center justify-center flex-row ${getVariantStyles()} ${getSizeStyles()} ${
        isDisabled ? 'opacity-50' : 'opacity-100'
      }`}
      style={style}
      {...rest}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color="#ffffff" className="mr-2" />
      ) : null}
      <Text className={`font-semibold text-center ${variant === 'outline' ? (isDark ? 'text-sky-400' : 'text-sky-600') : 'text-white'}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};
