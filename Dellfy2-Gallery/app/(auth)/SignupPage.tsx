import { router } from "expo-router";
import React, { useState } from "react";
import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-black">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 justify-center px-6"
      >
        {/* Header */}
        <Text className="text-white text-4xl font-bold mb-2">
          Create Account
        </Text>

        <Text className="text-gray-400 mb-8">
          Join Dellfy and keep your memories safe.
        </Text>

        {/* Full Name */}
        <Text className="text-gray-300 mb-2">Full Name</Text>
        <TextInput
          placeholder="John Doe"
          placeholderTextColor="#888"
          value={name}
          onChangeText={setName}
          className="bg-zinc-900 text-white rounded-xl px-4 py-4 mb-4 border border-zinc-700"
        />

        {/* Email */}
        <Text className="text-gray-300 mb-2">Email</Text>
        <TextInput
          placeholder="example@email.com"
          placeholderTextColor="#888"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          className="bg-zinc-900 text-white rounded-xl px-4 py-4 mb-4 border border-zinc-700"
        />

        {/* Password */}
        <Text className="text-gray-300 mb-2">Password</Text>
        <TextInput
          placeholder="Create a password"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          className="bg-zinc-900 text-white rounded-xl px-4 py-4 mb-4 border border-zinc-700"
        />

        {/* Confirm Password */}
        <Text className="text-gray-300 mb-2">Confirm Password</Text>
        <TextInput
          placeholder="Confirm your password"
          placeholderTextColor="#888"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          className="bg-zinc-900 text-white rounded-xl px-4 py-4 mb-8 border border-zinc-700"
        />

        {/* Create Account Button */}
        <Pressable
          className="bg-violet-600 rounded-xl py-4 active:bg-violet-700"
          onPress={() => router.replace("/(tabs)/HomeTab")}
        >
          <Text className="text-center text-white font-bold text-lg">
            Create Account
          </Text>
        </Pressable>

        {/* Divider */}
        <View className="flex-row items-center my-8">
          <View className="flex-1 h-px bg-zinc-700" />
          <Text className="text-zinc-400 mx-4">or</Text>
          <View className="flex-1 h-px bg-zinc-700" />
        </View>

        {/* Back to Login */}
        <Pressable onPress={() => router.back()}>
          <Text className="text-center text-violet-400 font-semibold">
            Already have an account? Sign In
          </Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}