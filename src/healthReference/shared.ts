/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Small shared helpers for the Health Reference panel: field length hints and the active PDF preview shape.
 * PART 2 — FOR AI / DEVELOPERS:
 *
 * Exports `fieldLengthHint` and `ActivePdfPreview` for the panel's parts.
 */

export function fieldLengthHint(value: string, max: number): string {
  const remaining = Math.max(0, max - value.length);
  const maxLabel = max.toLocaleString('en-US');
  return remaining === 0
    ? `Field is full (${maxLabel} characters max). Extra text is not added.`
    : `${remaining.toLocaleString('en-US')} character${remaining === 1 ? '' : 's'} left (${maxLabel} max).`;
}

export interface ActivePdfPreview {
  id: string;
  fileName: string;
  sizeBytes: number;
  objectUrl: string;
  blob: Blob;
}

export function defaultFormatByteSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 1024) return `${Math.max(0, Math.round(bytes || 0))} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function defaultFormatIsoDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-US');
}

export function defaultSanitizeFileName(name: string): string {
  return name.replace(/[\\/:*?"<>|]/g, '_').trim() || 'document.pdf';
}

export function defaultValidateUploadFileSize(
  name: string,
  sizeBytes: number,
  maxBytes: number,
  label: string
): { ok: true } | { ok: false; error: string } {
  if (sizeBytes > maxBytes) {
    return {
      ok: false,
      error: `${name} is too large for ${label} (max ${defaultFormatByteSize(maxBytes)}).`,
    };
  }
  return { ok: true };
}
