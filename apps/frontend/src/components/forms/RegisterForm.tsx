import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  Button,
  TextField,
  FormControlLabel,
  Checkbox,
  Alert,
  CircularProgress,
  Typography,
  Grid,
  FormHelperText,
} from '@mui/material';
import { registerSchema, type RegisterInput } from '../../schemas/validation';

interface RegisterFormProps {
  onSuccess?: () => void;
  onLoginClick?: () => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({
  onSuccess,
  onLoginClick,
}) => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [apiError, setApiError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isValid, touchedFields },
    watch,
    setError,
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    mode: 'onBlur', // Validate on blur for registration forms
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  // Watch password for strength indicator
  const password = watch('password');

  // Password strength calculator
  const getPasswordStrength = (password: string): { strength: number; label: string; color: string } => {
    if (!password) return { strength: 0, label: 'Enter password', color: 'grey' };
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    const strengthMap = [
      { strength: 0, label: 'Very Weak', color: 'error' },
      { strength: 1, label: 'Weak', color: 'error' },
      { strength: 2, label: 'Fair', color: 'warning' },
      { strength: 3, label: 'Good', color: 'info' },
      { strength: 4, label: 'Strong', color: 'success' },
      { strength: 5, label: 'Very Strong', color: 'success' },
    ];

    return strengthMap[strength] || strengthMap[0];
  };

  const passwordStrength = getPasswordStrength(password);

  const onSubmit = async (data: RegisterInput) => {
    setIsLoading(true);
    setApiError(null);

    try {
      // Check if email already exists (example of async validation)
      const emailCheckResponse = await fetch(`/api/auth/check-email?email=${data.email}`);
      const emailCheck = await emailCheckResponse.json();
      
      if (emailCheck.exists) {
        setError('email', {
          type: 'manual',
          message: 'This email is already registered',
        });
        setIsLoading(false);
        return;
      }

      // Register user
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          password: data.password,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Registration failed');
      }

      const result = await response.json();
      onSuccess?.();
    } catch (error) {
      setApiError(error instanceof Error ? error.message : 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Typography variant="h4" component="h1" gutterBottom>
        Create Account
      </Typography>

      {apiError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {apiError}
        </Alert>
      )}

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            {...register('firstName')}
            required
            fullWidth
            id="firstName"
            label="First Name"
            autoComplete="given-name"
            error={!!errors.firstName}
            helperText={errors.firstName?.message}
            disabled={isLoading}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            {...register('lastName')}
            required
            fullWidth
            id="lastName"
            label="Last Name"
            autoComplete="family-name"
            error={!!errors.lastName}
            helperText={errors.lastName?.message}
            disabled={isLoading}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            {...register('email')}
            required
            fullWidth
            id="email"
            label="Email Address"
            autoComplete="email"
            error={!!errors.email}
            helperText={errors.email?.message}
            disabled={isLoading}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            {...register('password')}
            required
            fullWidth
            label="Password"
            type="password"
            id="password"
            autoComplete="new-password"
            error={!!errors.password}
            helperText={errors.password?.message}
            disabled={isLoading}
          />
          {touchedFields.password && password && (
            <Box sx={{ mt: 1 }}>
              <Typography variant="caption" color={passwordStrength.color as any}>
                Password Strength: {passwordStrength.label}
              </Typography>
              <Box
                sx={{
                  height: 4,
                  bgcolor: 'grey.300',
                  borderRadius: 2,
                  mt: 0.5,
                }}
              >
                <Box
                  sx={{
                    height: '100%',
                    width: `${(passwordStrength.strength / 5) * 100}%`,
                    bgcolor: passwordStrength.color === 'error' ? 'error.main' :
                            passwordStrength.color === 'warning' ? 'warning.main' :
                            passwordStrength.color === 'info' ? 'info.main' :
                            'success.main',
                    borderRadius: 2,
                    transition: 'width 0.3s ease',
                  }}
                />
              </Box>
            </Box>
          )}
        </Grid>
        <Grid item xs={12}>
          <TextField
            {...register('confirmPassword')}
            required
            fullWidth
            label="Confirm Password"
            type="password"
            id="confirmPassword"
            autoComplete="new-password"
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
            disabled={isLoading}
          />
        </Grid>
        <Grid item xs={12}>
          <Controller
            name="acceptTerms"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    {...field}
                    checked={field.value}
                    color="primary"
                    disabled={isLoading}
                  />
                }
                label="I accept the terms and conditions"
              />
            )}
          />
          {errors.acceptTerms && (
            <FormHelperText error>{errors.acceptTerms.message}</FormHelperText>
          )}
        </Grid>
      </Grid>

      <Button
        type="submit"
        fullWidth
        variant="contained"
        sx={{ mt: 3, mb: 2 }}
        disabled={!isValid || isLoading}
      >
        {isLoading ? <CircularProgress size={24} /> : 'Sign Up'}
      </Button>

      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="body2">
          Already have an account?{' '}
          <Button
            variant="text"
            onClick={onLoginClick}
            disabled={isLoading}
          >
            Sign In
          </Button>
        </Typography>
      </Box>
    </Box>
  );
};