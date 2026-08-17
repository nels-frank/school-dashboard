import { BriefChildren } from "@/types/types";
import { ChildrenCard } from "./children-card";

export async function ChildrenList({ children }: { children: BriefChildren[] }) {
    return (
        <div className="space-y-8">
          <h1 className="text-2xl font-bold">Your Children</h1>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
               {children.map((children) =>(
                    <ChildrenCard key={children.id} children={children} />
                ))}
            </div>
        </div>
    )
}

