import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@hugo-ui/lib/animations";
import { Container } from "@hugo-ui/primitives/Container";
import { Button } from "@hugo-ui/primitives/Button";
import { Badge } from "@hugo-ui/primitives/Badge";

interface Hero1Props {
  badge?: string;
  title: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image?: { src: string; alt: string };
}

export function Hero1({
  badge,
  title,
  description,
  primaryCta,
  secondaryCta,
  image,
}: Hero1Props) {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mx-auto max-w-3xl text-center"
        >
          {badge && (
            <motion.div variants={fadeInUp} className="mb-6">
              <Badge variant="info">{badge}</Badge>
            </motion.div>
          )}

          <motion.h1
            variants={fadeInUp}
            className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl dark:text-white"
          >
            {title}
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mt-6 text-lg text-neutral-600 dark:text-neutral-400"
          >
            {description}
          </motion.p>

          {(primaryCta || secondaryCta) && (
            <motion.div variants={fadeInUp} className="mt-10 flex items-center justify-center gap-4">
              {primaryCta && (
                <Button size="lg" onClick={() => (window.location.href = primaryCta.href)}>
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button variant="outline" size="lg" onClick={() => (window.location.href = secondaryCta.href)}>
                  {secondaryCta.label}
                </Button>
              )}
            </motion.div>
          )}
        </motion.div>

        {image && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 rounded-[var(--radius-xl)] border border-neutral-200 shadow-[var(--shadow-xl)] overflow-hidden dark:border-neutral-800"
          >
            <img src={image.src} alt={image.alt} className="w-full" />
          </motion.div>
        )}
      </Container>
    </section>
  );
}
