import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useTheme } from "@/context/ThemeContext";
import { Pressable, StyleSheet } from "react-native";

export default function HomeScreen() {
  const { theme, setTheme } = useTheme();
  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Welcome</ThemedText>
      <ThemedText>Current theme is {theme}</ThemedText>
      <Pressable onPress={toggleTheme} style={styles.pressBtn}>
        <ThemedText>Click to change the theme</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
    paddingHorizontal: 10,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  pressBtn: {
    width: 250,
    marginTop: 50,
    height: 50,
    backgroundColor: "#870900",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
});
