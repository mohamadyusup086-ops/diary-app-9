import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { fetchDiaries } from "../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../src/hooks";
import DiaryCard from "../../src/DiaryCard";
import { colors, radius, shadow } from "../../src/theme";

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const { entries, loading, error } = useAppSelector((state) => state.diary);
  const [query, setQuery] = useState("");

  useEffect(() => {
    dispatch(fetchDiaries());
  }, [dispatch]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q)
    );
  }, [entries, query]);

  const likedCount = entries.filter((item) => item.liked).length;

  // Layar penuh hanya saat pertama kali memuat
  if (loading && entries.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.sub}>Mengambil data...</Text>
      </View>
    );
  }

  if (error && entries.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorEmoji}>📡</Text>
        <Text style={styles.errorTitle}>{error}</Text>
        <Text style={styles.sub}>Pastikan backend dan MySQL menyala.</Text>
        <Pressable
          style={styles.retry}
          onPress={() => dispatch(fetchDiaries())}
        >
          <Text style={styles.retryText}>Coba Lagi</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Text style={styles.header}>Buku Harian</Text>
      <Text style={styles.sub}>
        {entries.length} cerita · {likedCount} favorit
      </Text>

      <View style={styles.search}>
        <Ionicons name="search" size={18} color={colors.sub} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Cari judul atau isi..."
          placeholderTextColor="#94A3B8"
          style={styles.searchInput}
        />
        {query ? (
          <Pressable onPress={() => setQuery("")} hitSlop={10}>
            <Ionicons name="close-circle" size={18} color={colors.sub} />
          </Pressable>
        ) : null}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        refreshing={loading}
        onRefresh={() => dispatch(fetchDiaries())}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>📖</Text>
            <Text style={styles.emptyText}>
              {query ? "Tidak ada hasil pencarian." : "Belum ada diary. Yuk tulis yang pertama!"}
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
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginVertical: 16,
    paddingHorizontal: 14,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    ...shadow,
  },
  searchInput: { flex: 1, paddingVertical: 12, color: colors.text },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 24,
    backgroundColor: colors.bg,
  },
  errorEmoji: { fontSize: 48 },
  errorTitle: { fontSize: 18, fontWeight: "700", color: colors.text },
  retry: {
    marginTop: 12,
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: radius.md,
  },
  retryText: { color: "#fff", fontWeight: "700" },
  empty: { alignItems: "center", paddingTop: 60, gap: 8 },
  emptyEmoji: { fontSize: 48 },
  emptyText: { color: colors.sub, textAlign: "center" },
});
