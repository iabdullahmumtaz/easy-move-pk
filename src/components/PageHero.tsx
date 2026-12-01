export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="border-b border-line bg-[linear-gradient(120deg,#ffffff_0%,#fff7f2_100%)]">
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <p className="text-xs font-bold tracking-[0.2em] text-brand uppercase">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-navy md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-copy">{text}</p>
        <div className="mt-6 h-1 w-16 rounded-full bg-brand" />
      </div>
    </section>
  );
}
