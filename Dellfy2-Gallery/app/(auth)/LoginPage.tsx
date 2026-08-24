import { router } from "expo-router";
import React, { useState } from "react";
import { View, Text, Pressable, TextInput } from "react-native";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View className="flex-1 justify-center bg-black px-6">

      {/* Title */}
      <Text className="text-white text-4xl font-bold mb-2">
        Welcome Back
      </Text>

      <Text className="text-gray-400 mb-8">
        Sign in to continue
      </Text>

      {/* Email */}
      <TextInput
        placeholder="Email"
        placeholderTextColor="#888"
        value={email}
        onChangeText={setEmail}
        className="bg-zinc-900 text-white rounded-xl px-4 py-4 mb-4"
      />

      {/* Password */}
      <TextInput
        placeholder="Password"
        placeholderTextColor="#888"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        className="bg-zinc-900 text-white rounded-xl px-4 py-4"
      />

      {/* Forgot Password */}
      <Pressable
        onPress={() => router.push("/(auth)/ForgetPassword")}
        className="self-end mt-3"
      >
        <Text className="text-violet-400 font-medium">
          Forgot Password?
        </Text>
      </Pressable>

      {/* Login Button */}
      <Pressable
        className="bg-violet-600 rounded-xl py-4 mt-8 active:bg-violet-700"
      >
        <Text className="text-center text-white font-bold text-lg">
          Sign In
        </Text>
      </Pressable>

      {/* Divider */}
      <View className="flex-row items-center my-8">
        <View className="flex-1 h-px bg-zinc-700" />
        <Text className="text-zinc-400 mx-4">or</Text>
        <View className="flex-1 h-px bg-zinc-700" />
      </View>

      {/* Create Account */}
      <Pressable
        onPress={() => router.push("/(auth)/SignupPage")}
        className="border border-violet-500 rounded-xl py-4"
      >
        <Text className="text-center text-violet-400 font-bold text-lg">
          Create New Account
        </Text>
      </Pressable>

    </View>
  );
}