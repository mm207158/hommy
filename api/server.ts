let cachedHandler: any;

export default async function handler(req: any, res: any) {
  if (!cachedHandler) {
    const mod: any = await import('../dist/hommy/server/server.mjs');
    cachedHandler = mod?.default ?? mod?.reqHandler ?? mod?.handler;
    if (typeof cachedHandler !== 'function') {
      throw new Error('SSR handler not found in compiled server bundle');
    }
  }
  return cachedHandler(req, res);
}
