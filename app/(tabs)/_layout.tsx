import { MyTabBar } from "@/components/tab-bar";
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs 
    tabBar={props => <MyTabBar {...props} />}
     screenOptions={{
        headerShown: false, 
      }}
      
      >
      <Tabs.Screen name="index" options={{ title: "News" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} /> 
      <Tabs.Screen name="saved" options={{ title: "Saved" }} /> 
    </Tabs>
  )
 }
