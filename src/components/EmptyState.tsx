import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../theme/ThemeProvider';
import { PrimaryButton } from './PrimaryButton';
import { ThemedText } from './ThemedText';

type Props = {
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
};

export function EmptyState({ title, body, actionLabel, onAction, icon = 'sparkles-outline' }: Props) {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.wrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Ionicons name={icon} size={28} color={colors.gold} />
      <ThemedText variant="title" serif style={styles.title}>
        {title}
      </ThemedText>
      <ThemedText muted style={styles.body}>
        {body}
      </ThemedText>
      {actionLabel && onAction ? <PrimaryButton label={actionLabel} onPress={onAction} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 28,
    alignItems: 'center',
    gap: 10,
  },
  title: { textAlign: 'center' },
  body: { textAlign: 'center', marginBottom: 8 },
});
