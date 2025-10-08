import SignInSignUpModal from "@/components/SignInSignUpModal";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
  const [modalVisible, setModalVisible] = useState(true);
  return (
    <View style={styles.container}>
      {/* Profile Info */}
      <View style={styles.profileBox}>
         <Image
        source={{ uri: "https://i.pravatar.cc/150?img=12" }}
        style={styles.avatar}
      />

      <ThemedText weight="bold" variant="headline" style={styles.name}>
        Will Moore
      </ThemedText>

      <ThemedText style={styles.handle}>@willmoore</ThemedText>

      <ThemedText style={styles.bio}>
        Lorem ipsum dolor sit amet consectetur adipiscing elit vulputate mauris
        faucibus sodales
      </ThemedText>

      </View>
     

      {/* Links */}
      <View style={styles.cardContainer}>
        <ProfileCard
          icon="shopping-bag"
          iconColor="#f43f5e"
          title="My products store"
        />
        <ProfileCard
          icon="globe"
          iconColor="#3b82f6"
          title="My website"
        />
        <ProfileCard
          icon="facebook"
          iconColor="#facc15"
          title="Facebook community"
        />
      </View>
        <SignInSignUpModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
}

function ProfileCard({
  icon,
  iconColor,
  title,
}: {
  icon: keyof typeof Feather.glyphMap;
  iconColor: string;
  title: string;
}) {
  return (
    <TouchableOpacity style={styles.card}>
      <View style={styles.cardLeft}>
        <View style={[styles.iconWrapper, { backgroundColor: iconColor + "20" }]}>
          <Feather name={icon} size={20} color={iconColor} />
        </View>
        <ThemedText weight="bold" style={styles.cardTitle}>
          {title}
        </ThemedText>
      </View>
      <Feather name="arrow-right" size={20} color="#333" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    padding: 20,
  },
  profileBox: {
   display: "flex",
   justifyContent: "center",
   alignItems: "flex-start",
   flexDirection: "column",
   padding:10
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 24,
    marginTop: 20,
    marginBottom: 16,
  },
  name: {
    fontSize: 22,
    marginBottom: 4,
  },
  handle: {
    fontSize: 14,
    color: "#ef4444", // red
    marginBottom: 10,
  },
  bio: {
    color: "#555",
    marginBottom: 20,
    lineHeight: 20,
  },
  cardContainer: {
    width: "100%",
    marginTop: 20,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginBottom: 12,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 16,
  },
});
