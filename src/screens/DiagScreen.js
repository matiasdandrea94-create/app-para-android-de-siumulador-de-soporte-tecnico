import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, SafeAreaView, Alert
} from 'react-native';
import { useTheme } from '../theme';

export default function DiagScreen({ problem, onBack, solvedIds, onMarkSolved }) {
  const { theme } = useTheme();
  const [currentStep, setCurrentStep] = useState(0);
  const [finished, setFinished] = useState(false);
  const [solved, setSolved] = useState(false);

  const totalSteps = problem.steps.length;
  const progress = Math.round((currentStep / totalSteps) * 100);

  const handleChoice = (choiceIndex) => {
    const isLast = currentStep >= totalSteps - 1;
    if (isLast) {
      const wasSolved = choiceIndex === 0;
      setSolved(wasSolved);
      setFinished(true);
      if (wasSolved) onMarkSolved(problem.id);
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const restart = () => {
    setCurrentStep(0);
    setFinished(false);
    setSolved(false);
  };

  const s = makeStyles(theme);
  const sevColor = problem.severity === 'critical'
    ? theme.accent2
    : problem.severity === 'medium'
    ? theme.yellow
    : theme.green;

  const severityLabel = problem.severity === 'critical' ? 'CRÍTICO'
    : problem.severity === 'medium' ? 'MEDIO' : 'BAJO';

  return (
    <SafeAreaView style={s.root}>
      {/* HEADER */}
      <View style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={onBack}>
          <Text style={[s.backText, { color: theme.accent }]}>← Volver</Text>
        </TouchableOpacity>
        <View style={[s.sevBadge, { backgroundColor: sevColor + '22', borderColor: sevColor + '44' }]}>
          <Text style={[s.sevText, { color: sevColor }]}>{severityLabel}</Text>
        </View>
      </View>

      {/* PROBLEM TITLE */}
      <View style={s.titleBlock}>
        <Text style={s.problemIcon}>{problem.icon}</Text>
        <View style={{ flex: 1 }}>
          <Text style={s.problemTitle}>{problem.title}</Text>
          <Text style={s.problemDesc}>{problem.desc}</Text>
        </View>
      </View>

      {/* PROGRESS BAR */}
      {!finished && (
        <View style={s.progressWrap}>
          <View style={s.progressRow}>
            <Text style={s.progressLabel}>Diagnóstico</Text>
            <Text style={s.progressPct}>{progress}%</Text>
          </View>
          <View style={s.progressBar}>
            <View style={[s.progressFill, { width: `${progress}%` }]} />
          </View>
        </View>
      )}

      <ScrollView contentContainerStyle={s.scrollContent}>
        {!finished ? (
          <>
            {/* STEP LIST */}
            <Text style={s.sectionTitle}>Pasos del diagnóstico</Text>
            {problem.steps.map((step, i) => {
              const isDone = i < currentStep;
              const isActive = i === currentStep;
              return (
                <View key={i} style={[s.stepItem, isDone && s.stepItemDone]}>
                  <View style={[s.stepNum, isDone && s.stepNumDone]}>
                    <Text style={[s.stepNumText, isDone && { color: theme.green }]}>
                      {isDone ? '✓' : i + 1}
                    </Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[s.stepTitle, !isActive && !isDone && { opacity: 0.4 }]}>
                      {step.title}
                    </Text>
                    {isActive && (
                      <>
                        <Text style={s.stepDesc}>{step.desc}</Text>
                        {step.terminal && (
                          <View style={s.terminal}>
                            <Text style={s.termText}>$ {step.terminal}</Text>
                          </View>
                        )}
                        <View style={s.actionsRow}>
                          {step.actions.map((action, ai) => (
                            <TouchableOpacity
                              key={ai}
                              style={[s.actionBtn, ai === 0 ? s.btnYes : s.btnNo]}
                              onPress={() => handleChoice(ai)}
                            >
                              <Text style={[s.actionText, { color: ai === 0 ? theme.green : theme.accent2 }]}>
                                {action}
                              </Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                      </>
                    )}
                  </View>
                </View>
              );
            })}
          </>
        ) : (
          <>
            {/* RESULT */}
            <Text style={s.sectionTitle}>Diagnóstico completado</Text>
            {problem.steps.map((step, i) => (
              <View key={i} style={[s.stepItem, s.stepItemDone]}>
                <View style={[s.stepNum, s.stepNumDone]}>
                  <Text style={[s.stepNumText, { color: theme.green }]}>✓</Text>
                </View>
                <Text style={[s.stepTitle, { opacity: 0.6 }]}>{step.title}</Text>
              </View>
            ))}

            <View style={[s.resultBox, solved ? s.resultSolved : s.resultEscalate]}>
              <Text style={[s.resultTitle, { color: solved ? theme.green : theme.accent2 }]}>
                {solved ? '✅ Problema resuelto' : '⚠️ Escalado a Nivel 2'}
              </Text>
              <Text style={s.resultDesc}>
                {solved
                  ? 'El diagnóstico fue completado exitosamente. El problema fue identificado y solucionado.'
                  : problem.solution}
              </Text>
            </View>

            <TouchableOpacity style={s.restartBtn} onPress={restart}>
              <Text style={s.restartText}>🔄 Repetir diagnóstico</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[s.restartBtn, { backgroundColor: theme.surface2, marginTop: 10 }]} onPress={onBack}>
              <Text style={[s.restartText, { color: theme.textMuted }]}>← Volver a problemas</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const makeStyles = (theme) => StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.bg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    backgroundColor: theme.surface,
  },
  backBtn: { paddingVertical: 4, paddingRight: 16 },
  backText: { fontFamily: 'monospace', fontSize: 14, fontWeight: 'bold' },
  sevBadge: {
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  sevText: { fontFamily: 'monospace', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  titleBlock: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    gap: 12,
    backgroundColor: theme.surface2,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  problemIcon: { fontSize: 28, marginTop: 2 },
  problemTitle: { fontSize: 16, fontWeight: 'bold', color: theme.text, marginBottom: 4 },
  problemDesc: { fontSize: 12, color: theme.textMuted, lineHeight: 18 },
  progressWrap: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 8 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressLabel: { fontFamily: 'monospace', fontSize: 10, color: theme.textMuted },
  progressPct: { fontFamily: 'monospace', fontSize: 10, color: theme.accent },
  progressBar: { height: 4, backgroundColor: theme.border, borderRadius: 2 },
  progressFill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.accent,
  },
  scrollContent: { padding: 16, paddingBottom: 40 },
  sectionTitle: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: theme.textMuted,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  stepItem: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  stepItemDone: {},
  stepNum: {
    width: 26, height: 26,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.surface2,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 1,
    flexShrink: 0,
  },
  stepNumDone: {
    borderColor: '#00ff8844',
    backgroundColor: 'rgba(0,255,136,0.12)',
  },
  stepNumText: { fontFamily: 'monospace', fontSize: 11, color: theme.textMuted },
  stepTitle: { fontSize: 13, fontWeight: '700', color: theme.text, marginBottom: 4 },
  stepDesc: { fontSize: 12, color: theme.textMuted, lineHeight: 18, marginBottom: 10 },
  terminal: {
    backgroundColor: '#050709',
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
  termText: { fontFamily: 'monospace', fontSize: 11, color: '#00e5ff', lineHeight: 18 },
  actionsRow: { flexDirection: 'column', gap: 8 },
  actionBtn: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
  },
  btnYes: {
    backgroundColor: 'rgba(0,255,136,0.1)',
    borderColor: 'rgba(0,255,136,0.3)',
  },
  btnNo: {
    backgroundColor: 'rgba(255,61,113,0.1)',
    borderColor: 'rgba(255,61,113,0.25)',
  },
  actionText: { fontFamily: 'monospace', fontSize: 12, fontWeight: '700' },
  resultBox: {
    borderRadius: 10,
    padding: 16,
    marginTop: 20,
    marginBottom: 8,
  },
  resultSolved: {
    backgroundColor: 'rgba(0,255,136,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(0,255,136,0.25)',
  },
  resultEscalate: {
    backgroundColor: 'rgba(255,61,113,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,61,113,0.25)',
  },
  resultTitle: { fontSize: 15, fontWeight: '800', marginBottom: 8 },
  resultDesc: { fontSize: 12, color: theme.textMuted, lineHeight: 18 },
  restartBtn: {
    backgroundColor: theme.accent,
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 16,
  },
  restartText: { color: '#000', fontFamily: 'monospace', fontSize: 13, fontWeight: '700' },
});
