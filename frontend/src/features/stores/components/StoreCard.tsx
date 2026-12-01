import { ArrowRight, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { StoreResponse } from "../types";

interface StoreCardProps {
  store: StoreResponse;
}

export function StoreCard({ store }: StoreCardProps) {
  return (
    <Card interactive className="flex h-full flex-col overflow-hidden">
      {/* Visual area */}
      <div className="relative flex h-32 items-center justify-center bg-linear-to-br from-primary/15 to-accent/10">
        <div className="absolute top-4 right-4 h-12 w-12 rounded-full border border-foreground/10 transition-transform duration-500 group-hover:scale-125" />
        <div className="absolute top-6 right-6 h-6 w-6 rounded-full border border-foreground/10" />

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-foreground/10 bg-background/55 text-primary backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
          <MapPin className="h-6 w-6" />
        </div>

        <Badge variant="primary" size="sm" className="absolute top-4 left-4">
          {store.location.city}
        </Badge>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold">{store.location.name}</h3>

        <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
          <span>{store.location.city}</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="text-xs text-muted-foreground">Store location</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Card>
  );
}
