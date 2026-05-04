/**
 * Tour stop catalog. Each stop expects an equirectangular 360° JPEG
 * at /public/tour/<id>.jpg (recommended size: 6000×3000 for desktop quality).
 *
 * If a panorama file is missing, the viewer renders a styled placeholder.
 * Hotspots are rendered as Pannellum-native pins with click-to-reveal info.
 *
 * To swap in production photography:
 *   1. Capture each stop with an Insta360 X3, Ricoh Theta Z1, or similar.
 *   2. Export as equirectangular JPEG, 4096–8192 px wide.
 *   3. Drop the file into /public/tour/<id>.jpg matching the id below.
 *   4. Adjust hotspot pitch/yaw values to point at the correct components.
 *      (Pannellum uses pitch [-90..90] and yaw [-180..180] in degrees.)
 */
export interface TourHotspot {
  pitch: number // vertical, -90 (down) to 90 (up)
  yaw: number // horizontal, -180 to 180
  title: string
  description: string
}

export interface TourStop {
  id: string
  title: string
  description: string
  /** Equirectangular panorama path. /public/tour/<id>.jpg */
  panorama: string
  /** Initial yaw the viewer should start at */
  initialYaw?: number
  hotspots: TourHotspot[]
}

export const tourStops: TourStop[] = [
  {
    id: 'entrance',
    title: '01 · Facility Entrance',
    description:
      'The main visitor entrance and security checkpoint. K-rated barriers, biometric mantraps, and 24/7 cleared SOC oversight set the security baseline for every subsequent stop.',
    panorama: '/tour/entrance.jpg',
    hotspots: [
      { pitch: -10, yaw: -40, title: 'Biometric mantrap', description: 'Multi-factor authentication: badge, biometric, anti-tailgating sensor.' },
      { pitch: -5, yaw: 60, title: 'Cleared SOC viewing wall', description: '24/7 monitoring with cleared operator coverage. Customer-witnessed audits available.' },
    ],
  },
  {
    id: 'main-hall',
    title: '02 · Main Hall (Air-Cooled)',
    description:
      'The flagship air-cooled hall. Hot-aisle containment, N+1 power, and Tier III Constructed Facility certification. 8–20 kW racks across 240 cabinets.',
    panorama: '/tour/main-hall.jpg',
    hotspots: [
      { pitch: 5, yaw: -60, title: 'Hot-aisle containment', description: 'Physical containment isolates exhaust air. Improves cooling efficiency materially over uncontained designs.' },
      { pitch: -15, yaw: 30, title: 'Cold-aisle CRAH', description: 'Computer-room air handler delivering conditioned air to the contained cold aisle at controlled temperature and humidity.' },
      { pitch: 0, yaw: 90, title: 'Rack-level PDU', description: '3-phase intelligent PDU with per-outlet metering streaming into Finblade.' },
    ],
  },
  {
    id: 'dtc-hall',
    title: '03 · Direct-to-Chip Cooling Hall',
    description:
      'Cold-plate DTC racks operating up to 80 kW. Quick-disconnect manifolds let technicians service servers without draining the loop.',
    panorama: '/tour/dtc-hall.jpg',
    hotspots: [
      { pitch: 0, yaw: -30, title: 'Cold-plate manifold', description: 'Quick-disconnect manifold routes treated coolant to each rack. Pressure-balanced flow.' },
      { pitch: -10, yaw: 50, title: 'In-row CDU', description: 'Coolant distribution unit transfers heat from secondary to primary loop. N+1 configuration.' },
    ],
  },
  {
    id: 'immersion',
    title: '04 · Immersion Pod Gallery',
    description:
      'The immersion gallery. Forty-eight pods of submerged compute up to 100 kW per pod. Silent operation. Zero water consumption. The thermal envelope the GPU era demands.',
    panorama: '/tour/immersion.jpg',
    hotspots: [
      { pitch: -10, yaw: -70, title: 'Single-phase dielectric', description: 'Non-conductive thermal fluid. 1,200× more efficient at heat transfer than air.' },
      { pitch: 5, yaw: 0, title: 'Submerged GPUs', description: 'NVIDIA H100/H200/B200 submerged. Sustained boost clocks. No throttling. No fans.' },
      { pitch: -15, yaw: 70, title: 'Dry disconnect service port', description: 'Live-service interface. Lift, service, and reseat servers without draining the pod.' },
    ],
  },
  {
    id: 'power',
    title: '05 · Power Distribution Room',
    description:
      'Medium-voltage distribution, UPS topology, and the static transfer switches that keep the load on through any single source failure.',
    panorama: '/tour/power.jpg',
    hotspots: [
      { pitch: 0, yaw: -45, title: 'E-series UPS', description: 'High-efficiency UPS with sub-1% conversion loss at typical operating loads.' },
      { pitch: -10, yaw: 40, title: 'Static transfer switch', description: 'Dual-source ATS. Sub-cycle transfer between sources — no perceptible interruption.' },
    ],
  },
  {
    id: 'mmr',
    title: '06 · Network Meet-Me-Room',
    description:
      'The carrier-neutral MMR. STC, Mobily, Zain, Go Telecom, AWS Direct Connect, Azure ExpressRoute, and the regional ISP ecosystem all on-net.',
    panorama: '/tour/mmr.jpg',
    hotspots: [
      { pitch: 0, yaw: -40, title: 'Cross-connect panels', description: 'Single-mode fiber cross-connects. Smart-hands tickets resolved within four hours.' },
      { pitch: 5, yaw: 60, title: 'Hyperscaler dedicated fiber', description: 'Dedicated cross-connect halls available for hyperscale customers requiring isolation.' },
    ],
  },
  {
    id: 'soc',
    title: '07 · SOC / NOC',
    description:
      'The 24/7 Security Operations Center and Network Operations Center. Customer-facing dashboards, incident response, and the people behind the SLA.',
    panorama: '/tour/soc.jpg',
    hotspots: [
      { pitch: -5, yaw: -20, title: 'Live operations wall', description: 'Real-time facility telemetry from Finblade. Power, environmental, network, security.' },
      { pitch: -10, yaw: 50, title: 'Incident command', description: 'Cleared operator stations with customer-direct escalation paths.' },
    ],
  },
  {
    id: 'loading',
    title: '08 · Loading Dock & Customer Hoteling',
    description:
      'The loading dock for customer hardware deliveries and the hoteling space where customer engineering teams work during major install windows.',
    panorama: '/tour/loading.jpg',
    hotspots: [
      { pitch: -5, yaw: -50, title: 'Receiving bay', description: 'Climate-controlled receiving with chain-of-custody handling for cleared shipments.' },
      { pitch: 0, yaw: 40, title: 'Customer hoteling', description: 'Workspace for customer engineers during install windows. Direct adjacency to the cage halls.' },
    ],
  },
]
