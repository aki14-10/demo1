import { useState } from "react";

const data = {
  profile: { age: 19, height: "1.71m", weight: "62kg", bmi: "21.2" },
  body: [
    {
      icon: "🫁",
      title: "Lung Capacity & VO2 Max",
      detail: "Swimming forces rhythmic breath control under resistance. Within 4–8 weeks your lungs hold more air per breath, and your body extracts oxygen more efficiently — this bleeds into every sport and daily activity.",
      timeline: "4–8 weeks",
      highlight: "swim"
    },
    {
      icon: "💪",
      title: "Upper Body Muscle",
      detail: "Push-ups build pec major, anterior deltoids, and triceps. Swimming recruits lats, rhomboids, and rotator cuffs. Together they create a symmetrically developed torso — wide back, defined chest, strong shoulders.",
      timeline: "6–10 weeks",
      highlight: "both"
    },
    {
      icon: "🔥",
      title: "Body Composition",
      detail: "At 62kg and BMI 21.2 you're in a lean baseline. Swimming burns 400–700 kcal/hr. Push-ups build metabolically active muscle. Combined, expect visible definition at the chest, shoulders, and arms within 2–3 months.",
      timeline: "8–12 weeks",
      highlight: "both"
    },
    {
      icon: "🫀",
      title: "Heart Efficiency",
      detail: "Swimming is one of the most powerful cardiac exercises. Your resting heart rate will drop — a lower RHR means your heart pumps more blood per beat. Long-term this substantially reduces cardiovascular disease risk.",
      timeline: "6–8 weeks",
      highlight: "swim"
    },
    {
      icon: "🦴",
      title: "Core & Posture",
      detail: "Push-ups engage the entire anterior chain. Swimming requires constant spinal neutrality in water. Both build the deep stabilizers (transverse abdominis, erector spinae) that straighten posture and reduce lower-back issues.",
      timeline: "3–6 weeks",
      highlight: "both"
    },
    {
      icon: "⚡",
      title: "Muscle Endurance",
      detail: "Both are high-rep, sustained-effort movements. Unlike heavy lifting, they train slow-twitch fibers for endurance. You'll notice you can sustain effort longer — carrying groceries, climbing stairs — before fatigue sets in.",
      timeline: "4–6 weeks",
      highlight: "push"
    },
  ],
  mind: [
    {
      icon: "🧠",
      title: "BDNF & Neuroplasticity",
      detail: "Aerobic exercise like swimming triggers release of Brain-Derived Neurotrophic Factor — a protein that grows new neurons, especially in the hippocampus. At 19, this is peak neuroplasticity time. Your learning capacity literally increases.",
    },
    {
      icon: "😌",
      title: "Cortisol Regulation",
      detail: "Exercise metabolizes excess cortisol (stress hormone). Regular training builds a hormonal 'buffer' — stressful events spike cortisol less and it clears faster. You become objectively calmer under pressure.",
    },
    {
      icon: "🎯",
      title: "Discipline & Identity",
      detail: "Showing up to train builds what psychologists call 'behavioral identity' — you start thinking of yourself as someone who trains. This self-concept spills into diet choices, sleep habits, and ambition elsewhere.",
    },
    {
      icon: "💤",
      title: "Sleep Quality",
      detail: "Physical exertion increases deep (slow-wave) sleep. Swimming in particular — especially in cooler water — cools core body temperature which accelerates sleep onset. Expect faster sleep and deeper recovery.",
    },
    {
      icon: "🌊",
      title: "Meditative Focus",
      detail: "Swimming is uniquely meditative — the sensory isolation of water and rhythmic breath pattern induces a theta brainwave state similar to meditation. Lap swimming is problem-solving time for the subconscious.",
    },
  ],
  changes: [
    { week: "2–3", change: "Better sleep. Less soreness after first week. Posture feels more upright." },
    { week: "4–6", change: "Visible shoulder definition starts. Stamina noticeably up. Resting heart rate begins dropping." },
    { week: "8–10", change: "Chest, back, and arms visibly more developed. Waist looks trimmer as back muscles widen." },
    { week: "12–16", change: "V-taper silhouette forming. Lung capacity significantly improved. Mood baseline elevated." },
    { week: "6 months", change: "Structural change complete. Posture transformed. Athletic identity fully internalized." },
  ],
  insights: [
    { label: "Ideal Combo Order", text: "Do push-ups before swimming (dry strength, then aerobic flush). Swimming after push-ups acts as active recovery and clears lactic acid." },
    { label: "Protein for Your Stats", text: "At 62kg, aim for 100–125g protein/day (1.6–2g per kg). Without adequate protein, muscles recover slower and definition stalls." },
    { label: "Swimming Stroke Choice", text: "Freestyle builds endurance. Butterfly builds explosive power (hardest). Breaststroke is lower-body dominant. For your goals, 70% freestyle + 30% other is optimal." },
    { label: "Push-up Progression", text: "Start with 3×max. When you hit 30 clean reps, add difficulty: diamond, wide-grip, decline, archer. Progressive overload is what keeps muscles growing." },
    { label: "Age Advantage", text: "At 19 your testosterone is at or near lifetime peak, recovery is fastest, and neuromotor patterns form quickly. The habits and muscle memory you build now are the easiest they'll ever be to build." },
    { label: "Consistency > Intensity", text: "4× a week moderate effort beats 7× intense followed by burnout. At your age the biggest risk is overtraining enthusiasm — build the habit first, intensity second." },
  ]
};

const highlightColor = { swim: "#06b6d4", push: "#8b5cf6", both: "#10b981" };
const highlightLabel = { swim: "SWIM", push: "PUSH-UPS", both: "BOTH" };

export default function FitnessGuide() {
  const [tab, setTab] = useState("body");

  const tabs = [
    { id: "body", label: "Body" },
    { id: "mind", label: "Mind" },
    { id: "changes", label: "Timeline" },
    { id: "insights", label: "Insights" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e8e6f0",
      fontFamily: "'Inter', system-ui, sans-serif",
      padding: "0 0 60px 0"
    }}>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
        padding: "48px 24px 40px",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: "-60px", right: "-60px",
          width: "240px", height: "240px",
          background: "radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)",
          borderRadius: "50%"
        }} />
        <div style={{
          position: "absolute", bottom: "-40px", left: "-40px",
          width: "180px", height: "180px",
          background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
          borderRadius: "50%"
        }} />

        <div style={{ maxWidth: "680px", margin: "0 auto", position: "relative" }}>
          <div style={{ fontSize: "11px", letterSpacing: "3px", color: "#06b6d4", textTransform: "uppercase", marginBottom: "12px", fontWeight: 600 }}>
            Your Training Blueprint
          </div>
          <h1 style={{ fontSize: "clamp(28px, 6vw, 42px)", fontWeight: 800, lineHeight: 1.1, margin: "0 0 16px", letterSpacing: "-0.02em" }}>
            Swimming + Push-ups<br />
            <span style={{ color: "#06b6d4" }}>at 19.</span>
          </h1>
          <p style={{ color: "#a89fc0", fontSize: "15px", lineHeight: 1.6, margin: "0 0 28px" }}>
            What these two movements will do to your body, your brain, and your life — tailored to your exact stats.
          </p>

          {/* Stats row */}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {[
              { label: "Age", val: "19 yrs" },
              { label: "Height", val: "1.71 m" },
              { label: "Weight", val: "62 kg" },
              { label: "BMI", val: "21.2 ✓" },
            ].map(s => (
              <div key={s.label} style={{
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "10px",
                padding: "10px 16px",
                backdropFilter: "blur(10px)"
              }}>
                <div style={{ fontSize: "10px", color: "#7c6f9a", textTransform: "uppercase", letterSpacing: "1.5px" }}>{s.label}</div>
                <div style={{ fontSize: "16px", fontWeight: 700, marginTop: "2px" }}>{s.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Nav */}
      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{
          display: "flex", gap: "4px",
          background: "rgba(255,255,255,0.04)",
          borderRadius: "12px",
          padding: "4px",
          margin: "24px 0 28px"
        }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, padding: "10px 0", border: "none", cursor: "pointer",
              borderRadius: "9px", fontSize: "13px", fontWeight: 600,
              transition: "all 0.2s",
              background: tab === t.id ? "rgba(6,182,212,0.15)" : "transparent",
              color: tab === t.id ? "#06b6d4" : "#6b6080",
              outline: "none"
            }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* BODY TAB */}
        {tab === "body" && (
          <div>
            <div style={{ fontSize: "12px", color: "#5a5070", marginBottom: "16px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
              {Object.entries(highlightColor).map(([k, c]) => (
                <span key={k} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: c, display: "inline-block" }} />
                  <span style={{ color: "#7a6f90" }}>{highlightLabel[k]}</span>
                </span>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {data.body.map((b, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.04)",
                  border: `1px solid rgba(255,255,255,0.07)`,
                  borderLeft: `3px solid ${highlightColor[b.highlight]}`,
                  borderRadius: "12px",
                  padding: "18px 20px",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ fontSize: "22px" }}>{b.icon}</span>
                      <span style={{ fontWeight: 700, fontSize: "15px" }}>{b.title}</span>
                    </div>
                    <span style={{
                      fontSize: "10px", fontWeight: 600,
                      background: `${highlightColor[b.highlight]}22`,
                      color: highlightColor[b.highlight],
                      padding: "3px 8px", borderRadius: "20px",
                      whiteSpace: "nowrap"
                    }}>{b.timeline}</span>
                  </div>
                  <p style={{ margin: 0, color: "#a09ab8", fontSize: "13.5px", lineHeight: 1.65 }}>{b.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MIND TAB */}
        {tab === "mind" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {data.mind.map((m, i) => (
              <div key={i} style={{
                background: "rgba(139,92,246,0.06)",
                border: "1px solid rgba(139,92,246,0.15)",
                borderRadius: "12px",
                padding: "20px"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                  <span style={{ fontSize: "24px" }}>{m.icon}</span>
                  <span style={{ fontWeight: 700, fontSize: "15px", color: "#c4b5fd" }}>{m.title}</span>
                </div>
                <p style={{ margin: 0, color: "#a09ab8", fontSize: "13.5px", lineHeight: 1.65 }}>{m.detail}</p>
              </div>
            ))}
            <div style={{
              background: "linear-gradient(135deg, rgba(6,182,212,0.08), rgba(139,92,246,0.08))",
              border: "1px solid rgba(6,182,212,0.2)",
              borderRadius: "12px", padding: "20px", marginTop: "6px"
            }}>
              <div style={{ fontWeight: 700, marginBottom: "8px", color: "#06b6d4" }}>🧬 The Age Factor</div>
              <p style={{ margin: 0, color: "#a09ab8", fontSize: "13.5px", lineHeight: 1.65 }}>
                At 19, your prefrontal cortex is still completing development, making this the single most impactful window for building habits. Neural pathways formed through consistent exercise now become default behavioral patterns for decades. The mental benefits compound long after the physical ones plateau.
              </p>
            </div>
          </div>
        )}

        {/* TIMELINE TAB */}
        {tab === "changes" && (
          <div>
            <p style={{ color: "#7a6f90", fontSize: "13px", marginBottom: "24px" }}>Assuming 4× sessions per week, adequate protein, and consistent sleep.</p>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: "56px", top: 0, bottom: 0, width: "1px", background: "rgba(6,182,212,0.2)" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "0px" }}>
                {data.changes.map((c, i) => (
                  <div key={i} style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "28px" }}>
                    <div style={{
                      minWidth: "48px", textAlign: "right",
                      fontSize: "11px", fontWeight: 700, color: "#06b6d4",
                      paddingTop: "4px"
                    }}>{c.week}</div>
                    <div style={{
                      width: "13px", height: "13px", borderRadius: "50%",
                      background: "#0a0a0f",
                      border: "2px solid #06b6d4",
                      marginTop: "2px", flexShrink: 0,
                      boxShadow: "0 0 8px rgba(6,182,212,0.4)"
                    }} />
                    <div style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: "10px",
                      padding: "12px 16px",
                      flex: 1,
                      fontSize: "13.5px", color: "#b0a8c8", lineHeight: 1.6
                    }}>{c.change}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* INSIGHTS TAB */}
        {tab === "insights" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {data.insights.map((ins, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "12px",
                padding: "18px 20px"
              }}>
                <div style={{
                  fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase",
                  color: "#10b981", fontWeight: 700, marginBottom: "8px"
                }}>{ins.label}</div>
                <p style={{ margin: 0, color: "#b0a8c8", fontSize: "13.5px", lineHeight: 1.65 }}>{ins.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
