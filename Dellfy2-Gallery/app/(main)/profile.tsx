import React from "react";
import { View, Text, Image, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";

export default function ProfileScreen() {
  const handleLogout = () => {
    router.replace("/(auth)/login");
  };

  return (
    <SafeAreaView className="flex-1 bg-dark-900">
      <StatusBar style="light" />

      {/* Top Header Bar */}
      <View className="px-6 py-4 flex-row justify-between items-center border-b border-dark-700">
        <Pressable onPress={() => router.back()}>
          <Text className="text-violet-400 font-bold text-base">
            ← Gallery
          </Text>
        </Pressable>
        <Text className="text-white font-bold text-lg">My Profile</Text>
        <Pressable onPress={handleLogout}>
          <Text className="text-red-400 font-bold text-xs">Logout</Text>
        </Pressable>
      </View>

      <ScrollView className="flex-1 px-6 py-6" showsVerticalScrollIndicator={false}>
        {/* User Card */}
        <View className="items-center bg-dark-800 border border-dark-700 rounded-3xl p-6 mb-6">
          <View className="relative mb-4">
            <View className="w-24 h-24 rounded-full bg-violet-600 border-4 border-violet-500/50 items-center justify-center shadow-lg shadow-violet-500/40">
              <Text className="text-white font-extrabold text-3xl">AM</Text>
            </View>
            <View className="absolute bottom-0 right-0 bg-violet-500 w-7 h-7 rounded-full items-center justify-center border-2 border-dark-800">
              <Text className="text-white text-xs">✓</Text>
            </View>
          </View>

          <Text className="text-white font-extrabold text-2xl">Alex Morgan</Text>
          <Text className="text-gray-400 text-sm mt-1">@alex_dellfy</Text>

          <View className="mt-3 px-3 py-1 rounded-full bg-violet-500/20 border border-violet-500/40">
            <Text className="text-violet-300 font-bold text-xs tracking-wider uppercase">
              PRO COLLECTOR
            </Text>
          </View>
        </View>

        {/* Stats Row */}
        <View className="flex-row justify-between bg-dark-800 border border-dark-700 rounded-3xl p-4 mb-6">
          <View className="flex-1 items-center border-r border-dark-700">
            <Text className="text-white font-black text-xl">124</Text>
            <Text className="text-gray-400 text-xs font-medium mt-1">Photos</Text>
          </View>
          <View className="flex-1 items-center border-r border-dark-700">
            <Text className="text-white font-black text-xl">18</Text>
            <Text className="text-gray-400 text-xs font-medium mt-1">Albums</Text>
          </View>
          <View className="flex-1 items-center">
            <Text className="text-white font-black text-xl">3.2k</Text>
            <Text className="text-gray-400 text-xs font-medium mt-1">Likes</Text>
          </View>
        </View>

        {/* Quick Settings Section */}
        <View className="space-y-3 mb-8">
          <Text className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">
            Account Preferences
          </Text>

          <View className="bg-dark-800 border border-dark-700 rounded-2xl p-4 flex-row items-center justify-between mb-3">
            <View className="flex-row items-center space-x-3">
              <Text className="text-lg">⚡</Text>
              <Text className="text-white font-semibold text-sm">
                Cloud Sync & Backup
              </Text>
            </View>
            <Text className="text-violet-400 font-bold text-xs">Enabled</Text>
          </View>

          <View className="bg-dark-800 border border-dark-700 rounded-2xl p-4 flex-row items-center justify-between mb-3">
            <View className="flex-row items-center space-x-3">
              <Text className="text-lg">🔒</Text>
              <Text className="text-white font-semibold text-sm">
                Private Vault
              </Text>
            </View>
            <Text className="text-gray-400 font-bold text-xs">Configured</Text>
          </View>

          <View className="bg-dark-800 border border-dark-700 rounded-2xl p-4 flex-row items-center justify-between mb-3">
            <View className="flex-row items-center space-x-3">
              <Text className="text-lg">🎨</Text>
              <Text className="text-white font-semibold text-sm">
                Theme Styling
              </Text>
            </View>
            <Text className="text-violet-400 font-bold text-xs">Dark Glass</Text>
          </View>
        </View>

        {/* Logout CTA */}
        <Pressable
          onPress={handleLogout}
          className="w-full bg-red-500/10 border border-red-500/30 active:bg-red-500/20 py-4 rounded-2xl items-center mb-8"
        >
          <Text className="text-red-400 font-bold text-base">
            Sign Out of Dellfy
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
