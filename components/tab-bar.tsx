import { Feather } from "@expo/vector-icons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { PlatformPressable, Text } from "@react-navigation/elements";
import { useLinkBuilder, useTheme } from "@react-navigation/native";
import { StyleSheet, View } from "react-native";

export function MyTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { colors } = useTheme();
  const { buildHref } = useLinkBuilder();

  return (
    <View style={styles.tabbar}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        // ✅ Choose icons
        let iconName: keyof typeof Feather.glyphMap = "circle";
        if (route.name.toLowerCase() === "index" || route.name.toLowerCase() === "news") {
          iconName = "home";
        } else if (route.name.toLowerCase() === "saved") {
          iconName = "bookmark";
        } else if (route.name.toLowerCase() === "profile") {
          iconName = "user";
        }

          const onLongPress = () => {
    navigation.emit({
      type: "tabLongPress",
      target: route.key,
    });
  };
        return (
          <PlatformPressable
           key={route.key}
           style={styles.tabbarItem}
           onPress={onPress}
           onLongPress={onLongPress}
         >
           <Feather
             name={iconName}
             size={22}
             color={isFocused ? "#1d4ed8" : colors.text}
           />
           <Text
             style={[
               styles.label,
               { color: isFocused ? "#1d4ed8" : colors.text },
             ]}
           >
             {typeof label === "string" ? label : route.name}
           </Text>
           {isFocused && <View style={styles.indicator} />}
         </PlatformPressable>


        );
      })}
    </View>
  );
}
const styles = StyleSheet.create({tabbar: {
  position: "absolute",
  bottom: 25,
  display: "flex",
  alignSelf: "center",
  flexDirection: "row",
  justifyContent: "space-between", // ✅ spread evenly
  alignItems: "center",
  gap: 20,
  backgroundColor: "#fff",
  padding: 10,
  borderRadius: 50,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.12,
  shadowRadius: 6,
  elevation: 8,
  width: 210
},
tabbarItem: {
  flex: 1, // ✅ equal width for all items
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column", // ✅ icon above, label below
  width: 50,
  height: 50,
},
label: {
  fontSize: 12,
  marginTop: 4,
  display: "none", // Hide labels for a cleaner look  
},
  indicator: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
    backgroundColor: "#1d4ed8",
    position: "absolute", 
    zIndex: -1,
    opacity: 0.1,
  },

});
