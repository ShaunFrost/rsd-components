import { html, css } from 'react-strict-dom';
import { colors, spacing, radius } from '../../tokens.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps {
  label: string;
  variant?: ButtonVariant;
  disabled?: boolean;
  onPress?: () => void;
  testId?: string;
}

const styles = css.create({
  base: {
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    paddingLeft: spacing.lg,
    paddingRight: spacing.lg,
    borderRadius: radius.base,
    borderWidth: 0,
    fontSize: 14,
    fontWeight: '600',
  },
  primary: {
    backgroundColor: {
      default: colors.primary,
      ':hover': '#1d4ed8',
      ':active': '#1e40af',
    },
    color: colors.primaryText,
  },
  secondary: {
    backgroundColor: {
      default: colors.surface,
      ':hover': '#e2e8f0',
    },
    color: colors.primary,
  },
  ghost: {
    backgroundColor: {
      default: 'transparent',
      ':hover': colors.surface,
    },
    color: colors.primary,
  },
  disabled: {
    opacity: 0.5,
  },
});

export function Button({
  label,
  variant = 'primary',
  disabled = false,
  onPress,
  testId,
}: ButtonProps) {
  return (
    <html.button
      style={[styles.base, styles[variant], disabled && styles.disabled]}
      disabled={disabled}
      onClick={onPress}
      data-testid={testId}
    >
      {label}
    </html.button>
  );
}