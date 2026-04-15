import { ReactNode } from "react";

interface SectionTitleProps {
  kicker: string;
  title: ReactNode;
}

export function SectionTitle({ kicker, title }: SectionTitleProps) {
  return (
    <>
      <span className="section-kicker">{kicker}</span>
      <h3>{title}</h3>
    </>
  );
}
