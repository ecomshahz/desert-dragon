import { Section, SectionHeading } from '@/components/ui/Section'
import { Calculator } from '@/components/interactive/Calculator'
import { Reveal } from '@/components/ui/Reveal'

export function CalculatorSection() {
  return (
    <Section tone="midnight" id="calculator">
      <SectionHeading
        eyebrow="Capacity calculator"
        title="Size your deployment."
        description="A reference estimate for your team's planning. We'll follow up with a precision quote tailored to site, workload, and timing."
      />
      <Reveal>
        <div className="mt-12">
          <Calculator />
        </div>
      </Reveal>
    </Section>
  )
}
