import { Pressable, StyleSheet } from 'react-native';
import { useAppTheme } from '../theme/ThemeProvider';
import { ThemedText } from './ThemedText';

type Props = {
  label: string;
  onPress: () => void;
  tone?: 'solid' | 'ghost' | 'onDark';
};

export function PrimaryButton({ label, onPress, tone = 'solid' }: Props) {
  const { colors, fonts } = useAppTheme();
  const palette = {
    solid: { backgroundColor: colors.charcoal, borderColor: colors.charcoal, color: colors.inverse },
    ghost: { backgroundColor: 'transparent', borderColor: colors.charcoal, color: colors.charcoal },
    onDark: { backgroundColor: 'transparent', borderColor: colors.ivory, color: colors.ivory },
  }[tone];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: palette.backgroundColor,
          borderColor: palette.borderColor,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <ThemedText style={[styles.label, { color: palette.color, fontFamily: fonts.sansMedium }]}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 999,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderWidth: 1,
    alignItems: 'center',
  },
  label: { fontSize: 14, letterSpacing: 0.3 },
});
