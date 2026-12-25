import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const INK = '#2b2620';
export const PAPER = '#f7f2e4';
export const PANEL = '#fffdf6';
export const TEAL = '#2fbfae';
export const YELLOW = '#f6c945';
export const CHAR = '#e2603f';
export const CHAR_DARK = '#c94a2e';
export const FONT = '"Noto Sans CJK SC", "PingFang SC", sans-serif';

export const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** 0→1 progress between two frames, ease-out by default. */
export const seg = (f: number, a: number, b: number, easing = Easing.out(Easing.cubic)) =>
  interpolate(f, [a, b], [0, 1], {...CLAMP, easing});

/** Spring pop scale starting at `start` frame. */
export const usePop = (start: number, damping = 13, stiffness = 190) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - start, fps, config: {damping, stiffness, mass: 0.9}});
};

export const panelStyle: React.CSSProperties = {
  background: PANEL,
  border: `3px solid ${INK}`,
  borderRadius: 22,
  boxShadow: '0 6px 0 rgba(43,38,32,0.10)',
  fontFamily: FONT,
  color: INK,
};

/* ------------------------------------------------------------------ */
/*  Phone preview scenes (drawn to fill their parent box)              */
/* ------------------------------------------------------------------ */

export const NightScene: React.FC = () => {
  const f = useCurrentFrame();
  const buildings = [0.62, 0.78, 0.55, 0.86, 0.68, 0.92, 0.6, 0.8, 0.7, 0.58];
  return (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#1d2450 0%,#34356e 55%,#4a3a72 100%)', overflow: 'hidden'}}>
      {Array.from({length: 42}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: `${rand(i) * 100}%`, top: `${rand(i + 90) * 52}%`, width: 3 + rand(i + 7) * 3, height: 3 + rand(i + 7) * 3, borderRadius: '50%', background: '#ffeeb0', opacity: 0.35 + 0.65 * Math.abs(Math.sin(f / 14 + i * 1.7))}} />
      ))}
      <div style={{position: 'absolute', right: '16%', top: '9%', width: 74, height: 74, borderRadius: '50%', background: '#ffd94d', boxShadow: '0 0 34px rgba(255,217,77,0.75)'}} />
      <div style={{position: 'absolute', right: 'calc(16% - 26px)', top: '7%', width: 70, height: 70, borderRadius: '50%', background: '#262c5c'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: '46%', display: 'flex', alignItems: 'flex-end'}}>
        {buildings.map((h, i) => (
          <div key={i} style={{flex: 1, height: `${h * 100}%`, background: i % 2 ? '#23234a' : '#2b2b58', borderTop: '3px solid #17173a', position: 'relative'}}>
            {Array.from({length: 14}).map((_, j) => (
              <div key={j} style={{position: 'absolute', left: `${12 + (j % 3) * 30}%`, top: `${8 + Math.floor(j / 3) * 18}%`, width: 7, height: 9, background: rand(i * 31 + j) > 0.45 ? '#ffd94d' : 'rgba(255,255,255,0.14)', opacity: 0.55 + 0.45 * Math.sin(f / 20 + i + j * 2.3)}} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export const RamenScene: React.FC<{banner?: boolean; gray?: boolean}> = ({banner, gray}) => {
  const f = useCurrentFrame();
  const lift = 26 + Math.sin(f / 16) * 14;
  return (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#f9e3ae 0%,#f6cf8b 62%,#e8a75c 62.2%,#dd9a4e 100%)', overflow: 'hidden', filter: gray ? 'grayscale(1) brightness(0.92)' : undefined}}>
      {banner && (
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 74, background: '#2e4a9e', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: 14}}>
          <span style={{width: 14, height: 14, borderRadius: '50%', background: '#fff'}} />拉面<span style={{width: 14, height: 14, borderRadius: '50%', background: '#fff'}} />
        </div>
      )}
      {[0, 1, 2].map((i) => (
        <div key={i} style={{position: 'absolute', left: `${38 + i * 13}%`, top: `${30 - ((f * 0.7 + i * 26) % 60) / 4}%`, fontSize: 44, color: 'rgba(255,255,255,0.75)', fontWeight: 300, opacity: 0.8 - ((f * 0.7 + i * 26) % 60) / 90}}>∿</div>
      ))}
      {/* chopsticks + lifted noodles */}
      <svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} viewBox="0 0 320 600" preserveAspectRatio="none">
        <line x1="318" y1="96" x2="196" y2={238 - lift} stroke="#8a5a2b" strokeWidth="9" strokeLinecap="round" />
        <line x1="318" y1="128" x2="208" y2={244 - lift} stroke="#a06a33" strokeWidth="9" strokeLinecap="round" />
        {[-16, -8, 0, 8, 16].map((dx, i) => (
          <path key={i} d={`M ${200 + dx} ${240 - lift} q ${dx * 0.5} ${60 + lift * 0.5} ${dx * 1.4} ${118 + lift * 0.4}`} fill="none" stroke="#f7d774" strokeWidth="6.5" strokeLinecap="round" />
        ))}
      </svg>
      {/* bowl */}
      <div style={{position: 'absolute', left: '50%', bottom: '23%', transform: 'translateX(-50%)', width: 268, height: 132, background: '#fffaf0', border: `4px solid ${INK}`, borderRadius: '18px 18px 118px 118px', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 34, background: '#f2b04e', borderBottom: `3px solid ${INK}`}} />
        <div style={{position: 'absolute', top: 40, left: 0, right: 0, textAlign: 'center', color: '#d94f30', fontSize: 21, letterSpacing: 5, fontWeight: 900}}>卍 卍 卍 卍 卍</div>
        <div style={{position: 'absolute', top: 2, left: 42, width: 44, height: 30, borderRadius: '50%', background: '#fff', border: '3px solid #e8c9a0'}} />
        <div style={{position: 'absolute', top: 8, left: 56, width: 17, height: 17, borderRadius: '50%', background: '#f59e0b'}} />
        <div style={{position: 'absolute', top: 0, right: 44, width: 34, height: 40, background: '#23402e', transform: 'rotate(9deg)', borderRadius: 4}} />
        <div style={{position: 'absolute', top: 6, right: 92, width: 30, height: 30, borderRadius: '50%', background: '#f6a8c1', border: '3px solid #e57ba0'}} />
      </div>
      <div style={{position: 'absolute', left: '50%', bottom: '19.5%', transform: 'translateX(-50%)', width: 132, height: 16, background: '#fffaf0', border: `3px solid ${INK}`, borderRadius: 8}} />
      {gray && (
        <>
          <div style={{position: 'absolute', left: '50%', top: '38%', transform: 'translate(-50%,-50%)', width: 92, height: 92, borderRadius: '50%', border: '4px solid rgba(255,255,255,0.9)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: '47%', textAlign: 'center', color: '#fff', fontFamily: FONT, fontSize: 30, fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.5)'}}>对焦中</div>
          {['left:26px;top:26px;border-right:none;border-bottom:none', 'right:26px;top:26px;border-left:none;border-bottom:none', 'left:26px;bottom:26px;border-right:none;border-top:none', 'right:26px;bottom:26px;border-left:none;border-top:none'].map((s, i) => {
            const st: React.CSSProperties = {position: 'absolute', width: 42, height: 42, border: '5px solid rgba(255,255,255,0.9)'};
            s.split(';').forEach((kv) => { const [k, v] = kv.split(':'); (st as Record<string, string>)[k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = v; });
            return <div key={i} style={st} />;
          })}
        </>
      )}
    </div>
  );
};

export const ShibaScene: React.FC<{caption?: number}> = ({caption = 0}) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 11) * 6;
  const paw = Math.sin(f / 7) * 22;
  return (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#c9f2e4,#a8e6cf)', overflow: 'hidden'}}>
      {Array.from({length: 26}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: `${rand(i + 40) * 100}%`, top: `${rand(i + 140) * 100}%`, width: 7, height: 7, borderRadius: '50%', background: 'rgba(255,255,255,0.55)'}} />
      ))}
      {[0, 1, 2].map((i) => (
        <div key={i} style={{position: 'absolute', left: `${14 + i * 34}%`, top: `${12 + ((f * 0.9 + i * 70) % 130) / 6}%`, fontSize: 34 - i * 5, color: '#f26d8d', opacity: 0.9}}>♥</div>
      ))}
      <div style={{position: 'absolute', left: '50%', bottom: -6, transform: `translateX(-50%) translateY(${bob}px)`, width: 250, height: 430}}>
        {/* ears */}
        <div style={{position: 'absolute', left: 26, top: 6, width: 0, height: 0, borderLeft: '34px solid transparent', borderRight: '34px solid transparent', borderBottom: '78px solid #d97b36', transform: 'rotate(-14deg)'}} />
        <div style={{position: 'absolute', right: 26, top: 6, width: 0, height: 0, borderLeft: '34px solid transparent', borderRight: '34px solid transparent', borderBottom: '78px solid #d97b36', transform: 'rotate(14deg)'}} />
        <div style={{position: 'absolute', left: 40, top: 34, width: 0, height: 0, borderLeft: '18px solid transparent', borderRight: '18px solid transparent', borderBottom: '44px solid #f6c9a0', transform: 'rotate(-14deg)'}} />
        <div style={{position: 'absolute', right: 40, top: 34, width: 0, height: 0, borderLeft: '18px solid transparent', borderRight: '18px solid transparent', borderBottom: '44px solid #f6c9a0', transform: 'rotate(14deg)'}} />
        {/* body */}
        <div style={{position: 'absolute', left: 18, bottom: 0, width: 214, height: 235, background: '#e08a3e', border: `4px solid ${INK}`, borderRadius: '110px 110px 26px 26px'}} />
        <div style={{position: 'absolute', left: 66, bottom: 8, width: 118, height: 150, background: '#fff6ea', borderRadius: '60px 60px 20px 20px'}} />
        {/* head */}
        <div style={{position: 'absolute', left: 12, top: 44, width: 226, height: 205, background: '#e8944a', border: `4px solid ${INK}`, borderRadius: '48% 48% 46% 46% / 56% 56% 44% 44%'}} />
        <div style={{position: 'absolute', left: 52, top: 138, width: 146, height: 104, background: '#fff6ea', borderRadius: '50%'}} />
        <div style={{position: 'absolute', left: 44, top: 112, width: 34, height: 20, borderRadius: '50%', background: 'rgba(242,109,141,0.55)'}} />
        <div style={{position: 'absolute', right: 44, top: 112, width: 34, height: 20, borderRadius: '50%', background: 'rgba(242,109,141,0.55)'}} />
        <div style={{position: 'absolute', left: 62, top: 96, fontSize: 34, fontWeight: 900, color: INK}}>⌒</div>
        <div style={{position: 'absolute', right: 62, top: 96, fontSize: 34, fontWeight: 900, color: INK}}>⌒</div>
        <div style={{position: 'absolute', left: '50%', top: 148, transform: 'translateX(-50%)', width: 26, height: 18, background: INK, borderRadius: '50% 50% 60% 60%'}} />
        <div style={{position: 'absolute', left: '50%', top: 172, transform: 'translateX(-50%)', fontSize: 30, color: '#d94f30', fontWeight: 900}}>ω</div>
        {/* collar + waving paw */}
        <div style={{position: 'absolute', left: 52, top: 240, width: 146, height: 20, background: '#d94f30', borderRadius: 10, border: `3px solid ${INK}`}} />
        <div style={{position: 'absolute', left: '50%', top: 256, transform: 'translateX(-50%)', width: 22, height: 22, borderRadius: '50%', background: YELLOW, border: `3px solid ${INK}`}} />
        <div style={{position: 'absolute', right: -16, top: 238, width: 58, height: 92, background: '#e08a3e', border: `4px solid ${INK}`, borderRadius: 30, transform: `rotate(${-32 + paw}deg)`, transformOrigin: '50% 90%'}} />
      </div>
      {caption > 0 && (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: '24%', textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 46, color: '#ffd94d', WebkitTextStroke: `2px ${INK}`, textShadow: `0 4px 0 ${INK}`, transform: `scale(${0.6 + 0.4 * caption})`, opacity: caption, letterSpacing: 3}}>前方高能预警</div>
      )}
    </div>
  );
};

export const MiniChar: React.FC<{scale?: number; dance?: boolean}> = ({scale = 1, dance}) => {
  const f = useCurrentFrame();
  const bounce = dance ? Math.abs(Math.sin(f / 5.2)) * -26 : Math.sin(f / 12) * 4;
  const tilt = dance ? Math.sin(f / 5.2) * 7 : 0;
  return (
    <div style={{position: 'relative', width: 190, height: 150, transform: `scale(${scale}) translateY(${bounce}px) rotate(${tilt}deg)`, transformOrigin: '50% 100%'}}>
      <div style={{position: 'absolute', left: -34, top: 6, width: 20, height: 74, background: CHAR, border: `3.5px solid ${INK}`, borderRadius: 12, transform: `rotate(${dance ? -38 + Math.sin(f / 5.2) * 20 : -30}deg)`, transformOrigin: '50% 100%'}} />
      <div style={{position: 'absolute', right: -34, top: 6, width: 20, height: 74, background: CHAR, border: `3.5px solid ${INK}`, borderRadius: 12, transform: `rotate(${dance ? 38 - Math.sin(f / 5.2) * 20 : 30}deg)`, transformOrigin: '50% 100%'}} />
      <div style={{position: 'absolute', left: 0, top: 34, width: 190, height: 92, background: CHAR, border: `4px solid ${INK}`, borderRadius: 26}} />
      <div style={{position: 'absolute', left: 52, top: 66, fontSize: 30, fontWeight: 900, color: INK}}>⌒</div>
      <div style={{position: 'absolute', right: 52, top: 66, fontSize: 30, fontWeight: 900, color: INK}}>⌒</div>
      <div style={{position: 'absolute', left: '50%', top: 92, transform: 'translateX(-50%)', width: 30, height: 16, borderBottom: `5px solid ${INK}`, borderRadius: '50%'}} />
      <div style={{position: 'absolute', left: 42, bottom: 0, width: 22, height: 30, background: CHAR, border: `3.5px solid ${INK}`, borderRadius: 8}} />
      <div style={{position: 'absolute', right: 42, bottom: 0, width: 22, height: 30, background: CHAR, border: `3.5px solid ${INK}`, borderRadius: 8}} />
    </div>
  );
};

export const DiscoScene: React.FC<{title?: boolean}> = ({title}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#3b2a7a 0%,#7a3a9e 46%,#c94a8e 68%,#2a2a6e 68.2%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: '50%', top: 0, width: 3, height: 66, background: 'rgba(255,255,255,0.7)', transform: 'translateX(-50%)'}} />
      <div style={{position: 'absolute', left: '50%', top: 62, transform: 'translateX(-50%)', width: 96, height: 96, borderRadius: '50%', background: 'radial-gradient(circle at 34% 30%,#ffffff,#b9c6ff 42%,#7a86d8 78%)', border: `3px solid ${INK}`, boxShadow: '0 0 44px rgba(190,200,255,0.85)', overflow: 'hidden'}}>
        {[18, 38, 58, 78].map((y) => <div key={y} style={{position: 'absolute', left: 0, right: 0, top: y, height: 2, background: 'rgba(60,60,120,0.45)'}} />)}
        {[18, 38, 58, 78].map((x) => <div key={x} style={{position: 'absolute', top: 0, bottom: 0, left: x, width: 2, background: 'rgba(60,60,120,0.45)'}} />)}
      </div>
      {[-52, -26, 0, 26, 52].map((deg, i) => (
        <div key={i} style={{position: 'absolute', left: '50%', top: 110, width: 74, height: 330, background: `linear-gradient(180deg,rgba(255,240,190,${0.34 + 0.16 * Math.sin(f / 9 + i)}),rgba(255,240,190,0))`, transform: `translateX(-50%) rotate(${deg + Math.sin(f / 22 + i) * 7}deg)`, transformOrigin: '50% 0%', clipPath: 'polygon(42% 0,58% 0,100% 100%,0 100%)'}} />
      ))}
      {Array.from({length: 30}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: `${rand(i + 200) * 100}%`, top: `${rand(i + 300) * 58}%`, color: '#ffeeb0', fontSize: 13 + rand(i) * 13, opacity: 0.4 + 0.6 * Math.abs(Math.sin(f / 10 + i * 2.1))}}>✦</div>
      ))}
      {/* checker floor */}
      <div style={{position: 'absolute', left: '-20%', right: '-20%', bottom: 0, height: '32%', transform: 'perspective(320px) rotateX(56deg)', transformOrigin: '50% 100%', background: 'repeating-conic-gradient(#3a4ab8 0% 25%, #7ad8e8 0% 50%) 0 0/76px 76px', opacity: 0.92}} />
      <div style={{position: 'absolute', left: '50%', bottom: '15%', transform: 'translateX(-50%)'}}>
        <MiniChar dance />
      </div>
      {title && (
        <div style={{position: 'absolute', left: 0, right: 0, top: '27%', textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 64, color: '#ffd94d', WebkitTextStroke: `2.5px ${INK}`, textShadow: `0 5px 0 ${INK}`, transform: 'rotate(-4deg)', letterSpacing: 4}}>拿捏了!</div>
      )}
    </div>
  );
};

export type SceneKind = 'black' | 'night' | 'ramen' | 'ramenGray' | 'ramenBanner' | 'shiba' | 'disco' | 'discoTitle';

export const Scene: React.FC<{kind: SceneKind; caption?: number}> = ({kind, caption}) => {
  switch (kind) {
    case 'night': return <NightScene />;
    case 'ramen': return <RamenScene />;
    case 'ramenGray': return <RamenScene gray />;
    case 'ramenBanner': return <RamenScene banner />;
    case 'shiba': return <ShibaScene caption={caption} />;
    case 'disco': return <DiscoScene />;
    case 'discoTitle': return <DiscoScene title />;
    default:
      return <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(135deg,#26221e 0%,#171410 55%,#221e19 100%)'}} />;
  }
};

/* ------------------------------------------------------------------ */
/*  The little editor character                                        */
/* ------------------------------------------------------------------ */

export type Mood = 'normal' | 'happy' | 'annoyed' | 'cool' | 'sparkle' | 'cheer';

export const Character: React.FC<{
  x: number; y: number; scale?: number; mood?: Mood; rotation?: number; stepping?: boolean; wave?: boolean;
}> = ({x, y, scale = 1, mood = 'normal', rotation = 0, stepping, wave}) => {
  const f = useCurrentFrame();
  const bob = stepping ? Math.abs(Math.sin(f / 4.4)) * -12 : Math.sin(f / 13) * 3.5;
  const legSwing = stepping ? Math.sin(f / 4.4) * 16 : 0;
  const blink = f % 118 > 112;
  return (
    <div style={{position: 'absolute', left: x, top: y + bob, width: 168, height: 152, transform: `scale(${scale}) rotate(${rotation}deg)`, transformOrigin: '50% 100%', zIndex: 60}}>
      {/* legs */}
      <div style={{position: 'absolute', left: 38, bottom: 0, width: 24, height: 42, background: CHAR, border: `4px solid ${INK}`, borderRadius: 9, transform: `rotate(${legSwing}deg)`, transformOrigin: '50% 0%'}} />
      <div style={{position: 'absolute', right: 38, bottom: 0, width: 24, height: 42, background: CHAR, border: `4px solid ${INK}`, borderRadius: 9, transform: `rotate(${-legSwing}deg)`, transformOrigin: '50% 0%'}} />
      {/* stub arms (the long stretchy one is drawn separately) */}
      <div style={{position: 'absolute', left: -14, top: 52, width: 20, height: 58, background: CHAR, border: `4px solid ${INK}`, borderRadius: 11, transform: `rotate(${mood === 'cheer' ? -148 : 24}deg)`, transformOrigin: '50% 8%'}} />
      <div style={{position: 'absolute', right: -14, top: 52, width: 20, height: 58, background: CHAR, border: `4px solid ${INK}`, borderRadius: 11, transform: `rotate(${mood === 'cheer' ? 148 : wave ? 152 + Math.sin(f / 5) * 24 : -24}deg)`, transformOrigin: '50% 8%'}} />
      {/* body */}
      <div style={{position: 'absolute', left: 4, top: 6, width: 160, height: 112, background: `linear-gradient(180deg,#ec7250,${CHAR})`, border: `4.5px solid ${INK}`, borderRadius: 30, boxShadow: 'inset 0 -12px 0 rgba(0,0,0,0.08)'}} />
      {mood === 'cool' ? (
        <>
          <div style={{position: 'absolute', left: 32, top: 32, width: 104, height: 26, background: '#1c1a17', borderRadius: 15, border: `3.5px solid ${INK}`}} />
          <div style={{position: 'absolute', left: 46, top: 37, width: 32, height: 8, background: 'rgba(255,255,255,0.5)', borderRadius: 5, transform: 'rotate(-8deg)'}} />
          <div style={{position: 'absolute', left: '50%', top: 82, transform: 'translateX(-50%)', width: 34, height: 17, borderBottom: `5px solid ${INK}`, borderRadius: '50%'}} />
        </>
      ) : mood === 'happy' || mood === 'cheer' ? (
        <>
          <div style={{position: 'absolute', left: 44, top: 40, fontSize: 36, fontWeight: 900, color: INK}}>⌒</div>
          <div style={{position: 'absolute', right: 44, top: 40, fontSize: 36, fontWeight: 900, color: INK}}>⌒</div>
          <div style={{position: 'absolute', left: '50%', top: 80, transform: 'translateX(-50%)', width: 36, height: 20, background: '#7a2d1a', borderRadius: '0 0 20px 20px', border: `3.5px solid ${INK}`, borderTop: 'none'}} />
        </>
      ) : mood === 'annoyed' ? (
        <>
          <div style={{position: 'absolute', left: 42, top: 44, width: 30, height: 7, background: INK, borderRadius: 4, transform: 'rotate(18deg)'}} />
          <div style={{position: 'absolute', right: 42, top: 44, width: 30, height: 7, background: INK, borderRadius: 4, transform: 'rotate(-18deg)'}} />
          <div style={{position: 'absolute', left: 52, top: 66, width: 13, height: 13, borderRadius: '50%', background: INK}} />
          <div style={{position: 'absolute', right: 52, top: 66, width: 13, height: 13, borderRadius: '50%', background: INK}} />
          <div style={{position: 'absolute', left: '50%', top: 94, transform: 'translateX(-50%)', width: 30, height: 6, background: INK, borderRadius: 3}} />
        </>
      ) : mood === 'sparkle' ? (
        <>
          <div style={{position: 'absolute', left: 44, top: 42, fontSize: 34, color: '#ffd94d', WebkitTextStroke: `1.5px ${INK}`}}>✦</div>
          <div style={{position: 'absolute', right: 44, top: 42, fontSize: 34, color: '#ffd94d', WebkitTextStroke: `1.5px ${INK}`}}>✦</div>
          <div style={{position: 'absolute', left: '50%', top: 84, transform: 'translateX(-50%)', width: 30, height: 15, borderBottom: `5px solid ${INK}`, borderRadius: '50%'}} />
        </>
      ) : (
        <>
          <div style={{position: 'absolute', left: 54, top: 52, width: 14, height: blink ? 3 : 17, borderRadius: 8, background: INK}} />
          <div style={{position: 'absolute', right: 54, top: 52, width: 14, height: blink ? 3 : 17, borderRadius: 8, background: INK}} />
          <div style={{position: 'absolute', left: '50%', top: 84, transform: 'translateX(-50%)', width: 26, height: 13, borderBottom: `4.5px solid ${INK}`, borderRadius: '50%'}} />
        </>
      )}
      <div style={{position: 'absolute', left: 26, top: 78, width: 26, height: 15, borderRadius: '50%', background: 'rgba(255,150,130,0.65)'}} />
      <div style={{position: 'absolute', right: 26, top: 78, width: 26, height: 15, borderRadius: '50%', background: 'rgba(255,150,130,0.65)'}} />
    </div>
  );
};

/** Long stretchy arm from shoulder to a target point (UI coordinates). */
export const StretchArm: React.FC<{from: {x: number; y: number}; to: {x: number; y: number}; extend: number}> = ({from, to, extend}) => {
  const f = useCurrentFrame();
  if (extend <= 0.01) return null;
  const hx = from.x + (to.x - from.x) * extend;
  const hy = from.y + (to.y - from.y) * extend;
  const mx = (from.x + hx) / 2;
  const my = (from.y + hy) / 2 + Math.min(150, Math.abs(hx - from.x) * 0.16) + Math.sin(f / 9) * 7;
  return (
    <svg style={{position: 'absolute', inset: 0, width: 1920, height: 1080, zIndex: 55, pointerEvents: 'none', overflow: 'visible'}}>
      <path d={`M ${from.x} ${from.y} Q ${mx} ${my} ${hx} ${hy}`} fill="none" stroke={INK} strokeWidth="21" strokeLinecap="round" />
      <path d={`M ${from.x} ${from.y} Q ${mx} ${my} ${hx} ${hy}`} fill="none" stroke={CHAR} strokeWidth="14" strokeLinecap="round" />
      <circle cx={hx} cy={hy} r="17" fill={CHAR} stroke={INK} strokeWidth="4" />
      <circle cx={hx + 9} cy={hy - 12} r="7" fill={CHAR} stroke={INK} strokeWidth="3.5" />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  Comic pop text / bubble / stamp                                    */
/* ------------------------------------------------------------------ */

export const ComicText: React.FC<{text: string; x: number; y: number; start: number; color?: string; size?: number; rotate?: number; hold?: number}> = ({text, x, y, start, color = '#2e9e6b', size = 58, rotate = -5, hold = 9999}) => {
  const f = useCurrentFrame();
  const pop = usePop(start, 11, 230);
  const out = seg(f, start + hold, start + hold + 10);
  if (f < start || out >= 1) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, zIndex: 70, fontFamily: FONT, fontWeight: 900, fontSize: size, color, WebkitTextStroke: `2.5px ${INK}`, textShadow: `0 5px 0 ${INK}`, letterSpacing: 2, transform: `rotate(${rotate}deg) scale(${Math.max(0.01, pop) * (1 - out * 0.4)})`, opacity: 1 - out, transformOrigin: '50% 60%'}}>{text}</div>
  );
};

export const SpeechBubble: React.FC<{text: string; x: number; y: number; start: number; hold?: number}> = ({text, x, y, start, hold = 70}) => {
  const f = useCurrentFrame();
  const pop = usePop(start, 14, 210);
  const out = seg(f, start + hold, start + hold + 9);
  if (f < start || out >= 1) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, zIndex: 70, transform: `scale(${Math.max(0.01, pop)})`, opacity: 1 - out, transformOrigin: '20% 100%'}}>
      <div style={{background: '#fff', border: `3.5px solid ${INK}`, borderRadius: 20, padding: '9px 22px', fontFamily: FONT, fontWeight: 800, fontSize: 31, color: INK, whiteSpace: 'nowrap'}}>{text}</div>
      <div style={{position: 'absolute', left: 34, bottom: -13, width: 22, height: 22, background: '#fff', borderRight: `3.5px solid ${INK}`, borderBottom: `3.5px solid ${INK}`, transform: 'rotate(45deg) skew(12deg,12deg)'}} />
    </div>
  );
};

export const DustPuffs: React.FC<{x: number; y: number; start: number}> = ({x, y, start}) => {
  const f = useCurrentFrame();
  const p = seg(f, start, start + 22);
  if (f < start || p >= 1) return null;
  return (
    <>
      {[-46, -14, 20, 52].map((dx, i) => (
        <div key={i} style={{position: 'absolute', left: x + dx * (0.5 + p), top: y - p * 16 + (i % 2) * 7, width: 30 + i * 7, height: 24 + i * 5, borderRadius: '50%', background: 'rgba(255,253,246,0.95)', border: '3px solid rgba(43,38,32,0.35)', opacity: 1 - p, zIndex: 58}} />
      ))}
    </>
  );
};

export const Confetti: React.FC<{start: number; count?: number}> = ({start, count = 70}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const colors = ['#f6c945', '#2fbfae', '#f26d8d', '#7a86d8', '#e2603f'];
  return (
    <>
      {Array.from({length: count}).map((_, i) => {
        const t = (f - start) / 30;
        const x = rand(i + 500) * 1920 + Math.sin(t * 2.4 + i) * 36;
        const y = -30 + ((rand(i + 600) * 240 + t * (190 + rand(i + 700) * 170)) % 1180);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 13, height: 8, background: colors[i % colors.length], borderRadius: 2, transform: `rotate(${(f * (4 + rand(i) * 7) + i * 40) % 360}deg)`, opacity: 0.92, zIndex: 90}} />;
      })}
    </>
  );
};
