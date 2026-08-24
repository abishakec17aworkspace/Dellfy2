import React from "react";
import { Tabs } from "expo-router";

export default function TabsLayout(){
    return( 
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#09090B",
          borderTopWidth: 0,
        },
        tabBarActiveTintColor: "#2563EB",
        tabBarInactiveTintColor: "#6B7280",
      }}
    >
      <Tabs.Screen
        name="HomeTab"
        options={{ title: "Home" }}
      />

      <Tabs.Screen
        name="ProfileTab"
        options={{ title: "Profile" }}
      />
    </Tabs>
    );
}