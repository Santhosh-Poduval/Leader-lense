export default function BalanceDashboard() {
  return (
    <div className="min-h-[400px] p-8 flex flex-col gap-4 h-full">
      <h1 className="text-2xl font-bold">Balance Metrics</h1>
      <div className="flex-1 flex items-center justify-center border border-dashed rounded-lg bg-muted/50">
        <span className="text-muted-foreground">No balance metrics available yet.</span>
      </div>
    </div>
  )
} 