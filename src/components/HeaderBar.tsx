import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { triggerHaptic } from '../core/utils/haptics';

interface HeaderBarProps {
  userName: string;
  avatarUri?: string;
  activeFilter: string;
  onSelectFilter: (filter: string) => void;
  onPressSearch: () => void;
  onPressNotification: () => void;
  onPressProfile: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  userName,
  avatarUri = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  activeFilter,
  onSelectFilter,
  onPressSearch,
  onPressNotification,
  onPressProfile,
}) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const filters = [
    { id: 'all', label: 'Today' },
    { id: 'recovery', label: 'Recovery' },
    { id: 'workout', label: 'Workout' },
    { id: 'nutrition', label: 'Nutrition' },
    { id: 'sleep', label: 'Sleep' },
    { id: 'ai', label: 'AI Directives' },
  ];

  return (
    <View className="mb-4">
      {/* Top Bar Row */}
      <View className="flex-row items-center justify-between mb-4">
        {/* Left: Time-aware Greeting */}
        <View className="flex-1 mr-2">
          <Text className="text-[11px] font-bold text-slate-400 uppercase tracking-[1.5px]">
            {getGreeting()}
          </Text>
          <Text className="text-2xl font-black text-slate-100 tracking-tight" numberOfLines={1}>
            {userName}
          </Text>
        </View>

        {/* Right Action Cluster: Search, Notification, Profile Avatar */}
        <View className="flex-row items-center space-x-2.5">
          {/* Search Button */}
          <TouchableOpacity
            onPress={() => {
              triggerHaptic('light');
              onPressSearch();
            }}
            className="w-10 h-10 rounded-full bg-[#181A22] border border-white/5 items-center justify-center"
          >
            <Text className="text-base">🔍</Text>
          </TouchableOpacity>

          {/* Notification Button */}
          <TouchableOpacity
            onPress={() => {
              triggerHaptic('light');
              onPressNotification();
            }}
            className="w-10 h-10 rounded-full bg-[#181A22] border border-white/5 items-center justify-center relative"
          >
            <Text className="text-base">🔔</Text>
            {/* Unread Indicator Dot */}
            <View className="w-2 h-2 rounded-full bg-emerald-500 absolute top-2 right-2 border border-[#0B0B0D]" />
          </TouchableOpacity>

          {/* Profile Avatar */}
          <TouchableOpacity
            onPress={() => {
              triggerHaptic('light');
              onPressProfile();
            }}
            className="w-10 h-10 rounded-full border-2 border-emerald-500/40 overflow-hidden"
          >
            <Image source={{ uri: avatarUri }} style={{ width: '100%', height: '100%' }} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Horizontal Quick Filter Chips (YTM Inspired) */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
        {filters.map((f) => {
          const isActive = activeFilter === f.id;
          return (
            <TouchableOpacity
              key={f.id}
              onPress={() => {
                triggerHaptic('light');
                onSelectFilter(f.id);
              }}
              className={`px-4 py-2 rounded-full mr-2 border ${
                isActive
                  ? 'bg-slate-100 border-slate-100'
                  : 'bg-[#16181F] border-white/5'
              }`}
            >
              <Text
                className={`text-xs font-bold ${
                  isActive ? 'text-[#0B0B0D]' : 'text-slate-300'
                }`}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};
