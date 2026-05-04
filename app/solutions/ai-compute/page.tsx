import type { Metadata } from 'next'
import { Cpu, Network, Database, Code2, Zap, Shield } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'AI Compute (GPU-as-a-Service)',
  description:
    'Reserved and on-demand H100, H200, and B200 clusters in dedicated immersion-cooled pods. Sovereign by default. Cluster sizes from 8 GPUs to 1,024+.',
  path: '/solutions/ai-compute',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Solutions · AI Compute',
    title: (
      <>
        GPUs by the hour.
        <br />
        <span className="sand-text">Sovereign by default.</span>
      </>
    ),
    description:
      'Reserved and on-demand access to NVIDIA H100, H200, and B200 clusters in dedicated immersion-cooled pods, with data residency in the Kingdom and sovereign-grade access controls.',
    primaryCta: { label: 'Reserve a Cluster', href: '/contact?intent=sales&product=gpu' },
    secondaryCta: { label: 'Cluster Capacity Tool', href: '/calculator' },
  },
  intro: {
    eyebrow: 'The offering',
    title: 'AI compute, productized.',
    body: 'For sovereign AI initiatives, AI labs, and cloud resellers, we offer GPU compute as a productized service: reserved and on-demand cluster capacity in our immersion-cooled pods, with KSA data residency, in-region object storage, parallel filesystems, and the AI fabric (InfiniBand HDR/NDR) you need for serious training. Bring your own software stack, run our managed Kubernetes, or run our managed Slurm — your choice.',
    bullets: [
      'Reserved capacity from 8 to 1,024+ GPUs per cluster.',
      'On-demand cluster spin-up for development and elastic inference.',
      'KSA data residency by default. Sovereign access controls available.',
      'Bring-your-own-software or managed Kubernetes/Slurm.',
    ],
  },
  features: {
    eyebrow: 'What\'s included',
    title: 'The full AI compute stack.',
    items: [
      { Icon: Cpu, title: 'GPU cluster', body: 'NVIDIA H100, H200, or B200 in dedicated immersion pods. Sustained boost clocks. No throttling.' },
      { Icon: Network, title: 'InfiniBand fabric', body: 'Non-blocking InfiniBand HDR/NDR fabric across the cluster. RDMA-grade latency for distributed training.' },
      { Icon: Database, title: 'Parallel filesystem', body: 'Lustre or BeeGFS available. Tens of GB/s sustained throughput for training data ingestion.' },
      { Icon: Code2, title: 'Software stack', body: 'Bring-your-own, managed Kubernetes (NVIDIA GPU Operator), or managed Slurm with priority queues and accounting.' },
      { Icon: Zap, title: 'Spot and reservation', body: 'Reserved capacity for production workloads. Spot capacity for development and bursty inference at significant discount.' },
      { Icon: Shield, title: 'Data residency', body: 'All compute, storage, and metadata KSA-resident by default. Sovereign access tier available with Saudi-cleared operations.' },
    ],
  },
  cards: {
    eyebrow: 'Cluster sizes',
    title: 'Sized for what you actually need.',
    items: [
      { title: '8–32 GPUs', body: 'Development clusters, small-team fine-tuning, evaluation pods. On-demand or weekly reservation.' },
      { title: '64–256 GPUs', body: 'Mid-scale training clusters for fine-tuning foundation models, domain adaptation, and large-scale inference.' },
      { title: '512–1,024+ GPUs', body: 'Foundation-model training scale. Multi-month reservations with dedicated technical account management.' },
    ],
  },
  specs: {
    title: 'AI Compute · Reference Stack',
    items: [
      { label: 'GPU types', value: 'H100 SXM, H200, B200 (rolling availability)' },
      { label: 'Per-GPU memory', value: '80 GB (H100), 141 GB (H200), 192 GB (B200)' },
      { label: 'Inter-GPU fabric', value: 'NVLink within node, InfiniBand HDR/NDR cluster-wide' },
      { label: 'Storage', value: 'Lustre / BeeGFS parallel FS, S3-compatible object storage' },
      { label: 'Pricing model', value: 'Reservation (1m/3m/12m), on-demand hourly, spot' },
      { label: 'Access controls', value: 'OIDC SSO, IAM, role-based, audit-logged' },
      { label: 'Compliance', value: 'KSA resident, SAMA-aligned, NCA-aligned' },
      { label: 'Sovereign tier', value: 'Air-gapped option, Saudi-cleared operations' },
    ],
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
