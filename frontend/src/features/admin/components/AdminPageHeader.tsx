import type { ReactNode } from "react";
import { PageHeader } from "@/shared/components/PageHeader";

interface AdminPageHeaderProps {
  title: string;
  subtitle: string;
  action?: ReactNode;
}

export function AdminPageHeader({ title, subtitle, action }: AdminPageHeaderProps) {
  const words = title.split(" ");
  const accentWord = words.pop() ?? "";
  const baseWords = words.join(" ");

  return (
    <PageHeader
      size="md"
      kicker={subtitle}
      title={baseWords}
      accent={accentWord}
      actions={action}
    />
  );
}
