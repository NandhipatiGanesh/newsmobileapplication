import { DarkTheme, DefaultTheme } from "@react-navigation/native";

const LightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#ffffff",
    text: "#111111",
    primary: "#1d4ed8",
    card: "#f9f9f9",
  },
  fonts: {
    regular: "DMSans_400Regular",
    medium: "DMSans_500Medium",
    bold: "DMSans_700Bold",
  },
};

const DarkModeTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: "#111111",
    text: "#f9f9f9",
    primary: "#60a5fa",
    card: "#1a1a1a",
  },
fonts: {
  regular: "DMSans_400Regular",
  medium: "DMSans_500Medium",
  bold: "DMSans_700Bold",
  heavy: "DMSans_700Bold", // added ✅
},
};
