import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  FlatList,
  Modal,
  ScrollView,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

// Sample gallery photos dataset using local project assets & high quality references
const INITIAL_PHOTOS = [
  {
    id: "1",
    title: "Graceful Moments",
    category: "Portrait",
    likes: 142,
    isLiked: false,
    date: "Aug 20, 2026",
    location: "Studio Gallery",
    image: require("../../assets/Grace.jpg"),
  },
  {
    id: "2",
    title: "Neon Horizon",
    category: "Urban",
    likes: 98,
    isLiked: true,
    date: "Aug 18, 2026",
    location: "Downtown Tokyo",
    image: require("../../assets/slide1.jpg"),
  },
  {
    id: "3",
    title: "Ethereal Landscape",
    category: "Nature",
    likes: 215,
    isLiked: false,
    date: "Aug 15, 2026",
    location: "Swiss Alps",
    image: require("../../assets/slide2.jpg"),
  },
  {
    id: "4",
    title: "Minimalist Lines",
    category: "Architecture",
    likes: 87,
    isLiked: false,
    date: "Aug 12, 2026",
    location: "Berlin Museum",
    image: require("../../assets/slide3.jpg"),
  },
];

const CATEGORIES = ["All", "Portrait", "Nature", "Urban", "Architecture"];

export default function HomeScreen() {
  const [photos, setPhotos] = useState(INITIAL_PHOTOS);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPhoto, setSelectedPhoto] = useState<any>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  // New photo input state
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Nature");

  // Filter photos based on category & search term
  const filteredPhotos = photos.filter((photo) => {
    const matchesCategory =
      selectedCategory === "All" || photo.category === selectedCategory;
    const matchesSearch =
      photo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      photo.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleLike = (id: string) => {
    setPhotos((prev) =>
      prev.map((photo) =>
        photo.id === id
          ? {
              ...photo,
              isLiked: !photo.isLiked,
              likes: photo.isLiked ? photo.likes - 1 : photo.likes + 1,
            }
          : photo
      )
    );
    if (selectedPhoto && selectedPhoto.id === id) {
      setSelectedPhoto((prev: any) => ({
        ...prev,
        isLiked: !prev.isLiked,
        likes: prev.isLiked ? prev.likes - 1 : prev.likes + 1,
      }));
    }
  };

  const handleAddPhoto = () => {
    if (!newTitle) return;
    const newEntry = {
      id: Date.now().toString(),
      title: newTitle,
      category: newCategory,
      likes: 0,
      isLiked: false,
      date: "Just now",
      location: "Local Device",
      image: require("../../assets/Grace.jpg"),
    };
    setPhotos([newEntry, ...photos]);
    setNewTitle("");
    setShowUploadModal(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-dark-900">
      <StatusBar style="light" />

      {/* Top Header */}
      <View className="px-6 py-4 flex-row justify-between items-center border-b border-dark-700">
        <View className="flex-row items-center space-x-2">
          <View className="w-9 h-9 rounded-xl bg-violet-600 items-center justify-center">
            <Text className="text-white font-extrabold text-base">D2</Text>
          </View>
          <View>
            <Text className="text-white font-bold text-lg tracking-tight">
              Dellfy Gallery
            </Text>
            <Text className="text-gray-400 text-xs font-medium">
              {photos.length} Masterpieces
            </Text>
          </View>
        </View>

        {/* Profile Avatar Button */}
        <Pressable
          onPress={() => router.push("/(main)/profile")}
          className="w-10 h-10 rounded-full bg-violet-500/20 border border-violet-500/40 items-center justify-center"
        >
          <Text className="text-violet-300 font-bold text-sm">AM</Text>
        </Pressable>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View className="px-6 pt-5 pb-3">
          <View className="bg-dark-800 border border-dark-700 rounded-2xl px-4 py-3 flex-row items-center">
            <Text className="text-gray-400 mr-2 text-base">🔍</Text>
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search photos, tags, locations..."
              placeholderTextColor="#6b7280"
              className="flex-1 text-white text-base"
            />
            {searchQuery ? (
              <Pressable onPress={() => setSearchQuery("")}>
                <Text className="text-gray-400 font-bold">✕</Text>
              </Pressable>
            ) : null}
          </View>
        </View>

        {/* Category Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-6 py-2"
          contentContainerStyle={{ paddingRight: 32 }}
        >
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              className={`mr-3 px-4 py-2 rounded-xl border ${
                selectedCategory === cat
                  ? "bg-violet-600 border-violet-500"
                  : "bg-dark-800 border-dark-700"
              }`}
            >
              <Text
                className={`font-semibold text-sm ${
                  selectedCategory === cat ? "text-white" : "text-gray-400"
                }`}
              >
                {cat}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Action Header & Upload Button */}
        <View className="px-6 py-4 flex-row justify-between items-center">
          <Text className="text-white font-bold text-xl tracking-tight">
            {selectedCategory === "All" ? "Featured Gallery" : `${selectedCategory} Collection`}
          </Text>

          <Pressable
            onPress={() => setShowUploadModal(true)}
            className="bg-violet-600 active:bg-violet-700 px-3.5 py-2 rounded-xl flex-row items-center shadow-sm shadow-violet-500/20"
          >
            <Text className="text-white font-bold text-base mr-1">+</Text>
            <Text className="text-white font-semibold text-xs">Add Photo</Text>
          </Pressable>
        </View>

        {/* Gallery Grid */}
        <View className="px-6 flex-row flex-wrap justify-between pb-24">
          {filteredPhotos.length === 0 ? (
            <View className="w-full py-16 items-center justify-center">
              <Text className="text-4xl mb-2">📷</Text>
              <Text className="text-gray-300 font-bold text-lg">No photos found</Text>
              <Text className="text-gray-500 text-sm mt-1">
                Try searching for another keyword or category
              </Text>
            </View>
          ) : (
            filteredPhotos.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => setSelectedPhoto(item)}
                style={{ width: (width - 60) / 2 }}
                className="mb-4 bg-dark-800 rounded-2xl overflow-hidden border border-dark-700"
              >
                <Image
                  source={item.image}
                  className="w-full h-44"
                  resizeMode="cover"
                />
                <View className="p-3">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-xs font-bold text-violet-400 tracking-wider uppercase">
                      {item.category}
                    </Text>
                    <Pressable onPress={() => toggleLike(item.id)}>
                      <Text className="text-xs">
                        {item.isLiked ? "❤️" : "🤍"} {item.likes}
                      </Text>
                    </Pressable>
                  </View>
                  <Text
                    numberOfLines={1}
                    className="text-white font-bold text-sm mt-1"
                  >
                    {item.title}
                  </Text>
                  <Text className="text-gray-500 text-xs mt-0.5">
                    {item.location}
                  </Text>
                </View>
              </Pressable>
            ))
          )}
        </View>
      </ScrollView>

      {/* Floating Bottom Navigation Bar */}
      <View className="absolute bottom-4 left-6 right-6 bg-dark-800/90 border border-dark-700 rounded-3xl py-3 px-8 flex-row justify-around items-center backdrop-blur-lg shadow-xl">
        <Pressable className="items-center">
          <Text className="text-xl">🖼️</Text>
          <Text className="text-violet-400 font-bold text-xs mt-1">Gallery</Text>
        </Pressable>
        <Pressable
          onPress={() => router.push("/(main)/profile")}
          className="items-center opacity-60"
        >
          <Text className="text-xl">👤</Text>
          <Text className="text-gray-400 font-semibold text-xs mt-1">Profile</Text>
        </Pressable>
      </View>

      {/* Fullscreen Photo Detail Modal */}
      {selectedPhoto && (
        <Modal visible transparent animationType="slide">
          <View className="flex-1 bg-black/95 justify-between">
            <SafeAreaView className="flex-1">
              {/* Modal Top Bar */}
              <View className="px-6 py-4 flex-row justify-between items-center z-10">
                <Pressable
                  onPress={() => setSelectedPhoto(null)}
                  className="w-10 h-10 rounded-full bg-white/10 items-center justify-center"
                >
                  <Text className="text-white font-bold text-lg">✕</Text>
                </Pressable>

                <Pressable
                  onPress={() => toggleLike(selectedPhoto.id)}
                  className="px-4 py-2 rounded-full bg-white/10 flex-row items-center"
                >
                  <Text className="text-sm mr-1">
                    {selectedPhoto.isLiked ? "❤️" : "🤍"}
                  </Text>
                  <Text className="text-white font-bold text-sm">
                    {selectedPhoto.likes}
                  </Text>
                </Pressable>
              </View>

              {/* Photo Display */}
              <View className="flex-1 justify-center items-center px-4">
                <Image
                  source={selectedPhoto.image}
                  className="w-full h-80 rounded-3xl"
                  resizeMode="contain"
                />
              </View>

              {/* Photo Details Card */}
              <View className="p-6 bg-dark-800/90 border-t border-dark-700 rounded-t-3xl">
                <View className="flex-row items-center justify-between mb-2">
                  <View className="px-3 py-1 rounded-md bg-violet-600/30 border border-violet-500/40">
                    <Text className="text-violet-300 text-xs font-bold uppercase">
                      {selectedPhoto.category}
                    </Text>
                  </View>
                  <Text className="text-gray-400 text-xs">
                    {selectedPhoto.date}
                  </Text>
                </View>

                <Text className="text-white font-extrabold text-2xl mb-1">
                  {selectedPhoto.title}
                </Text>
                <Text className="text-gray-400 text-sm mb-4">
                  📍 {selectedPhoto.location}
                </Text>

                <View className="flex-row space-x-3">
                  <Pressable className="flex-1 bg-violet-600 active:bg-violet-700 py-3.5 rounded-2xl items-center">
                    <Text className="text-white font-bold text-sm">
                      📥 Save High Res
                    </Text>
                  </Pressable>
                  <Pressable className="flex-1 bg-dark-700 active:bg-dark-600 py-3.5 rounded-2xl items-center">
                    <Text className="text-gray-200 font-bold text-sm">
                      🔗 Share Link
                    </Text>
                  </Pressable>
                </View>
              </View>
            </SafeAreaView>
          </View>
        </Modal>
      )}

      {/* Add Photo Modal */}
      {showUploadModal && (
        <Modal visible transparent animationType="fade">
          <View className="flex-1 bg-black/80 justify-center px-6">
            <View className="bg-dark-800 border border-dark-700 rounded-3xl p-6">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-white font-bold text-xl">
                  Upload Photo
                </Text>
                <Pressable onPress={() => setShowUploadModal(false)}>
                  <Text className="text-gray-400 font-bold text-lg">✕</Text>
                </Pressable>
              </View>

              <Text className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Photo Title
              </Text>
              <TextInput
                value={newTitle}
                onChangeText={setNewTitle}
                placeholder="Enter title..."
                placeholderTextColor="#6b7280"
                className="w-full bg-dark-900 border border-dark-700 text-white rounded-xl px-4 py-3 text-sm mb-4"
              />

              <Text className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Select Category
              </Text>
              <View className="flex-row flex-wrap mb-6">
                {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <Pressable
                    key={cat}
                    onPress={() => setNewCategory(cat)}
                    className={`mr-2 mb-2 px-3 py-1.5 rounded-lg border ${
                      newCategory === cat
                        ? "bg-violet-600 border-violet-500"
                        : "bg-dark-900 border-dark-700"
                    }`}
                  >
                    <Text className="text-white text-xs font-semibold">
                      {cat}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <Pressable
                onPress={handleAddPhoto}
                className="w-full bg-violet-600 py-3.5 rounded-2xl items-center"
              >
                <Text className="text-white font-bold text-base">
                  Add to Gallery
                </Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      )}
    </SafeAreaView>
  );
}
