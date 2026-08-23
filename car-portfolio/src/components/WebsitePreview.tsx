type Props = {
  color: string;
};

export default function WebsitePreview({
  color,
}: Props) {
  return (
    <div
      className="
      h-full
      overflow-y-auto
      rounded-2xl
      bg-black
      "
    >
      <section
        className="h-[500px]"
        style={{
          background: color,
        }}
      >
        <h1 className="p-10 text-5xl font-bold">
          Hero Section
        </h1>
      </section>

      <section className="h-[400px] p-10">
        About Section
      </section>

      <section className="h-[500px] p-10">
        Projects Section
      </section>

      <section className="h-[400px] p-10">
        Contact Section
      </section>
    </div>
  );
}