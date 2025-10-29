// This file is kept as a placeholder since it might be referenced elsewhere
// but we're not using LangGraph auth for local development

// Simple pass-through auth handler that always returns authenticated
export const authHandler = {
  authenticate: async () => {
    return {
      authenticated: true,
      identity: "local-dev",
      email: "dev@local",
      permissions: [],
      auth_type: "auth0"
    };
  }
};