// Pretends to be a server request: resolves the payload after a short delay.
const DEFAULT_LATENCY = 550;

export function mockRequest<T>(payload: T, latency: number = DEFAULT_LATENCY): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(payload), latency);
  });
}
