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

export default function RegisterScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleRegister = () => {
    if (!fullName || !email || !password) {
      setErrorMessage("Please complete all required fields");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match");
      return;
    }
    setErrorMessage("");
    // Navigate to Gallery Home Dashboard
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
          className="px-6 py-6 justify-between"
        >
          {/* Header */}
          <View className="mt-4 mb-6">
            <Pressable onPress={() => router.back()} className="mb-4">
              <Text className="text-violet-400 font-semibold text-sm">
                ← Back to Login
              </Text>
            </Pressable>
            <Text className="text-white text-3xl font-extrabold tracking-tight">
              Create Account
            </Text>
            <Text className="text-gray-400 text-sm mt-1">
              Join Dellfy Gallery to store and share your photos
            </Text>
          </View>

          {/* Form */}
          <View className="space-y-4 my-auto">
            {errorMessage ? (
              <View className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 mb-2">
                <Text className="text-red-400 text-sm font-medium text-center">
                  {errorMessage}
                </Text>
              </View>
            ) : null}

            {/* Name */}
            <View className="mb-4">
              <Text className="text-gray-300 text-xs font-semibold uppercase tracking-wider mb-2">
                Full Name
              </Text>
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="Alex Morgan"
                placeholderTextColor="#6b7280"
                className="w-full bg-dark-800 border border-gray-800 text-white rounded-2xl px-4 py-3.5 text-base focus:border-violet-500"
              />
            </View>

            {/* Email */}
            <View className="mb-4">
              <Text className="text-gray-300 text-xs font-semibold uppercase tracking-wider mb-2">
                Email Address
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="alex@example.com"
                placeholderTextColor="#6b7280"
                keyboardType="email-address"
                autoCapitalize="none"
                className="w-full bg-dark-800 border border-gray-800 text-white rounded-2xl px-4 py-3.5 text-base focus:border-violet-500"
              />
            </View>

            {/* Password */}
            <View className="mb-4">
              <Text className="text-gray-300 text-xs font-semibold uppercase tracking-wider mb-2">
                Password
              </Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="At least 6 characters"
                placeholderTextColor="#6b7280"
                secureTextEntry
                className="w-full bg-dark-800 border border-gray-800 text-white rounded-2xl px-4 py-3.5 text-base focus:border-violet-500"
              />
            </View>

            {/* Confirm Password */}
            <View className="mb-6">
              <Text className="text-gray-300 text-xs font-semibold uppercase tracking-wider mb-2">
                Confirm Password
              </Text>
              <TextInput
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Repeat password"
                placeholderTextColor="#6b7280"
                secureTextEntry
                className="w-full bg-dark-800 border border-gray-800 text-white rounded-2xl px-4 py-3.5 text-base focus:border-violet-500"
              />
            </View>

            {/* Submit */}
            <Pressable
              onPress={handleRegister}
              className="w-full bg-violet-600 active:bg-violet-700 py-4 rounded-2xl items-center shadow-lg shadow-violet-500/30"
            >
              <Text className="text-white font-bold text-lg">
                Create Account
              </Text>
            </Pressable>
          </View>

          {/* Footer */}
          <View className="items-center mt-6 mb-2">
            <Pressable onPress={() => router.push("/(auth)/login")}>
              <Text className="text-gray-400 text-sm">
                Already registered?{" "}
                <Text className="text-violet-400 font-bold underline">
                  Sign In
                </Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
