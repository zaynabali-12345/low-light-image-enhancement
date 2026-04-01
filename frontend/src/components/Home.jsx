// ================================================
//   LUMINA – Home Page  (SolidJS)
//   All 8 sections: Hero → Before/After → Use Cases
//   → Pipeline → AI Features → Gallery → API → CTA
// ================================================

import { createSignal, onMount, onCleanup, For } from "solid-js";
import "./home.css";

// ─────────────────────────────────────────────────
//  DATA
// ─────────────────────────────────────────────────
const USE_CASES = [
  { icon: "🐠", name: "Marine Research",         desc: "Automate specimen identification and behavioral tracking in turbid deep-sea environments." },
  { icon: "🤖", name: "Underwater Robotics",      desc: "Feed enhanced imagery directly into ROV perception stacks for real-time navigation." },
  { icon: "🚢", name: "Ship Hull Inspection",     desc: "Detect micro-corrosion and surface defects invisible to standard optical sensors." },
  { icon: "🪸", name: "Coral Reef Monitoring",    desc: "Track bleaching events and biodiversity changes with centimeter-level clarity." },
  { icon: "🎥", name: "Underwater Filmmaking",    desc: "Eliminate post-processing bottlenecks — AI enhancement happens at capture time." },
];

const PIPELINE_STEPS = [
  { icon: "📁", num: "01", title: "Upload",     desc: "Drag in any underwater image — RAW, TIFF, JPG" },
  { icon: "🔄", num: "02", title: "Preprocess", desc: "Auto white-balance & depth-map extraction" },
  { icon: "🧠", num: "03", title: "AI Enhance", desc: "Neural model runs 47 enhancement passes" },
  { icon: "🔍", num: "04", title: "Reconstruct",desc: "Detail synthesis at up to 4× native resolution" },
  { icon: "⬇️", num: "05", title: "Export",     desc: "Download / stream via API in any format" },
];

const AI_FEATURES = [
  { icon: "💡", tag: "Core",     name: "Low-Light Recovery",      desc: "Restores detail from near-zero-lux footage using physics-informed illumination modeling." },
  { icon: "🎨", tag: "Color",    name: "Spectral Correction",      desc: "Compensates for wavelength absorption at depth — water-column accurate across 0–200 m." },
  { icon: "🌊", tag: "Signal",   name: "Turbidity Removal",        desc: "Scattering estimation isolates subject from suspended particulates in real time." },
  { icon: "🔬", tag: "Detail",   name: "Detail Reconstruction",    desc: "Hallucination-free super-resolution trained on 500k+ labeled marine survey frames." },
  { icon: "📐", tag: "Spatial",  name: "Depth-Aware Enhancement",  desc: "Per-plane enhancement weights adapt automatically to distance from the lens." },
  { icon: "⚡", tag: "Edge",     name: "Edge Inference Ready",     desc: "ONNX-exported model runs on Jetson Orin & Raspberry Pi CM4 at 24 fps." },
];

const GALLERY_ITEMS = [
  { caption: "Deep-sea coral, 80 m", wide: true },
  { caption: "ROV hull scan" },
  { caption: "Reef transect survey" },
  { caption: "Turbid estuary footage" },
  { caption: "Specimen ID — low light" },
];

// ─────────────────────────────────────────────────
//  BEFORE/AFTER SLIDER
// ─────────────────────────────────────────────────
const SliderComparison = () => {
  const [split, setSplit] = createSignal(50);
  let wrapRef;
  let dragging = false;

  const calcSplit = (clientX) => {
    const rect = wrapRef.getBoundingClientRect();
    const pct  = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setSplit(pct);
  };

  const onMouseDown = (e) => { dragging = true; calcSplit(e.clientX); };
  const onMouseMove = (e) => { if (dragging) calcSplit(e.clientX); };
  const onMouseUp   = ()  => { dragging = false; };

  const onTouchStart = (e) => { dragging = true; calcSplit(e.touches[0].clientX); };
  const onTouchMove  = (e) => { if (dragging) calcSplit(e.touches[0].clientX); };
  const onTouchEnd   = ()  => { dragging = false; };

  onMount(() => {
    window.addEventListener("mouseup",    onMouseUp);
    window.addEventListener("mousemove",  onMouseMove);
    window.addEventListener("touchend",   onTouchEnd);
    window.addEventListener("touchmove",  onTouchMove, { passive: true });
  });

  onCleanup(() => {
    window.removeEventListener("mouseup",   onMouseUp);
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("touchend",  onTouchEnd);
    window.removeEventListener("touchmove", onTouchMove);
  });

  return (
    <div
      ref={wrapRef}
      class="lh-slider-wrap"
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      {/* AFTER (AI enhanced) – full width base layer */}
      <div class="lh-slider-after">
        <img
          src="https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=1200&q=80"
          alt="AI Enhanced"
        />
      </div>

      {/* BEFORE (raw) – clipped to left side */}
      <div
        class="lh-slider-before"
        style={{ "clip-path": `inset(0 ${100 - split()}% 0 0)` }}
      >
        {/* Simulate "before" look with CSS filter */}
        <img
          src="https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=1200&q=80"
          alt="Raw Input"
          style={{ filter: "brightness(0.45) saturate(0.3) hue-rotate(180deg) contrast(0.75)" }}
        />
      </div>

      {/* Divider */}
      <div
        class="lh-slider-divider"
        style={{ left: `${split()}%` }}
      />

      {/* Handle */}
      <div
        class="lh-slider-handle"
        style={{ left: `${split()}%` }}
      >
        ⇔
      </div>

      {/* Labels */}
      <span class="lh-slider-badge lh-slider-badge--before">Raw Input</span>
      <span class="lh-slider-badge lh-slider-badge--after">AI Enhanced</span>
    </div>
  );
};

// ─────────────────────────────────────────────────
//  PARTICLES
// ─────────────────────────────────────────────────
const Particles = () => {
  const particles = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    size:     Math.random() * 2.5 + 0.8,
    left:     Math.random() * 100,
    duration: Math.random() * 14 + 9,
    delay:    Math.random() * 12,
    dx:       (Math.random() - 0.5) * 100,
  }));

  return (
    <div class="lh-particles">
      <For each={particles}>
        {(p) => (
          <div
            class="lh-particle"
            style={{
              width:  `${p.size}px`,
              height: `${p.size}px`,
              left:   `${p.left}%`,
              bottom: "-20px",
              "--pdx": `${p.dx}px`,
              "animation-duration": `${p.duration}s`,
              "animation-delay":    `${p.delay}s`,
            }}
          />
        )}
      </For>
    </div>
  );
};

// ─────────────────────────────────────────────────
//  GALLERY PLACEHOLDER (ocean-tinted placeholders)
// ─────────────────────────────────────────────────
const GalleryImg = (props) => (
  <div class={`lh-gallery-item${props.wide ? " lh-gallery-wide" : ""}`}>
    <img
      class="lh-gallery-img"
      src={`https://picsum.photos/seed/ocean${props.seed}/800/600`}
      alt={props.caption}
      loading="lazy"
    />
    <div class="lh-gallery-overlay" />
    <span class="lh-gallery-caption">{props.caption}</span>
  </div>
);

// ─────────────────────────────────────────────────
//  HOME PAGE
// ─────────────────────────────────────────────────
const Home = () => {
  return (
    <div class="lh-page">
      {/* ── Background layers ── */}
      <div class="lh-grid" />
      <div class="lh-orbs">
        <div class="lh-orb lh-orb-1" />
        <div class="lh-orb lh-orb-2" />
        <div class="lh-orb lh-orb-3" />
      </div>
      <Particles />

      <div class="lh-content">

        {/* ════════════════════════════════════
            §1  HERO
        ════════════════════════════════════ */}
        <section class="lh-hero">
          <div class="lh-hero-badge">
            <span class="lh-hero-badge-dot" />
            AI-Powered · Underwater Vision · v2.1
          </div>

          <h1 class="lh-hero-title">LUMINA</h1>
          <p class="lh-hero-sub">Underwater Robotic Enhancement Suite</p>
          <p class="lh-hero-desc">
            Reveal the ocean's hidden details. Neural image enhancement engineered
            for the deep — restore clarity, amplify structure, and surface what the
            ocean conceals, in real time.
          </p>

          <div class="lh-hero-ctas">
            <a class="lh-btn-primary" href="/upload">
              🚀 Try Demo
            </a>
            <a class="lh-btn-secondary" href="#showcase">
              🎥 Watch Simulation
            </a>
          </div>

          {/* Stats */}
          <div class="lh-stats">
            <div class="lh-stat">
              <span class="lh-stat-val">98.4%</span>
              <div class="lh-stat-lbl">Accuracy</div>
            </div>
            <div class="lh-stat">
              <span class="lh-stat-val">3.2×</span>
              <div class="lh-stat-lbl">Clarity Gain</div>
            </div>
            <div class="lh-stat">
              <span class="lh-stat-val">4K</span>
              <div class="lh-stat-lbl">Max Resolution</div>
            </div>
            <div class="lh-stat">
              <span class="lh-stat-val">&lt;2s</span>
              <div class="lh-stat-lbl">Process Time</div>
            </div>
          </div>

          <div class="lh-scroll-hint">
            <div class="lh-scroll-line" />
            Scroll to explore
          </div>
        </section>

        {/* ════════════════════════════════════
            §2  BEFORE / AFTER SHOWCASE
        ════════════════════════════════════ */}
        <section class="lh-showcase" id="showcase">
          <div class="lh-section-label">Before &amp; After</div>
          <h2 class="lh-section-title">
            See the <span>Difference</span>
          </h2>
          <p class="lh-section-desc">
            Drag the slider to compare raw underwater footage against LUMINA's
            real-time neural enhancement.
          </p>

          <SliderComparison />

          {/* Example thumbnails */}
          <div class="lh-examples">
            {["Coral Reef", "ROV Footage", "Hull Scan"].map((label, i) => (
              <div class="lh-example-thumb">
                <img
                  src={`https://picsum.photos/seed/thumb${i + 10}/400/300`}
                  alt={label}
                  style={{ filter: "hue-rotate(180deg) saturate(0.6) brightness(0.75)" }}
                />
                <div class="lh-example-label">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ════════════════════════════════════
            §3  USE CASES
        ════════════════════════════════════ */}
        <section class="lh-section">
          <div class="lh-section-label">Applications</div>
          <h2 class="lh-section-title">Built for the <span>Deep</span></h2>
          <p class="lh-section-desc">
            LUMINA powers real-world workflows across marine science,
            industrial inspection, and aquatic media production.
          </p>

          <div class="lh-usecases">
            <For each={USE_CASES}>
              {(uc) => (
                <div class="lh-usecase">
                  <span class="lh-usecase-icon">{uc.icon}</span>
                  <div class="lh-usecase-name">{uc.name}</div>
                  <p class="lh-usecase-desc">{uc.desc}</p>
                </div>
              )}
            </For>
          </div>
        </section>

        {/* ════════════════════════════════════
            §4  HOW IT WORKS
        ════════════════════════════════════ */}
        <section class="lh-section">
          <div class="lh-section-label">Process</div>
          <h2 class="lh-section-title">How It <span>Works</span></h2>
          <p class="lh-section-desc">
            Five intelligent steps — from raw file to publication-ready
            enhanced image in under two seconds.
          </p>

          <div class="lh-pipeline">
            <For each={PIPELINE_STEPS}>
              {(step, i) => (
                <div class="lh-pipeline-step">
                  <div
                    class="lh-pipeline-node"
                    style={{ "--step-i": i() }}
                  >
                    {step.icon}
                    <span class="lh-pipeline-num">{step.num}</span>
                  </div>
                  <div class="lh-pipeline-title">{step.title}</div>
                  <p class="lh-pipeline-desc">{step.desc}</p>
                </div>
              )}
            </For>
          </div>
        </section>

        {/* ════════════════════════════════════
            §5  AI FEATURES
        ════════════════════════════════════ */}
        <section class="lh-section">
          <div class="lh-section-label">Capabilities</div>
          <h2 class="lh-section-title">The <span>Neural Stack</span></h2>
          <p class="lh-section-desc">
            Six purpose-built enhancement modules — each a specialist model
            fine-tuned on domain-specific underwater data.
          </p>

          <div class="lh-features">
            <For each={AI_FEATURES}>
              {(feat) => (
                <div class="lh-feature">
                  <div class="lh-feature-icon-wrap">{feat.icon}</div>
                  <div class="lh-feature-body">
                    <div class="lh-feature-name">{feat.name}</div>
                    <p class="lh-feature-desc">{feat.desc}</p>
                    <span class="lh-feature-tag">{feat.tag} module</span>
                  </div>
                </div>
              )}
            </For>
          </div>
        </section>

        {/* ════════════════════════════════════
            §6  GALLERY
        ════════════════════════════════════ */}
        <section class="lh-section">
          <div class="lh-section-label">Gallery</div>
          <h2 class="lh-section-title">Results in the <span>Wild</span></h2>
          <p class="lh-section-desc">
            Every image below was enhanced by LUMINA from degraded,
            low-visibility source footage.
          </p>

          <div class="lh-gallery">
            <GalleryImg seed={1}  caption="Deep-sea coral, 80 m" wide />
            <GalleryImg seed={2}  caption="ROV hull scan" />
            <GalleryImg seed={3}  caption="Reef transect survey" />
            <GalleryImg seed={4}  caption="Turbid estuary footage" />
            <GalleryImg seed={5}  caption="Specimen ID — low light" />
          </div>
        </section>

        {/* ════════════════════════════════════
            §7  API / DEVELOPER
        ════════════════════════════════════ */}
        <section class="lh-section">
          <div class="lh-api-grid">
            {/* Left: copy */}
            <div class="lh-api-info">
              <div class="lh-section-label" style={{ "justify-content": "flex-start", "max-width": "200px" }}>
                Developer API
              </div>
              <h2 class="lh-api-title">
                Integrate <span>LUMINA</span> into Your<br />Robotics Pipeline
              </h2>
              <p class="lh-api-desc">
                REST API, Python SDK, and ONNX export. Drop LUMINA's enhancement
                kernel directly into ROS2, ArduSub, or any edge-compute stack —
                three lines of code from deployment to inference.
              </p>

              <div class="lh-api-badges">
                {["REST API", "Python SDK", "ROS2 Ready", "ONNX Export", "Docker Image"].map((b) => (
                  <span class="lh-api-badge">
                    <span class="lh-api-badge-dot" />
                    {b}
                  </span>
                ))}
              </div>

              <div style={{ "margin-top": "32px", display: "flex", gap: "12px", "flex-wrap": "wrap" }}>
                <a class="lh-btn-primary" href="/docs">
                  View Docs →
                </a>
                <a class="lh-btn-secondary" href="/api">
                  API Reference
                </a>
              </div>
            </div>

            {/* Right: code card */}
            <div class="lh-code-card">
              <div class="lh-code-header">
                <div class="lh-code-dot" />
                <div class="lh-code-dot" />
                <div class="lh-code-dot" />
                <span class="lh-code-filename">lumina_enhance.py</span>
              </div>
              <pre class="lh-code-body"><code>
<span class="cm"># pip install lumina-sdk</span>{"\n"}
<span class="kw">import</span> lumina{"\n\n"}

<span class="cm"># Initialize with your API key</span>{"\n"}
client = lumina.<span class="fn">Client</span>(<span class="str">"lmn_sk_xxxxxxxx"</span>){"\n\n"}

<span class="cm"># Enhance an image in one line</span>{"\n"}
result = client.<span class="fn">enhance</span>({"\n"}
{"    "}image=<span class="str">"./rov_frame_0847.jpg"</span>,{"\n"}
{"    "}mode=<span class="str">"deep-sea"</span>,{"\n"}
{"    "}upscale=<span class="num">2</span>,{"\n"}
{"    "}depth_m=<span class="num">48</span>,{"\n"}
){"\n\n"}

<span class="cm"># Outputs a PIL Image + metadata</span>{"\n"}
result.image.<span class="fn">save</span>(<span class="str">"enhanced.png"</span>){"\n"}
<span class="fn">print</span>(result.metrics){"\n"}
<span class="cm"># {"{"}'clarity_gain': 3.2, 'snr_db': 28.4{"}"}</span>
              </code></pre>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════
            §8  FINAL CTA
        ════════════════════════════════════ */}
        <section class="lh-cta-section">
          <div class="lh-cta-glow" />
          <div class="lh-section-label" style={{ "justify-content": "center" }}>
            Get Started
          </div>
          <h2 class="lh-cta-title">
            Start Enhancing<br />
            <span>Now</span>
          </h2>
          <p class="lh-cta-desc">
            Upload your first image free — no account required.
            Integrate into production in under ten minutes.
          </p>
          <div class="lh-cta-btns">
            <a class="lh-btn-primary" href="/upload">
              🚀 Try Demo — It's Free
            </a>
            <a class="lh-btn-secondary" href="/docs">
              Read the Docs
            </a>
          </div>
        </section>

      </div>{/* /lh-content */}
    </div>
  );
};

export default Home;