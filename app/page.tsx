import Navbar from "@/components/Navbar";

const images = Array.from(
  { length: 19 },
  (_, i) => `/webtoon/${String(i + 1).padStart(3, "0")}.webp`,
);

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="max-w-2xl mx-auto">
          {images.map((src) => (
            <img key={src} src={src} loading="lazy" className="w-full h-auto" />
          ))}
        </div>
      </main>
    </>
  );
}
