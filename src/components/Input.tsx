import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  isDark?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  isDark = true,
  style,
  ...rest
}) => {
  return (
    <View className="mb-4 w-full">
      {label ? (
        <Text className={`text-sm font-medium mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          {label}
        </Text>
      ) : null}
      <TextInput
        placeholderTextColor={isDark ? '#64748b' : '#94a3b8'}
        className={`w-full py-3 px-4 rounded-xl border font-normal text-base ${
          error
            ? 'border-rose-500 bg-rose-500/10'
            : isDark
            ? 'border-slate-700 bg-slate-900 text-slate-100 focus:border-sky-500'
            : 'border-slate-300 bg-white text-slate-900 focus:border-sky-600'
        }`}
        style={style}
        accessibilityLabel={label}
        {...rest}
      />
      {error ? (
        <Text className="text-xs text-rose-500 mt-1 font-medium">{error}</Text>
      ) : helperText ? (
        <Text className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{helperText}</Text>
      ) : null}
    </View>
  );
};
