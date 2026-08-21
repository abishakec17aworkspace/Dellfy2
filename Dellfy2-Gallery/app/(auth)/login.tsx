import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      setErrorMessage("Please enter both email and password");
      return;
    }
    setErrorMessage("");
    // Navigate to Gallery Home Dashboard
    router.replace("/(main)/home");
  };

  const handleDemoLogin = () => {
    setEmail("user@dellfy.com");
    setPassword("password123");
    router.replace("/(main)/home");
  };

  return (
    <SafeAreaView className="flex-1 bg-dark-900">
      <StatusBar style="light" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          className="px-6 py-8 justify-between"
        >
          {/* Header Branding */}
          <View className="items-center mt-6 mb-8">
            <View className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-violet-600 to-indigo-500 items-center justify-center mb-4 shadow-lg shadow-violet-500/40">
              <Text className="text-white text-2xl font-black">D2</Text>
            </View>
            <Text className="text-white text-3xl font-extrabold tracking-tight">
              Welcome Back
            </Text>
            <Text className="text-gray-400 text-sm mt-1">
              Sign in to access your Dellfy Gallery
            </Text>
          </View>

          {/* Form Controls */}
          <View className="space-y-4 my-auto">
            {errorMessage ? (
              <View className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 mb-2">
                <Text className="text-red-400 text-sm font-medium text-center">
                  {errorMessage}
                </Text>
              </View>
            ) : null}

            {/* Email Field */}
            <View className="mb-4">
              <Text className="text-gray-300 text-xs font-semibold uppercase tracking-wider mb-2">
                Email Address
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="name@example.com"
                placeholderTextColor="#6b7280"
                keyboardType="email-address"
                autoCapitalize="none"
                className="w-full bg-dark-800 border border-gray-800 text-white rounded-2xl px-4 py-3.5 text-base focus:border-violet-500"
              />
            </View>

            {/* Password Field */}
            <View className="mb-2">
              <Text className="text-gray-300 text-xs font-semibold uppercase tracking-wider mb-2">
                Password
              </Text>
              <View className="relative justify-center">
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="••••••••"
                  placeholderTextColor="#6b7280"
                  secureTextEntry={!showPassword}
                  className="w-full bg-dark-800 border border-gray-800 text-white rounded-2xl px-4 py-3.5 text-base pr-12 focus:border-violet-500"
                />
                <Pressable
                  onPress={() => setShowPassword(!showPassword)}
                  className="absolute right-4"
                >
                  <Text className="text-xs font-bold text-violet-400">
                    {showPassword ? "HIDE" : "SHOW"}
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* Forgot Password */}
            <View className="align-end items-end mb-6">
              <Pressable>
                <Text className="text-violet-400 text-xs font-semibold">
                  Forgot Password?
                </Text>
              </Pressable>
            </View>

            {/* Submit Button */}
            <Pressable
              onPress={handleLogin}
              className="w-full bg-violet-600 active:bg-violet-700 py-4 rounded-2xl items-center shadow-lg shadow-violet-500/30 mb-3"
            >
              <Text className="text-white font-bold text-lg">Sign In</Text>
            </Pressable>

            {/* Quick Demo Login */}
            <Pressable
              onPress={handleDemoLogin}
              className="w-full bg-dark-800 border border-gray-700 active:bg-dark-700 py-3.5 rounded-2xl items-center"
            >
              <Text className="text-gray-300 font-semibold text-sm">
                Explore Demo Mode
              </Text>
            </Pressable>
          </View>

          {/* Footer - Switch to Register */}
          <View className="items-center mt-8 mb-4">
            <Pressable onPress={() => router.push("/(auth)/register")}>
              <Text className="text-gray-400 text-sm">
                Don't have an account?{" "}
                <Text className="text-violet-400 font-bold underline">
                  Create Account
                </Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
