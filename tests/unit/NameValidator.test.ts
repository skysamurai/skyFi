import { validateName } from '@scripts/utils/NameValidator';

describe('validateName', () => {
  it('returns empty error for empty string', () => {
    expect(validateName('')).toEqual({ valid: false, reason: 'empty' });
  });

  it('trims and returns empty for single space', () => {
    expect(validateName(' ')).toEqual({ valid: false, reason: 'empty' });
  });

  it('trims and returns empty for all spaces', () => {
    expect(validateName('   ')).toEqual({ valid: false, reason: 'empty' });
  });

  it('returns too_short for 1 char', () => {
    expect(validateName('A')).toEqual({ valid: false, reason: 'too_short' });
  });

  it('accepts 2 chars (lower boundary)', () => {
    expect(validateName('Ab')).toEqual({ valid: true });
  });

  it('accepts 20 chars (upper boundary)', () => {
    expect(validateName('A'.repeat(20))).toEqual({ valid: true });
  });

  it('returns too_long for 21 chars', () => {
    expect(validateName('A'.repeat(21))).toEqual({ valid: false, reason: 'too_long' });
  });

  it('accepts cyrillic letters', () => {
    expect(validateName('Алексей')).toEqual({ valid: true });
  });

  it('accepts digits, hyphen, underscore, internal space', () => {
    expect(validateName('a1-b_c d')).toEqual({ valid: true });
  });

  it('rejects emoji', () => {
    expect(validateName('Pilot 🚀')).toEqual({ valid: false, reason: 'invalid_chars' });
  });

  it('rejects special chars', () => {
    expect(validateName('!@#')).toEqual({ valid: false, reason: 'invalid_chars' });
  });

  it('trims before length check: "  ab  " is valid', () => {
    expect(validateName('  ab  ')).toEqual({ valid: true });
  });

  it('accepts mixed valid input: "Иван-5 X"', () => {
    expect(validateName('Иван-5 X')).toEqual({ valid: true });
  });
});
