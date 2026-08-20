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
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

const { width, height } = Dimensions.get("window");

const slides = [
  {
    id: "1",
    title: "Welcome to Dellfy",
    description: "Discover and organize your memories beautifully.",
    image: require("../../assets/slide1.jpg"),
  },
  {
    id: "2",
    title: "Smart Gallery",
    description: "Find your photos faster with an elegant interface.",
    image: require("../../assets/slide2.jpg"),
  },
  {
    id: "3",
    title: "Share Instantly",
    description: "Share your favorite moments with just one tap.",
    image: require("../../assets/slide3.jpg"),
  },
];

export default function InterfaceSlider() {
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={handleScroll}
        renderItem={({ item }) => (
          <ImageBackground
            source={item.image}
            style={styles.slide}
            resizeMode="cover"
          >
            <View style={styles.overlay}>
              <View style={styles.content}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>
                  {item.description}
                </Text>
              </View>
            </View>
          </ImageBackground>
        )}
      />

      {/* Bottom Controls */}
      <View style={styles.bottomContainer}>
        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentIndex === index && styles.activeDot,
              ]}
            />
          ))}
        </View>

        {currentIndex === slides.length - 1 ? (
          <Pressable
            style={styles.button}
            onPress={() => router.replace("/login")}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.button} onPress={nextSlide}>
            <Text style={styles.buttonText}>Next</Text>
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  slide: {
    width,
    height,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "flex-end",
  },
  content: {
    padding: 30,
    paddingBottom: 140,
  },
  title: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "bold",
  },
  description: {
    color: "#ddd",
    fontSize: 18,
    marginTop: 10,
    lineHeight: 26,
  },
  bottomContainer: {
    position: "absolute",
    bottom: 40,
    width: "100%",
    alignItems: "center",
  },
  pagination: {
    flexDirection: "row",
    marginBottom: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#666",
    marginHorizontal: 5,
  },
  activeDot: {
    width: 24,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#fff",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 30,
    minWidth: 170,
    alignItems: "center",
  },
  buttonText: {
    color: "#000",
    fontSize: 18,
    fontWeight: "bold",
  },
});