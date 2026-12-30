// Only the headers the demos are about. Anything else a request carries stays on the server.
const SHOWN = new Set([
  'accept-language',
  'cache-control',
  'host',
  'user-agent',
  'x-ab-group',
  'x-bot-detected',
  'x-content-type-options',
  'x-forwarded-for',
  'x-forwarded-host',
  'x-forwarded-port',
  'x-forwarded-proto',
  'x-frame-options',
  'x-matched',
  'x-request-id',
  'x-robots-tag',
  'x-skip-telemetry',
  'x-test-header',
]);

export function publicHeaders(headers: Headers): Record<string, string> {
  return Object.fromEntries(
    [...headers].filter(
      ([name]) => SHOWN.has(name) || name.startsWith('x-custom-')
    )
  );
}
