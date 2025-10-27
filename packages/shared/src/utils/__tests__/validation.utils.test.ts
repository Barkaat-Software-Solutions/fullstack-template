import { ValidationUtils } from '../validation.utils';

describe('ValidationUtils', () => {
  describe('isValidEmail', () => {
    it('should return true for valid emails', () => {
      const validEmails = [
        'test@example.com',
        'user.name@domain.co.uk',
        'user+tag@example.org',
        'user_name@example-domain.com',
      ];

      validEmails.forEach(email => {
        expect(ValidationUtils.isValidEmail(email)).toBe(true);
      });
    });

    it('should return false for invalid emails', () => {
      const invalidEmails = [
        'invalid-email',
        '@example.com',
        'user@',
        'user..name@example.com',
        '',
        'user@example',
      ];

      invalidEmails.forEach(email => {
        expect(ValidationUtils.isValidEmail(email)).toBe(false);
      });
    });
  });

  describe('isValidPassword', () => {
    it('should return true for valid passwords', () => {
      const validPasswords = [
        'Password123!',
        'SecureP@ss1',
        'MyStr0ng!Password',
      ];

      validPasswords.forEach(password => {
        expect(ValidationUtils.isValidPassword(password)).toBe(true);
      });
    });

    it('should return false for invalid passwords', () => {
      const invalidPasswords = [
        'weak',
        'password123',
        'PASSWORD123',
        'Password',
        'Pass123',
        '12345678',
        'NoNumbers!',
        'nouppercase123!',
        'NOLOWERCASE123!',
        'NoSpecialChars123',
      ];

      invalidPasswords.forEach(password => {
        expect(ValidationUtils.isValidPassword(password)).toBe(false);
      });
    });
  });

  describe('isValidUsername', () => {
    it('should return true for valid usernames', () => {
      const validUsernames = [
        'user123',
        'test_user',
        'user-name',
        'validuser',
      ];

      validUsernames.forEach(username => {
        expect(ValidationUtils.isValidUsername(username)).toBe(true);
      });
    });

    it('should return false for invalid usernames', () => {
      const invalidUsernames = [
        'us',
        '',
        'user with spaces',
        'user@domain',
        'very-long-username-that-exceeds-limit',
      ];

      invalidUsernames.forEach(username => {
        expect(ValidationUtils.isValidUsername(username)).toBe(false);
      });
    });
  });

  describe('isValidName', () => {
    it('should return true for valid names', () => {
      const validNames = [
        'John',
        'Mary Jane',
        "O'Connor",
        'Jean-Claude',
      ];

      validNames.forEach(name => {
        expect(ValidationUtils.isValidName(name)).toBe(true);
      });
    });

    it('should return false for invalid names', () => {
      const invalidNames = [
        '',
        '   ',
        'Name123',
        'Name@Domain',
        'A'.repeat(51), // Too long
      ];

      invalidNames.forEach(name => {
        expect(ValidationUtils.isValidName(name)).toBe(false);
      });
    });
  });

  describe('getPasswordStrength', () => {
    it('should return correct strength score and feedback', () => {
      const weakPassword = 'weak';
      const result = ValidationUtils.getPasswordStrength(weakPassword);
      
      expect(result.score).toBeLessThan(5);
      expect(result.feedback.length).toBeGreaterThan(0);
    });

    it('should return high score for strong password', () => {
      const strongPassword = 'VeryStrong!Password123';
      const result = ValidationUtils.getPasswordStrength(strongPassword);
      
      expect(result.score).toBeGreaterThanOrEqual(5);
      expect(result.feedback.length).toBe(0);
    });
  });

  describe('validatePasswordMatch', () => {
    it('should return true when passwords match', () => {
      const password = 'Password123!';
      const confirm = 'Password123!';
      
      expect(ValidationUtils.validatePasswordMatch(password, confirm)).toBe(true);
    });

    it('should return false when passwords do not match', () => {
      const password = 'Password123!';
      const confirm = 'DifferentPassword123!';
      
      expect(ValidationUtils.validatePasswordMatch(password, confirm)).toBe(false);
    });
  });
});