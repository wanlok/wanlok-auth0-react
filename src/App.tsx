import { useAuth0 } from '@auth0/auth0-react';

export const App = () => {
  const { isLoading, isAuthenticated, error, loginWithRedirect, logout, user } = useAuth0();

  if (isLoading) return 'Loading...';

  return user && isAuthenticated ? (
    <>
      <p>Logged in as {user.email}</p>

      <h1>User Profile</h1>

      <pre>{JSON.stringify(user, null, 2)}</pre>

      <button
        onClick={() => {
          logout({ logoutParams: { returnTo: window.location.origin } });
        }}
      >
        Logout
      </button>
    </>
  ) : (
    <>
      {error && <p>Error: {error.message}</p>}

      <button
        onClick={() => {
          loginWithRedirect();
        }}
      >
        Login
      </button>
    </>
  );
};
