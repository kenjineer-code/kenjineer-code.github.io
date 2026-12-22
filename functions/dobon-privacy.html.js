// Serve the static policy without Pages redirecting the app's fixed .html URL.
export function onRequest({ request, env }) {
  const url = new URL(request.url);
  url.pathname = "/dobon-privacy";
  return env.ASSETS.fetch(new Request(url, request));
}
