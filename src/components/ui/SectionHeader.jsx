export default function SectionHeader({ eyebrow, title, subtitle, centered = false, className = "" }) {
  return (
    <div className={`${centered ? 'text-center flex flex-col items-center' : ''} ${className}`}>
      {eyebrow && (
        <div className={`section-eyebrow ${centered ? 'justify-center before:hidden' : ''}`}>
          {eyebrow}
        </div>
      )}
      {title && (
        <h2 className="section-title" dangerouslySetInnerHTML={{ __html: title }} />
      )}
      {subtitle && (
        <p className={`text-[15px] font-light text-warm-gray leading-[1.8] max-w-[560px] ${centered ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
