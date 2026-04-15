import { ReactNode } from "react";

export function SlideChrome({
  children,
  showLattice = true,
}: {
  eyebrow?: string;
  number?: string;
  children: ReactNode;
  showLattice?: boolean;
}) {
  return (
    <div className="absolute inset-0 flex flex-col">
      {showLattice && <div className="lattice-bg" />}
      <div className="relative z-10 flex-1 px-24 pt-24 pb-24">{children}</div>
    </div>
  );
}
