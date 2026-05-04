import type { Metadata } from 'next'
import { Heart, FileCheck, Microscope, Cpu, Lock, Database } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Healthcare & Life Sciences',
  description:
    'Patient-data-resident colocation and high-density compute for Saudi hospital systems, genomics initiatives, and drug discovery programs.',
  path: '/industries/healthcare',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Industries · Healthcare & Life Sciences',
    title: (
      <>
        For the data
        <br />
        <span className="sand-text">that saves lives.</span>
      </>
    ),
    description:
      'Patient-data-resident infrastructure for Saudi hospital systems, dense compute for genomics and drug-discovery workloads, and the regulatory posture healthcare operators require.',
    primaryCta: { label: 'Discuss Healthcare Capacity', href: '/contact?intent=sales&industry=healthcare' },
  },
  intro: {
    eyebrow: 'The challenge',
    title: 'Healthcare workloads pull in opposite directions at once.',
    body: 'A modern hospital system simultaneously needs HIPAA-equivalent patient-data residency for clinical systems, dense GPU compute for imaging and genomics, and the IT operating discipline to be online 24/7 because lives depend on it. A genomics research program needs HPC compute density that the air-cooled enterprise data center was never designed to deliver. A drug discovery pipeline needs both. We serve all three on a single platform, with the data-residency and compliance frameworks Saudi healthcare requires.',
    bullets: [
      'Patient-data residency in the Kingdom by default.',
      'Up to 100 kW immersion racks for genomics and drug discovery.',
      'Tier III uptime for clinical systems where downtime affects patient outcomes.',
      'Compliance with NCA, SDAIA health data frameworks, and international standards.',
    ],
  },
  features: {
    eyebrow: 'Healthcare capabilities',
    title: 'What we deliver against the healthcare bar.',
    items: [
      { Icon: Heart, title: 'Clinical system uptime', body: 'Tier III certified with 99.982% uptime SLA. 2N power option for clinical systems where downtime affects patient outcomes.' },
      { Icon: Lock, title: 'Patient data residency', body: 'Patient data resident in the Kingdom by default. Encryption-at-rest and in-flight, with customer-managed keys available.' },
      { Icon: Microscope, title: 'Genomics compute', body: 'Up to 100 kW immersion racks for genomics pipelines, protein folding, and parallel HPC workloads.' },
      { Icon: Cpu, title: 'AI for diagnostics', body: 'GPU compute for imaging AI, radiology workflows, and clinical decision support deployed close to clinical systems.' },
      { Icon: Database, title: 'Long-term data retention', body: 'Compliance-grade retention for clinical records and research data. Tape-grade economics on disk-grade access patterns.' },
      { Icon: FileCheck, title: 'Regulatory frameworks', body: 'NCA, SDAIA health data frameworks, ISO 27001, and international healthcare data handling alignment.' },
    ],
  },
  cards: {
    eyebrow: 'Use cases',
    title: 'How healthcare and life sciences customers run with us.',
    items: [
      { title: 'Hospital system colocation', body: "Tier III colocation for hospital EMR, PACS, and clinical decision-support systems with the uptime profile clinical operations require." },
      { title: 'Genomics pipelines', body: 'High-density immersion compute for genomics sequencing pipelines, variant calling, and population-scale studies.' },
      { title: 'Drug discovery AI', body: 'GPU clusters for AI-driven drug discovery workflows — molecular dynamics, protein folding, generative chemistry.' },
    ],
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
