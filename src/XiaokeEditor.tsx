import React from 'react';
import {
  AbsoluteFill, Audio, Easing, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import {
  CHAR, CLAMP, Character, ComicText, Confetti, DustPuffs, FONT, INK, Mood,
  PANEL, PAPER, Scene, SceneKind, SpeechBubble, StretchArm, TEAL, YELLOW,
  panelStyle, rand, seg,
} from './components';

/* Timeline of the 30s replica (30fps, 900 frames)
   0.0-1.3  code card types itself, editor UI assembles, Xiaoke drops in
   1.7-4.6  drags four clips + BGM onto the timeline        「开工!」
   4.6-8.2  spots the boring grey segment, cuts it out      「这段在发呆 zzz」「哐当!」
   8.2-10.6 transition panel                                「空心入网!」
   10.6-15  caption style, oversized caption, undo          「撤销!」Ctrl+Z「已修正」
   15-20.5  stretchy arm drags adjustment sliders           「饱和度拉满!」
   20.5-23  beat markers, runs the timeline                 「卡点!」
   23-26.2  export render progress, done                    「叮!」BONK!
   26.2-30  finale card + phone montage                     「30 秒剪完。Opus 5.5」 */

const MEDIA: {kind: SceneKind; name: string; dur: string; dy: number}[] = [
  {kind: 'night', name: '夜景.mp4', dur: '2.4s', dy: -310},
  {kind: 'ramen', name: '拉面.mp4', dur: '4.6s', dy: -300},
  {kind: 'shiba', name: '柴犬.mov', dur: '2.4s', dy: -205},
  {kind: 'disco', name: '小克蹦迪.mp4', dur: '2.8s', dy: -320},
];

const MiniScene: React.FC<{kind: SceneKind; dy: number; w?: number; h?: number; s?: number}> = ({kind, dy, w = 190, h = 118, s = 0.6}) => (
  <div style={{width: w, height: h, overflow: 'hidden', position: 'relative', borderRadius: 12, border: `2.5px solid ${INK}`, flexShrink: 0, background: '#ddd'}}>
    <div style={{position: 'absolute', left: '50%', top: 0, width: 320, height: 600, transform: `translateX(-50%) translateY(${dy * s}px) scale(${s})`, transformOrigin: '50% 0%'}}>
      <Scene kind={kind} />
    </div>
  </div>
);

const Tabs: React.FC<{active: number}> = ({active}) => (
  <div style={{display: 'flex', gap: 10, marginBottom: 16}}>
    {['素材', '转场', '文字'].map((t, i) => (
      <div key={t} style={{
        padding: '7px 30px', borderRadius: 12, fontWeight: 800, fontSize: 25,
        border: `2.5px solid ${INK}`,
        background: i === active ? YELLOW : '#f3ecdc',
        color: INK, fontFamily: FONT,
        transform: i === active ? 'translateY(-2px)' : undefined,
        boxShadow: i === active ? '0 3px 0 rgba(43,38,32,0.35)' : undefined,
      }}>{t}</div>
    ))}
  </div>
);

const LeftPanel: React.FC<{mode: number; frame: number}> = ({mode, frame}) => (
  <div style={{...panelStyle, position: 'absolute', left: 36, top: 104, width: 442, height: 512, padding: 22, boxSizing: 'border-box'}}>
    <Tabs active={mode} />
    {mode === 0 && (
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 16px'}}>
        {MEDIA.map((m) => (
          <div key={m.name}>
            <MiniScene kind={m.kind} dy={m.dy} />
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 21, fontWeight: 700, marginTop: 5, fontFamily: FONT}}>
              <span>{m.name}</span><span style={{color: '#8a7f6d'}}>{m.dur}</span>
            </div>
          </div>
        ))}
        {[0, 1].map((i) => (
          <div key={i} style={{height: 118, border: '2.5px dashed #c9bda3', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#a2937a', fontFamily: FONT}}>
            <div style={{fontSize: 40, lineHeight: 1}}>+</div>
            <div style={{fontSize: 19}}>导入素材</div>
          </div>
        ))}
      </div>
    )}
    {mode === 1 && (
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16}}>
        {[
          ['旋转', '↻', '#e6def7'], ['翻页', '▭', '#f1eee4'], ['故障', '⌁', '#fbe3ec'],
          ['缩放', '⊕', '#dceefb'], ['滑动', '➜', '#fdf3cf'], ['溶解', '◐', '#e2f4e4'],
        ].map(([name, icon, bg], i) => {
          const hot = i === 5 && frame > 288;
          return (
            <div key={name} style={{
              height: 118, borderRadius: 16, background: bg, fontFamily: FONT,
              border: `${hot ? 4.5 : 2.5}px solid ${hot ? TEAL : INK}`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              transform: hot ? 'scale(1.05) rotate(-1.5deg)' : undefined,
              boxShadow: hot ? '0 6px 0 rgba(47,191,174,0.4)' : undefined,
            }}>
              <div style={{fontSize: 46, lineHeight: 1.1, color: INK}}>{icon}</div>
              <div style={{fontSize: 23, fontWeight: 800}}>{name}</div>
            </div>
          );
        })}
      </div>
    )}
    {mode === 2 && (
      <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
        <div style={{height: 118, borderRadius: 16, background: '#fdf3cf', border: `${frame > 332 ? 4.5 : 2.5}px solid ${frame > 332 ? TEAL : INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 46, color: '#e8a812', WebkitTextStroke: `1.5px ${INK}`, textShadow: `0 3px 0 ${INK}`}}>前方高能</div>
        <div style={{height: 118, borderRadius: 16, background: '#fdeef4', border: `2.5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: '#e57ba0', border: '3px solid #f2a8c4', borderRadius: 999, padding: '4px 42px', background: '#fff'}}>好耶～</span>
        </div>
        <div style={{height: 118, borderRadius: 16, background: '#241f3d', border: `2.5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 42, color: '#c9a8ff', textShadow: '0 0 18px #9a6bff, 0 0 42px #9a6bff', letterSpacing: 4}}>霓虹 NEON</div>
      </div>
    )}
  </div>
);

const Slider: React.FC<{label: string; value: string; frac: number; hot?: boolean}> = ({label, value, frac, hot}) => (
  <div style={{marginBottom: 34}}>
    <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 25, fontWeight: 700, marginBottom: 12}}>
      <span>{label}</span><span style={{color: hot ? '#d94f30' : '#8a7f6d', fontWeight: 800}}>{value}</span>
    </div>
    <div style={{position: 'relative', height: 10, borderRadius: 6, background: '#e7dfcb', border: `2px solid ${INK}`}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${frac * 100}%`, background: hot ? '#f26d8d' : TEAL, borderRadius: 6}} />
      <div style={{position: 'absolute', left: `calc(${frac * 100}% - 15px)`, top: -11, width: 28, height: 28, borderRadius: '50%', background: '#fff', border: `${hot ? 5 : 3.5}px solid ${hot ? '#d94f30' : INK}`, boxSizing: 'border-box'}} />
    </div>
  </div>
);

export const XiaokeEditor: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const springAt = (start: number, damping = 15, stiffness = 170) =>
    spring({frame: f - start, fps, config: {damping, stiffness, mass: 0.9}});

  /* ---------- camera ---------- */
  const camScale = interpolate(f, [0, 75, 255, 360, 480, 780, 806], [1, 1.04, 1.04, 1.07, 1.09, 1.09, 1], CLAMP);
  const camX = interpolate(f, [0, 75, 255, 360, 480, 780, 806], [0, -25, -25, -110, -165, -165, 0], CLAMP);
  const camY = interpolate(f, [0, 75, 480, 780, 806], [0, 6, 26, 26, 0], CLAMP);
  const uiFade = seg(f, 792, 812);

  /* ---------- adjustment values ---------- */
  const flash = interpolate(f, [462, 494], [0, 70], CLAMP);
  const sat = f < 540
    ? interpolate(f, [500, 526], [100, 225], CLAMP)
    : interpolate(f, [540, 562], [225, 110], CLAMP);
  const zoomFx = interpolate(f, [566, 600], [0, 60], CLAMP);
  const sliderX = (frac: number) => 1622 + frac * 266;
  const sliderY = [256, 348, 440, 532];

  /* ---------- export ---------- */
  const exporting = f >= 714 && f < 772;
  const exported = f >= 772;
  const exportPct = Math.round(interpolate(f, [714, 770], [3, 99], CLAMP));

  /* ---------- phone ---------- */
  const scene: SceneKind =
    f < 72 ? 'black' :
    f < 156 ? 'night' :
    f < 178 ? 'ramen' :
    f < 212 ? 'ramenGray' :
    f < 296 ? 'ramen' :
    f < 318 ? 'ramenBanner' :
    f < 456 ? 'shiba' : 'disco';
  const captionP = f < 430
    ? seg(f, 344, 360) * 1.3
    : interpolate(f, [430, 446], [1.3, 0.92], CLAMP);
  const flip = f >= 318 && f < 340 ? Math.cos(((f - 318) / 22) * Math.PI) : 1;
  const beatPulse = f > 600 && f < 714 ? Math.max(0, Math.sin((f - 600) / 7.5)) * (zoomFx / 60) : 0;
  const phoneScale = (0.7 + 0.3 * springAt(50)) * (1 + beatPulse * 0.055);

  /* ---------- character ---------- */
  const charX = interpolate(
    f,
    [40, 150, 200, 255, 330, 398, 420, 456, 540, 612, 690, 716, 780, 900],
    [250, 250, 272, 238, 268, 392, 392, 440, 516, 740, 1110, 1236, 1370, 1370],
    CLAMP,
  );
  const dropY = interpolate(f, [38, 58], [-190, 724], {...CLAMP, easing: Easing.out(Easing.bounce)});
  const charY = f < 58 ? dropY
    : interpolate(f, [398, 420, 452, 468, 768, 782, 796], [724, 612, 612, 724, 724, 628, 724], CLAMP);
  const mood: Mood =
    f < 66 ? 'cheer' :
    f < 150 ? 'normal' :
    f < 168 ? 'happy' :
    f < 246 ? 'annoyed' :
    f < 318 ? 'normal' :
    f < 398 ? 'happy' :
    f < 456 ? 'normal' :
    f < 540 ? 'sparkle' :
    f < 612 ? 'cool' :
    f < 772 ? 'cool' : 'cheer';
  const stepping = (f >= 612 && f < 716) || (f >= 452 && f < 470);

  /* stretchy-arm schedule: [start, end, targetX, targetY] */
  const armJobs: [number, number, number, number][] = [
    [50, 72, 150, 250], [74, 94, 368, 250], [96, 116, 150, 428], [118, 138, 368, 428],
    [196, 224, 852, 918],
    [272, 300, 368, 560],
    [324, 348, 258, 300],
    [460, 498, sliderX(flash / 100), sliderY[0]],
    [498, 540, sliderX(sat / 250), sliderY[1]],
    [540, 566, sliderX(sat / 250), sliderY[1]],
    [564, 604, sliderX(zoomFx / 100), sliderY[2]],
    [712, 742, 1746, 50],
  ];
  const armJob = armJobs.find(([a, b]) => f >= a && f <= b + 8);
  const armExtend = armJob
    ? Math.min(seg(f, armJob[0], armJob[0] + 13), 1 - seg(f, armJob[1], armJob[1] + 8))
    : 0;

  /* ---------- timeline clips ---------- */
  const closeP = seg(f, 226, 248);
  const clipLand = [70, 92, 114, 134];
  const clips = [
    {kind: 'night' as SceneKind, name: '夜景.mp4', x0: 150, x1: 150, w0: 300, w1: 300, dy: -330},
    {kind: 'ramen' as SceneKind, name: '拉面.mp4', x0: 450, x1: 450, w0: 620, w1: 480, dy: -320},
    {kind: 'shiba' as SceneKind, name: '柴犬.mov', x0: 1070, x1: 930, w0: 330, w1: 330, dy: -120},
    {kind: 'disco' as SceneKind, name: '小克蹦迪.mp4', x0: 1400, x1: 1260, w0: 360, w1: 360, dy: -300},
  ];
  const playheadX = interpolate(
    f,
    [58, 150, 196, 246, 288, 348, 456, 540, 612, 640, 668, 696, 724, 792],
    [150, 320, 852, 852, 540, 1100, 1100, 1440, 760, 1010, 1260, 1510, 1620, 1620],
    CLAMP,
  );
  const leftMode = f < 246 ? 0 : f < 318 ? 1 : 2;
  const timecode = `00:00:${String(Math.floor(f / 30)).padStart(2, '0')}:${String(f % 30).padStart(2, '0')}`;

  const assemble = (start: number): React.CSSProperties => {
    const p = springAt(start, 16, 160);
    return {opacity: Math.min(1, Math.max(0, p * 1.6)), transform: `translateY(${(1 - p) * 46}px) scale(${0.94 + 0.06 * p})`};
  };

  /* ---------- code card typing ---------- */
  const codeLines: [string, string][][] = [
    [['const ', '#7a5fd0'], ['剪辑软件', '#1f9e8f'], [' = ', INK], ['小克', '#d94f30'], ['.写代码()', INK]],
    [['剪辑软件', '#1f9e8f'], ['.画出(', INK], ['时间轴, 预览, 面板', '#b07a1e'], [')', INK]],
    [['小克', '#d94f30'], ['.开工()', INK]],
  ];
  const codeTotal = codeLines.flat().reduce((n, [t]) => n + t.length, 0);
  let codeBudget = Math.floor(seg(f, 2, 36, Easing.linear) * codeTotal);
  const codeCardP = seg(f, 38, 54);

  /* ---------- finale ---------- */
  const finaleP = seg(f, 790, 812);
  const finaleScene: SceneKind = f < 824 ? 'ramenBanner' : f < 854 ? 'shiba' : 'discoTitle';
  const cardText = '30 秒剪完。';
  const cardTyped = cardText.slice(0, Math.floor(seg(f, 800, 826, Easing.linear) * cardText.length));
  const opusTyped = 'Opus 5.5'.slice(0, Math.floor(seg(f, 828, 852, Easing.linear) * 8));

  return (
    <AbsoluteFill style={{background: PAPER, fontFamily: FONT, overflow: 'hidden'}}>
      <Audio src={staticFile('bgm.wav')} />
      {/* paper grain dots */}
      {Array.from({length: 90}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: rand(i + 900) * 1920, top: rand(i + 1000) * 1080, width: 4, height: 4, borderRadius: '50%', background: 'rgba(160,140,100,0.16)'}} />
      ))}

      {/* ================= editor UI (camera moves over it) ================= */}
      <div style={{
        position: 'absolute', inset: 0,
        transform: `translate(${camX}px, ${camY}px) scale(${camScale})`,
        transformOrigin: '50% 50%',
        opacity: 1 - uiFade * 0.68,
        filter: uiFade > 0 ? `blur(${uiFade * 1.6}px) saturate(${1 - uiFade * 0.35})` : undefined,
      }}>
        {/* title bar */}
        <div style={{...panelStyle, ...assemble(40), position: 'absolute', left: 24, top: 16, width: 1872, height: 66, borderRadius: 18, display: 'flex', alignItems: 'center', padding: '0 22px', boxSizing: 'border-box', gap: 18}}>
          {['#f26d6d', YELLOW, '#5ec95e'].map((c) => (
            <div key={c} style={{width: 17, height: 17, borderRadius: '50%', background: c, border: `2.5px solid ${INK}`}} />
          ))}
          <div style={{fontSize: 27, fontWeight: 800, whiteSpace: 'nowrap'}}>▣ 小克剪辑_最终版_打死不改(3).mp4</div>
          <div style={{marginLeft: 'auto', background: INK, color: '#fff', fontFamily: '"Noto Sans Mono CJK SC", monospace', fontSize: 27, fontWeight: 700, padding: '5px 22px', borderRadius: 10}}>{timecode}</div>
          <div style={{fontSize: 22, color: '#8a7f6d', whiteSpace: 'nowrap'}}>· 已自动保存</div>
          <div style={{fontSize: 23, fontWeight: 800, border: `2.5px solid ${INK}`, borderRadius: 10, padding: '4px 14px'}}>1080p</div>
          <div style={{
            position: 'relative', overflow: 'hidden', width: 196, textAlign: 'center',
            fontSize: 27, fontWeight: 900, color: exporting ? INK : '#fff',
            background: exported ? '#3ecf6e' : exporting ? '#f3e3b3' : TEAL,
            border: `3px solid ${INK}`, borderRadius: 14, padding: '7px 0',
          }}>
            {exporting && <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${exportPct}%`, background: YELLOW}} />}
            <span style={{position: 'relative'}}>{exported ? '完成 ✓' : exporting ? `渲染中 ${exportPct}%` : '⬆ 导出'}</span>
          </div>
        </div>

        <div style={assemble(46)}><LeftPanel mode={leftMode} frame={f} /></div>

        {/* phone preview */}
        <div style={{position: 'absolute', left: 990, top: 104, width: 330, transform: `scale(${phoneScale}) scaleX(${flip})`, transformOrigin: '50% 50%', opacity: Math.min(1, springAt(50) * 1.6)}}>
          <div style={{width: 330, height: 616, borderRadius: 48, border: `11px solid #1c1a17`, boxSizing: 'border-box', overflow: 'hidden', position: 'relative', background: '#000', boxShadow: '0 18px 44px rgba(43,38,32,0.28)'}}>
            <div style={{position: 'absolute', inset: 0, filter: `saturate(${sat}%) brightness(${1 + flash / 420})`}}>
              <Scene kind={scene} caption={captionP} />
            </div>
            <div style={{position: 'absolute', left: '50%', top: 12, transform: 'translateX(-50%)', width: 96, height: 24, borderRadius: 13, background: '#1c1a17'}} />
            {flash > 4 && f > 494 && f < 620 && Array.from({length: 9}).map((_, i) => (
              <div key={i} style={{position: 'absolute', left: `${12 + rand(i + 60) * 76}%`, top: `${8 + rand(i + 80) * 60}%`, color: '#ffeeb0', fontSize: 24 + rand(i) * 18, opacity: 0.35 + 0.65 * Math.abs(Math.sin(f / 6 + i * 2.4)), textShadow: '0 0 12px #ffd94d'}}>✦</div>
            ))}
          </div>
          <div style={{display: 'flex', justifyContent: 'center', gap: 34, marginTop: 14, fontSize: 26, color: INK}}>
            <span>⏮</span><span style={{border: `3px solid ${INK}`, borderRadius: '50%', width: 42, height: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 19, background: PANEL}}>{f > 150 ? '❚❚' : '▶'}</span><span>⏭</span>
          </div>
        </div>

        {/* adjustment panel */}
        <div style={{...panelStyle, ...assemble(54), position: 'absolute', left: 1570, top: 104, width: 314, height: 512, padding: '24px 24px', boxSizing: 'border-box'}}>
          <div style={{fontSize: 31, fontWeight: 900, marginBottom: 30}}>调整 <span style={{color: '#e8a812'}}>✦</span></div>
          <Slider label="闪光" value={`${Math.round(flash)}%`} frac={flash / 100} />
          <Slider label="饱和度" value={`${Math.round(sat)}%`} frac={sat / 250} hot={sat > 160} />
          <Slider label="缩放冲击" value={`${Math.round(zoomFx)}%`} frac={zoomFx / 100} />
          <Slider label="速度" value="1.0x" frac={0.5} />
        </div>

        {/* timeline */}
        <div style={{...panelStyle, ...assemble(58), position: 'absolute', left: 36, top: 762, width: 1848, height: 292, padding: 0, overflow: 'hidden'}}>
          {/* ruler */}
          <div style={{position: 'relative', height: 44, borderBottom: '2.5px solid #e2d8c2', marginLeft: 114}}>
            {Array.from({length: 17}).map((_, i) => (
              <div key={i} style={{position: 'absolute', left: `${(i / 16) * 100}%`, top: 0, fontFamily: FONT}}>
                <div style={{width: 2.5, height: i % 2 === 0 ? 16 : 9, background: '#b6a888'}} />
                {i % 2 === 0 && <div style={{fontSize: 19, color: '#8a7f6d', transform: 'translateX(-50%)', marginTop: 1}}>0:{String(i).padStart(2, '0')}</div>}
              </div>
            ))}
          </div>
          {/* track icons */}
          {[['T', '#fdf3cf', 58], ['▶', '#d9f2e6', 112], ['♪', '#e6def7', 212]].map(([icon, bg, top]) => (
            <div key={icon as string} style={{position: 'absolute', left: 26, top: top as number, width: 56, height: icon === '▶' ? 86 : 46, borderRadius: 12, background: bg as string, border: `2.5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 900, fontFamily: FONT}}>{icon}</div>
          ))}
          {/* caption bar */}
          {f > 340 && (
            <div style={{
              position: 'absolute', left: 930, top: 56, width: 330, height: 34, borderRadius: 9,
              background: YELLOW, border: `2.5px solid ${INK}`, fontFamily: FONT, fontWeight: 800,
              fontSize: 21, display: 'flex', alignItems: 'center', paddingLeft: 14, boxSizing: 'border-box',
              transform: `scale(${Math.min(1.25, springAt(342, 12, 200))})`, transformOrigin: '0% 100%',
              opacity: f > 428 && f < 442 ? 0.25 : 1,
            }}>T 前方高能预警</div>
          )}
          {/* clips */}
          {clips.map((c, ci) => {
            const land = clipLand[ci];
            const p = springAt(land, 14, 190);
            const x = c.x0 + (c.x1 - c.x0) * closeP;
            const w = c.w0 + (c.w1 - c.w0) * closeP;
            if (f < land - 4) return null;
            return (
              <div key={c.name} style={{
                position: 'absolute', left: x, top: 112, width: w, height: 86, borderRadius: 13,
                border: `3px solid ${INK}`, overflow: 'hidden', background: '#ccc',
                transform: `scale(${0.82 + 0.18 * p})`, opacity: Math.min(1, p * 1.8),
                boxShadow: f > 612 && f < 700 && Math.floor((f - 612) / 22) === ci ? `0 0 0 5px ${YELLOW}` : undefined,
              }}>
                <div style={{position: 'absolute', inset: 0, display: 'flex'}}>
                  {Array.from({length: Math.ceil(w / 118)}).map((_, i) => (
                    <MiniScene key={i} kind={c.kind} dy={c.dy} w={118} h={86} s={0.37} />
                  ))}
                </div>
                {/* the boring grey segment inside the ramen clip */}
                {ci === 1 && closeP < 0.5 && (
                  <div style={{
                    position: 'absolute', left: 310, top: 0, width: 180, height: '100%',
                    background: 'repeating-linear-gradient(45deg,#8f8a80 0 14px,#767268 14px 28px)',
                    borderLeft: '3px dashed #fff', borderRight: '3px dashed #fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: 34, fontWeight: 900, fontFamily: FONT,
                    opacity: 1 - seg(f, 216, 230),
                  }}>zzz</div>
                )}
                <div style={{position: 'absolute', left: 8, top: 6, background: 'rgba(28,26,23,0.72)', color: '#fff', fontSize: 19, fontWeight: 700, padding: '2px 10px', borderRadius: 7, fontFamily: FONT}}>{c.name}</div>
                {ci > 0 && f > 300 && (
                  <div style={{position: 'absolute', left: -4, top: '50%', transform: 'translateY(-50%)', width: 30, height: 30, borderRadius: '50%', background: '#fff', border: `2.5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, zIndex: 3}}>◐</div>
                )}
              </div>
            );
          })}
          {/* BGM waveform */}
          <div style={{position: 'absolute', left: 150, top: 212, width: 1470 * seg(f, 122, 152), height: 46, borderRadius: 10, background: '#efeafd', border: `2.5px solid ${INK}`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 10, top: 3, fontSize: 17, fontWeight: 700, color: '#6b5ca8', fontFamily: FONT, zIndex: 2}}>♪ bgm_小克.wav</div>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', gap: 3, padding: '0 6px'}}>
              {Array.from({length: 150}).map((_, i) => (
                <div key={i} style={{width: 5, height: 6 + rand(i + 30) * 34 * (0.55 + 0.45 * Math.sin(i / 9)), background: '#9a86d8', borderRadius: 3, flexShrink: 0}} />
              ))}
            </div>
          </div>
          {/* beat markers */}
          {f > 612 && (
            <>
              {Array.from({length: 24}).map((_, i) => (
                <div key={i} style={{position: 'absolute', left: 176 + i * 61, top: 264, width: 0, height: 0, borderLeft: '9px solid transparent', borderRight: '9px solid transparent', borderTop: `13px solid ${f > 612 + i * 3.4 ? '#e8a812' : '#d8cdb2'}`}} />
              ))}
              <div style={{position: 'absolute', right: 22, top: 210, background: YELLOW, border: `2.5px solid ${INK}`, borderRadius: 11, padding: '5px 20px', fontWeight: 900, fontSize: 23, fontFamily: FONT}}>▼ 卡点</div>
            </>
          )}
          {/* playhead */}
          {f > 58 && (
            <div style={{position: 'absolute', left: playheadX, top: 30, width: 4, height: 240, background: '#e23b3b', zIndex: 8}}>
              <div style={{position: 'absolute', left: -11, top: -4, width: 26, height: 26, background: '#e23b3b', border: `2.5px solid ${INK}`, borderRadius: '6px 6px 13px 13px'}} />
            </div>
          )}
        </div>

        {/* flying clip ghosts: media panel → timeline */}
        {MEDIA.map((m, i) => {
          const a = 52 + i * 22;
          const p = seg(f, a, a + 18, Easing.inOut(Easing.cubic));
          if (f < a || f > a + 20) return null;
          const sx = i % 2 === 0 ? 150 : 368;
          const sy = i < 2 ? 250 : 428;
          const tx = [300, 700, 1150, 1560][i];
          const x = sx + (tx - sx) * p;
          const y = sy + (880 - sy) * p - Math.sin(p * Math.PI) * 130;
          return (
            <div key={m.name} style={{position: 'absolute', left: x - 85, top: y - 52, transform: `rotate(${(1 - p) * -9}deg) scale(${1 - p * 0.14})`, zIndex: 65, boxShadow: '0 14px 30px rgba(43,38,32,0.3)', borderRadius: 12}}>
              <MiniScene kind={m.kind} dy={m.dy} w={170} h={104} s={0.54} />
            </div>
          );
        })}
        {clipLand.map((land, i) => <DustPuffs key={i} x={[300, 700, 1150, 1560][i]} y={856} start={land} />)}

        {/* trash can + the cut-out boring segment */}
        {f > 206 && f < 270 && (
          <div style={{position: 'absolute', left: 858, top: 906, zIndex: 62, transform: `scale(${springAt(208, 12, 200) * (1 - seg(f, 254, 270))})`, transformOrigin: '50% 100%'}}>
            <div style={{width: 118, height: 22, background: '#9aa0a6', border: `3.5px solid ${INK}`, borderRadius: 10, transform: `rotate(${f > 236 && f < 252 ? -16 : 0}deg)`, transformOrigin: '8% 100%'}} />
            <div style={{width: 104, height: 108, marginLeft: 7, background: 'linear-gradient(180deg,#c3c9cf,#8f979e)', border: `3.5px solid ${INK}`, borderRadius: '6px 6px 20px 20px', display: 'flex', justifyContent: 'space-evenly', paddingTop: 12, boxSizing: 'border-box'}}>
              {[0, 1, 2].map((i) => <div key={i} style={{width: 7, height: 76, background: 'rgba(43,38,32,0.35)', borderRadius: 4}} />)}
            </div>
          </div>
        )}
        {f >= 218 && f < 242 && (() => {
          const p = seg(f, 218, 238, Easing.in(Easing.quad));
          const x = 852 + (917 - 852) * p;
          const y = 918 + (918 - 918) * p - Math.sin(p * Math.PI) * 190;
          return (
            <div style={{position: 'absolute', left: x - 80, top: y - 40, width: 160, height: 80, borderRadius: 12, border: `3px solid ${INK}`, background: 'repeating-linear-gradient(45deg,#8f8a80 0 14px,#767268 14px 28px)', color: '#fff', fontWeight: 900, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${p * 300}deg) scale(${1 - p * 0.45})`, zIndex: 66, fontFamily: FONT}}>zzz</div>
          );
        })()}

        {/* giant Ctrl+Z keycap */}
        {f > 398 && f < 486 && (
          <div style={{
            position: 'absolute', left: 336, top: 812, width: 308, height: 118, zIndex: 58,
            background: '#fff', border: `4.5px solid ${INK}`, borderRadius: 24,
            boxShadow: `0 ${f > 426 && f < 442 ? 3 : 12}px 0 ${INK}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 58, fontWeight: 900, fontFamily: FONT,
            transform: `scale(${springAt(400, 12, 210)}) translateY(${f > 426 && f < 442 ? 9 : 0}px)`,
            transformOrigin: '50% 100%',
          }}>Ctrl+Z</div>
        )}
        {/* 已修正 stamp */}
        {f > 444 && f < 540 && (
          <div style={{position: 'absolute', left: 748, top: 268, zIndex: 68, border: '5px solid #2e9e6b', color: '#2e9e6b', borderRadius: 14, padding: '6px 26px', fontSize: 44, fontWeight: 900, fontFamily: FONT, transform: `rotate(-11deg) scale(${springAt(446, 10, 260)})`, background: 'rgba(255,253,246,0.75)'}}>已修正</div>
        )}

        {/* stretchy arm + character */}
        {armJob && (
          <StretchArm
            from={{x: charX + 152, y: charY + 74}}
            to={{x: armJob[2], y: armJob[3]}}
            extend={armExtend}
          />
        )}
        <Character x={charX} y={charY} mood={mood} stepping={stepping} rotation={stepping ? Math.sin(f / 4.4) * 4 : 0} />
        <DustPuffs x={charX + 84} y={charY + 138} start={58} />

        <SpeechBubble text="开工!" x={charX + 130} y={charY - 86} start={66} hold={62} />
        <SpeechBubble text="这段在发呆 zzz" x={560} y={778} start={184} hold={66} />
        <ComicText text="哐当!" x={1012} y={912} start={238} color="#e8a812" size={62} hold={64} />
        <ComicText text="空心入网!" x={516} y={596} start={294} color="#1f9e8f" size={64} hold={76} />
        <ComicText text="撤销!" x={196} y={640} start={404} color="#1f9e8f" size={62} hold={70} />
        <ComicText text="饱和度拉满!" x={1236} y={168} start={514} color="#f2408e" size={56} hold={58} />
        <ComicText text="卡点!" x={520} y={664} start={620} color="#1f9e8f" size={62} hold={76} />
        <ComicText text="叮!" x={1418} y={140} start={774} color="#2e9e6b" size={66} hold={56} />
        <ComicText text="BONK!" x={1296} y={428} start={782} color="#e8a812" size={72} rotate={-13} hold={52} />
      </div>

      {/* grey flash while saturation is corrected */}
      {f > 542 && f < 562 && (
        <AbsoluteFill style={{background: '#6d6d6d', opacity: 0.34 * Math.sin(((f - 542) / 20) * Math.PI)}} />
      )}

      {/* ================= code card intro ================= */}
      {codeCardP < 1 && (
        <div style={{
          position: 'absolute', left: 560, top: 300 - codeCardP * 340, width: 800,
          ...panelStyle, borderRadius: 20, overflow: 'hidden', zIndex: 80,
          transform: `rotate(${-1 + codeCardP * -5}deg) scale(${1 - codeCardP * 0.25})`,
          opacity: 1 - codeCardP,
        }}>
          <div style={{display: 'flex', alignItems: 'center', gap: 9, padding: '13px 20px', borderBottom: '2.5px solid #e2d8c2', background: '#fbf7ea'}}>
            {['#f26d6d', YELLOW, '#5ec95e'].map((c) => (
              <div key={c} style={{width: 15, height: 15, borderRadius: '50%', background: c, border: `2px solid ${INK}`}} />
            ))}
            <span style={{marginLeft: 14, fontSize: 22, color: '#8a7f6d', fontWeight: 700}}>小克.js — 编辑器</span>
          </div>
          <div style={{padding: '30px 42px 38px', fontSize: 41, fontWeight: 700, lineHeight: 1.75, fontFamily: '"Noto Sans Mono CJK SC", "Noto Sans CJK SC", monospace'}}>
            {codeLines.map((line, li) => (
              <div key={li} style={{display: 'flex', gap: 26}}>
                <span style={{color: '#c4b694', fontSize: 30, paddingTop: 8}}>{li + 1}</span>
                <span>
                  {line.map(([text, color], si) => {
                    const take = Math.max(0, Math.min(text.length, codeBudget));
                    codeBudget -= text.length;
                    return <span key={si} style={{color}}>{text.slice(0, take)}</span>;
                  })}
                  {li === 2 && <span style={{color: '#d94f30', opacity: f % 24 < 14 ? 1 : 0}}>▌</span>}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= finale ================= */}
      {finaleP > 0 && (
        <>
          <div style={{
            position: 'absolute', left: 148, top: 292, width: 568, height: 486, zIndex: 84,
            background: '#fffef9', border: `3.5px solid ${INK}`, borderRadius: 8,
            boxShadow: '0 22px 50px rgba(43,38,32,0.22)', padding: '64px 58px', boxSizing: 'border-box',
            transform: `rotate(-2deg) translateY(${(1 - finaleP) * 90}px)`, opacity: finaleP,
          }}>
            <div style={{position: 'absolute', left: '50%', top: -22, transform: 'translateX(-50%) rotate(-3deg)', width: 190, height: 44, background: 'rgba(246,201,69,0.75)', borderRadius: 3}} />
            <div style={{fontSize: 47, fontWeight: 800, letterSpacing: 3}}>{cardTyped}<span style={{color: '#d94f30', opacity: f < 828 && f % 24 < 14 ? 1 : 0}}>▌</span></div>
            <div style={{fontSize: 96, fontWeight: 900, marginTop: 66, letterSpacing: 2, fontFamily: '"Noto Sans Mono CJK SC", monospace'}}>{opusTyped}</div>
            <div style={{height: 6, background: '#d94f30', borderRadius: 3, width: `${seg(f, 852, 868) * 88}%`, marginTop: 14, transform: 'rotate(-0.6deg)'}} />
            <div style={{fontSize: 40, fontWeight: 700, textAlign: 'right', marginTop: 52, opacity: seg(f, 862, 878)}}>—— 小克 收</div>
          </div>

          <div style={{position: 'absolute', left: 1016, top: 118, width: 404, zIndex: 84, transform: `translateY(${(1 - finaleP) * 70}px) scale(${0.92 + 0.08 * finaleP})`, opacity: finaleP}}>
            <div style={{width: 404, height: 756, borderRadius: 54, border: '12px solid #1c1a17', boxSizing: 'border-box', overflow: 'hidden', position: 'relative', background: '#000', boxShadow: '0 26px 60px rgba(43,38,32,0.32)'}}>
              <Scene kind={finaleScene} caption={finaleScene === 'shiba' ? 1 : 0} />
              <div style={{position: 'absolute', left: '50%', top: 13, transform: 'translateX(-50%)', width: 104, height: 26, borderRadius: 14, background: '#1c1a17'}} />
              <div style={{position: 'absolute', right: 20, bottom: 170, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, color: '#fff', fontFamily: FONT, textShadow: '0 2px 8px rgba(0,0,0,0.55)'}}>
                <div style={{textAlign: 'center'}}><div style={{fontSize: 46, color: '#f26d8d'}}>♥</div><div style={{fontSize: 21, fontWeight: 800}}>10.2w</div></div>
                <div style={{textAlign: 'center'}}><div style={{fontSize: 40}}>◯</div><div style={{fontSize: 21, fontWeight: 800}}>2383</div></div>
                <div style={{textAlign: 'center'}}><div style={{fontSize: 40}}>➤</div><div style={{fontSize: 21, fontWeight: 800}}>分享</div></div>
              </div>
              <div style={{position: 'absolute', left: 26, bottom: 30, color: '#fff', fontFamily: FONT, textShadow: '0 2px 8px rgba(0,0,0,0.6)'}}>
                <div style={{fontSize: 30, fontWeight: 900}}>@小克 · Opus 5.5</div>
                <div style={{fontSize: 23, marginTop: 7}}>#AI剪辑 #卡点 #code2video</div>
              </div>
            </div>
          </div>

          <div style={{opacity: finaleP}}>
            <Character x={1568} y={806} scale={1.18} mood="cool" wave />
          </div>
        </>
      )}
      <Confetti start={776} />
      {/* keep CHAR referenced for palette documentation */}
      <div style={{display: 'none', color: CHAR}} />
    </AbsoluteFill>
  );
};
