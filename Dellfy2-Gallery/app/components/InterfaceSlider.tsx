import React, { useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ImageBackground,
  Pressable,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

const slides = [
  {
    id: "1",
    tag: "DISCOVER",
    title: "Welcome to Dellfy",
    description: "Discover and organize your precious memories with automated smart albums.",
    image: require("../../assets/slide1.jpg"),
  },
  {
    id: "2",
    tag: "INTELLIGENT",
    title: "Smart Gallery",
    description: "Find any photo instantly using futuristic search and visual tagging.",
    image: require("../../assets/slide2.jpg"),
  },
  {
    id: "3",
    tag: "CONNECT",
    title: "Share Instantly",
    description: "Export high quality collections and share moments with friends in seconds.",
    image: require("../../assets/slide3.jpg"),
  },
];

export default function InterfaceSlider() {
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      router.replace("/(auth)/LoginPage");
    }
  };

  const skipToAuth = () => {
    router.replace("/(auth)/LoginPage");
  };

  return (
    <SafeAreaView className="flex-1 bg-dark-900">
      {/* Top Header Controls */}
      <View className="absolute top-12 left-0 right-0 z-20 px-6 flex-row justify-between items-center">
        <View className="flex-row items-center space-x-2">
          <View className="w-2.5 h-2.5 rounded-full bg-violet-500" />
          <Text className="text-white font-bold text-lg tracking-wider">
            DELLFY
          </Text>
        </View>
        <Pressable
          onPress={skipToAuth}
          className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 active:bg-white/20"
        >
          <Text className="text-gray-300 font-medium text-sm">Skip</Text>
        </Pressable>
      </View>

      {/* Main Slider */}
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={handleScroll}
        renderItem={({ item }) => (
          <View style={{ width }} className="flex-1 ">
            <ImageBackground
              source={item.image}
              className="flex-1 justify-end"
              resizeMode="cover"
            >
            
              <View className="flex-1 bg-black/25 justify-end pb-32">
              <View className="p-4">
                <View className="self-start px-3 py-1 rounded-md bg-violet-600/80 mb-3">
                  <Text className="text-white text-xs font-bold tracking-widest">
                    {item.tag}
                  </Text>
                </View>
                <Text className="text-white text-3xl font-extrabold tracking-tight mb-3">
                  {item.title}
                </Text>
                <Text className="text-gray-300 text-base leading-6">
                  {item.description}
                </Text>
              </View>
              </View>
            </ImageBackground>
          </View>
        )}
      />

      {/* Bottom Controls Bar */}
      <View className="absolute bottom-28 left-0  right-0 z-20  px-8  flex-row  items-center justify-between">
        {/* Pagination Dots */}
        <View className="flex-row items-center space-x-2">
          {slides.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? "w-8 bg-violet-500"
                  : "w-2 bg-gray-600"
              }`}
            />
          ))}
        </View>

        {/* Action Button */}
        <Pressable
          onPress={nextSlide}
          className="bg-violet-600 active:bg-violet-700 py-3.5 px-7  rounded-2xl flex-row items-center shadow-lg shadow-violet-500/30"
        >
          <Text className="text-white font-bold text-base mr-1">
            {currentIndex === slides.length - 1 ? "Get Started" : "Next"}
          </Text>
          <Text className="text-white text-lg font-extrabold">→</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}