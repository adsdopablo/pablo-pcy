export function SectionHeading({
  kicker,
  title,
  id,
  tone = "dark",
  className = "",
  as: Tag = "h2",
}: {
  kicker?: string;
  title: string;
  id?: string;
  tone?: "dark" | "light";
  className?: string;
  as?: "h2" | "h3";
}) {
  return (
    <div className={className}>
      {kicker && <p className={`eyebrow ${tone === "light" ? "text-[#e9a27f]" : "text-terracotta-deep"}`}>{kicker}</p>}
      <Tag id={id} className={`mt-3 text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[2.6rem] ${tone === "light" ? "text-white" : "text-forest"}`}>
        {title}
      </Tag>
    </div>
  );
}
