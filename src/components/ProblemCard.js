import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../theme';

export default function ProblemCard({ problem, solved, onPress }) {
  const { theme } = useTheme();
  const s = makeStyles(theme);

  const sevColor = problem.severity === 'critical'
    ? theme.accent2
    : problem.severity === 'medium'
    ? theme.yellow
    : theme.green;

  const borderColor = problem.severity === 'critical'
    ? 'rgba(255,61,113,0.3)'
    : problem.severity === 'medium'
    ? 'rgba(255,214,0,0.2)'
    : theme.border;

  const sevLabel = problem.severity === 'critical' ? 'CRÍTICO'
    : problem.severity === 'medium' ? 'MEDIO' : 'BAJO';

  return (
    <TouchableOpacity
      style={[s.card, { borderColor }]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={s.cardTop}>
        <Text style={{ fontSize: 22 }}>{problem.icon}</Text>
        <View style={[s.badge, { backgroundColor: sevColor + '22', borderColor: sevColor + '44' }]}>
          <Text style={[s.badgeText, { color: sevColor }]}>{sevLabel}</Text>
        </View>
      </View>
      <Text style={s.title}>
        {problem.title}
        {solved ? ' ✅' : ''}
      </Text>
      <Text style={s.desc} numberOfLines={2}>{problem.desc}</Text>
      <View style={s.tagsRow}>
        {problem.tags.slice(0, 3).map(tag => (
          <View key={tag} style={s.tag}>
            <Text style={s.tagText}>{tag}</Text>
          </View>
        ))}
      </View>
      <View style={s.meta}>
        <Text style={s.metaText}>⏱ {problem.time}</Text>
        <Text style={s.metaDot}>·</Text>
        <Text style={s.metaText}>{problem.steps.length} pasos</Text>
        <Text style={s.metaDot}>·</Text>
        <Text style={[s.metaText, { color: theme.accent, textTransform: 'capitalize' }]}>
          {problem.cat}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const makeStyles = (theme) => StyleSheet.create({
  card: {
    backgroundColor: theme.cardBg,
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  badgeText: {
    fontFamily: 'monospace',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.text,
    marginBottom: 4,
  },
  desc: {
    fontSize: 12,
    color: theme.textMuted,
    lineHeight: 18,
    marginBottom: 10,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },
  tag: {
    backgroundColor: theme.surface2,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 4,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  tagText: { fontSize: 10, color: theme.textMuted, fontFamily: 'monospace' },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  metaText: { fontFamily: 'monospace', fontSize: 10, color: theme.textMuted },
  metaDot: { color: theme.border, fontSize: 10 },
});
