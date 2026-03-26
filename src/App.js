import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, StatusBar,
  TouchableOpacity, useColorScheme
} from 'react-native';
import HomeScreen from './screens/HomeScreen';
import DiagScreen from './screens/DiagScreen';
import { ThemeContext, themes } from './theme';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState('dark');
  const [screen, setScreen] = useState('home');
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [solvedIds, setSolvedIds] = useState(new Set());

  useEffect(() => {
    loadSaved();
  }, []);

  const loadSaved = async () => {
    try {
      const theme = await AsyncStorage.getItem('theme');
      if (theme) setThemeMode(theme);
      const saved = await AsyncStorage.getItem('solvedIds');
      if (saved) setSolvedIds(new Set(JSON.parse(saved)));
    } catch (e) {}
  };

  const toggleTheme = async () => {
    const next = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(next);
    await AsyncStorage.setItem('theme', next);
  };

  const markSolved = async (id) => {
    const updated = new Set(solvedIds);
    updated.add(id);
    setSolvedIds(updated);
    await AsyncStorage.setItem('solvedIds', JSON.stringify([...updated]));
  };

  const resetProgress = async () => {
    setSolvedIds(new Set());
    await AsyncStorage.removeItem('solvedIds');
  };

  const theme = themes[themeMode];

  const openDiag = (problem) => {
    setSelectedProblem(problem);
    setScreen('diag');
  };

  const goHome = () => {
    setScreen('home');
    setSelectedProblem(null);
  };

  return (
    <ThemeContext.Provider value={{ theme, themeMode, toggleTheme }}>
      <StatusBar
        barStyle={themeMode === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.bg}
      />
      <View style={[styles.root, { backgroundColor: theme.bg }]}>
        {screen === 'home' ? (
          <HomeScreen
            onOpenDiag={openDiag}
            solvedIds={solvedIds}
            onReset={resetProgress}
          />
        ) : (
          <DiagScreen
            problem={selectedProblem}
            onBack={goHome}
            solvedIds={solvedIds}
            onMarkSolved={markSolved}
          />
        )}
      </View>
    </ThemeContext.Provider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
