import React from "react";
import { View } from "react-native";
import { StatusBar } from "expo-status-bar";
import InterfaceSlider from "./components/InterfaceSlider";

export default function LandingPage() {
  return (
    <View className="flex-1 bg-dark-900">
      <StatusBar style="light" />
      <InterfaceSlider />
    </View>
  );
}
