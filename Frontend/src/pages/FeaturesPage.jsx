import Card from '../components/ui/Card.jsx'
import PageShell from '../components/ui/PageShell.jsx'
import { featureCards } from '../utils/mockData.js'

export default function FeaturesPage() {
  return (
    <PageShell
      eyebrow="Features"
      title="A premium SaaS flow that moves from insight to action."
      description="The redesign turns isolated screens into a cohesive product with explainability, structured prep, and polished micro-interactions."
    >
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {featureCards.map((feature) => (
          <Card key={feature.title} className="p-6">
            <div className="flex h-13 w-13 items-center justify-center rounded-[1.4rem] bg-mint-50 text-lg text-mint-700 dark:bg-mint-500/10 dark:text-mint-200">
              ✦
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold text-slate-950 dark:text-white">{feature.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{feature.description}</p>
          </Card>
        ))}
      </section>
    </PageShell>
  )
}
