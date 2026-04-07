import { ExpandingSearchDock } from "@/components/ui/expanding-search-dock-shadcnui"
import { Progress } from "@/components/ui/progress"
import { useState, useEffect } from "react"

export default function Search() {
  const [progress, setProgress] = useState(13)

  useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-background p-8">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-2xl font-bold">Search Component</h1>
        <ExpandingSearchDock onSearch={(query) => console.log("Searching for:", query)} />
      </div>

      <div className="w-full max-w-md flex flex-col items-center gap-4">
        <h1 className="text-2xl font-bold">Progress Component</h1>
        <Progress value={progress} className="w-[60%]" />
      </div>
    </div>
  )
}
