import { test, expect } from '@playwright/test';
import { replay } from '../../src/game/engine';
import { encodeSave, KEY } from '../../src/game/storage';

const state = replay([
  { sceneId: 'first-reply', choiceId: 'first-reply-1' }, { sceneId: 'c2-open', choiceId: 'c2-open-1' },
  { sceneId: 'c2-call', choiceId: 'c2-call-1' }, { sceneId: 'c3-choice', choiceId: 'c3-choice-2' },
  { sceneId: 'c4-choice', choiceId: 'c4-choice-1' }, { sceneId: 'c5-choice', choiceId: 'c5-choice-3' },
], 'c5-friends', 0);

test('actual scene music stops on exit and honors the decoded cache budget on re-entry', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
  // Isolate the scene track from the separate title score and its cache use.
  await page.route('**/audio/bgm/netlove-offline.ogg', async route => {
    await route.fulfill({ status: 404 });
  });
  await page.addInitScript(({ key, save }) => {
    localStorage.setItem(`${key}:save:auto`, save);
    localStorage.setItem(`${key}:settings`, JSON.stringify({ textSpeed: 0, music: true, volume: .1, ambience: false, soundEffects: false, voiceEnabled: false }));
    const counts = { starts: 0, stops: 0, decodes: 0, pcmBytes: 0 };
    const sceneBytes = new WeakSet<ArrayBuffer>();
    const sceneBuffers = new WeakSet<AudioBuffer>();
    (window as unknown as { __sceneAudio: typeof counts }).__sceneAudio = counts;
    const fetchAudio = window.fetch.bind(window);
    window.fetch = async (input, init) => {
      const response = await fetchAudio(input, init);
      const url = new URL(input instanceof Request ? input.url : input, location.href);
      if (url.pathname.endsWith('/audio/bgm/four-bowls.ogg')) {
        const read = response.arrayBuffer.bind(response);
        response.arrayBuffer = async () => {
          const bytes = await read();
          sceneBytes.add(bytes);
          return bytes;
        };
      }
      return response;
    };
    const start = AudioBufferSourceNode.prototype.start, stop = AudioBufferSourceNode.prototype.stop;
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.loop && this.buffer && sceneBuffers.has(this.buffer)) counts.starts++;
      return start.apply(this, args);
    };
    AudioBufferSourceNode.prototype.stop = function (...args) {
      if (this.loop && this.buffer && sceneBuffers.has(this.buffer)) counts.stops++;
      return stop.apply(this, args);
    };
    const decode = AudioContext.prototype.decodeAudioData;
    AudioContext.prototype.decodeAudioData = function (bytes) {
      return decode.call(this, bytes).then(buffer => {
        if (sceneBytes.has(bytes)) {
          sceneBuffers.add(buffer);
          counts.decodes++;
          counts.pcmBytes = buffer.length * buffer.numberOfChannels * Float32Array.BYTES_PER_ELEMENT;
        }
        return buffer;
      });
    };
  }, { key: KEY, save: JSON.stringify(encodeSave(state)) });
  await page.goto('/');
  await page.getByRole('button', { name: '继续上次的故事', exact: true }).click();
  const counts = () => page.evaluate(() => (window as unknown as { __sceneAudio: { starts: number; stops: number; decodes: number; pcmBytes: number } }).__sceneAudio);
  await expect.poll(async () => (await counts()).starts).toBe(1);
  const first = await counts();
  expect(first.decodes).toBe(1);
  expect(first.pcmBytes).toBeGreaterThan(0);
  await page.getByRole('button', { name: '返回标题', exact: true }).click();
  await expect.poll(async () => (await counts()).stops).toBe(1);
  await page.getByRole('button', { name: '继续上次的故事', exact: true }).click();
  await expect.poll(async () => (await counts()).starts).toBe(2);
  expect((await counts()).decodes, `scene decoded to ${first.pcmBytes} bytes`).toBe(first.pcmBytes <= 32 * 1024 * 1024 ? 1 : 2);
  expect(errors).toEqual([]);
});
