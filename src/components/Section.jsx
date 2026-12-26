export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 md:py-24">
      <div className="page-width">
        <h2 id={`${id}-title`} className="text-3xl font-semibold md:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-3 max-w-[60ch] text-base leading-relaxed md:text-lg">{intro}</p>}
        <div className="mt-10 md:mt-12">{children}</div>
      </div>
    </section>
  );
}
