const JDOODLE_URL = 'https://api.jdoodle.com/v1/execute';

interface ExecuteRequest {
  script?: string;
  language?: string;
  stdin?: string;
  versionIndex?: string;
}

function json(body: unknown, status = 200) {
  return Response.json(body, { status });
}

async function execute(request: Request, env: Env) {
  const { script, language, stdin, versionIndex } =
    await request.json<ExecuteRequest>();

  if (!script || !language) {
    return json({ error: 'Missing required parameters' }, 400);
  }

  const response = await fetch(JDOODLE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      clientId: env.JDOODLE_CLIENT_ID,
      clientSecret: env.JDOODLE_CLIENT_SECRET,
      script,
      language,
      stdin,
      versionIndex
    })
  });

  return json(await response.json(), response.status);
}

const worker: ExportedHandler<Env> = {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === '/api/execute') {
      if (request.method !== 'POST') {
        return json({ error: 'Method not allowed' }, 405);
      }

      try {
        return await execute(request, env);
      } catch (error) {
        console.error('Execute failed:', error);
        return json({ error: 'An error occurred while running the code' }, 500);
      }
    }

    return json({ error: 'Not found' }, 404);
  }
};

export default worker;
