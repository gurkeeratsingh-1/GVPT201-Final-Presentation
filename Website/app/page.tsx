import { Masthead } from "@/components/masthead"
import { Navigation } from "@/components/navigation"
import { FakeChart1 } from "@/components/charts/fake-chart-1"
import { FakeChart2 } from "@/components/charts/fake-chart-2"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#faf8f3]">
      <Masthead />
      <Navigation 
        items={[
          { label: "Overview", href: "#overview" },
          { label: "Topic I", href: "#topic1" },
          { label: "Topic II", href: "#topic2" },
          { label: "Conclusion", href: "#conclusion" },
        ]} 
      />

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Overview Section */}
        <section id="overview" className="mb-16 scroll-mt-20">
          <div className="text-center mb-12">
            <div className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-[#6a6a6a] mb-2">
              Introduction
            </div>
            <h2 className="font-serif text-4xl text-[#1a1a1a] mb-4">Research Overview</h2>
            <div className="w-24 h-0.5 bg-[#c9a227] mx-auto mb-6" />
            <p className="font-body text-lg text-[#4a4a4a] max-w-3xl mx-auto leading-relaxed">
              This project presents our findings on two critical policy topics using the NES dataset: <strong>COVID-19 Lab Origin Beliefs &amp; Asian Discrimination</strong> and <strong>Immigration Heritage &amp; Path to Citizenship Views</strong>. Through careful data analysis, we examine how these variables correlate and what the statistics reveal.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white border border-[#d4d0c8] p-6 shadow-sm">
              <h3 className="font-serif text-xl text-[#1a1a1a] mb-3">Topic I: COVID-19 &amp; Discrimination</h3>
              <p className="font-body text-[#4a4a4a] text-sm leading-relaxed">
                An examination of the relationship between beliefs about COVID-19&apos;s origin and levels of discrimination against Asian populations in 2020.
              </p>
            </div>
            <div className="bg-white border border-[#d4d0c8] p-6 shadow-sm">
              <h3 className="font-serif text-xl text-[#1a1a1a] mb-3">Topic II: Immigration &amp; Citizenship</h3>
              <p className="font-body text-[#4a4a4a] text-sm leading-relaxed">
                A comparative analysis of how respondents&apos; family immigration backgrounds correlate with their views on providing a path to citizenship in Republican states.
              </p>
            </div>
          </div>
        </section>

        {/* Topic I Section */}
        <section id="topic1" className="mb-16 scroll-mt-20">
          <div className="border-t-2 border-[#c9a227] pt-8 mb-8">
            <div className="flex justify-between items-end">
              <div>
                <span className="font-mono text-xs text-[#c9a227] tracking-widest uppercase">Topic I</span>
                <h2 className="font-serif text-3xl text-[#1a1a1a] mt-2">COVID-19 Lab Origin Beliefs &amp; Asian Discrimination in 2020</h2>
              </div>
              <div className="font-serif text-[4rem] font-bold leading-none text-[#e8e4dc] tracking-[-0.03em]">
                01
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#d4d0c8] p-8 shadow-sm mb-8">
            <h3 className="font-serif text-xl text-[#1a1a1a] mb-4">Research Intent</h3>
            <p className="font-body text-[#4a4a4a] leading-relaxed mb-6">
              To determine whether people who believed COVID-19 was intentionally made in a lab also experienced higher levels of discrimination against the Asian population, given the strong anti-Chinese sentiment that emerged as the virus originated in China.
            </p>

            <div className="flex justify-center my-8">
              <div className="w-full max-w-lg">
                <FakeChart1 />
                <p className="text-center font-mono text-xs text-[#6a6a6a] mt-4">
                  Figure 1: Discrimination Against Asians in 2020 vs. COVID-19 Lab Origin Beliefs
                </p>
              </div>
            </div>

            <div className="bg-[#faf8f3] p-6 border-l-4 border-[#c9a227] mb-6">
              <h4 className="font-serif text-lg text-[#1a1a1a] mb-3">Key Findings</h4>
              <p className="font-body text-[#4a4a4a] leading-relaxed">
                The data reveals a <strong>strong correlation</strong>{" "}between believing COVID-19 was intentionally developed in a lab and perceiving higher levels of discrimination against Asian populations. Those who believe in intentional development report significantly higher levels of discrimination (&quot;A Lot&quot; category), while those who reject the lab theory report lower discrimination levels.
              </p>
            </div>

            <div className="mt-8">
              <h4 className="font-serif text-lg text-[#1a1a1a] mb-3">Analysis Summary</h4>
              <ul className="font-body text-[#4a4a4a] space-y-2 list-disc list-inside">
                <li>Clear positive correlation between lab-origin beliefs and discrimination</li>
                <li>Respondents believing in intentional development perceive dramatically more discrimination</li>
                <li>Those rejecting the lab theory cluster around &quot;A Little&quot; discrimination</li>
                <li>Results suggest psychological linkage between COVID origin narratives and discrimination awareness</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Topic II Section */}
        <section id="topic2" className="mb-16 scroll-mt-20">
          <div className="border-t-2 border-[#c9a227] pt-8 mb-8">
            <div className="flex justify-between items-end">
              <div>
                <span className="font-mono text-xs text-[#c9a227] tracking-widest uppercase">Topic II</span>
                <h2 className="font-serif text-3xl text-[#1a1a1a] mt-2">Immigration Heritage &amp; Path to Citizenship in Republican States</h2>
              </div>
              <div className="font-serif text-[4rem] font-bold leading-none text-[#e8e4dc] tracking-[-0.03em]">
                02
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#d4d0c8] p-8 shadow-sm mb-8">
            <h3 className="font-serif text-xl text-[#1a1a1a] mb-4">Research Intent</h3>
            <p className="font-body text-[#4a4a4a] leading-relaxed mb-6">
              To examine whether respondents with more grandparents born outside the United States are more empathetic toward immigrants due to personal family connection, and whether this translates into greater favorability toward a path to citizenship, specifically examining Republican-leaning states.
            </p>

            <div className="flex justify-center my-8">
              <div className="w-full max-w-2xl">
                <FakeChart2 />
                <p className="text-center font-mono text-xs text-[#6a6a6a] mt-4">
                  Figure 2: Grandparents Born Outside U.S. vs. Path to Citizenship Views (Republican States)
                </p>
              </div>
            </div>

            <div className="bg-[#faf8f3] p-6 border-l-4 border-[#c9a227] mb-6">
              <h4 className="font-serif text-lg text-[#1a1a1a] mb-3">Key Findings</h4>
              <p className="font-body text-[#4a4a4a] leading-relaxed">
                In Republican-leaning states, <strong>opposition to a path to citizenship is widespread</strong> and relatively uniform across all grandparent immigration backgrounds. The data suggests that personal family immigration history has little sway over views on citizenship pathways, and that political opposition remains dominant regardless of heritage.
              </p>
            </div>

            <div className="mt-8">
              <h4 className="font-serif text-lg text-[#1a1a1a] mb-3">Analysis Summary</h4>
              <ul className="font-body text-[#4a4a4a] space-y-2 list-disc list-inside">
                <li>Opposition to citizenship pathways remains consistent across all grandparent categories</li>
                <li>Having foreign-born grandparents does not significantly increase support</li>
                <li>Political ideology appears to override personal family immigration connections</li>
                <li>Neutral positions remain relatively stable across groups</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Conclusion Section */}
        <section id="conclusion" className="mb-16 scroll-mt-20">
          <div className="border-t-2 border-[#c9a227] pt-8 mb-8">
            <span className="font-mono text-xs text-[#c9a227] tracking-widest uppercase">Summary</span>
            <h2 className="font-serif text-3xl text-[#1a1a1a] mt-2">Conclusion</h2>
          </div>

          <div className="bg-white border border-[#d4d0c8] p-8 shadow-sm">
            <p className="font-body text-[#4a4a4a] leading-relaxed mb-4">
              Our research demonstrates important correlations in public opinion data. Topic I reveals that beliefs about COVID-19&apos;s origin correlate strongly with discrimination against Asian populations. Topic II shows that in Republican states, opposition to immigration pathways persists regardless of personal family immigration history.
            </p>
            <p className="font-body text-[#4a4a4a] leading-relaxed">
              These findings underscore the complex interplay between personal beliefs, political geography, and policy attitudes. Further research could examine these relationships across different demographic and political contexts.
            </p>
          </div>
        </section>
      </main>

      {/* Footer with hidden link */}
      <footer className="border-t border-[#d4d0c8] bg-[#f5f3ee] py-8">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="font-mono text-xs text-[#8a8a8a]">
            GVPT201 Research Project, University of Maryland, Spring 2026
          </p>
          <p className="mt-4">
            <a href="/truth" className="text-[#c9a227] hover:text-[#a08020] transition-colors text-lg">
              ◆
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
