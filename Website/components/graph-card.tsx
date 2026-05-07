import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface GraphCardProps {
  type: "real" | "fake"
  title: string
  children: ReactNode
}

export function GraphCard({ type, title, children }: GraphCardProps) {
  const isReal = type === "real"
  
  return (
    <div className="bg-white border border-[#c8baa8] rounded-sm overflow-hidden mb-8 shadow-[2px_4px_20px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[4px_8px_32px_rgba(0,0,0,0.10)] animate-fade-up">
      <div className="px-7 py-5 flex items-center gap-4 border-b border-[#c8baa8]">
        <span className={cn(
          "font-mono text-[0.6rem] tracking-[0.16em] uppercase font-medium px-3 py-[0.3rem] rounded-sm shrink-0",
          isReal ? "bg-real text-white" : "bg-fake text-white"
        )}>
          {isReal ? "Real Graph" : "Fake Graph"}
        </span>
        <span 
          className="font-serif text-[1.05rem] font-semibold text-ink"
          dangerouslySetInnerHTML={{ __html: title }}
        />
      </div>
      <div className="p-7">
        {children}
      </div>
    </div>
  )
}

interface ChartContainerProps {
  title: string
  children: ReactNode
  legend?: ReactNode
}

export function ChartContainer({ title, children, legend }: ChartContainerProps) {
  return (
    <div className="bg-[#fafaf8] border border-[#c8baa8] rounded-sm p-6 mb-6 relative">
      <div className="font-mono text-[0.68rem] tracking-[0.08em] text-muted mb-5 text-center">
        {title}
      </div>
      {legend && (
        <div className="flex gap-4 flex-wrap mb-3 justify-center">
          {legend}
        </div>
      )}
      {children}
    </div>
  )
}

interface LegendItemProps {
  color: string
  label: string
}

export function LegendItem({ color, label }: LegendItemProps) {
  return (
    <div className="flex items-center gap-[0.35rem] font-mono text-[0.6rem] tracking-[0.08em] text-muted">
      <div 
        className="w-[10px] h-[10px] rounded-sm shrink-0" 
        style={{ backgroundColor: color }}
      />
      {label}
    </div>
  )
}

interface AnalysisBlockProps {
  label: string
  children: ReactNode
  variant?: "intent" | "findings" | "hypothesis"
  fullWidth?: boolean
}

export function AnalysisBlock({ label, children, variant = "findings", fullWidth }: AnalysisBlockProps) {
  const borderColors = {
    intent: "border-l-real",
    findings: "border-l-gold",
    hypothesis: "border-l-chart-b",
  }
  
  return (
    <div className={cn(
      "bg-cream border-l-[3px] p-5",
      borderColors[variant],
      fullWidth && "col-span-full"
    )}>
      <div className="font-mono text-[0.6rem] tracking-[0.16em] uppercase text-muted mb-2">
        {label}
      </div>
      <div className="text-[0.95rem] leading-[1.65] text-ink">
        {children}
      </div>
    </div>
  )
}

interface TacticItemProps {
  number: string
  children: ReactNode
}

export function TacticItem({ number, children }: TacticItemProps) {
  return (
    <li className="flex gap-4 items-start p-[0.9rem_1.1rem] bg-[#fff5f5] border border-[#fcc] rounded-sm">
      <span className="font-mono text-[0.7rem] font-medium text-fake bg-[#ffe0e0] px-2 py-[0.2rem] rounded-sm shrink-0 mt-[0.1rem]">
        {number}
      </span>
      <div className="text-[0.95rem] leading-[1.6]">
        {children}
      </div>
    </li>
  )
}

interface NarrativeBoxProps {
  children: ReactNode
}

export function NarrativeBox({ children }: NarrativeBoxProps) {
  return (
    <div className="mt-6 p-5 bg-ink text-paper rounded-sm">
      <div className="font-mono text-[0.6rem] tracking-[0.16em] uppercase text-gold-light mb-2">
        False Narrative Constructed
      </div>
      <p className="text-[0.95rem] leading-[1.65] text-[#d4c8b8]">
        {children}
      </p>
    </div>
  )
}
