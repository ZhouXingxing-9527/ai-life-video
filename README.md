# AI 正在改变生活 — a 30-second Remotion video

A short animated video about how AI quietly changes an ordinary day — from the 7:00 AM weather check to the ride home at night. Built with [Remotion](https://www.remotion.dev/) and React: every frame is code, no video editor involved.

- **Format:** 1280×720, 30 fps, 900 frames (30 seconds)
- **Composition:** `MyComp` in `src/Composition.tsx`

## Scenes

1. **Title** — "AI 正在改变生活" (AI is changing everyday life)
2. **Morning 7:00** — weather, traffic, and a news briefing before you get up
3. **Work** — emails, spreadsheets, research, and slides, as the most capable coworker
4. **Evening** — dinner, shows, and a car waiting downstairs
5. **Closing** — "AI 不是来取代你的，是来把时间还给你的" (AI is not here to replace you — it is here to give you your time back)

## Commands

```console
npm i
npm run dev      # preview in Remotion Studio
npx remotion render MyComp out.mp4   # render the 30-second video
npm run lint     # eslint + tsc
```

## Stack

Remotion 4.0.544 · React 19 · TypeScript · Noto Sans CJK SC

## License

MIT
