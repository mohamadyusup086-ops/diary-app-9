import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Diary } from "./api";
import { formatDate } from "./format";
import { colors, radius, shadow } from "./theme";

type Props = {
  item: Diary;
  onPress: () => void;
};

export default function DiaryCard({ item, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.bubble}>
        <Text style={styles.mood}>{item.mood}</Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.date}>{formatDate(item.diary_date)}</Text>
        <Text style={styles.body} numberOfLines={2}>
          {item.body}
        </Text>
      </View>

      {item.liked ? (
        <Ionicons name="heart" size={20} color={colors.love} />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    marginBottom: 12,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    ...shadow,
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.99 }] },
  bubble: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  mood: { fontSize: 28 },
  title: { fontSize: 16, fontWeight: "700", color: colors.text },
  date: { fontSize: 12, color: colors.sub, marginTop: 2, marginBottom: 4 },
  body: { fontSize: 14, color: colors.sub, lineHeight: 19 },
});
