import React from "react";
import {
  AbsoluteFill,
  Composition,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const DARK = "#232347";
const INK = "#232347";
const BODY = "#55596B";
const CORAL = "#FF6B5E";
const TEAL = "#00B8A9";
const YELLOW = "#FFC53D";
const PURPLE = "#7C6FF0";
const CARD = "#F5F5F9";
const LIGHTTXT = "#C9C9E8";
const MUTED = "#8A8AB0";
const CHIPBG = "#34345E";

const FONT = "'Noto Sans CJK SC', Arial, sans-serif";

const FadeUp: React.FC<{
  delay: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay, children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200 },
  });
  const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${interpolate(progress, [0, 1], [24, 0])}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Circle: React.FC<{ color: string; char: string; size?: number }> = ({
  color,
  char,
  size = 64,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      backgroundColor: color,
      color: color === YELLOW ? INK : "#FFFFFF",
      fontSize: size * 0.45,
      fontWeight: 700,
      fontFamily: FONT,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {char}
  </div>
);

const Card: React.FC<{
  x: number;
  y: number;
  color: string;
  char: string;
  header: string;
  body: string;
}> = ({ x, y, color, char, header, body }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 340,
      height: 360,
      backgroundColor: CARD,
      borderRadius: 24,
      padding: 28,
      boxShadow: "0 8px 24px rgba(35, 35, 71, 0.08)",
    }}
  >
    <Circle color={color} char={char} />
    <div
      style={{
        marginTop: 22,
        fontSize: 40,
        fontWeight: 700,
        color: INK,
        fontFamily: FONT,
      }}
    >
      {header}
    </div>
    <div
      style={{
        marginTop: 16,
        fontSize: 30,
        lineHeight: 1.5,
        color: BODY,
        fontFamily: FONT,
      }}
    >
      {body}
    </div>
  </div>
);

// ---------- Scene 1: title ----------
const TitleScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <FadeUp delay={5} style={{ position: "absolute", left: 100, top: 130 }}>
        <div style={{ fontSize: 32, fontWeight: 700, color: CORAL, fontFamily: FONT }}>
          你可能没发现
        </div>
      </FadeUp>
      <FadeUp delay={18} style={{ position: "absolute", left: 100, top: 190 }}>
        <div style={{ fontSize: 110, fontWeight: 700, color: "#FFFFFF", fontFamily: FONT }}>
          AI 正在改变生活
        </div>
      </FadeUp>
      <FadeUp delay={35} style={{ position: "absolute", left: 100, top: 350 }}>
        <div style={{ fontSize: 38, color: LIGHTTXT, fontFamily: FONT }}>
          不是科幻片，是今天——从你睁开眼的那一刻起
        </div>
      </FadeUp>
      <FadeUp delay={55} style={{ position: "absolute", left: 100, top: 460 }}>
        <div style={{ display: "flex", gap: 24 }}>
          {["早上 7:00", "白天工作", "晚上回家"].map((label) => (
            <div
              key={label}
              style={{
                backgroundColor: CHIPBG,
                color: "#FFFFFF",
                fontSize: 28,
                fontFamily: FONT,
                padding: "16px 36px",
                borderRadius: 40,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </FadeUp>
      <div
        style={{
          position: "absolute",
          left: 100,
          bottom: 56,
          fontSize: 24,
          color: MUTED,
          fontFamily: FONT,
        }}
      >
        5 页 · 3 分钟 · 看完就懂
      </div>
    </AbsoluteFill>
  );
};

// ---------- Scene 2: morning ----------
const MorningScene: React.FC = () => {
  const cards = [
    { color: TEAL, char: "早", header: "出门先看天", body: "28°C 有阵雨，记得带伞，晚 10 分钟出门也不堵" },
    { color: CORAL, char: "路", header: "路上不迷路", body: "实时路况绕开拥堵，8:05 出门，8:40 准时到" },
    { color: YELLOW, char: "闻", header: "只推你关心的", body: "3 条早报，都是你昨晚聊过的话题" },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      <FadeUp delay={5} style={{ position: "absolute", left: 100, top: 64 }}>
        <div style={{ fontSize: 56, fontWeight: 700, color: INK, fontFamily: FONT }}>
          早上 7:00，还没起床，AI 已经开工了
        </div>
      </FadeUp>
      {cards.map((c, i) => (
        <FadeUp
          key={c.char}
          delay={25 + i * 14}
          style={{ position: "absolute", left: 0, top: 0 }}
        >
          <Card x={100 + i * 370} y={190} color={c.color} char={c.char} header={c.header} body={c.body} />
        </FadeUp>
      ))}
      <div
        style={{
          position: "absolute",
          left: 100,
          bottom: 40,
          fontSize: 20,
          color: "#B9B9C9",
          fontFamily: FONT,
        }}
      >
        AI 正在改变生活
      </div>
    </AbsoluteFill>
  );
};

// ---------- Scene 3: work ----------
const WorkScene: React.FC = () => {
  const cells = [
    { color: CORAL, char: "邮", header: "写邮件", body: "三句话讲清的事，不用写三段" },
    { color: TEAL, char: "表", header: "做表格", body: "数据丢进去，图表自己长出来" },
    { color: YELLOW, char: "读", header: "查资料", body: "一本书的内容，3 分钟划重点" },
    { color: PURPLE, char: "做", header: "做 PPT", body: "比如这份 PPT，就是 AI 做的" },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      <FadeUp delay={5} style={{ position: "absolute", left: 100, top: 64 }}>
        <div style={{ fontSize: 56, fontWeight: 700, color: INK, fontFamily: FONT }}>
          上班之后，AI 成了最能干的同事
        </div>
      </FadeUp>
      {cells.map((c, i) => (
        <FadeUp
          key={c.char}
          delay={25 + i * 12}
          style={{ position: "absolute", left: 0, top: 0 }}
        >
          <div
            style={{
              position: "absolute",
              left: 100 + (i % 2) * 550,
              top: 180 + Math.floor(i / 2) * 220,
              width: 530,
              height: 190,
              backgroundColor: CARD,
              borderRadius: 24,
              padding: "28px 30px",
              boxShadow: "0 8px 24px rgba(35, 35, 71, 0.08)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <Circle color={c.color} char={c.char} size={58} />
              <div style={{ fontSize: 38, fontWeight: 700, color: INK, fontFamily: FONT }}>
                {c.header}
              </div>
            </div>
            <div style={{ marginTop: 18, fontSize: 30, color: BODY, fontFamily: FONT }}>
              {c.body}
            </div>
          </div>
        </FadeUp>
      ))}
      <FadeUp delay={85} style={{ position: "absolute", left: 100, top: 640 }}>
        <div style={{ fontSize: 28, fontStyle: "italic", color: BODY, fontFamily: FONT }}>
          它从不摸鱼，也从不请假——但功劳还是你的
        </div>
      </FadeUp>
    </AbsoluteFill>
  );
};

// ---------- Scene 4: evening ----------
const EveningScene: React.FC = () => {
  const cards = [
    { color: CORAL, char: "吃", header: "不用纠结吃什么", body: "按你的口味和预算，1 秒列出今晚 3 个选择" },
    { color: TEAL, char: "剧", header: "猜中你爱看的", body: "刚追完悬疑剧，下一部同款已经排好队" },
    { color: YELLOW, char: "车", header: "车比你先到楼下", body: "下班前 5 分钟叫车，出门就能上车" },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      <FadeUp delay={5} style={{ position: "absolute", left: 100, top: 64 }}>
        <div style={{ fontSize: 56, fontWeight: 700, color: INK, fontFamily: FONT }}>
          下班之后，它比你还了解你
        </div>
      </FadeUp>
      {cards.map((c, i) => (
        <FadeUp
          key={c.char}
          delay={25 + i * 14}
          style={{ position: "absolute", left: 0, top: 0 }}
        >
          <Card x={100 + i * 370} y={190} color={c.color} char={c.char} header={c.header} body={c.body} />
        </FadeUp>
      ))}
      <div
        style={{
          position: "absolute",
          left: 100,
          bottom: 40,
          fontSize: 20,
          color: "#B9B9C9",
          fontFamily: FONT,
        }}
      >
        AI 正在改变生活
      </div>
    </AbsoluteFill>
  );
};

// ---------- Scene 5: closing ----------
const ClosingScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <FadeUp delay={5} style={{ position: "absolute", left: 0, top: 170, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 72, fontWeight: 700, color: "#FFFFFF", fontFamily: FONT }}>
          AI 不是来取代你的
        </div>
      </FadeUp>
      <FadeUp delay={18} style={{ position: "absolute", left: 0, top: 300, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 72, fontWeight: 700, color: CORAL, fontFamily: FONT }}>
          是来把时间还给你的
        </div>
      </FadeUp>
      <FadeUp delay={32} style={{ position: "absolute", left: 0, top: 430, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 36, color: LIGHTTXT, fontFamily: FONT }}>
          省下的时间，去做只有人能做的事
        </div>
      </FadeUp>
      <FadeUp delay={46} style={{ position: "absolute", left: 0, top: 530, width: "100%" }}>
        <div style={{ display: "flex", gap: 24, justifyContent: "center" }}>
          {["陪家人", "见朋友", "发会儿呆"].map((label) => (
            <div
              key={label}
              style={{
                backgroundColor: CHIPBG,
                color: "#FFFFFF",
                fontSize: 28,
                fontFamily: FONT,
                padding: "16px 36px",
                borderRadius: 40,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </FadeUp>
    </AbsoluteFill>
  );
};

// ---------- Root composition ----------
const FPS = 30;
const TOTAL_FRAMES = 900; // 30 seconds

const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        height: 6,
        width: `${(frame / TOTAL_FRAMES) * 100}%`,
        backgroundColor: CORAL,
      }}
    />
  );
};

export const MyComponent: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      <Sequence from={0} durationInFrames={150}>
        <TitleScene />
      </Sequence>
      <Sequence from={150} durationInFrames={210}>
        <MorningScene />
      </Sequence>
      <Sequence from={360} durationInFrames={210}>
        <WorkScene />
      </Sequence>
      <Sequence from={570} durationInFrames={210}>
        <EveningScene />
      </Sequence>
      <Sequence from={780} durationInFrames={120}>
        <ClosingScene />
      </Sequence>
      <ProgressBar />
    </AbsoluteFill>
  );
};

export const MyComposition = () => {
  return (
    <Composition
      id="MyComp"
      component={MyComponent}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1280}
      height={720}
    />
  );
};
