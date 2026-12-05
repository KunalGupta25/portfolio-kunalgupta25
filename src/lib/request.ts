// Bound streamed requests too, including requests without a Content-Length header.
export async function readJSON(request: Request, limit: number) {
  if (!request.headers.get('content-type')?.startsWith('application/json'))
    throw new Error('Expected JSON')
  const reader = request.body?.getReader()
  if (!reader) throw new Error('Empty request')
  const chunks: Uint8Array[] = []
  let length = 0
  while (true) {
    const { value, done } = await reader.read()
    if (done) break
    length += value.length
    if (length > limit) {
      await reader.cancel()
      throw new Error('Request too large')
    }
    chunks.push(value)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown
}
