import test from 'node:test';
import assert from 'node:assert/strict';
import { billPdfFileName, BillPdfNotReadyError } from './billPdf';

test('billPdfFileName builds the MyBillPakPak reference file name', () => {
  assert.equal(billPdfFileName('01123456789011'), 'MyBillPakPak-01123456789011.pdf');
  // Spaces / dashes in the reference are stripped, never kept.
  assert.equal(billPdfFileName('01 12345 6789011'), 'MyBillPakPak-01123456789011.pdf');
  assert.equal(billPdfFileName('01-12345-6789011'), 'MyBillPakPak-01123456789011.pdf');
});

test('the reconstructed-summary PDF generator is gone', async () => {
  const mod = (await import('./billPdf')) as Record<string, unknown>;
  assert.equal(
    'generateBillPdf' in mod,
    false,
    'generateBillPdf (the re-typeset summary) must not exist any more',
  );
  assert.equal(
    'downloadOriginalBillPdf' in mod,
    true,
    'the authentic capture must be exported',
  );
  assert.equal('billPdfFileName' in mod, true);
});

test('downloadOriginalBillPdf refuses an unready iframe instead of inventing a bill', async () => {
  const mod = await import('./billPdf');
  await assert.rejects(
    () => mod.downloadOriginalBillPdf(null, '01123456789011'),
    (err: unknown) =>
      err instanceof BillPdfNotReadyError &&
      /not loaded yet/.test(err.message),
  );
  await assert.rejects(
    () =>
      mod.downloadOriginalBillPdf(
        { contentDocument: null } as unknown as HTMLIFrameElement,
        '01123456789011',
      ),
    BillPdfNotReadyError,
  );
});
