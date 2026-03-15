import { Button } from "@/components/ui/button";
import { Download, Moon, Star } from "lucide-react";
import { motion } from "motion/react";

const STARS = [
  { left: 5, top: 8, size: 10, dur: 2 },
  { left: 12, top: 20, size: 14, dur: 3 },
  { left: 22, top: 5, size: 8, dur: 4 },
  { left: 78, top: 6, size: 12, dur: 2 },
  { left: 88, top: 15, size: 10, dur: 3 },
  { left: 95, top: 28, size: 16, dur: 2 },
  { left: 8, top: 75, size: 8, dur: 4 },
  { left: 18, top: 88, size: 12, dur: 3 },
  { left: 82, top: 80, size: 10, dur: 2 },
  { left: 92, top: 72, size: 14, dur: 3 },
  { left: 50, top: 3, size: 8, dur: 4 },
  { left: 65, top: 92, size: 10, dur: 2 },
];

const CORNERS = [
  "top-1 left-1",
  "top-1 right-1",
  "bottom-1 left-1",
  "bottom-1 right-1",
];

export default function StorybookCoverPage() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/assets/generated/islamic-storybook-cover.dim_800x1100.jpg";
    link.download = "Ali-and-Zayd-Storybook-Cover.jpg";
    link.click();
  };

  return (
    <div className="min-h-screen bg-story-bg flex flex-col items-center justify-center relative overflow-hidden px-4 py-12">
      {/* Decorative stars */}
      {STARS.map((star) => (
        <motion.div
          key={`star-${star.left}-${star.top}`}
          className="absolute text-gold"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            fontSize: `${star.size}px`,
          }}
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
          transition={{
            duration: star.dur,
            repeat: Number.POSITIVE_INFINITY,
            delay: star.left * 0.05,
          }}
        >
          ✦
        </motion.div>
      ))}

      {/* Crescent moon decoration */}
      <motion.div
        className="absolute top-6 right-8 text-gold opacity-60"
        animate={{ rotate: [0, 5, 0, -5, 0] }}
        transition={{
          duration: 6,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <Moon className="w-10 h-10" strokeWidth={1.5} />
      </motion.div>

      {/* Main content */}
      <motion.div
        className="flex flex-col items-center gap-8 max-w-2xl w-full"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Title */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Star className="w-5 h-5 text-gold fill-gold" />
            <span className="text-sm font-semibold tracking-widest uppercase text-muted-story">
              Islamic Children's Storybook
            </span>
            <Star className="w-5 h-5 text-gold fill-gold" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-story-title leading-tight">
            Ali &amp; Zayd's
          </h1>
          <h2 className="font-display text-2xl md:text-3xl text-story-subtitle mt-1">
            Storybook Cover
          </h2>
        </motion.div>

        {/* Image frame */}
        <motion.div
          className="relative w-full max-w-md"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          whileHover={{ scale: 1.01 }}
        >
          {/* Ornamental frame glow */}
          <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-gold via-story-accent to-gold opacity-60 blur-sm" />
          <div className="absolute -inset-2 rounded-3xl border-2 border-gold/60" />

          {/* Corner ornaments */}
          {CORNERS.map((pos) => (
            <div
              key={pos}
              className={`absolute ${pos} w-6 h-6 text-gold text-lg z-10 flex items-center justify-center`}
            >
              ✦
            </div>
          ))}

          <img
            src="/assets/generated/islamic-storybook-cover.dim_800x1100.jpg"
            alt="Ali and Zayd Islamic children storybook cover - two Muslim boys in a garden with mosque and crescent moon"
            className="relative rounded-2xl w-full shadow-[0_20px_60px_oklch(0.3_0.15_200/0.4)] block"
            data-ocid="storybook.card"
          />
        </motion.div>

        {/* Caption */}
        <motion.p
          className="text-center text-story-caption font-body text-sm max-w-sm leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          A beautiful illustrated cover featuring Ali &amp; Zayd in their
          garden, under the watchful crescent moon — for children ages 3–6 ✨
        </motion.p>

        {/* Download button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <Button
            onClick={handleDownload}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 py-3 rounded-full shadow-lg gap-2 text-base"
            data-ocid="storybook.primary_button"
          >
            <Download className="w-5 h-5" />
            Download Image
          </Button>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <motion.footer
        className="absolute bottom-4 text-center text-xs text-muted-story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-story-title transition-colors"
        >
          caffeine.ai
        </a>
      </motion.footer>
    </div>
  );
}
