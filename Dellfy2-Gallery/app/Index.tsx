import React, { useEffect } from "react";
import { ImageBackground, Pressable, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";

export default function Index() {
  useEffect(() => {
    // Auto navigation timer to onboarding landing page
    const timer = setTimeout(() => {
      router.replace("/landing");
    }, 40000);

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
        <View className="absolute inset-0 bg-black/35 justify-center items-center py-16 px-6">
          <StatusBar style="light" />

          {/* Top Logo / App Title Badge */}
          <View className="items-start mt-8 my-16 ">
            <View className="px-4 py-1.5 rounded-full  mb-4 ">
              <Text className="text-red-500 font-light  text-6xl  tracking-widest uppercase">
                Dellfy Gallery v2.0
              </Text>
            </View>
            <Text className="text-2xl font-extrabold text-white tracking-tight text-center pl-6">
              Capture & Curate
            </Text>
            <Text className="text-gray-400 text-base text-start mt-2 pl-6 max-w-xs">
              Your personal intelligent photo collection & showcase
            </Text>
          </View>

          {/* Bottom Action Area */}
          <View className="absolute bottom-[10%] w-full items-start ml-10 mb-8 space-y-4">
            <Pressable
              onPress={() => router.replace("/landing")}
              className="w-[50%] max-w-xs bg-orange-500 active:bg-white py-4 px-8 my-2 rounded-2xl items-center shadow-lg shadow-violet-500/30"
            >
              <Text className="text-white font-bold text-lg tracking-wide">
                Get Started
              </Text>
            </Pressable>

            <Pressable
              onPress={() => router.replace("/(auth)/LoginPage")}
              className="py-2"
            >
              <Text className="text-gray-400 text-sm font-medium">
                Already have an account?{" "}
                <Text className="text-orange-500 font-semibold underline">Sign In</Text>
              </Text>
            </Pressable>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}
