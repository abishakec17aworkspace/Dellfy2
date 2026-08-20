import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to  </Text>
      <Pressable onPress={()=>{router.push("/LandingPage")}}>
        <Text>Click to Landing page</Text>
      </Pressable>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
