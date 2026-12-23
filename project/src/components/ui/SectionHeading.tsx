export interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export default function SectionHeading({ kicker, title, subtitle, align = 'left', dark }: SectionHeadingProps) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      {kicker && (
        <span className="text-xs font-medium uppercase tracking-[0.28em] text-accent">{kicker}</span>
      )}
      <h2
        className={`max-w-3xl font-serif text-4xl leading-[1.15] tracking-tight md:text-5xl lg:text-6xl ${
          dark ? 'text-text-inverse' : 'text-text-main'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`max-w-xl text-base leading-relaxed md:text-lg ${dark ? 'text-text-muted-inverse' : 'text-text-muted'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
