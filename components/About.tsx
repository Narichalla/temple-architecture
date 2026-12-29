
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#171819] py-24 md:py-32"
    >
      <div className="site-container grid items-center gap-14 md:grid-cols-2">

        {/* Image */}
        <div className="relative h-[420px] overflow-hidden md:h-[560px]">
          <Image
  src="/images/heritage/temple-sculpture.jpg"
  alt="Traditional Indian temple stone sculpture"
  fill
  sizes="(max-width: 768px) 100vw, 50vw"
  className="object-cover"
/>
        </div>

        {/* Content */}
        <div>
          <span className="text-xs tracking-[0.3em] text-[#A8AAAD]">
            OUR HERITAGE
          </span>

          <h2 className="mt-6 font-heading text-4xl leading-tight text-[#D5D5D2] md:text-6xl">
            Architecture That
            <br />
            <span className="text-[#A8AAAD]">
              Transcends Time.
            </span>
          </h2>

          <p className="mt-8 text-sm leading-8 text-[#D5D5D2]/70 md:text-base">
            Rooted in the timeless traditions of Indian temple
            architecture, we bring together sacred geometry,
            traditional craftsmanship and architectural excellence
            to create spaces that endure across generations.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#D5D5D2]/70 md:text-base">
            Every stone, sculpture and architectural detail reflects
            our commitment to preserving heritage while creating
            meaningful spaces for the future.
          </p>

          <div className="mt-10 h-px w-20 bg-[#A8AAAD]/60" />

          <p className="mt-6 text-xs tracking-[0.2em] text-[#A8AAAD]">
            TRADITION · PRECISION · ETERNITY
          </p>
        </div>
      </div>
    </section>
  );
}
