import { Text, type TextProps, type TextStyle } from 'react-native';
import { useAppTheme } from '../theme/ThemeProvider';

type Variant = 'hero' | 'title' | 'subtitle' | 'body' | 'caption' | 'label';

const variantStyle: Record<Variant, TextStyle> = {
  hero: { fontSize: 34, lineHeight: 40 },
  title: { fontSize: 24, lineHeight: 30 },
  subtitle: { fontSize: 16, lineHeight: 22 },
  body: { fontSize: 15, lineHeight: 22 },
  caption: { fontSize: 13, lineHeight: 18 },
  label: { fontSize: 11, lineHeight: 14, letterSpacing: 1.4, textTransform: 'uppercase' },
};

type Props = TextProps & {
  variant?: Variant;
  muted?: boolean;
  serif?: boolean;
};

export function ThemedText({ variant = 'body', muted, serif, style, ...rest }: Props) {
  const { colors, fonts } = useAppTheme();
  const fontFamily = serif || variant === 'hero' || variant === 'title' ? fonts.serif : fonts.sans;

  return (
    <Text
      {...rest}
      style={[
        variantStyle[variant],
        { color: muted ? colors.muted : colors.text, fontFamily },
        style,
      ]}
    />
  );
}
