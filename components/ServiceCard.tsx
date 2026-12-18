interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  icon: string;
  includesLabel?: string;
}

export default function ServiceCard({
  title,
  description,
  features,
  includesLabel = "Što uključuje",
}: ServiceCardProps) {
  return (
    <div className="card-feature-light h-full">
      <h3 className="mb-4 card-title-lg text-[var(--ink)]">
        {title}
      </h3>
      <p className="mb-6 text-[15px] leading-[1.4] text-[var(--ink-mute)]">{description}</p>
      <div className="border-t border-[var(--rule)] pt-5">
        <h4 className="section-eyebrow mb-3">
          {includesLabel}
        </h4>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start text-[15px] leading-[1.4] text-[var(--ink-secondary)]">
              <span aria-hidden className="mr-3 mt-[0.55em] h-1.5 w-1.5 flex-shrink-0 bg-[var(--signal)]" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
