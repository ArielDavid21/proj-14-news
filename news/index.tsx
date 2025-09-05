import { View, Text, FlatList, StyleSheet } from "react-native";

const news = [
  { id: "1", title: "React Native 2025 Released", summary: "New features improve performance and dev experience." },
  { id: "2", title: "AI in Mobile Apps", summary: "How AI is transforming the future of app development." },
  { id: "3", title: "Expo Updates", summary: "Expo SDK brings easier development tools." },
];

export default function NewsApp() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📰 News App</Text>
      <FlatList
        data={news}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.headline}>{item.title}</Text>
            <Text>{item.summary}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  card: {
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
  },
  headline: { fontSize: 16, fontWeight: "bold", marginBottom: 5 },
});
