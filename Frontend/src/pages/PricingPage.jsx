import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import PageShell from '../components/ui/PageShell.jsx'
import { pricingTiers } from '../utils/mockData.js'

export default function PricingPage() {
  return (
    <PageShell
      eyebrow="Pricing"
      title="Pricing that feels startup-clean instead of template-generic."
      description="A polished pricing surface makes the product feel like a real SaaS business, even while the app is frontend-only."
    >
      <section className="grid gap-5 xl:grid-cols-3">
        {pricingTiers.map((tier) => (
          <Card
            key={tier.name}
            className={`p-6 ${tier.featured ? 'border-mint-300 bg-gradient-to-br from-mint-50/90 to-white dark:from-mint-500/10 dark:to-slate-950/90' : ''}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{tier.name}</p>
                <h2 className="mt-3 font-display text-4xl font-semibold text-slate-950 dark:text-white">{tier.price}<span className="text-base text-slate-500">/mo</span></h2>
              </div>
              {tier.featured ? (
                <span className="rounded-full bg-slate-900 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white dark:bg-mint-500 dark:text-slate-950">
                  Popular
                </span>
              ) : null}
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{tier.description}</p>
            <div className="mt-6 space-y-3">
              {tier.features.map((feature) => (
                <div key={feature} className="rounded-[1.3rem] bg-white/70 px-4 py-3 text-sm text-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
                  {feature}
                </div>
              ))}
            </div>
            <Button className="mt-6 w-full" variant={tier.featured ? 'primary' : 'ghost'}>
              Choose {tier.name}
            </Button>
          </Card>
        ))}
      </section>
    </PageShell>
  )
}
