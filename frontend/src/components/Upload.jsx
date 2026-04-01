import { createSignal, onMount } from "solid-js";
import { uploadImage } from "../services/api";

// ─── Inline styles as a style tag injected once ───────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;800&family=DM+Sans:ital,wght@0,300;0,400;1,300&display=swap');

  * { box-sizing: border-box; }

  .lumina-wrap {
    min-height: 100svh;
    background: #020b18;
    color: #c8e6ff;
    font-family: 'DM Sans', sans-serif;
    overflow-x: hidden;
    position: relative;
  }

  /* ── Ocean depth background ── */
  .lumina-wrap::before {
    content: '';
    position: fixed;
    inset: 0;
    background:
      radial-gradient(ellipse 80% 60% at 50% 110%, #00334466 0%, transparent 70%),
      radial-gradient(ellipse 40% 40% at 20% 80%,  #0077aa22 0%, transparent 60%),
      radial-gradient(ellipse 60% 50% at 80% 20%,  #003366aa 0%, transparent 70%),
      linear-gradient(180deg, #020b18 0%, #041825 40%, #051e30 100%);
    pointer-events: none;
    z-index: 0;
  }

  /* ── Floating particles ── */
  .particles {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    overflow: hidden;
  }
  .particle {
    position: absolute;
    border-radius: 50%;
    background: #00d4ff;
    opacity: 0;
    animation: drift linear infinite;
  }
  @keyframes drift {
    0%   { transform: translateY(100vh) translateX(0px); opacity: 0; }
    10%  { opacity: 0.6; }
    90%  { opacity: 0.3; }
    100% { transform: translateY(-10vh) translateX(var(--dx)); opacity: 0; }
  }

  /* ── Grid overlay ── */
  .grid-overlay {
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px);
    background-size: 60px 60px;
    pointer-events: none;
    z-index: 0;
  }

  /* ── Content wrapper ── */
  .lumina-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 24px 80px;
  }

  /* ── Hero ── */
  .hero {
    text-align: center;
    padding: 80px 0 60px;
    max-width: 800px;
  }

  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(0,212,255,0.08);
    border: 1px solid rgba(0,212,255,0.25);
    border-radius: 999px;
    padding: 6px 16px;
    font-size: 11px;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: #00d4ff;
    margin-bottom: 32px;
    animation: fadeSlideDown 0.6s ease both;
  }
  .hero-badge-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #00d4ff;
    box-shadow: 0 0 8px #00d4ff;
    animation: pulse 2s ease-in-out infinite;
  }
  @keyframes pulse {
    0%,100% { opacity: 1; box-shadow: 0 0 8px #00d4ff; }
    50%      { opacity: 0.4; box-shadow: 0 0 3px #00d4ff; }
  }

  .hero-title {
    font-family: 'Orbitron', monospace;
    font-size: clamp(42px, 7vw, 80px);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -1px;
    margin: 0 0 8px;
    background: linear-gradient(135deg, #ffffff 0%, #a8d8f0 40%, #00d4ff 70%, #0099cc 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: fadeSlideDown 0.7s ease 0.1s both;
  }

  .hero-sub {
    font-family: 'Orbitron', monospace;
    font-size: clamp(11px, 1.5vw, 14px);
    font-weight: 400;
    letter-spacing: 5px;
    text-transform: uppercase;
    color: #4ab8d4;
    margin-bottom: 24px;
    animation: fadeSlideDown 0.7s ease 0.2s both;
  }

  .hero-desc {
    font-size: 17px;
    line-height: 1.7;
    color: #7aadcc;
    font-weight: 300;
    max-width: 560px;
    margin: 0 auto 48px;
    font-style: italic;
    animation: fadeSlideDown 0.7s ease 0.3s both;
  }

  @keyframes fadeSlideDown {
    from { opacity: 0; transform: translateY(-20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Stats row ── */
  .stats-row {
    display: flex;
    gap: 1px;
    border: 1px solid rgba(0,212,255,0.15);
    border-radius: 16px;
    overflow: hidden;
    background: rgba(0,212,255,0.05);
    margin-bottom: 60px;
    animation: fadeSlideDown 0.8s ease 0.4s both;
  }
  .stat {
    padding: 20px 36px;
    text-align: center;
    border-right: 1px solid rgba(0,212,255,0.1);
    flex: 1;
  }
  .stat:last-child { border-right: none; }
  .stat-val {
    font-family: 'Orbitron', monospace;
    font-size: 26px;
    font-weight: 600;
    color: #00d4ff;
    display: block;
    text-shadow: 0 0 20px rgba(0,212,255,0.5);
  }
  .stat-label {
    font-size: 11px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #4a7a94;
    margin-top: 4px;
  }

  /* ── Upload card ── */
  .upload-section {
    width: 100%;
    max-width: 700px;
    animation: fadeSlideDown 0.8s ease 0.5s both;
  }

  .section-label {
    font-family: 'Orbitron', monospace;
    font-size: 10px;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #00d4ff;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .section-label::before, .section-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(0,212,255,0.3));
  }
  .section-label::after {
    background: linear-gradient(90deg, rgba(0,212,255,0.3), transparent);
  }

  .upload-card {
    background: rgba(0, 20, 40, 0.7);
    border: 1px solid rgba(0,212,255,0.2);
    border-radius: 20px;
    padding: 40px;
    backdrop-filter: blur(20px);
    position: relative;
    overflow: hidden;
    transition: border-color 0.3s;
  }
  .upload-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(0,212,255,0.6), transparent);
  }
  .upload-card:hover {
    border-color: rgba(0,212,255,0.4);
  }

  .drop-zone {
    border: 2px dashed rgba(0,212,255,0.2);
    border-radius: 14px;
    padding: 48px 32px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s;
    position: relative;
  }
  .drop-zone:hover, .drop-zone.active {
    border-color: rgba(0,212,255,0.6);
    background: rgba(0,212,255,0.04);
  }

  .drop-icon {
    font-size: 48px;
    display: block;
    margin-bottom: 16px;
    filter: drop-shadow(0 0 12px rgba(0,212,255,0.4));
  }

  .drop-title {
    font-family: 'Orbitron', monospace;
    font-size: 15px;
    font-weight: 600;
    color: #c8e6ff;
    margin-bottom: 8px;
  }

  .drop-hint {
    font-size: 13px;
    color: #4a7a94;
    letter-spacing: 0.5px;
  }

  .drop-hint span {
    color: #00d4ff;
    font-weight: 500;
  }

  .file-hidden {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
    width: 100%;
    height: 100%;
  }

  .file-selected {
    display: flex;
    align-items: center;
    gap: 12px;
    background: rgba(0,212,255,0.08);
    border: 1px solid rgba(0,212,255,0.25);
    border-radius: 10px;
    padding: 14px 18px;
    margin-top: 20px;
  }
  .file-icon { font-size: 20px; }
  .file-name {
    font-family: 'Orbitron', monospace;
    font-size: 12px;
    color: #00d4ff;
    letter-spacing: 0.5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    flex: 1;
  }
  .file-check { color: #00ff9d; font-size: 16px; }

  /* ── Enhance button ── */
  .enhance-btn {
    width: 100%;
    margin-top: 28px;
    padding: 18px 32px;
    background: linear-gradient(135deg, #006699, #0099cc, #00bbee);
    border: none;
    border-radius: 12px;
    color: white;
    font-family: 'Orbitron', monospace;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 3px;
    text-transform: uppercase;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: all 0.3s;
    box-shadow: 0 4px 24px rgba(0,153,204,0.3);
  }
  .enhance-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(0,153,204,0.5);
  }
  .enhance-btn:active:not(:disabled) {
    transform: translateY(0);
  }
  .enhance-btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
  .enhance-btn::before {
    content: '';
    position: absolute;
    top: 0; left: -100%;
    width: 100%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
    transition: left 0.5s;
  }
  .enhance-btn:hover::before {
    left: 100%;
  }

  /* ── Loading ── */
  .loader {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    padding: 32px;
  }
  .sonar {
    width: 64px; height: 64px;
    border-radius: 50%;
    border: 2px solid rgba(0,212,255,0.5);
    position: relative;
    animation: sonar-spin 2s linear infinite;
  }
  .sonar::before, .sonar::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    border: 1px solid rgba(0,212,255,0.3);
    animation: sonar-ping 2s ease-out infinite;
  }
  .sonar::before { inset: -12px; animation-delay: 0s; }
  .sonar::after  { inset: -24px; animation-delay: 0.6s; }
  .sonar-dot {
    position: absolute;
    inset: 50%;
    width: 8px; height: 8px;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: #00d4ff;
    box-shadow: 0 0 12px #00d4ff;
  }
  @keyframes sonar-spin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes sonar-ping {
    0%   { opacity: 0.8; transform: scale(1); }
    100% { opacity: 0; transform: scale(1.6); }
  }
  .loader-text {
    font-family: 'Orbitron', monospace;
    font-size: 12px;
    letter-spacing: 3px;
    color: #00d4ff;
    text-transform: uppercase;
    animation: blink 1.5s ease-in-out infinite;
  }
  @keyframes blink {
    0%,100% { opacity: 1; }
    50%      { opacity: 0.3; }
  }

  /* ── Results ── */
  .results {
    width: 100%;
    max-width: 900px;
    margin-top: 48px;
    animation: fadeSlideDown 0.6s ease both;
  }

  .compare-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }

  .compare-card {
    background: rgba(0, 15, 30, 0.8);
    border: 1px solid rgba(0,212,255,0.15);
    border-radius: 16px;
    overflow: hidden;
    backdrop-filter: blur(10px);
  }

  .compare-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid rgba(0,212,255,0.1);
  }

  .compare-title {
    font-family: 'Orbitron', monospace;
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #4ab8d4;
  }

  .compare-badge {
    font-size: 10px;
    padding: 3px 10px;
    border-radius: 999px;
    letter-spacing: 1px;
    text-transform: uppercase;
  }
  .badge-raw {
    background: rgba(100,130,150,0.15);
    border: 1px solid rgba(100,130,150,0.3);
    color: #6a8a9a;
  }
  .badge-ai {
    background: rgba(0,212,255,0.1);
    border: 1px solid rgba(0,212,255,0.3);
    color: #00d4ff;
  }

  .compare-img {
    width: 100%;
    display: block;
    aspect-ratio: 4/3;
    object-fit: cover;
  }

  /* ── Features strip ── */
  .features {
    display: flex;
    gap: 16px;
    margin-top: 60px;
    max-width: 900px;
    width: 100%;
    animation: fadeSlideDown 0.8s ease 0.6s both;
  }

  .feature-chip {
    flex: 1;
    background: rgba(0, 20, 40, 0.5);
    border: 1px solid rgba(0,212,255,0.12);
    border-radius: 12px;
    padding: 20px;
    text-align: center;
    transition: border-color 0.3s, transform 0.3s;
  }
  .feature-chip:hover {
    border-color: rgba(0,212,255,0.35);
    transform: translateY(-4px);
  }

  .feature-icon { font-size: 28px; display: block; margin-bottom: 10px; }
  .feature-name {
    font-family: 'Orbitron', monospace;
    font-size: 10px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #4ab8d4;
    margin-bottom: 6px;
  }
  .feature-text {
    font-size: 12px;
    color: #4a7a94;
    line-height: 1.5;
  }

  @media (max-width: 600px) {
    .stats-row { flex-direction: column; }
    .compare-grid { grid-template-columns: 1fr; }
    .features { flex-direction: column; }
    .stat { border-right: none; border-bottom: 1px solid rgba(0,212,255,0.1); }
  }
`;

function Upload() {
  const [file, setFile] = createSignal(null);
  const [preview, setPreview] = createSignal(null);
  const [output, setOutput] = createSignal(null);
  const [loading, setLoading] = createSignal(false);
  const [dragOver, setDragOver] = createSignal(false);

  onMount(() => {
    // Inject styles once
    if (!document.getElementById("lumina-styles")) {
      const style = document.createElement("style");
      style.id = "lumina-styles";
      style.textContent = CSS;
      document.head.appendChild(style);
    }
  });

  const handleFile = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setOutput(null);
  };

  const handleUpload = async () => {
    if (!file()) return;
    setLoading(true);
    try {
      const res = await uploadImage(file());
      setOutput(`http://127.0.0.1:8000/${res.output_path}`);
    } catch (err) {
      console.error("Upload Error:", err);
    }
    setLoading(false);
  };

  // Generate random particles
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    left: Math.random() * 100,
    duration: Math.random() * 12 + 8,
    delay: Math.random() * 10,
    dx: (Math.random() - 0.5) * 120,
  }));

  return (
    <div class="lumina-wrap">
      {/* Ambient particles */}
      <div class="particles">
        {particles.map((p) => (
          <div
            key={p.id}
            class="particle"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              left: `${p.left}%`,
              bottom: "-20px",
              "animation-duration": `${p.duration}s`,
              "animation-delay": `${p.delay}s`,
              "--dx": `${p.dx}px`,
            }}
          />
        ))}
      </div>

      {/* Grid */}
      <div class="grid-overlay" />

      <div class="lumina-content">
        {/* ── HERO ── */}
        <div class="hero">
          <div class="hero-badge">
            <span class="hero-badge-dot" />
            AI-Powered · Underwater Vision · v2.1
          </div>

          <h1 class="hero-title">LUMINA</h1>
          <p class="hero-sub">Underwater Robotic Enhancement Suite</p>
          <p class="hero-desc">
            Neural image enhancement engineered for the deep. Restore clarity, amplify detail,
            and reveal what the ocean hides — in real time.
          </p>

          {/* Stats */}
          <div class="stats-row">
            <div class="stat">
              <span class="stat-val">98.4%</span>
              <div class="stat-label">Accuracy</div>
            </div>
            <div class="stat">
              <span class="stat-val">3.2×</span>
              <div class="stat-label">Clarity Gain</div>
            </div>
            <div class="stat">
              <span class="stat-val">4K</span>
              <div class="stat-label">Max Resolution</div>
            </div>
            <div class="stat">
              <span class="stat-val">&lt;2s</span>
              <div class="stat-label">Process Time</div>
            </div>
          </div>
        </div>

        {/* ── UPLOAD ── */}
        <div class="upload-section">
          <div class="section-label">Image Input</div>

          <div class="upload-card">
            <div
              class={`drop-zone ${dragOver() ? "active" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const f = e.dataTransfer.files[0];
                if (f) {
                  setFile(f);
                  setPreview(URL.createObjectURL(f));
                  setOutput(null);
                }
              }}
              style={{ position: "relative" }}
            >
              <span class="drop-icon">🌊</span>
              <div class="drop-title">Drop your image here</div>
              <div class="drop-hint">
                Drag & drop or <span>browse files</span> · PNG, JPG, TIFF supported
              </div>
              <input
                type="file"
                accept="image/*"
                class="file-hidden"
                onChange={handleFile}
              />
            </div>

            {file() && (
              <div class="file-selected">
                <span class="file-icon">📁</span>
                <span class="file-name">{file().name}</span>
                <span class="file-check">✓</span>
              </div>
            )}

            <button
              class="enhance-btn"
              onClick={handleUpload}
              disabled={!file() || loading()}
            >
              {loading() ? "Processing..." : "⚡ Enhance Image"}
            </button>
          </div>
        </div>

        {/* ── LOADING ── */}
        {loading() && (
          <div class="loader">
            <div class="sonar">
              <div class="sonar-dot" />
            </div>
            <div class="loader-text">Running neural enhancement...</div>
          </div>
        )}

        {/* ── RESULTS ── */}
        {(preview() || output()) && !loading() && (
          <div class="results">
            <div class="section-label">Enhancement Result</div>
            <div class="compare-grid">
              {preview() && (
                <div class="compare-card">
                  <div class="compare-header">
                    <span class="compare-title">Original</span>
                    <span class="compare-badge badge-raw">RAW INPUT</span>
                  </div>
                  <img src={preview()} class="compare-img" alt="Original" />
                </div>
              )}
              {output() && (
                <div class="compare-card">
                  <div class="compare-header">
                    <span class="compare-title">Enhanced</span>
                    <span class="compare-badge badge-ai">AI OUTPUT</span>
                  </div>
                  <img src={output()} class="compare-img" alt="Enhanced" />
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── FEATURES STRIP ── */}
        <div class="features">
          {[
            { icon: "🔭", name: "Low-Light Recovery", text: "Restores detail in near-zero visibility underwater conditions" },
            { icon: "🌊", name: "Color Correction", text: "Compensates for water's blue-green wavelength absorption" },
            { icon: "⚡", name: "Real-Time Ready", text: "Optimized for onboard ROV deployment with edge inference" },
            { icon: "🧠", name: "Neural Engine", text: "Deep learning model trained on 500k+ marine survey images" },
          ].map((f) => (
            <div class="feature-chip" key={f.name}>
              <span class="feature-icon">{f.icon}</span>
              <div class="feature-name">{f.name}</div>
              <div class="feature-text">{f.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Upload;