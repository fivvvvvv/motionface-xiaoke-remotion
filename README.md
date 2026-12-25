# 小克 30 秒剪完一条片 · 手绘剪辑软件小剧场（Remotion 复刻）

用 [Remotion](https://www.remotion.dev/) 复刻 MotionFace 动效片段
《小克 30 秒剪完一条片 · 手绘剪辑软件小剧场》：
一只橙红色小方块「小克」在自己用代码画出来的剪辑软件里，
30 秒剪完一条竖屏短视频。

- 动效片段页面：https://motionface.cc/?recording=bfa66bb1-df13-4166-88a0-54a8b7fd531f
- 规格：1920×1080 · 30fps · 900 帧（30 秒）· 横屏

## 分镜

| 时间 | 剧情 |
| --- | --- |
| 0.0–1.3s | 代码卡逐字打出 `const 剪辑软件 = 小克.写代码()`，编辑器 UI 组装入场，小克从天而降 |
| 1.7–4.6s | 伸长手臂把夜景 / 拉面 / 柴犬 / 小克蹦迪四段素材拖上时间轴，配上 BGM 波形——「开工!」 |
| 4.6–8.2s | 发现拉面里有一段灰色「发呆」废片，剪掉扔进垃圾桶——「哐当!」 |
| 8.2–10.6s | 转场面板选「溶解」，手机预览翻面切换——「空心入网!」 |
| 10.6–15s | 给柴犬加「前方高能预警」字幕，字太大，踩下巨型 Ctrl+Z 撤销修正——「已修正」 |
| 15–20.5s | 长手臂跨屏拖调整滑杆：闪光 70%、饱和度拉满 225% 再收回 110%、缩放冲击 60% |
| 20.5–23s | 时间轴上打卡点标记，小克踩着节拍跑完整条时间轴——「卡点!」 |
| 23–26.2s | 手臂伸到导出按钮，渲染进度冲到完成——「叮!」BONK! |
| 26.2–30s | 成片在手机里播放，纸卡打字收尾：「30 秒剪完。Opus 5.5 —— 小克 收」 |

## 运行

```bash
npm install
npm run studio   # 打开 Remotion Studio 预览（会先生成音频）
npm run render   # 渲染成片到 out/xiaoke-editor.mp4
npm run still    # 渲染一张静帧到 out/still.png
```

音频（BGM 拨弦循环 + 卡通音效）由 `scripts/make-audio.mjs` 程序合成，
生成到 `public/bgm.wav`，仓库不提交音频素材；`studio` / `render` / `still`
都会先自动运行它。

## 结构

- `src/XiaokeEditor.tsx` — 主合成：分镜时间轴、相机推拉、编辑器 UI、时间轴、收尾卡
- `src/components.tsx` — 小克角色（表情 / 伸缩手臂）、手机预览四幕场景
  （夜景城市、拉面、柴犬、蹦迪）、漫画拟声字、气泡、彩带等组件
- `scripts/make-audio.mjs` — 纯 JS 合成 30 秒 BGM + 与画面帧对齐的音效

所有画面均为代码绘制（React + SVG/CSS），无外部图片素材；
动画为帧的纯函数（`useCurrentFrame` + `interpolate` / `spring`），可逐帧 seek。

## 说明

本仓库为学习复刻作品，参考片段版权归原作者所有。
Remotion 使用其源可用许可，商用前请查阅 https://www.remotion.dev/license 。
