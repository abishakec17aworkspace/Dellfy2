import React, { useEffect } from "react";
import { ImageBackground, Pressable, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";

export default function Index() {
  useEffect(() => {
    // Auto navigation timer to onboarding landing page
    const timer = setTimeout(() => {
      router.replace("/landing");
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-dark-900">
      <ImageBackground
        source={require("../assets/Grace.jpg")}
        className="flex-1 justify-center items-center"
        resizeMode="cover"
      >
        {/* Dark backdrop overlay with subtle gradient glow */}
        <View className="absolute inset-0 bg-black/60 justify-between items-center py-16 px-6">
          <StatusBar style="light" />

          {/* Top Logo / App Title Badge */}
          <View className="items-center mt-10">
            <View className="px-4 py-1.5 rounded-full bg-violet-500/20 border border-violet-500/40 mb-4">
              <Text className="text-violet-300 font-semibold text-xs tracking-widest uppercase">
                Dellfy Gallery v2.0
              </Text>
            </View>
            <Text className="text-4xl font-extrabold text-white tracking-tight text-center">
              Capture & Curate
            </Text>
            <Text className="text-gray-400 text-base text-center mt-2 max-w-xs">
              Your personal intelligent photo collection & showcase
            </Text>
          </View>

          {/* Bottom Action Area */}
          <View className="w-full items-center mb-8 space-y-4">
            <Pressable
              onPress={() => router.replace("/landing")}
              className="w-full max-w-xs bg-violet-600 active:bg-violet-700 py-4 px-8 rounded-2xl items-center shadow-lg shadow-violet-500/30"
            >
              <Text className="text-white font-bold text-lg tracking-wide">
                Get Started
              </Text>
            </Pressable>

            <Pressable
              onPress={() => router.replace("/(auth)/login")}
              className="py-2"
            >
              <Text className="text-gray-400 text-sm font-medium">
                Already have an account?{" "}
                <Text className="text-violet-400 font-semibold underline">Sign In</Text>
              </Text>
            </Pressable>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}
