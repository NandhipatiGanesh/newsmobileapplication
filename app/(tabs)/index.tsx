import { ThemedText } from "@/components/ThemedText";
import { fetchTopHeadlines } from "@/services/newsApi";
import { Link } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, TouchableOpacity, View } from "react-native";

export default function NewsScreen() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const data = await fetchTopHeadlines("us");
      setArticles(data);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ThemedText>Loading news...</ThemedText>
      </View>
    );
  }
  const truncate = (text?: string, max = 10) => {
  if (!text) return "Unknown";
  return text.length > max ? text.substring(0, max) + "…" : text;
};

  return (
    <FlatList
      data={articles}
      keyExtractor={(_, index) => index.toString()}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item, index }) => (   // ✅ added index here
       <Link
  href={{
    pathname: "/article/[id]",
    params: {
      id: index.toString(),
      title: item.title,
      description: item.description,
      urlToImage: item.urlToImage,
      content: item.content,
      author: item.author,
      url: item.url,
    },
  }}
  asChild
>
  <TouchableOpacity style={styles.card}>
    {/* Thumbnail */}
    {item.urlToImage && (
      <Image source={{ uri: item.urlToImage }} style={styles.image} />
    )}

    {/* Content */}
    <View style={styles.content}>
      <ThemedText weight="bold" style={styles.title}>
        {item.title}
      </ThemedText>
      <ThemedText style={styles.description} numberOfLines={2}>
        {item.description}
      </ThemedText>
    </View>

    {/* Footer with author + save */}
    <View style={styles.footer}>
      <View style={styles.author}>
        <Image
          source={{
            uri:
              "https://i.pravatar.cc/100?u=" +
              (item.author || item.source?.name || "news"),
          }}
          style={styles.authorImage}
        />
        <ThemedText style={styles.authorName}>
          {truncate(item.author || item.source?.name, 19)}
        </ThemedText>
      </View>

      <View style={styles.savedButton}>
        <ThemedText>🔖</ThemedText>
      </View>
    </View>
  </TouchableOpacity>
</Link>

      )}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
card: {
    marginBottom: 20,
    backgroundColor: "#fff",
    borderRadius: 32,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 32,
    elevation: 4,
  },
  image: {
    width: "100%",
    height: 180,
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    marginBottom: 10,
    lineHeight: 26, 
  },
  description: {
    fontSize: 14,
    color: "#555",
    lineHeight: 22,
    marginBottom: 10,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,

  },
  author: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#ff39510d",
    borderRadius: 20,
    // opacity: 0.5,
  },
  authorImage: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4, 
  },
  authorName: {
    fontSize: 13,
    color: "#ff3951",
  },
 savedButton: {
    padding: 6,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f5fa",
    opacity: 0.8,
 }
});
