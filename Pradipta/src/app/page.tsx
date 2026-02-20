"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function useCountdown(targetDate: string): TimeLeft {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(targetDate).getTime();

    function update() {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return timeLeft;
}

export default function Home() {
  const timeLeft = useCountdown("May 9, 2026 00:00:00");

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 bg-[#331E45]">
        {/* Animated Background Text */}
        <div className="pointer-events-none absolute inset-0 flex justify-center overflow-hidden">
          <div
            className="flex flex-col"
            style={{ animation: "scroll-down 20s linear infinite" }}
          >
            {[0, 1, 2].map((setIdx) => (
              <div
                key={setIdx}
                className="flex flex-col items-center gap-6 pb-6"
              >
                {[0, 1, 2, 3].map((i) => (
                  <p
                    key={i}
                    className={`${i === 4 ? "hidden md:block" : ""
                      } text-[110px] font-extrabold tracking-tight text-white/10 leading-none whitespace-nowrap`}
                  >
                    SOMETHING BIG IS COMING
                  </p>
                ))}
                <p className="hidden md:block text-[110px] font-extrabold tracking-tight text-white/10 leading-none whitespace-nowrap">
                  SOMETHING BIG IS COMING
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Ticket Card */}
        <div className="relative z-10 w-full max-w-5xl px-4 ticket-shell">
          <div className="absolute -inset-x-4 -inset-y-6 bg-black/40 rounded-[40px] rotate-[-3deg]" />

          <div className="relative flex flex-col md:flex-row items-stretch ticket-shape">
            {/* Main section */}
            <div className="flex-1 bg-black text-white rounded-t-[32px] rounded-b-none md:rounded-l-[32px] md:rounded-tr-none md:rounded-bl-[32px] py-10 px-6 md:px-14 shadow-2xl border border-[#3b3b3b] ticket-main">
              {/* Countdown */}
              <div className="flex justify-center gap-4 md:gap-16 text-center mb-10">
                {[
                  { label: "Days", value: timeLeft.days },
                  { label: "Hours", value: timeLeft.hours },
                  { label: "Minutes", value: timeLeft.minutes },
                  { label: "Seconds", value: timeLeft.seconds },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <p className="text-sm uppercase tracking-[0.25em] text-gray-400">
                      {label}
                    </p>
                    <p className="text-3xl md:text-6xl font-semibold">
                      <span>{String(value).padStart(2, "0")}</span>
                    </p>
                  </div>
                ))}
              </div>

              {/* Secure Payment */}
              <div className="flex items-center justify-center gap-4 mb-8 text-center">
                <span className="font-semibold text-sm md:text-base">
                  Secure Payment
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 relative">
                    <Image src="/images/qr-putih.png" alt="QRIS" fill className="object-contain" />
                  </div>
                  <div className="w-10 h-10 relative">
                    <Image src="/images/ovo.png" alt="OVO" fill className="object-contain" />
                  </div>
                  <div className="w-10 h-10 relative">
                    <Image src="/images/dana.png" alt="Dana" fill className="object-contain" />
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="text-center text-sm text-gray-300 mb-8">
                <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                  On the spot
                </p>
                <p className="text-lg font-semibold text-white">
                  SMK Negeri 5 Malang
                </p>
                <p className="text-xs md:text-sm text-gray-400 mt-2 max-w-xl md:max-w-none">
                  Jl. Terusan Ikan Piranha Atas No.50, Tunjungsekar, Kec.
                  Lowokwaru, Kota Malang, Jawa Timur 65142
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex justify-center gap-4 md:gap-6">
                <Link
                  href="/ticket"
                  className="px-6 md:px-8 py-3 bg-purple-600 rounded-full hover:bg-purple-700 transition text-sm font-semibold"
                >
                  Grab Yours Now
                </Link>
                <button className="px-6 md:px-8 py-3 border border-white rounded-full hover:bg-white hover:text-black transition text-sm font-semibold">
                  See Our Merch
                </button>
              </div>
            </div>

            {/* Stub */}
            <div className="relative w-full md:w-56 bg-[#1a1a1a] text-white rounded-b-[32px] rounded-t-none md:rounded-r-[32px] md:rounded-l-none md:rounded-bl-none border border-[#3b3b3b] border-t-0 md:border-t md:border-l-0 flex flex-row md:flex-col justify-between items-center px-6 py-6 md:py-8 ticket-stub">
              {/* Dots */}
              <div className="absolute -top-4 left-6 right-6 md:-left-4 md:top-6 md:bottom-6 md:right-auto flex flex-row md:flex-col justify-between ticket-dots">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-3 h-3 rounded-full bg-purple-900"
                  />
                ))}
              </div>

              <div className="text-center text-xs tracking-[0.3em] uppercase text-gray-400">
                PRADIPTA 26
              </div>

              <div className="flex-1 flex items-center justify-center">
                <span className="text-5xl md:text-6xl font-extrabold leading-none tracking-tight">
                  2K
                  <br />
                  26
                </span>
              </div>

              <div className="text-center text-xs tracking-[0.3em] uppercase text-gray-400">
                PRADIPTA 26
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT LABEL ===== */}
      <section className="bg-[#1F1229] py-8 text-center">
        <h3 className="text-4xl font-serif italic tracking-widest text-white">
          SPONSOR
        </h3>
      </section>

      {/* ===== ABOUT / INFO SECTION ===== */}
      <section className="relative bg-purple-900 py-18 px-10 overflow-hidden">
        {/* Background Texture */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('https://www.transparenttextures.com/patterns/asfalt-light.png')",
          }}
        />

        <div className="relative max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left: ID Card */}
          <div className="relative">
            <Image
              src="/images/idcard.png"
              alt="PRADIPTA ID Card"
              width={640}
              height={400}
              className="w-auto h-auto drop-shadow-2xl hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Right: Cards */}
          <div className="grid md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="relative bg-[#241326] rounded-3xl p-8 shadow-xl text-white">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-yellow-400 text-2xl">
                👑
              </div>
              <h3 className="text-yellow-400 text-center mb-4">
                About PRADIPTA
              </h3>
              <p className="text-sm text-gray-300 text-center leading-relaxed">
                &quot;PRADIPTA 2026 merupakan perayaan puncak perjalanan angkatan
                2026 yang menjadi simbol perpisahan, apresiasi, dan awal langkah
                menuju masa depan yang lebih luas.&quot;
              </p>
            </div>

            {/* Card 2 */}
            <div className="relative bg-[#241326] rounded-3xl p-8 shadow-xl text-white">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-yellow-400 text-2xl">
                💡
              </div>
              <h3 className="text-yellow-400 text-center mb-4">Makna Acara</h3>
              <p className="text-sm text-gray-300 text-center leading-relaxed">
                &quot;Rangkaian acara diawali dengan sesi perpisahan dan refleksi atas
                perjalanan angkatan. Momen ini menjadi ruang apresiasi dan
                kebersamaan.&quot;
              </p>
            </div>

            {/* Card 3 */}
            <div className="relative bg-[#241326] rounded-3xl p-8 shadow-xl text-white">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-yellow-400 text-2xl">
                ☁️
              </div>
              <h3 className="text-yellow-400 text-center mb-4">
                Closing Moment
              </h3>
              <p className="text-sm text-gray-300 text-center leading-relaxed">
                &quot;Private party bertema Spark of Radiance menjadi simbol bahwa
                setiap akhir adalah awal yang baru.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GUEST STAR SECTION ===== */}
      <section className="relative bg-purple-900 py-32 overflow-hidden">
        <div className="space-y-16">
          {/* Row 1 */}
          <div className="overflow-hidden">
            <div className="marquee-track fast">
              <div className="marquee-group">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="box" />
                ))}
              </div>
              <div className="marquee-group">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="box" />
                ))}
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="overflow-hidden">
            <div className="marquee-track fast">
              <div className="marquee-group">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="box" />
                ))}
              </div>
              <div className="marquee-group">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="box" />
                ))}
              </div>
            </div>
          </div>

          {/* Row 3 */}
          <div className="overflow-hidden">
            <div className="marquee-track fast">
              <div className="marquee-group">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="box" />
                ))}
              </div>
              <div className="marquee-group">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="box" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SPONSOR SECTION ===== */}
      <section className="bg-gray-100 py-16 text-center">
        <h3 className="text-4xl font-serif italic tracking-widest text-black">
          SPONSOR
        </h3>
      </section>

      {/* ===== FOOTER ===== */}
      <Footer />
    </>
  );
}
