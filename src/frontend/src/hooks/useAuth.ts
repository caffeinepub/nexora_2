import { useInternetIdentity } from "./useInternetIdentity";

export function useAuth() {
  const { identity, login, clear, loginStatus, isLoggingIn } =
    useInternetIdentity();

  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  return {
    isAuthenticated,
    identity,
    login,
    logout: clear,
    loginStatus,
    isLoggingIn,
  };
}
