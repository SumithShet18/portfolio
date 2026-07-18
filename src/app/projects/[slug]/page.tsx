import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/lib/projects";
import { caseStudies } from "@/content/case-studies";
import { Eyebrow, Tag } from "@/components/ui";
import { CodeWindow } from "@/components/code-window";
import { PipelineDiagram } from "@/components/pipeline-diagram";
import { EmotionChart } from "@/components/emotion-chart";
import { TelemetryDisplay } from "@/components/telemetry-display";
import { Waveform } from "@/components/waveform";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

const codeSnippets: Record<string, { filename: string; code: string }[]> = {
  cardioedge: [
    {
      filename: "inference.py",
      code: `import paho.mqtt.client as mqtt
import numpy as np
import tensorrt as trt

ENGINE_PATH = "/models/ecg-cnn-lstm.engine"
MQTT_TOPIC = "ecg/raw/+"

def on_message(client, userdata, msg):
    segment = np.frombuffer(
        msg.payload, dtype=np.float32
    ).reshape(1, 1, 360)
    output = engine.run(segment)
    label = np.argmax(output)
    if label != 0:
        client.publish("ecg/alert", str(label))

engine = trt.Runtime(
    trt.Logger()
).deserialize_cuda_engine(
    open(ENGINE_PATH, "rb").read()
)

client = mqtt.Client()
client.on_message = on_message
client.connect("localhost")
client.subscribe(MQTT_TOPIC)
client.loop_forever()`,
    },
    {
      filename: "docker-compose.yml",
      code: `version: "3.8"
services:
  broker:
    image: eclipse-mosquitto:2
    ports: ["1883:1883"]
    volumes:
      - ./mosquitto.conf:/mosquitto/config/mosquitto.conf

  timescaledb:
    image: timescale/timescaledb:latest-pg14
    environment:
      POSTGRES_DB: ecg
      POSTGRES_PASSWORD: \${DB_PASSWORD}
    ports: ["5432:5432"]

  grafana:
    image: grafana/grafana:latest
    ports: ["3000:3000"]
    depends_on: [timescaledb]`,
    },
  ],
  emotisense: [
    {
      filename: "fusion.py",
      code: `import torch
import torch.nn as nn

class CrossAttentionFusion(nn.Module):
    """Text=query, audio=key/value; gated residual."""

    def __init__(self, dim=768, heads=8):
        super().__init__()
        self.text_norm = nn.LayerNorm(dim)
        self.audio_norm = nn.LayerNorm(dim)
        self.attn = nn.MultiheadAttention(
            dim, heads, batch_first=True
        )
        self.gate = nn.Linear(dim * 2, dim)

    def forward(self, text, audio):
        t = self.text_norm(text)
        a = self.audio_norm(audio)
        attended, _ = self.attn(
            query=t, key=a, value=a
        )
        g = torch.sigmoid(
            self.gate(torch.cat([t, attended], -1))
        )
        fused = t + g * attended
        # modality split for XAI (L2 on same scale)
        t_mag = t.norm(dim=-1)
        a_mag = attended.norm(dim=-1)
        text_pct = t_mag / (t_mag + a_mag + 1e-8)
        return fused, text_pct`,
    },
    {
      filename: "pipeline.py",
      code: `# Audio-only entry (Whisper → MentalBERT + HuBERT)
# labels: angry, happy, sad, neutral, frustrated
from faster_whisper import WhisperModel

whisper = WhisperModel("base")
# transcript, _ = whisper.transcribe(wav, vad_filter=True)

# MentalBERT (bert-base-uncased, last 3 FT)
# text_emb = mean_pool(mentalbert(**tok))

# HuBERT (hubert-base-ls960, last 3 FT)
# audio_emb = mean_pool(hubert(wav_16k))

# fused, text_pct = fusion(text_emb, audio_emb)
# logits = classifier(fused)  # Linear 768→256→5
# probs = softmax(logits)

# Held-out IEMOCAP (Session 5 test):
#   Accuracy 65.17% · Macro F1 64.90%
# Ablation: text 56.5% | audio 50.4% | fusion 61.8%`,
    },
  ],
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: `${project.tagline} — project by Sumith S Shet.`,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const slug = (await params).slug;
  const project = getProject(slug);
  if (!project) notFound();

  const cs = caseStudies[slug];
  const snippets = codeSnippets[slug];

  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-28 sm:pt-32">
      <Link
        href="/projects"
        className="eyebrow inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
      >
        ← Back to projects
      </Link>

      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <Eyebrow>{project.domain}</Eyebrow>
          <span className="font-mono text-xs text-muted tabular-nums">
            {project.year}
          </span>
          <span
            className={
              project.status === "shipped"
                ? "chip chip-active"
                : "chip"
            }
          >
            {project.status}
          </span>
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          {project.tagline}
        </p>

        <div className="mt-5 flex flex-wrap gap-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-accent"
            >
              GitHub ↗
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-wider text-accent transition-colors hover:text-accent-secondary"
            >
              Live demo ↗
            </a>
          )}
        </div>

        {project.metrics.length > 0 && (
          <div className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.04]">
            {project.metrics.map((m) => (
              <div key={m.label} className="bg-background/80 px-4 py-4">
                <p
                  className="font-display text-xl font-bold text-accent sm:text-2xl"
                  data-tnum
                >
                  {m.value}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {cs && (
        <>
          <section className="mt-14 glow-card rounded-xl p-6 sm:p-8">
            <h2 className="eyebrow text-accent">Context</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {cs.context}
            </p>
          </section>

          <section className="mt-4 glow-card rounded-xl p-6 sm:p-8">
            <h2 className="eyebrow text-accent">Approach</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {cs.approach}
            </p>
          </section>

          {slug === "cardioedge" && (
            <section className="mt-10">
              <TelemetryDisplay />
            </section>
          )}

          {slug === "emotisense" && (
            <section className="mt-10">
              <EmotionChart />
            </section>
          )}

          {snippets && (
            <section className="mt-10 space-y-4">
              {snippets.map((s) => (
                <CodeWindow
                  key={s.filename}
                  filename={s.filename}
                  code={s.code}
                />
              ))}
            </section>
          )}

          <div className="mt-10" aria-hidden="true">
            <Waveform variant="divider" amplitude={2} />
          </div>

          {cs.stages && (
            <section className="mt-10">
              <h2 className="font-display text-lg font-bold tracking-tight text-foreground">
                Pipeline
              </h2>
              <div className="mt-6">
                <PipelineDiagram stages={cs.stages} variant="vertical" />
              </div>
            </section>
          )}

          {slug === "emotisense" && (
            <section className="mt-10">
              <h2 className="font-display text-lg font-bold tracking-tight text-foreground">
                Architecture
              </h2>
              <div className="mt-6">
                <PipelineDiagram variant="dual-branch" />
              </div>
            </section>
          )}

          <div className="mt-10" aria-hidden="true">
            <Waveform variant="divider" amplitude={2} />
          </div>

          <section className="mt-10 rounded-xl border border-accent-hot/20 bg-accent-hot/5 p-6">
            <span className="eyebrow text-accent-hot">Wrong turn</span>
            <h3 className="mt-2 font-display text-base font-bold text-foreground">
              {cs.wrongTurn.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {cs.wrongTurn.description}
            </p>
          </section>

          <section className="mt-4 rounded-xl border border-accent/25 bg-accent/5 p-6">
            <span className="eyebrow text-accent">Result</span>
            <h3 className="mt-2 font-display text-base font-bold text-foreground">
              {cs.result.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {cs.result.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 text-sm text-muted"
                >
                  <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_rgba(46,230,166,0.6)]" />
                  {pt}
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      {!cs && (
        <section className="mt-12 glow-card rounded-xl p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-muted">
            {project.summary}
          </p>
        </section>
      )}

      <section className="mt-12 border-t border-white/[0.06] pt-8">
        <h2 className="eyebrow text-muted">Stack</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/projects" className="btn-ghost">
          ← All projects
        </Link>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            Open on GitHub ↗
          </a>
        )}
        <Link href="/contact" className="btn-primary">
          Discuss this work
        </Link>
      </div>
    </div>
  );
}
