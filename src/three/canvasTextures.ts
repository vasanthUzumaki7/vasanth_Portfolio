import { CanvasTexture, SRGBColorSpace } from "three";
import { experience, type Skill } from "../data/portfolio";

function makeCanvas(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return { canvas, ctx, texture };
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/* ---------- Skill badge (sprite) ---------- */
export function skillBadge(skill: Skill, shadow: boolean) {
  const { ctx, texture } = makeCanvas(256, 256);
  const c = 128;
  const glow = shadow ? "#8b5cf6" : skill.color;
  const grad = ctx.createRadialGradient(c, c, 40, c, c, 126);
  grad.addColorStop(0, glow + "55");
  grad.addColorStop(1, glow + "00");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.beginPath();
  ctx.arc(c, c, 84, 0, Math.PI * 2);
  ctx.fillStyle = shadow ? "#0d0820" : "#0f1225";
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.strokeStyle = shadow ? "#a78bfa" : skill.color;
  ctx.stroke();

  // level arc
  ctx.beginPath();
  ctx.arc(c, c, 100, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * skill.level) / 100);
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.strokeStyle = shadow ? "#38bdf8" : "#ffffffcc";
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const size = skill.short.length > 5 ? 34 : skill.short.length > 3 ? 42 : 54;
  ctx.font = `800 ${size}px Montserrat, sans-serif`;
  ctx.fillText(skill.short, c, c - 8);
  ctx.font = `600 24px Montserrat, sans-serif`;
  ctx.fillStyle = shadow ? "#c4b5fd" : "#cbd5e1";
  ctx.fillText(`${skill.level}%`, c, c + 34);
  texture.needsUpdate = true;
  return texture;
}

/* ---------- Experience board ---------- */
export function experienceBoard(shadow: boolean) {
  const W = 1024;
  const H = 620;
  const { ctx, texture } = makeCanvas(W, H);
  const a = shadow ? "#8b5cf6" : "#6366f1";
  const b = shadow ? "#38bdf8" : "#ec4899";
  ctx.fillStyle = shadow ? "#08051a" : "#0d1024";
  ctx.fillRect(0, 0, W, H);
  // grid
  ctx.strokeStyle = "#ffffff0d";
  ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y < H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 44px Montserrat, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("MY JOURNEY", 48, 78);
  ctx.font = "500 22px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#94a3b8";
  ctx.fillText("machines → code", 52, 112);

  // timeline line
  const y0 = 330;
  const lg = ctx.createLinearGradient(60, 0, W - 60, 0);
  lg.addColorStop(0, b);
  lg.addColorStop(1, a);
  ctx.strokeStyle = lg;
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(60, y0); ctx.lineTo(W - 60, y0); ctx.stroke();

  const items = [...experience].reverse(); // oldest → newest, left → right
  const step = (W - 120) / items.length;
  items.forEach((item, i) => {
    const cx = 60 + step * i + step / 2;
    ctx.beginPath();
    ctx.arc(cx, y0, 14, 0, Math.PI * 2);
    ctx.fillStyle = i === items.length - 1 ? b : a;
    ctx.shadowColor = ctx.fillStyle as string;
    ctx.shadowBlur = 20;
    ctx.fill();
    ctx.shadowBlur = 0;

    const up = i % 2 === 0;
    const cardW = step - 18;
    const cardH = 140;
    const cardX = cx - cardW / 2;
    const cardY = up ? y0 - 40 - cardH : y0 + 40;
    roundRect(ctx, cardX, cardY, cardW, cardH, 14);
    ctx.fillStyle = "#ffffff0f";
    ctx.fill();
    ctx.strokeStyle = "#ffffff26";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = b;
    ctx.font = "700 18px 'JetBrains Mono', monospace";
    ctx.fillText(item.period.split("–")[0].trim(), cardX + 16, cardY + 34);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 21px Montserrat, sans-serif";
    wrap(ctx, item.role, cardX + 16, cardY + 66, cardW - 28, 25, 2);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "500 16px Montserrat, sans-serif";
    ctx.fillText(clip(ctx, item.company, cardW - 28), cardX + 16, cardY + cardH - 16);
  });
  texture.needsUpdate = true;
  return texture;
}

function clip(ctx: CanvasRenderingContext2D, text: string, max: number) {
  if (ctx.measureText(text).width <= max) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(t + "…").width > max) t = t.slice(0, -1);
  return t + "…";
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number, lines: number) {
  const words = text.split(" ");
  let line = "";
  let n = 0;
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > max && line) {
      ctx.fillText(line, x, y + n * lh);
      line = w;
      n++;
      if (n >= lines) return;
    } else line = test;
  }
  ctx.fillText(line, x, y + n * lh);
}

/* ---------- Monitor screen (animated) ---------- */
type Token = [string, string];
const C = { kw: "#c084fc", key: "#7dd3fc", str: "#fbbf24", pun: "#cbd5e1", com: "#64748b", bool: "#f472b6" };

const normalCode: Token[][] = [
  [["const ", C.kw], ["vasanth", C.key], [" = {", C.pun]],
  [["  role: ", C.pun], ['"Frontend Developer"', C.str], [",", C.pun]],
  [["  location: ", C.pun], ['"Namakkal, TN"', C.str], [",", C.pun]],
  [["  stack: [", C.pun], ['"React"', C.str], [", ", C.pun], ['"JS"', C.str], [", ", C.pun], ['"Node"', C.str], ["],", C.pun]],
  [["  experience: ", C.pun], ['"2+ years"', C.str], [",", C.pun]],
  [["  pastLife: ", C.pun], ['"CNC Programmer"', C.str], [",", C.pun]],
  [["  available: ", C.pun], ["true", C.bool], [",", C.pun]],
  [["};", C.pun]],
  [["", C.pun]],
  [["// scroll down to explore the room ↓", C.com]],
];

const shadowCode: Token[][] = [
  [["[ SYSTEM ]", "#38bdf8"]],
  [["", C.pun]],
  [["Hidden mode unlocked:", "#e2e8f0"]],
  [["  ▸ SHADOW MONARCH", "#a78bfa"]],
  [["", C.pun]],
  [["Level      : ", "#94a3b8"], ["MAX", "#38bdf8"]],
  [["Class      : ", "#94a3b8"], ["Frontend Developer", "#e2e8f0"]],
  [["Shadows    : ", "#94a3b8"], ["5 extracted", "#e2e8f0"]],
  [["", C.pun]],
  [["> ARISE.", "#c4b5fd"]],
];

export function createMonitor() {
  const W = 1024;
  const H = 576;
  const { ctx, texture } = makeCanvas(W, H);
  const total = (code: Token[][]) => code.reduce((n, l) => n + l.reduce((m, t) => m + t[0].length, 0) + 1, 0);

  function draw(time: number, shadow: boolean) {
    const code = shadow ? shadowCode : normalCode;
    const len = total(code);
    const cycle = len + 70; // pause at end before retyping
    const typed = Math.floor(time * 22) % cycle;

    ctx.fillStyle = shadow ? "#06040f" : "#0b1020";
    ctx.fillRect(0, 0, W, H);
    // title bar
    ctx.fillStyle = shadow ? "#120b26" : "#141a2e";
    ctx.fillRect(0, 0, W, 46);
    ["#f87171", "#fbbf24", "#4ade80"].forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(28 + i * 26, 23, 8, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });
    ctx.fillStyle = shadow ? "#1d1238" : "#1e263f";
    ctx.fillRect(112, 8, 190, 38);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "500 18px 'JetBrains Mono', monospace";
    ctx.fillText(shadow ? "system.log" : "vasanth.ts", 130, 33);

    ctx.font = "500 27px 'JetBrains Mono', monospace";
    let remaining = typed;
    let cursorX = 0;
    let cursorY = 0;
    code.forEach((line, li) => {
      const y = 98 + li * 44;
      ctx.fillStyle = "#334155";
      ctx.textAlign = "right";
      ctx.fillText(String(li + 1), 54, y);
      ctx.textAlign = "left";
      let x = 80;
      for (const [text, color] of line) {
        if (remaining <= 0) break;
        const part = text.slice(0, remaining);
        remaining -= part.length;
        ctx.fillStyle = color;
        ctx.fillText(part, x, y);
        x += ctx.measureText(part).width;
      }
      if (remaining >= 0) { cursorX = x; cursorY = y; }
      remaining -= 1;
    });
    if (Math.floor(time * 2.2) % 2 === 0) {
      ctx.fillStyle = shadow ? "#a78bfa" : "#818cf8";
      ctx.fillRect(cursorX + 2, cursorY - 24, 13, 30);
    }
    texture.needsUpdate = true;
  }
  return { texture, draw };
}
