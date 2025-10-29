import { initApiPassthrough } from 'langgraph-nextjs-api-passthrough';
import { getUser } from '@/lib/auth0';

export const { GET, POST, PUT, PATCH, DELETE, OPTIONS, runtime } = initApiPassthrough({
  apiUrl: process.env.LANGGRAPH_API_URL,
  baseRoute: 'chat/',
  disableWarningLog: true, // Disable auth warning
  bodyParameters: async (req, body) => {
    if (req.nextUrl.pathname.endsWith('/runs/stream') && req.method === 'POST') {
      // Still include user context from Auth0 session
      const user = await getUser();
      return {
        ...body,
        config: {
          configurable: {
            _credentials: { user }
          },
        },
      };
    }
    return body;
  },
});
