/**
 * Draws one cue on a canvas. The same function makes the preview in the page and every frame of the burned video, so what
 * the visitor sees in the preview is what is burned. The letters are drawn by the browser's own text engine (`fillText`),
 * which shapes Arabic, Devanagari, Thai and CJK with the fonts already on the device.
 */
import { layoutCaption, type CaptionLayout } from './burn-layout';
import type { BurnStyle } from './burn-types';

export type Ctx2D = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

/** Bold, from the system's own fonts; the browser falls back per script for anything these do not cover. */
export function captionFont(px: number): string {
  return `600 ${px}px "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, "Noto Sans", sans-serif`;
}

const TEXT = '#ffffff';
const BOX = 'rgba(0, 0, 0, 0.68)';
const OUTLINE = 'rgba(0, 0, 0, 0.92)';

/** The layout of the cue last drawn on a canvas: every frame of one cue has the same, so it is worked out once. */
const lastLayout = new WeakMap<object, { key: string; layout: CaptionLayout }>();

export function drawCaption(ctx: Ctx2D, width: number, height: number, text: string, style: BurnStyle, locale?: string): void {
  if (!text.trim()) return;
  const key = [text, width, height, style.size, style.position, locale ?? ''].join('|');
  let layout = lastLayout.get(ctx)?.key === key ? lastLayout.get(ctx)!.layout : null;
  if (!layout) {
    layout = layoutCaption(
      text,
      width,
      height,
      style,
      (px) => {
        ctx.font = captionFont(px);
        return (s) => ctx.measureText(s).width;
      },
      locale,
    );
    lastLayout.set(ctx, { key, layout });
  }
  if (!layout.lines.length) return;
  ctx.save();
  ctx.font = captionFont(layout.fontPx);
  ctx.direction = layout.rtl ? 'rtl' : 'ltr';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(2, layout.fontPx * 0.14);
  for (const line of layout.lines) {
    if (style.box) {
      const w = line.width + 2 * layout.padX;
      ctx.fillStyle = BOX;
      ctx.fillRect(Math.round(line.cx - w / 2), Math.round(line.cy - layout.boxHeight / 2), Math.round(w), Math.ceil(layout.boxHeight));
    } else {
      ctx.strokeStyle = OUTLINE;
      ctx.strokeText(line.text, line.cx, line.cy);
    }
    ctx.fillStyle = TEXT;
    ctx.fillText(line.text, line.cx, line.cy);
  }
  ctx.restore();
}
