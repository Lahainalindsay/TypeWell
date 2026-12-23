import type { careerPaths } from "./careerPaths";

type CareerSlug = (typeof careerPaths)[number][0];

const photos = {
  "administrative-assistant": ["administrative-assistant", "Administrative assistant in a navy blouse writing in a planner beside a scheduling monitor"],
  "data-entry-specialist": ["data-entry-specialist", "Data entry specialist typing at two monitors displaying spreadsheets"],
  "medical-receptionist": ["medical-receptionist", "Medical receptionist helping an older patient with paperwork at a clinic desk"],
  "legal-assistant": ["legal-assistant", "Legal assistant in a gray suit and burgundy tie reviewing paperwork"],
  "customer-service": ["customer-service", "Smiling customer service representative wearing a headset beside her colleagues"],
  accounting: ["accounting-bookkeeping", "Bookkeeper in glasses and a blue shirt checking invoices with a calculator"],
  "virtual-assistant": ["virtual-assistant", "Virtual assistant working on a laptop in a sunlit home office with plants"],
  transcriptionist: ["transcriptionist", "Transcriptionist wearing headphones and typing beside a monitor showing audio waveforms"],
} satisfies Record<CareerSlug, readonly [string, string]>;

export default function CareerPhoto({ career, hero = false }: { career: CareerSlug; hero?: boolean }) {
  const [filename, alt] = photos[career];

  return (
    <img
      className="pc-career-photo"
      src={`/images/professionals/careers/${filename}.webp`}
      alt={alt}
      width={1600}
      height={900}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : undefined}
      decoding="async"
    />
  );
}
