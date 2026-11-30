import { Alert, Platform } from "react-native";

// Dialog konfirmasi yang jalan di HP maupun web
export function confirmAction(
  title: string,
  message: string,
  confirmText: string,
  onConfirm: () => void
) {
  if (Platform.OS === "web") {
    if (window.confirm(`${title}\n${message}`)) onConfirm();
    return;
  }

  Alert.alert(title, message, [
    { text: "Batal", style: "cancel" },
    { text: confirmText, style: "destructive", onPress: onConfirm },
  ]);
}
