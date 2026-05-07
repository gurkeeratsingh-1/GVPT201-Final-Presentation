import { Masthead } from "@/components/masthead"
import { Navigation } from "@/components/navigation"
import { GraphCard, ChartContainer, LegendItem, AnalysisBlock, TacticItem, NarrativeBox } from "@/components/graph-card"
import { RealChart1 } from "@/components/charts/real-chart-1"
import { FakeChart1 } from "@/components/charts/fake-chart-1"
import { RealChart2 } from "@/components/charts/real-chart-2"
import { FakeChart2 } from "@/components/charts/fake-chart-2"
import { SummaryTable } from "@/components/summary-table"
import Link from "next/link"

export default function TruthPage() {
  return (
    <div className="relative z-10 min-h-screen bg-[#faf8f3]">
      {/* Secret indicator banner */}
      <div className="bg-[#8b1a1a] text-white text-center py-2 font-mono text-xs tracking-widest uppercase">
        Secret Analysis Page: The Real Data
      </div>
      
      <Masthead />
      <Navigation 
        items={[
          { label: "Introduction", href: "#intro" },
          { label: "Pair 1: COVID & Discrimination", href: "#pair1" },
          { label: "Pair 2: Immigration & Citizenship", href: "#pair2" },
          { label: "Tactics Summary", href: "#summary" },
        ]}
      />
      
      <main className="max-w-[1100px] mx-auto px-8 py-16">
        {/* Back link */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 font-mono text-xs text-[#6a6a6a] hover:text-[#c9a227] transition-colors mb-8"
        >
          <span>&larr;</span> Back to Presentation View
        </Link>

        {/* Introduction */}
        <section className="max-w-[750px] mb-16 pb-12 border-b border-[#c8baa8]" id="intro">
          <div className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-[#6a6a6a] mb-2 flex items-center gap-3">
            <span className="inline-block w-8 h-[1px] bg-[#6a6a6a]" />
            Introduction
          </div>
          <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-semibold leading-[1.15] mb-6 text-[#1a1a1a]">
            How Graphs Lie, And How to See Through Them
          </h2>
          <p className="text-[1.25rem] italic text-[#6a6a6a] leading-[1.65] mb-4">
            Data visualizations carry an implicit authority. When a chart is presented, audiences tend to trust it. This project exploits that trust, deliberately, to demonstrate how easily graphs can be engineered to mislead.
          </p>
          <p className="text-[1.1rem] leading-[1.8] mb-4 text-[#4a4a4a]">
            Two pairs of graphs are analyzed below. In each pair, one graph accurately represents the underlying data, while the other has been manipulated through a range of techniques: category collapsing, axis transformations, relabeling, fabricated context, and outright data swapping. Each deception technique is documented and explained.
          </p>
          <p className="text-[1.1rem] leading-[1.8] text-[#4a4a4a]">
            The NES dataset&apos;s &quot;Discrimination Against Asians&quot; variable, coded on a five-level ordinal scale from &quot;None at all&quot; to &quot;A Great Deal,&quot; provides the empirical foundation for the first pair. The second pair draws on grandparent immigration status versus favorability toward a path to citizenship.
          </p>
        </section>

        {/* Graph Pair 1 */}
        <section className="my-16" id="pair1">
          <div className="grid grid-cols-[1fr_auto] items-end gap-4 mb-8 pb-4 border-b-2 border-[#1a1a1a]">
            <div>
              <div className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-[#6a6a6a] mb-2 flex items-center gap-3">
                <span className="inline-block w-8 h-[1px] bg-[#6a6a6a]" />
                Graph Pair
              </div>
              <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-semibold leading-[1.15] mb-2 text-[#1a1a1a]">
                COVID-19 Lab Origin Beliefs<br />& Perceived Asian Discrimination
              </h2>
              <p className="font-serif text-[1.2rem] italic text-[#6a6a6a]">
                Does believing COVID-19 was intentionally made in a lab correlate with higher perceived discrimination against Asians?
              </p>
            </div>
            <div className="font-serif text-[5rem] font-bold leading-none text-[#c8baa8] tracking-[-0.03em]">
              01
            </div>
          </div>

          {/* Real Graph 1 */}
          <GraphCard type="real" title="Discrimination Against Asians vs. Thoughts on if COVID-19 was Intentionally Made">
            <ChartContainer 
              title="Discrimination Against Asians vs. Thoughts on if COVID-19 was Intentionally Made in a Lab"
              legend={
                <>
                  <LegendItem color="#e07b54" label="None at all" />
                  <LegendItem color="#c8b400" label="A Little" />
                  <LegendItem color="#2d9e6b" label="A Moderate Amount" />
                  <LegendItem color="#4a90d9" label="A Lot" />
                  <LegendItem color="#d45fcf" label="A Great Deal" />
                </>
              }
            >
              <RealChart1 />
            </ChartContainer>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <AnalysisBlock label="Research Intent" variant="intent">
                To determine whether people who believed COVID-19 was intentionally made in a lab also perceived higher levels of discrimination against the Asian population, given the strong anti-Chinese sentiment that emerged as the virus originated in China.
              </AnalysisBlock>
              <AnalysisBlock label="Key Findings" variant="findings">
                No clear correlation exists between the two variables. Both the &quot;Intentionally Developed&quot; and &quot;Not Intentionally Developed&quot; groups cluster around &quot;A Little&quot; to &quot;A Moderate Amount&quot; of perceived Asian discrimination, with only slight frequency differences between them.
              </AnalysisBlock>
            </div>

            <div className="grid grid-cols-1 gap-6 mt-4">
              <AnalysisBlock label="Explanatory Hypothesis" variant="hypothesis" fullWidth>
                The slight differences observed may be explained by the &quot;exposure effect.&quot; Those who believe COVID-19 was <em>not</em> intentionally developed perceive <em>higher</em> Asian discrimination because their social media algorithms, tailored to their opposition of anti-Chinese rhetoric, may actually surface more clips and news stories <em>about</em> discrimination, paradoxically heightening their awareness of it. Their feeds, shaped by algorithms, may show them protests and incidents highlighting anti-Asian sentiment more prominently.
              </AnalysisBlock>
            </div>
          </GraphCard>

          {/* Fake Graph 1 */}
          <GraphCard type="fake" title="Discrimination Against Asians <em>in 2020</em> vs. Thoughts on if COVID-19 was Intentionally Made">
            <ChartContainer 
              title="Discrimination Against Asians in 2020 vs. Thoughts on if COVID-19 was Intentionally Made in a Lab"
              legend={
                <>
                  <LegendItem color="#e07b54" label="A Little" />
                  <LegendItem color="#2d9e6b" label="A Moderate Amount" />
                  <LegendItem color="#4a90d9" label="A Lot" />
                </>
              }
            >
              <FakeChart1 />
            </ChartContainer>

            <div className="mt-6">
              <div className="font-mono text-[0.6rem] tracking-[0.16em] uppercase text-[#8b1a1a] mb-3 flex items-center gap-2">
                Manipulation Tactics Employed
                <span className="flex-1 h-[1px] bg-[#8b1a1a]/30" />
              </div>
              <ul className="flex flex-col gap-3">
                <TacticItem number="01">
                  <strong className="text-[#8b1a1a] font-semibold">Reframing the dependent variable:</strong> The graph shifts from &quot;perceived discrimination&quot; (the real variable) to &quot;level of discrimination in 2020,&quot; subtly changing what is being measured while appearing to discuss the same concept. The NES variable label is ambiguous enough to support this reinterpretation.
                </TacticItem>
                <TacticItem number="02">
                  <strong className="text-[#8b1a1a] font-semibold">Fabricating a year (&quot;2020&quot;):</strong> Adding the year 2020 to the title increases believability by anchoring the data to the height of anti-Asian sentiment and pandemic rhetoric, making the narrative feel historically grounded and plausible, even though it is invented.
                </TacticItem>
                <TacticItem number="03">
                  <strong className="text-[#8b1a1a] font-semibold">Category collapsing:</strong> The original five discrimination categories (&quot;None at all,&quot; &quot;A Little,&quot; &quot;A Moderate Amount,&quot; &quot;A Lot,&quot; &quot;A Great Deal&quot;) are collapsed into three by merging &quot;Not at All&quot;+&quot;A Little&quot; and &quot;A Lot&quot;+&quot;A Great Deal.&quot; This inflates counts within remaining categories and makes the chart look cleaner, hiding the distribution&apos;s true shape.
                </TacticItem>
                <TacticItem number="04">
                  <strong className="text-[#8b1a1a] font-semibold">Swapping variable levels (while preserving labels):</strong> Values for &quot;Not Intentionally Developed&quot; and &quot;Intentionally Developed&quot; are swapped but retain their original labels. Similarly, &quot;A Little&quot; and &quot;A Lot&quot; discrimination values are swapped behind their labels. The result: the graph shows &quot;Intentionally Developed&quot; believers as perceiving dramatically <em>more</em> discrimination, the opposite of the actual data.
                </TacticItem>
              </ul>
            </div>

            <NarrativeBox>
              The fake graph creates the appearance that those who believe COVID-19 was intentionally made in a Chinese lab report much higher levels of Asian discrimination. This reinforces a politically loaded narrative, that lab-leak believers correlate with discriminatory attitudes, when the actual data shows no meaningful difference between the two groups.
            </NarrativeBox>
          </GraphCard>
        </section>

        {/* Ornament divider */}
        <div className="text-center text-[#c8baa8] text-[1.2rem] my-12 tracking-[0.5rem]">
          &#10022;
        </div>

        {/* Graph Pair 2 */}
        <section className="my-16" id="pair2">
          <div className="grid grid-cols-[1fr_auto] items-end gap-4 mb-8 pb-4 border-b-2 border-[#1a1a1a]">
            <div>
              <div className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-[#6a6a6a] mb-2 flex items-center gap-3">
                <span className="inline-block w-8 h-[1px] bg-[#6a6a6a]" />
                Graph Pair
              </div>
              <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-semibold leading-[1.15] mb-2 text-[#1a1a1a]">
                Grandparents Born Outside the U.S.<br />& Favorability Toward a Path to Citizenship
              </h2>
              <p className="font-serif text-[1.2rem] italic text-[#6a6a6a]">
                Do respondents with more foreign-born grandparents show greater empathy toward, and support for, immigration pathways to citizenship?
              </p>
            </div>
            <div className="font-serif text-[5rem] font-bold leading-none text-[#c8baa8] tracking-[-0.03em]">
              02
            </div>
          </div>

          {/* Real Graph 2 */}
          <GraphCard type="real" title="Grandparents Born Outside U.S. vs. Favor/Opposition of Path to Citizenship">
            <ChartContainer 
              title="Comparing if Grandparents Born Outside of the U.S. Correlates to Favor/Opposition of Path to Citizenship"
              legend={
                <>
                  <LegendItem color="#e07b54" label="Favor a Great Deal" />
                  <LegendItem color="#f0c040" label="Favor a Moderate Amount" />
                  <LegendItem color="#2d9e6b" label="Favor a Little" />
                  <LegendItem color="#4a90d9" label="Neither Favor Nor Oppose" />
                  <LegendItem color="#d45fcf" label="Oppose a Little" />
                  <LegendItem color="#a0789a" label="Oppose a Moderate Amount" />
                  <LegendItem color="#8b1a1a" label="Oppose a Great Deal" />
                </>
              }
            >
              <RealChart2 />
            </ChartContainer>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <AnalysisBlock label="Research Intent" variant="intent">
                To examine whether respondents with more grandparents born outside the United States are more empathetic toward immigrants due to personal family connection, and whether this translates into greater favorability toward a path to citizenship.
              </AnalysisBlock>
              <AnalysisBlock label="Key Findings" variant="findings">
                &quot;Favor a Great Deal&quot; consistently dominates across <em>all</em> grandparent categories, including among those with no grandparents born abroad. This indicates that support for a path to citizenship is broadly held, regardless of personal immigration heritage. The hypothesis of stronger favorability among those with foreign-born grandparents is not strongly confirmed.
              </AnalysisBlock>
            </div>
          </GraphCard>

          {/* Fake Graph 2 */}
          <GraphCard type="fake" title="Grandparents Born Outside U.S. vs. Favor/Opposition in <em>Republican States</em> (Log Scale)">
            <ChartContainer 
              title="Comparing if Grandparents Born Outside of the U.S. Correlates to Favor/Opposition of Path to Citizenship in Republican States"
              legend={
                <>
                  <LegendItem color="#e07b54" label="Favor" />
                  <LegendItem color="#2d9e6b" label="Neither Favor Nor Oppose" />
                  <LegendItem color="#4a90d9" label="Oppose" />
                </>
              }
            >
              <FakeChart2 />
            </ChartContainer>

            <div className="mt-6">
              <div className="font-mono text-[0.6rem] tracking-[0.16em] uppercase text-[#8b1a1a] mb-3 flex items-center gap-2">
                Manipulation Tactics Employed
                <span className="flex-1 h-[1px] bg-[#8b1a1a]/30" />
              </div>
              <ul className="flex flex-col gap-3">
                <TacticItem number="01">
                  <strong className="text-[#8b1a1a] font-semibold">Fabricating geographic context (&quot;Republican States&quot;):</strong> The data does not originate from Republican states specifically. Adding this label provides a false justification for why opposition to citizenship might appear elevated, making the distorted results seem ideologically plausible without any factual basis.
                </TacticItem>
                <TacticItem number="02">
                  <strong className="text-[#8b1a1a] font-semibold">Swapping Favor/Oppose values:</strong> Similar to Fake Graph 1, the values assigned to &quot;Favor&quot; actually represent those who &quot;Oppose,&quot; and vice versa. This inverts the real finding, that support for citizenship is dominant, into a false narrative where opposition appears larger.
                </TacticItem>
                <TacticItem number="03">
                  <strong className="text-[#8b1a1a] font-semibold">Logarithmic y-axis:</strong> While a log scale can be a legitimate visualization tool, using it here without adequate labeling compresses the real differences between &quot;Favor&quot; and &quot;Oppose&quot; counts. Bars that are an order of magnitude apart appear nearly equal in height, making opposition look far more competitive with support than it actually is.
                </TacticItem>
                <TacticItem number="04">
                  <strong className="text-[#8b1a1a] font-semibold">Category collapsing:</strong> The original seven-level favorability scale is collapsed into three categories (Favor, Neither, Oppose), merging granular distinctions (&quot;Favor a Great Deal,&quot; &quot;Favor a Moderate Amount,&quot; &quot;Favor a Little&quot;) and artificially boosting &quot;Oppose&quot; counts by pooling opposition responses together.
                </TacticItem>
              </ul>
            </div>

            <NarrativeBox>
              The fake graph suggests that in Republican-leaning states, opposition to a path to citizenship is widespread and relatively uniform across all grandparent immigration backgrounds, implying that personal family immigration history has little sway over views on citizenship, and that opposition is politically dominant. In reality, the actual data shows overwhelming support for a path to citizenship, across all respondent categories.
            </NarrativeBox>
          </GraphCard>
        </section>

        {/* Summary Table */}
        <SummaryTable />
      </main>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-[#6a6a6a] p-10 text-center font-mono text-[0.65rem] tracking-[0.1em] uppercase">
        <span className="text-[#c9a227]">GVPT 201</span> &nbsp;&middot;&nbsp; Discussion Section &nbsp;&middot;&nbsp; Misleading Graphs Analysis &nbsp;&middot;&nbsp; <span className="text-[#c9a227]">NES Dataset</span>
      </footer>
    </div>
  )
}
