import { useTheme } from "@/context/ThemeContext";
import { Pressable, StyleSheet, Text, View } from "react-native";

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
    <View
      style={
        theme === "light"
          ? styles.containerStyleLight
          : styles.containerStyleDark
      }
    >
      <Text style={theme === "light" ? styles.textLight : styles.textDark}>
        Welcome
      </Text>
      <Text style={theme === "light" ? styles.textLight : styles.textDark}>
        Current theme is {theme}
      </Text>
      <Pressable
        onPress={toggleTheme}
        style={theme === "light" ? styles.pressBtnLight : styles.pressBtnDark}
      >
        <Text style={theme === "light" ? styles.textLight : styles.textDark}>
          Click to change the theme
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  containerStyleLight: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,1)",
    color: "rgba(0,0,0,1)",
    paddingHorizontal: 10,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  containerStyleDark: {
    flex: 1,
    backgroundColor: "#000000",
    color: "#ffffff",
    paddingHorizontal: 10,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  textLight: {
    fontSize: 16,
    marginBottom: 10,
    color: "#000000",
  },
  textDark: {
    fontSize: 16,
    marginBottom: 10,
    color: "#ffffff",
  },
  pressBtnLight: {
    width: 250,
    marginTop: 50,
    height: 50,
    backgroundColor: "#cf0e00",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  pressBtnDark: {
    width: 250,
    marginTop: 50,
    height: 50,
    backgroundColor: "#540600",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
});
