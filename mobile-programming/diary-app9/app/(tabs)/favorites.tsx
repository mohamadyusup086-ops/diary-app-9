import { useMemo } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppSelector } from "../../src/hooks";
import DiaryCard from "../../src/DiaryCard";
import { colors } from "../../src/theme";

export default function FavoritesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const entries = useAppSelector((state) => state.diary.entries);

  // hanya yang liked = true
  const favorites = useMemo(
    () => entries.filter((item) => item.liked === true),
    [entries]
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Text style={styles.header}>Favorit</Text>
      <Text style={styles.sub}>{favorites.length} cerita kesayangan</Text>

      <FlatList
        data={favorites}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        style={{ marginTop: 16 }}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🤍</Text>
            <Text style={styles.emptyText}>
              Belum ada diary favorit. Buka sebuah diary lalu tekan ikon hati.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <DiaryCard
            item={item}
            onPress={() =>
              router.push({
                pathname: "/detail/[id]",
                params: { id: String(item.id) },
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, backgroundColor: colors.bg },
  header: { fontSize: 30, fontWeight: "800", color: colors.text },
  sub: { fontSize: 13, color: colors.sub, marginTop: 2 },
  empty: { alignItems: "center", paddingTop: 60, gap: 8, paddingHorizontal: 24 },
  emptyEmoji: { fontSize: 48 },
  emptyText: { color: colors.sub, textAlign: "center", lineHeight: 20 },
});
