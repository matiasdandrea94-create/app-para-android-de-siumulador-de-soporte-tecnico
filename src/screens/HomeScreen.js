import React, { useState, useMemo } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  TextInput, StyleSheet, ScrollView, Alert, SafeAreaView
} from 'react-native';
import { useTheme } from '../theme';
import { problems } from '../data/problems';
import ProblemCard from '../components/ProblemCard';

const CATEGORIES = [
  { id: 'all', label: 'Todos', icon: '📋' },
  { id: 'red', label: 'Red', icon: '🌐' },
  { id: 'hardware', label: 'Hardware', icon: '🖥️' },
  { id: 'software', label: 'Software', icon: '💻' },
  { id: 'seguridad', label: 'Seguridad', icon: '🔒' },
  { id: 'rendimiento', label: 'Rendimiento', icon: '⚡' },
];

export default function HomeScreen({ onOpenDiag, solvedIds, onReset }) {
  const { theme, themeMode, toggleTheme } = useTheme();
  const [search, setSearch] = useState('');
  const [activeCat, setActiveCat] = useState('all');

  const filtered = useMemo(() => {
    let list = problems;
    if (activeCat !== 'all') list = list.filter(p => p.cat === activeCat);
    if (search.trim().length >= 2) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    return list;
  }, [activeCat, search]);

  const stats = useMemo(() => ({
    total: problems.length,
    solved: solvedIds.size,
    critical: problems.filter(p => p.severity === 'critical').length,
  }), [solvedIds]);

  const handleReset = () => {
    Alert.alert(
      'Reiniciar progreso',
      '¿Estás seguro? Se borrarán todos los progresos.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Reiniciar', style: 'destructive', onPress: onReset },
      ]
    );
  };

  const s = makeStyles(theme);

  return (
    <SafeAreaView style={[s.root]}>
      {/* HEADER */}
      <View style={s.header}>
        <View style={s.logoRow}>
          <View style={s.logoHex}>
            <Text style={{ fontSize: 12 }}>⚡</Text>
          </View>
          <View>
            <Text style={s.logoText}>TECH<Text style={s.logoMuted}>DIAG</Text></Text>
            <Text style={s.logoSub}>v2.6 · Sistema de Diagnóstico</Text>
          </View>
        </View>
        <View style={s.headerActions}>
          <TouchableOpacity style={s.iconBtn} onPress={handleReset}>
            <Text style={{ fontSize: 16 }}>↺</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.iconBtn} onPress={toggleTheme}>
            <Text style={{ fontSize: 16 }}>{themeMode === 'dark' ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* STATS */}
      <View style={s.statsRow}>
        <View style={s.statCard}>
          <Text style={[s.statNum, { color: theme.accent }]}>{stats.total}</Text>
          <Text style={s.statLabel}>PROBLEMAS</Text>
        </View>
        <View style={s.statCard}>
          <Text style={[s.statNum, { color: theme.accent2 }]}>{stats.critical}</Text>
          <Text style={s.statLabel}>CRÍTICOS</Text>
        </View>
        <View style={s.statCard}>
          <Text style={[s.statNum, { color: theme.green }]}>{stats.solved}</Text>
          <Text style={s.statLabel}>RESUELTOS</Text>
        </View>
      </View>

      {/* SEARCH */}
      <View style={s.searchWrap}>
        <Text style={s.searchIcon}>🔍</Text>
        <TextInput
          style={s.searchInput}
          placeholder="Buscar problema (mín. 2 caracteres)..."
          placeholderTextColor={theme.textMuted}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')} style={s.clearBtn}>
            <Text style={{ color: theme.textMuted, fontSize: 16 }}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* CATEGORY FILTER */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={s.catScroll}
        contentContainerStyle={s.catContent}
      >
        {CATEGORIES.map(cat => {
          const count = cat.id === 'all'
            ? problems.length
            : problems.filter(p => p.cat === cat.id).length;
          const active = activeCat === cat.id;
          return (
            <TouchableOpacity
              key={cat.id}
              style={[s.catBtn, active && s.catBtnActive]}
              onPress={() => setActiveCat(cat.id)}
            >
              <Text style={{ fontSize: 14 }}>{cat.icon}</Text>
              <Text style={[s.catLabel, active && s.catLabelActive]}>
                {cat.label}
              </Text>
              <View style={[s.catCount, active && s.catCountActive]}>
                <Text style={[s.catCountText, active && s.catCountTextActive]}>
                  {count}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* PROBLEM GRID */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        numColumns={1}
        contentContainerStyle={s.listContent}
        renderItem={({ item }) => (
          <ProblemCard
            problem={item}
            solved={solvedIds.has(item.id)}
            onPress={() => onOpenDiag(item)}
          />
        )}
        ListEmptyComponent={
          <View style={s.emptyWrap}>
            <Text style={s.emptyIcon}>🔎</Text>
            <Text style={s.emptyText}>No se encontraron problemas.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const makeStyles = (theme) => StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.bg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    backgroundColor: theme.surface,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoHex: {
    width: 34, height: 34,
    backgroundColor: theme.accent,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontFamily: 'monospace',
    fontSize: 15,
    fontWeight: 'bold',
    color: theme.accent,
    letterSpacing: 2,
  },
  logoMuted: { color: theme.textMuted },
  logoSub: { fontSize: 10, color: theme.textMuted, marginTop: 1 },
  headerActions: { flexDirection: 'row', gap: 8 },
  iconBtn: {
    width: 38, height: 38,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.surface2,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  statNum: { fontFamily: 'monospace', fontSize: 22, fontWeight: 'bold' },
  statLabel: {
    fontSize: 9,
    color: theme.textMuted,
    letterSpacing: 1,
    marginTop: 2,
    fontFamily: 'monospace',
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 10,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  searchIcon: { fontSize: 14, marginRight: 8 },
  searchInput: {
    flex: 1,
    color: theme.text,
    paddingVertical: 11,
    fontFamily: 'monospace',
    fontSize: 13,
  },
  clearBtn: { padding: 4 },
  catScroll: { maxHeight: 48, marginBottom: 4 },
  catContent: { paddingHorizontal: 14, gap: 8, alignItems: 'center' },
  catBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.surface,
  },
  catBtnActive: {
    borderColor: '#00e5ff',
    backgroundColor: 'rgba(0,229,255,0.08)',
  },
  catLabel: { fontSize: 12, color: theme.textMuted, fontWeight: '600' },
  catLabelActive: { color: '#00e5ff' },
  catCount: {
    backgroundColor: theme.surface2,
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  catCountActive: { backgroundColor: 'rgba(0,229,255,0.15)' },
  catCountText: { fontSize: 10, color: theme.textMuted, fontFamily: 'monospace' },
  catCountTextActive: { color: '#00e5ff' },
  listContent: { paddingHorizontal: 14, paddingBottom: 20, paddingTop: 8 },
  emptyWrap: { alignItems: 'center', paddingTop: 60 },
  emptyIcon: { fontSize: 36, opacity: 0.4, marginBottom: 10 },
  emptyText: { color: theme.textMuted, fontSize: 14 },
});
