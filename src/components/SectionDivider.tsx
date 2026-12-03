export default function SectionDivider() {
  return (
    /* Section divider - centered dotted pattern between major sections */
    <div className="bg-[#151515] px-6 sm:px-10 lg:px-16" aria-hidden="true">
      <div className="mx-auto max-w-7xl">
        <div className="bg-[#151515] h-45 bg-[radial-gradient(circle,#484848_3.6px,transparent_3.6px)] bg-[size:30px_30px]"/>
      </div>
    </div>
  );
}