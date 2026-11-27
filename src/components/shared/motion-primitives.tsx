import type { HTMLAttributes, ReactNode } from "react";

type AosRevealProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  delay?: number;
};

function AosReveal({ children, className, delay = 0, ...props }: AosRevealProps) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className={className}
      {...props}
    >
      {children}
    </div>
  );
}

export function ScrollReveal(props: AosRevealProps) {
  return <AosReveal {...props} />;
}

export function StaggerContainer(props: AosRevealProps) {
  return <AosReveal {...props} />;
}

export function StaggerItem(props: AosRevealProps) {
  return <AosReveal {...props} />;
}
