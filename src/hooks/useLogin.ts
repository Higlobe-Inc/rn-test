import { useCallback, useState, type Dispatch, type SetStateAction } from 'react';

import { mockLoginRequest } from '../api/mockAuthApi';
import type { AuthFlowState, LoginCredentials, LoginResponse } from '../types/auth';

export function useLogin() {
  const [flowState, setFlowState] = useState<AuthFlowState>({ phase: 'idle' });
  const [lastResponse, setLastResponse] = useState<LoginResponse | null>(null);

  const login = useCallback(async (credentials: LoginCredentials) => {
    setFlowState({ phase: 'loading' });
    setLastResponse(null);

    try {
      const response = await mockLoginRequest(credentials);
      setLastResponse(response);
      handleLoginResponse(response, setFlowState);
    } catch {
      setFlowState({
        phase: 'error',
        message: 'Something went wrong. Please try again.',
      });
    }
  }, []);

  const reset = useCallback(() => {
    setFlowState({ phase: 'idle' });
    setLastResponse(null);
  }, []);

  return { flowState, lastResponse, login, reset };
}

/**
 * Routes the login API response to the appropriate app flow.
 *
 * TODO: Implement state transitions for each endpoint status.
 *       Each case should update `flowState` and navigate to the matching screen.
 */
function handleLoginResponse(
  response: LoginResponse,
  setFlowState: Dispatch<SetStateAction<AuthFlowState>>,
): void {
  switch (response.status) {
    case 'success':
      // TODO: setFlowState({ phase: 'authenticated', user, token }) and navigate to Home
      break;

    case 'requires_mfa':
      // TODO: setFlowState({ phase: 'mfa_required', mfaToken, maskedPhone }) and navigate to MfaScreen
      break;

    case 'requires_password_reset':
      // TODO: setFlowState({ phase: 'password_reset_required', resetToken, reason }) and navigate to ResetPasswordScreen
      break;

    case 'pending_email_verification':
      // TODO: setFlowState({ phase: 'email_verification_required', email }) and navigate to VerifyEmailScreen
      break;

    case 'account_locked':
      // TODO: setFlowState({ phase: 'account_locked', lockedUntil }) and navigate to AccountLockedScreen
      break;

    case 'invalid_credentials':
      // TODO: setFlowState({ phase: 'error', message: response.message })
      break;

    default: {
      const _exhaustive: never = response;
      return _exhaustive;
    }
  }

  // Temporary fallback until flow handlers above are implemented.
  setFlowState({ phase: 'idle' });
}
