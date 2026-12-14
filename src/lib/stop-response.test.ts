import { describe, expect, it } from 'vitest';
import { requireStopAcknowledgement } from './stop-response';

describe('stop endpoint acknowledgement', () => {
  it('accepts only an explicit successful acknowledgement', async () => {
    await expect(requireStopAcknowledgement(Response.json({ ok: true }))).resolves.toBeUndefined();
  });
  it.each([401, 403, 500, 503])('rejects HTTP %s even when the body says ok', async status => {
    await expect(requireStopAcknowledgement(Response.json({ ok: true }, { status }))).rejects.toThrow(`HTTP ${status}`);
  });
  it.each([{ ok: false }, {}, null, 'ok'])('rejects ambiguous payload %j', async body => {
    await expect(requireStopAcknowledgement(Response.json(body))).rejects.toThrow();
  });
  it('rejects a non-JSON success response', async () => {
    await expect(requireStopAcknowledgement(new Response('<html>login</html>'))).rejects.toThrow();
  });
});
