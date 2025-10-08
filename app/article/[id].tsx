import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

export default function ArticleScreen() {
  const { title, description, urlToImage, content } = useLocalSearchParams();
  const router = useRouter();

  const imageUrl = Array.isArray(urlToImage) ? urlToImage[0] : urlToImage;

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView style={styles.container}>
        {/* Header Image */}
        <View>
          {imageUrl && <Image source={{ uri: imageUrl }} style={styles.image} />}

          {/* Floating Top Bar */}
          <View style={styles.topBar}>
            <TouchableOpacity onPress={() => router.back()}>
              <Feather name="x" size={22} color="#fff" />
            </TouchableOpacity>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.iconButton}>
                <Feather name="bookmark" size={22} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Feather name="headphones" size={22} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Feather name="share-2" size={22} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Feather name="more-horizontal" size={22} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Content */}
        <View style={{ paddingHorizontal: 16 }}>
          <ThemedText weight="bold" variant="headline" style={styles.title}>
            {title}
          </ThemedText>

          {description ? (
            <ThemedText style={styles.description}>{description}</ThemedText>
          ) : null}

          <ThemedText style={styles.content}>
            {content || "Full article not available. Please open in browser."}
          </ThemedText>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: "100%",
    height: 260,
    marginBottom: 26,   
  },
  topBar: {
    position: "absolute",
    top: 40,
    left: 16,
    right: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,    
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconButton: {
    marginLeft: 16,
  },
  title: {
    marginBottom: 12,
    lineHeight: 32,
  },
  description: {
    marginBottom: 10,
    color: "#444",
    lineHeight: 22,
  },
  content: {
    marginTop: 8,
    lineHeight: 22,
  },
});
