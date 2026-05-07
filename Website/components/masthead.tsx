export function Masthead() {
  return (
    <header className="relative bg-ink text-paper overflow-hidden">
      <div className="h-[3px] bg-gold-light w-full" />
      <div className="h-[1px] bg-gold-light/40 w-full mt-[3px]" />
      
      <div className="max-w-[1100px] mx-auto px-8 py-16 pb-14">
        <div className="font-mono text-[0.7rem] tracking-[0.18em] uppercase text-gold-light mb-8 opacity-90">
          GVPT 201 &nbsp;&middot;&nbsp; Discussion Section &nbsp;&middot;&nbsp; Data Visualization Analysis
        </div>
        
        <h1 className="font-serif text-[clamp(2.8rem,6vw,5rem)] font-bold leading-[1.05] tracking-[-0.01em] mb-2">
          Public Opinion<br />
          <em className="text-gold-light">Research Findings</em>
        </h1>
        
        <p className="font-sans text-[1.2rem] italic text-[#c8baa8] mb-8 max-w-[600px] leading-[1.65]">
          A statistical analysis of political survey data, examining correlations between beliefs, demographics, and policy attitudes using the NES dataset.
        </p>
        
        <div className="flex gap-10 flex-wrap border-t border-[rgba(200,186,168,0.3)] pt-5 mt-2">
          <MetaItem label="Dataset" value="NES (National Election Study)" />
          <MetaItem label="Topics" value="2 Research Questions" />
          <MetaItem label="Method" value="Statistical Analysis" />
          <MetaItem label="Course" value="GVPT 201" />
        </div>
      </div>
      
      <div className="h-[1px] bg-gold-light/40 w-full" />
      <div className="h-[3px] bg-gold-light w-full mt-[3px]" />
    </header>
  )
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-[0.15rem]">
      <span className="font-mono text-[0.62rem] tracking-[0.14em] uppercase text-gold-light opacity-80">
        {label}
      </span>
      <span className="font-sans text-[0.95rem] text-paper">
        {value}
      </span>
    </div>
  )
}
