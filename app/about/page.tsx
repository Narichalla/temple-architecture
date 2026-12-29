
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#171819] pt-20 text-[#D5D5D2]">
        <section className="site-container py-24 md:py-32">
          <span className="text-xs tracking-[0.3em] text-[#A8AAAD]">
            ABOUT OUR STUDIO
          </span>

          <h1 className="mt-6 max-w-4xl font-heading text-5xl leading-tight md:text-7xl">
            Rooted in Heritage.
            <br />
            <span className="text-[#A8AAAD]">
              Designed for Eternity.
            </span>
          </h1>
        </section>

        <section className="site-container grid items-center gap-12 pb-28 md:grid-cols-2 md:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden border border-white/10">
            <Image
              src="/images/heritage/temple-sculpture.jpg"
              alt="Traditional Indian temple stone sculpture"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover brightness-[0.82] saturate-[0.7]"
            />
          </div>

          <div>
            <span className="text-xs tracking-[0.3em] text-[#A8AAAD]">
              OUR HERITAGE
            </span>

            <h2 className="mt-6 font-heading text-4xl leading-tight md:text-5xl">
              Architecture That
              <br />
              Transcends Time.
            </h2>

            <p className="mt-8 text-sm leading-8 text-[#D5D5D2]/65">
              Our approach to temple architecture brings together
              traditional design principles, thoughtful planning
              and an appreciation for stone craftsmanship.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#D5D5D2]/65">
              Every architectural detail contributes to the
              character of a sacred space. We aim to respect
              traditional forms while creating meaningful
              architectural experiences.
            </p>

            <div className="mt-9 h-px w-20 bg-[#A8AAAD]" />

            <p className="mt-6 text-xs tracking-[0.2em] text-[#A8AAAD]">
              TRADITION · PRECISION · ETERNITY
            </p>

            <Link
              href="/service"
              className="mt-9 inline-block border-b border-[#A8AAAD] pb-2 text-xs tracking-[0.15em]"
            >
              EXPLORE OUR SERVICES →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
