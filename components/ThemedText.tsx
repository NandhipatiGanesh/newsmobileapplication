import { Text, TextProps } from "react-native";

type ThemedTextProps = TextProps & {
  weight?: "regular" | "medium" | "bold";
  variant?: "small" | "body" | "title" | "headline";
};

export function ThemedText({
  weight = "regular",
  variant = "body",
  style,
  ...props
}: ThemedTextProps) {
  const fontMap = {
    regular: "BeVietnamPro_400Regular",
    medium: "BeVietnamPro_500Medium",
    bold: "BeVietnamPro_700Bold",
  };

  const sizeMap = {
    small: 12,
    body: 14,
    title: 18,
    headline: 22,
  };

  return (
    <Text
      {...props}
      style={[
        {
          fontFamily: fontMap[weight],
          fontSize: sizeMap[variant],
          color: "#111",
        },
        style,
      ]}
    />
  );
}
