export default function SectionHeading({ eyebrow, title, description, align = 'left', className = '' }) {
  const alignment =
    align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      <p className="eyebrow">
        <span aria-hidden="true" className="h-px w-8 bg-caramel" />
        {eyebrow}
      </p>
      <h2 className="mt-5 max-w-2xl text-balance text-3xl leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mocha">{description}</p>
      ) : null}
    </div>
  )
}
