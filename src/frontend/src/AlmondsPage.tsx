import { useRef } from "react";

// ─── A4 dimensions at 96dpi: 794 × 1123px ───────────────────────────────────

export default function AlmondsPage() {
  const printRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="min-h-screen flex flex-col items-center gap-12 py-12 px-4"
      style={{ background: "oklch(0.94 0.02 80)" }}
    >
      {/* Print button */}
      <div className="w-full max-w-[794px] flex justify-end">
        <button
          type="button"
          data-ocid="almonds.primary_button"
          onClick={() => window.print()}
          className="flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all hover:scale-105 active:scale-95"
          style={{
            background: "oklch(0.45 0.12 60)",
            color: "oklch(0.97 0.02 80)",
            boxShadow: "0 2px 12px oklch(0.45 0.12 60 / 0.35)",
          }}
        >
          🖨 Print / Save as PDF
        </button>
      </div>

      <div
        ref={printRef}
        className="a4-pages flex flex-col items-center gap-12"
      >
        {/* ═══════════════════════════════════════════════════════════ */}
        {/* PAGE 1 — Almonds Info Sheet                               */}
        {/* ═══════════════════════════════════════════════════════════ */}
        <article
          data-ocid="almonds.card"
          className="relative overflow-hidden"
          style={{
            width: "794px",
            minHeight: "1123px",
            background: "#fff",
            boxShadow: "0 8px 40px oklch(0.3 0.05 60 / 0.18)",
            fontFamily: "'Crimson Pro', Georgia, serif",
            pageBreakAfter: "always",
          }}
        >
          {/* Top accent bar */}
          <div
            className="absolute top-0 left-0 right-0 h-2"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.55 0.14 65), oklch(0.72 0.14 80), oklch(0.55 0.14 65))",
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-2"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.55 0.14 65), oklch(0.72 0.14 80), oklch(0.55 0.14 65))",
            }}
          />

          {/* Corner decorations */}
          <img
            src="/assets/generated/almond-decoration-transparent.dim_400x400.png"
            alt=""
            className="absolute opacity-20 pointer-events-none"
            style={{
              width: 140,
              top: -10,
              right: -10,
              transform: "rotate(90deg)",
            }}
          />
          <img
            src="/assets/generated/almond-decoration-transparent.dim_400x400.png"
            alt=""
            className="absolute opacity-20 pointer-events-none"
            style={{
              width: 140,
              bottom: -10,
              left: -10,
              transform: "rotate(270deg)",
            }}
          />

          <div className="px-16 pt-12 pb-14">
            {/* Hero image */}
            <div
              className="w-full rounded-2xl overflow-hidden mb-8"
              style={{
                height: 240,
                boxShadow: "0 4px 20px oklch(0.45 0.12 60 / 0.15)",
              }}
            >
              <img
                src="/assets/generated/almonds-hero.dim_800x400.png"
                alt="Almonds"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Title */}
            <div className="text-center mb-8">
              <h1
                className="font-bold tracking-wide mb-1"
                style={{
                  fontSize: 38,
                  color: "oklch(0.30 0.08 60)",
                  fontFamily: "'Playfair Display', Georgia, serif",
                  letterSpacing: "0.05em",
                }}
              >
                The Almond
              </h1>
              <p
                style={{
                  fontSize: 14,
                  color: "oklch(0.52 0.08 65)",
                  fontStyle: "italic",
                }}
              >
                <em>Prunus dulcis</em> · Nutrition Assignment
              </p>
              <div
                className="mx-auto mt-3"
                style={{
                  width: 80,
                  height: 2,
                  background:
                    "linear-gradient(90deg, transparent, oklch(0.65 0.14 70), transparent)",
                }}
              />
            </div>

            {/* Two-column body */}
            <div
              className="grid gap-x-10"
              style={{
                gridTemplateColumns: "1fr 1fr",
                fontSize: 13.5,
                color: "oklch(0.25 0.04 60)",
                lineHeight: 1.75,
              }}
            >
              {/* Left column */}
              <div className="flex flex-col gap-5">
                <section>
                  <h2
                    className="font-bold mb-1"
                    style={{
                      fontSize: 15,
                      color: "oklch(0.45 0.13 65)",
                      fontFamily: "'Playfair Display', Georgia, serif",
                      borderBottom: "1px solid oklch(0.80 0.06 70)",
                      paddingBottom: 4,
                    }}
                  >
                    🌿 What Are Almonds?
                  </h2>
                  <p>
                    Almonds are the edible seeds of <em>Prunus dulcis</em>, a
                    tree native to the Middle East and South Asia. Technically a
                    drupe (stone fruit) rather than a true nut, almonds are
                    encased in a hard outer shell. They are one of the world's
                    most cultivated and consumed tree nuts, prized for their
                    mild, buttery flavour and impressive nutritional profile.
                  </p>
                </section>

                <section>
                  <h2
                    className="font-bold mb-1"
                    style={{
                      fontSize: 15,
                      color: "oklch(0.45 0.13 65)",
                      fontFamily: "'Playfair Display', Georgia, serif",
                      borderBottom: "1px solid oklch(0.80 0.06 70)",
                      paddingBottom: 4,
                    }}
                  >
                    🧪 Nutritional Composition (per 28g / 1 oz)
                  </h2>
                  <table
                    className="w-full"
                    style={{ borderCollapse: "collapse", fontSize: 13 }}
                  >
                    <tbody>
                      {[
                        ["Calories", "164 kcal"],
                        ["Total Fat", "14.2 g"],
                        ["— Monounsaturated", "8.8 g"],
                        ["— Polyunsaturated", "3.5 g"],
                        ["Protein", "6 g"],
                        ["Carbohydrates", "6.1 g"],
                        ["Dietary Fibre", "3.5 g"],
                        ["Vitamin E", "7.3 mg (48% DV)"],
                        ["Magnesium", "76 mg (18% DV)"],
                        ["Calcium", "76 mg (6% DV)"],
                        ["Iron", "1.1 mg (6% DV)"],
                      ].map(([k, v], i) => (
                        <tr
                          key={k}
                          style={{
                            background:
                              i % 2 === 0
                                ? "oklch(0.96 0.02 75)"
                                : "transparent",
                          }}
                        >
                          <td
                            style={{
                              padding: "3px 6px",
                              color: "oklch(0.30 0.06 60)",
                            }}
                          >
                            {k}
                          </td>
                          <td
                            style={{
                              padding: "3px 6px",
                              textAlign: "right",
                              fontWeight: 600,
                              color: "oklch(0.42 0.12 65)",
                            }}
                          >
                            {v}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>
              </div>

              {/* Right column */}
              <div className="flex flex-col gap-5">
                <section>
                  <h2
                    className="font-bold mb-1"
                    style={{
                      fontSize: 15,
                      color: "oklch(0.45 0.13 65)",
                      fontFamily: "'Playfair Display', Georgia, serif",
                      borderBottom: "1px solid oklch(0.80 0.06 70)",
                      paddingBottom: 4,
                    }}
                  >
                    💪 Health Benefits
                  </h2>
                  <ul
                    className="list-none flex flex-col gap-1"
                    style={{ paddingLeft: 0 }}
                  >
                    {[
                      {
                        icon: "❤️",
                        text: "Heart Health — rich in monounsaturated fats that lower LDL cholesterol",
                      },
                      {
                        icon: "🦴",
                        text: "Bone Strength — high calcium and magnesium support bone density",
                      },
                      {
                        icon: "🩺",
                        text: "Blood Sugar — low glycaemic index helps regulate glucose levels",
                      },
                      {
                        icon: "🧠",
                        text: "Brain Function — Vitamin E acts as a neuroprotective antioxidant",
                      },
                      {
                        icon: "⚖️",
                        text: "Weight Management — high satiety index reduces overall calorie intake",
                      },
                      {
                        icon: "✨",
                        text: "Skin & Hair — Vitamin E and biotin promote healthy skin and hair growth",
                      },
                    ].map(({ icon, text }) => (
                      <li key={text} className="flex items-start gap-2">
                        <span style={{ flexShrink: 0 }}>{icon}</span>
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h2
                    className="font-bold mb-1"
                    style={{
                      fontSize: 15,
                      color: "oklch(0.45 0.13 65)",
                      fontFamily: "'Playfair Display', Georgia, serif",
                      borderBottom: "1px solid oklch(0.80 0.06 70)",
                      paddingBottom: 4,
                    }}
                  >
                    🍽 Common Uses
                  </h2>
                  <p>
                    Almonds are extraordinarily versatile. They are eaten raw,
                    roasted, or blanched as a snack, and processed into almond
                    milk, almond flour, almond butter, and almond oil. They
                    feature prominently in Mediterranean, Middle Eastern, and
                    South Asian cuisines — from marzipan confections and
                    Moroccan tagines to Indian biryanis and Italian amaretti
                    biscuits. Almond flour is a popular gluten-free baking
                    alternative.
                  </p>
                </section>

                <section>
                  <h2
                    className="font-bold mb-1"
                    style={{
                      fontSize: 15,
                      color: "oklch(0.45 0.13 65)",
                      fontFamily: "'Playfair Display', Georgia, serif",
                      borderBottom: "1px solid oklch(0.80 0.06 70)",
                      paddingBottom: 4,
                    }}
                  >
                    🌍 Origin & Production
                  </h2>
                  <p>
                    California produces approximately 80% of the world's
                    almonds. Other major producers include Spain, Iran, Morocco,
                    and Australia. Almond trees require a dry Mediterranean
                    climate with cool winters and hot, dry summers, and are
                    typically harvested in August and September.
                  </p>
                </section>
              </div>
            </div>

            {/* Did you know callout */}
            <div
              className="mt-8 rounded-xl px-6 py-4 flex items-start gap-4"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.96 0.04 75), oklch(0.93 0.06 70))",
                border: "1px solid oklch(0.82 0.08 70)",
              }}
            >
              <span style={{ fontSize: 28, flexShrink: 0 }}>💡</span>
              <p
                style={{
                  fontSize: 13.5,
                  color: "oklch(0.28 0.06 60)",
                  lineHeight: 1.7,
                }}
              >
                <strong style={{ color: "oklch(0.40 0.12 65)" }}>
                  Did you know?
                </strong>{" "}
                A single handful of almonds (about 23 kernels) contains as much
                calcium as ¼ cup of milk, more fibre than most granola bars, and
                nearly half your daily Vitamin E requirement — making it one of
                the most nutrient-dense snacks per calorie available.
              </p>
            </div>

            {/* Footer */}
            <div
              className="mt-8 text-center"
              style={{ fontSize: 11, color: "oklch(0.60 0.05 65)" }}
            >
              Nutrition Assignment · {new Date().getFullYear()} ·{" "}
              <a
                href="https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral"
                target="_blank"
                rel="noreferrer"
                style={{ color: "oklch(0.50 0.10 65)" }}
              >
                Built with caffeine.ai
              </a>
            </div>
          </div>
        </article>

        {/* ═══════════════════════════════════════════════════════════ */}
        {/* PAGE 2 — Decorative Front Page / Menu Card                */}
        {/* ═══════════════════════════════════════════════════════════ */}
        <article
          data-ocid="almonds.panel"
          className="relative overflow-hidden"
          style={{
            width: "794px",
            minHeight: "1123px",
            background: "#fefdf9",
            boxShadow: "0 8px 40px oklch(0.3 0.05 60 / 0.18)",
            fontFamily: "'Playfair Display', Georgia, serif",
            pageBreakAfter: "always",
          }}
        >
          {/* Full-bleed decorative border frame overlay */}
          <img
            src="/assets/generated/almond-border-frame-transparent.dim_794x1123.png"
            alt=""
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ objectFit: "cover", opacity: 0.88, zIndex: 0 }}
          />

          {/* Extra corner flourishes */}
          <img
            src="/assets/generated/almond-decoration-transparent.dim_400x400.png"
            alt=""
            className="absolute pointer-events-none"
            style={{ width: 180, top: -8, left: -8, opacity: 0.55, zIndex: 1 }}
          />
          <img
            src="/assets/generated/almond-decoration-transparent.dim_400x400.png"
            alt=""
            className="absolute pointer-events-none"
            style={{
              width: 180,
              top: -8,
              right: -8,
              transform: "scaleX(-1)",
              opacity: 0.55,
              zIndex: 1,
            }}
          />
          <img
            src="/assets/generated/almond-decoration-transparent.dim_400x400.png"
            alt=""
            className="absolute pointer-events-none"
            style={{
              width: 180,
              bottom: -8,
              left: -8,
              transform: "scaleY(-1)",
              opacity: 0.55,
              zIndex: 1,
            }}
          />
          <img
            src="/assets/generated/almond-decoration-transparent.dim_400x400.png"
            alt=""
            className="absolute pointer-events-none"
            style={{
              width: 180,
              bottom: -8,
              right: -8,
              transform: "scale(-1,-1)",
              opacity: 0.55,
              zIndex: 1,
            }}
          />

          {/* Content layer */}
          <div
            className="relative flex flex-col h-full"
            style={{ minHeight: 1123, zIndex: 2 }}
          >
            {/* Top title area */}
            <div className="text-center pt-24 px-20">
              <p
                style={{
                  fontSize: 13,
                  letterSpacing: "0.35em",
                  color: "oklch(0.55 0.10 65)",
                  textTransform: "uppercase",
                  fontFamily: "'Crimson Pro', Georgia, serif",
                  marginBottom: 8,
                }}
              >
                Nutrition Assignment
              </p>
              <h1
                style={{
                  fontSize: 52,
                  fontWeight: 700,
                  color: "oklch(0.28 0.08 58)",
                  lineHeight: 1.1,
                  letterSpacing: "0.03em",
                  marginBottom: 10,
                }}
              >
                Almonds
              </h1>
              <div
                className="mx-auto"
                style={{
                  width: 100,
                  height: 2,
                  background:
                    "linear-gradient(90deg, transparent, oklch(0.60 0.14 70), transparent)",
                  marginBottom: 10,
                }}
              />
              <p
                style={{
                  fontSize: 15,
                  fontStyle: "italic",
                  color: "oklch(0.50 0.08 65)",
                }}
              >
                <em>Prunus dulcis</em>
              </p>
            </div>

            {/* CENTER — open writing space */}
            <div
              className="flex-1 mx-auto flex flex-col"
              style={{
                width: "calc(100% - 200px)",
                marginTop: 36,
                marginBottom: 36,
              }}
            >
              {/* Ruled writing lines */}
              {Array.from({ length: 20 }, (_, i) => (
                <div
                  key={`line${i.toString()}`}
                  style={{
                    flex: 1,
                    borderBottom:
                      i < 19 ? "1px dashed oklch(0.75 0.06 70 / 0.55)" : "none",
                    minHeight: 32,
                  }}
                />
              ))}

              {/* Prompt text in writing area */}
              <p
                className="text-center"
                style={{
                  fontSize: 12,
                  color: "oklch(0.68 0.06 65 / 0.6)",
                  fontStyle: "italic",
                  marginTop: 8,
                  fontFamily: "'Crimson Pro', Georgia, serif",
                }}
              >
                ✎ Write your content here
              </p>
            </div>

            {/* Bottom signature */}
            <div
              className="text-center pb-24"
              style={{
                fontSize: 12,
                color: "oklch(0.60 0.07 65)",
                fontFamily: "'Crimson Pro', Georgia, serif",
              }}
            >
              © {new Date().getFullYear()} ·{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noreferrer"
                style={{ color: "oklch(0.50 0.10 65)" }}
              >
                Built with ♥ using caffeine.ai
              </a>
            </div>
          </div>
        </article>
      </div>

      <style>{`
        @media print {
          body { margin: 0; background: white; }
          .a4-pages { gap: 0 !important; }
          button[data-ocid="almonds.primary_button"] { display: none !important; }
          article { box-shadow: none !important; page-break-after: always; }
        }
      `}</style>
    </div>
  );
}
