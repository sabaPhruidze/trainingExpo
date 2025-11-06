import React, { createContext, useContext, useState } from "react";
import { useColorScheme } from "react-native";

interface ThemeContextData {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
}

const themeContext = createContext<ThemeContextData | undefined>(undefined);

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const colorTheme = useColorScheme() ?? "light";
  const [theme, setTheme] = useState<ThemeContextData["theme"]>(colorTheme);
  return (
    <themeContext.Provider value={{ theme, setTheme }}>
      {children}
    </themeContext.Provider>
  );
};

export default ThemeProvider;

export const useTheme = () => {
  const context = useContext(themeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used inside the provider");
  } else {
    return context;
  }
};
