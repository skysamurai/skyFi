import { ValidationResult } from './Types';

const VALID_CHARS_REGEX = /^[a-zA-Zа-яА-ЯёЁ0-9\-_ ]+$/;

export function validateName(input: string): ValidationResult {
  const trimmed = input.trim();

  if (trimmed.length === 0) {
    return { valid: false, reason: 'empty' };
  }

  if (trimmed.length < 2) {
    return { valid: false, reason: 'too_short' };
  }

  if (trimmed.length > 20) {
    return { valid: false, reason: 'too_long' };
  }

  if (!VALID_CHARS_REGEX.test(trimmed)) {
    return { valid: false, reason: 'invalid_chars' };
  }

  return { valid: true };
}
