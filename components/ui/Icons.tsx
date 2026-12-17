type P = { size?: number; className?: string };
const base = (size: number) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

export const Arrow = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowUR = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const Check = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className} strokeWidth={2.2}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const Plus = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 5v14M5 12h14" /></svg>
);
export const Wrench = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3.5 17.2a1.8 1.8 0 0 0 2.5 2.5l5.8-5.8a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.3-.4-.4-2.3 2.6-2.6Z" /></svg>
);
export const Sparkle = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7L19 16Z" /></svg>
);
export const Building = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M3 21h18M8 7h4M8 11h4M8 15h4" /></svg>
);
export const Leaf = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l7-7" /></svg>
);
export const Snow = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 2v20M4.9 6.5l14.2 11M19.1 6.5 4.9 17.5M9 4l3 2 3-2M9 20l3-2 3 2" /></svg>
);
export const Shield = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3 4.5 6v6c0 4.4 3.1 8 7.5 9 4.4-1 7.5-4.6 7.5-9V6L12 3Z" /><path d="m9 12 2 2 4-4" /></svg>
);
export const Doc = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>
);
export const Chat = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12Z" /></svg>
);
export const Bolt = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg>
);
