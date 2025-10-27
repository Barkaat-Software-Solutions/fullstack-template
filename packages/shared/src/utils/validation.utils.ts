import { VALIDATION_CONFIG } from '../constants/app.constants';

export class ValidationUtils {
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= VALIDATION_CONFIG.EMAIL_MAX_LENGTH;
  }

  static isValidPassword(password: string): boolean {
    const { PASSWORD_MIN_LENGTH, PASSWORD_MAX_LENGTH } = VALIDATION_CONFIG;
    
    if (password.length < PASSWORD_MIN_LENGTH || password.length > PASSWORD_MAX_LENGTH) {
      return false;
    }

    // Check for at least one uppercase letter, one lowercase letter, one number, and one special character
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[@$!%*?&]/.test(password);

    return hasUppercase && hasLowercase && hasNumber && hasSpecialChar;
  }

  static isValidUsername(username: string): boolean {
    const { USERNAME_MIN_LENGTH, USERNAME_MAX_LENGTH } = VALIDATION_CONFIG;
    const usernameRegex = /^[a-zA-Z0-9_-]+$/;
    
    return (
      username.length >= USERNAME_MIN_LENGTH &&
      username.length <= USERNAME_MAX_LENGTH &&
      usernameRegex.test(username)
    );
  }

  static isValidName(name: string): boolean {
    const nameRegex = /^[a-zA-Z\s'-]+$/;
    return (
      name.trim().length > 0 &&
      name.length <= VALIDATION_CONFIG.NAME_MAX_LENGTH &&
      nameRegex.test(name)
    );
  }

  static isValidPhoneNumber(phone: string): boolean {
    const phoneRegex = /^[+]?[\d\s\-()]+$/;
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    return phoneRegex.test(phone) && cleanPhone.length >= 10 && cleanPhone.length <= 15;
  }

  static isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  static isValidPostalCode(postalCode: string, country = 'US'): boolean {
    const patterns = {
      US: /^\d{5}(-\d{4})?$/,
      CA: /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/,
      UK: /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s?\d[A-Za-z]{2}$/,
      DE: /^\d{5}$/,
      FR: /^\d{5}$/
    };

    const pattern = patterns[country as keyof typeof patterns];
    return pattern ? pattern.test(postalCode) : /^[\w\s-]{3,10}$/.test(postalCode);
  }

  static sanitizeString(input: string): string {
    return input.trim().replace(/[<>]/g, '');
  }

  static validatePasswordMatch(password: string, confirmPassword: string): boolean {
    return password === confirmPassword;
  }

  static getPasswordStrength(password: string): {
    score: number;
    feedback: string[];
  } {
    const feedback: string[] = [];
    let score = 0;

    if (password.length >= 8) score += 1;
    else feedback.push('Password should be at least 8 characters long');

    if (/[a-z]/.test(password)) score += 1;
    else feedback.push('Add lowercase letters');

    if (/[A-Z]/.test(password)) score += 1;
    else feedback.push('Add uppercase letters');

    if (/\d/.test(password)) score += 1;
    else feedback.push('Add numbers');

    if (/[@$!%*?&]/.test(password)) score += 1;
    else feedback.push('Add special characters (@$!%*?&)');

    if (password.length >= 12) score += 1;

    return { score, feedback };
  }

  static isValidFileType(file: File, allowedTypes: string[]): boolean {
    return allowedTypes.includes(file.type);
  }

  static isValidFileSize(file: File, maxSize: number): boolean {
    return file.size <= maxSize;
  }

  static formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}