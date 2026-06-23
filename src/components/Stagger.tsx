"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactElement,
  type ReactNode,
} from "react";

/**
 * Reveals its direct children one after another as it scrolls into view.
 * Clones each child to add the `.reveal` animation + an incremental delay —
 * no wrapper elements, so grid/flex/list layouts stay intact.
 */
export function Stagger({
  children,
  step = 85,
  start = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  step?: number;
  start?: number;
  className?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const Tag = as as ElementType;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const kids = Children.map(children, (child, index) => {
    if (!isValidElement(child)) return child;
    const delay = start + index * step;
    const el = child as ReactElement<{ className?: string; style?: CSSProperties }>;
    return cloneElement(el, {
      className: `${el.props.className ?? ""} reveal ${visible ? "in-view" : ""}`.trim(),
      style: { ...(el.props.style ?? {}), animationDelay: `${delay}ms` },
    });
  });

  return (
    <Tag ref={ref} className={className}>
      {kids}
    </Tag>
  );
}
