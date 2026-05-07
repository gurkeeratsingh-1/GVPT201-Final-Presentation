const tactics = [
  {
    tactic: "Reframing the variable",
    graphs: "Fake Graph 1",
    mechanism: "Changes \"perceived discrimination\" to \"level of discrimination in 2020,\" shifting what is measured while using the same variable label",
    impression: "Appears to show objective discrimination levels, not survey perceptions",
  },
  {
    tactic: "Fabricating temporal context",
    graphs: "Fake Graph 1",
    mechanism: "Adds the year \"2020\" to the chart title, a detail not present in the dataset",
    impression: "Anchors data to peak pandemic period, increasing apparent credibility",
  },
  {
    tactic: "Category collapsing",
    graphs: "Fake Graphs 1 & 2",
    mechanism: "Merges multiple ordinal categories (e.g., \"None at All\" + \"A Little\"; \"A Lot\" + \"A Great Deal\") into fewer buckets",
    impression: "Inflates counts within retained categories; conceals true distribution shape",
  },
  {
    tactic: "Label-preserving data swap",
    graphs: "Fake Graphs 1 & 2",
    mechanism: "Exchanges underlying values between categories (e.g., \"A Lot\" and \"A Little\") while keeping original labels",
    impression: "Completely reverses the real finding, making minority views appear dominant",
  },
  {
    tactic: "Fabricating geographic context",
    graphs: "Fake Graph 2",
    mechanism: "Adds \"in Republican States\" to the title, a restriction not applied to the actual data",
    impression: "Provides ideological justification for why opposition might appear elevated",
  },
  {
    tactic: "Logarithmic y-axis (unlabeled)",
    graphs: "Fake Graph 2",
    mechanism: "Uses a log scale without prominent labeling, compressing large numerical differences into visually similar bar heights",
    impression: "Makes \"Oppose\" appear nearly as large as \"Favor,\" when the actual counts differ by orders of magnitude",
  },
  {
    tactic: "Axis order inversion",
    graphs: "Fake Graph 1",
    mechanism: "Swaps the position of \"Intentionally Developed\" and \"Not Intentionally Developed\" groups on the x-axis without changing labels",
    impression: "Associates the wrong group's data with each label, compounding the label-swap deception",
  },
]

export function SummaryTable() {
  return (
    <section id="summary" className="mt-8 mb-16">
      <div className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-muted mb-2 flex items-center gap-3">
        <span className="inline-block w-8 h-[1px] bg-muted" />
        Synthesis
      </div>
      <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-semibold leading-[1.15] mb-6">
        Deception Tactics: Cross-Graph Summary
      </h2>
      <p className="max-w-[680px] mb-8 italic text-muted">
        The following table catalogs every manipulation technique identified across both fake graphs, noting which graph employed it and what false impression it creates.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[0.9rem]">
          <thead>
            <tr>
              <th className="font-mono text-[0.6rem] tracking-[0.14em] uppercase px-4 py-3 bg-ink text-gold-light text-left">Tactic</th>
              <th className="font-mono text-[0.6rem] tracking-[0.14em] uppercase px-4 py-3 bg-ink text-gold-light text-left">Graph(s)</th>
              <th className="font-mono text-[0.6rem] tracking-[0.14em] uppercase px-4 py-3 bg-ink text-gold-light text-left">Mechanism</th>
              <th className="font-mono text-[0.6rem] tracking-[0.14em] uppercase px-4 py-3 bg-ink text-gold-light text-left">False Impression Created</th>
            </tr>
          </thead>
          <tbody>
            {tactics.map((item, index) => (
              <tr key={item.tactic} className={index % 2 === 1 ? "bg-cream" : ""}>
                <td className="px-4 py-3 border-b border-[#c8baa8] align-top leading-[1.55] font-semibold">
                  {item.tactic}
                </td>
                <td className="px-4 py-3 border-b border-[#c8baa8] align-top leading-[1.55] text-fake font-medium">
                  {item.graphs}
                </td>
                <td className="px-4 py-3 border-b border-[#c8baa8] align-top leading-[1.55]">
                  {item.mechanism}
                </td>
                <td className="px-4 py-3 border-b border-[#c8baa8] align-top leading-[1.55]">
                  {item.impression}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
