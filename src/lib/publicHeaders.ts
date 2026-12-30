// The platform adds these headers, so they must not be echoed back.
export function publicHeaders(headers: Headers): Record<string, string> {
  return Object.fromEntries(
    [...headers].filter(
      ([name, value]) =>
        !name.startsWith('x-vercel-') &&
        !(name === 'forwarded' && value.includes('sig='))
    )
  );
}
