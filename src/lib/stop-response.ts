/** Only validates the stop endpoint acknowledgement; never implies order cancellation. */
export async function requireStopAcknowledgement(response: Response): Promise<void> {
  if (!response.ok) throw new Error(`HTTP ${response.status}：停止を確認できませんでした。`);
  const body: unknown = await response.json();
  if (!body || typeof body !== 'object' || !('ok' in body) || body.ok !== true) {
    throw new Error('停止APIから有効な確認応答がありません。');
  }
}
