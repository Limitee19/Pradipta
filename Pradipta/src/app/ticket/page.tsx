"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";

type Step = 1 | 2 | 3 | "success";

interface OrderForm {
    nama: string;
    nis: string;
    kelas: string;
    email: string;
    hp: string;
    agreed: boolean;
}

const INITIAL_FORM: OrderForm = {
    nama: "",
    nis: "",
    kelas: "",
    email: "",
    hp: "",
    agreed: false,
};

const PACKAGES = [
    {
        id: "reguler",
        emoji: "🎟️",
        label: "REGULER",
        price: "Rp 50K",
        priceLabel: "Rp 50.000",
        accentClass: "border-purple-600 text-purple-400",
        priceClass: "text-white",
        checkClass: "text-purple-400",
        btnClass:
            "w-full py-3 rounded-full border border-purple-600 text-purple-400 font-semibold text-sm hover:bg-purple-600 hover:text-white transition",
        features: [
            { ok: true, text: "Akses seluruh acara" },
            { ok: true, text: "Area penonton umum" },
            { ok: false, text: "Merchandise eksklusif" },
            { ok: false, text: "Foto bersama bintang tamu" },
        ],
        popular: false,
    },
    {
        id: "firstclass",
        emoji: "💜",
        label: "FIRST CLASS",
        price: "Rp 120K",
        priceLabel: "Rp 120.000",
        accentClass: "border-violet-700",
        priceClass: "text-purple-300",
        checkClass: "text-purple-400",
        btnClass:
            "w-full py-3 rounded-full bg-gradient-to-r from-purple-600 to-violet-600 text-white font-semibold text-sm hover:opacity-90 transition shadow-lg shadow-purple-900",
        features: [
            { ok: true, text: "Akses seluruh acara" },
            { ok: true, text: "Kursi prioritas (barisan depan)" },
            { ok: true, text: "Merchandise eksklusif" },
            { ok: false, text: "Foto bersama bintang tamu" },
        ],
        popular: true,
    },
    {
        id: "vip",
        emoji: "👑",
        label: "VIP",
        price: "Rp 200K",
        priceLabel: "Rp 200.000",
        accentClass: "border-yellow-500/40",
        priceClass: "text-yellow-300",
        checkClass: "text-yellow-400",
        btnClass:
            "w-full py-3 rounded-full border border-yellow-500 text-yellow-400 font-semibold text-sm hover:bg-yellow-500 hover:text-black transition",
        features: [
            { ok: true, text: "Akses seluruh acara" },
            { ok: true, text: "Kursi VIP eksklusif" },
            { ok: true, text: "Merchandise eksklusif" },
            { ok: true, text: "Foto bersama bintang tamu" },
        ],
        popular: false,
    },
];

export default function TicketPage() {
    // Modal state
    const [modalOpen, setModalOpen] = useState(false);
    const [currentStep, setCurrentStep] = useState<Step>(1);
    const [selectedPackage, setSelectedPackage] = useState("");
    const [selectedPrice, setSelectedPrice] = useState("");
    const [selectedPay, setSelectedPay] = useState("");

    // Form state
    const [form, setForm] = useState<OrderForm>(INITIAL_FORM);
    const [step1Error, setStep1Error] = useState(false);
    const [step2Error, setStep2Error] = useState(false);

    function openModal(pkg: string, price: string) {
        setSelectedPackage(pkg);
        setSelectedPrice(price);
        setCurrentStep(1);
        setSelectedPay("");
        setForm(INITIAL_FORM);
        setStep1Error(false);
        setStep2Error(false);
        setModalOpen(true);
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        setModalOpen(false);
        document.body.style.overflow = "";
    }

    function goStep(n: Step) {
        if (n === 2) {
            if (
                !form.nama ||
                !form.nis ||
                !form.kelas ||
                !form.email ||
                !form.hp ||
                !form.agreed
            ) {
                setStep1Error(true);
                return;
            }
            setStep1Error(false);
        }

        if (n === 3) {
            if (!selectedPay) {
                setStep2Error(true);
                return;
            }
            setStep2Error(false);
        }

        setCurrentStep(n);
    }

    function submitOrder() {
        setCurrentStep("success");
    }

    return (
        <>
            {/* ===== HERO ===== */}
            <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden pt-24 pb-10 bg-[#1a0a2e]">
                {/* Watermark background text */}
                <div className="bg-text-loop">
                    <p>GET YOUR TICKET NOW.</p>
                    <p className="translate-x-8">GET YOUR TICKET NOW.</p>
                    <p className="-translate-x-8">GET YOUR TICKET NOW.</p>
                    <p className="hidden md:block translate-x-16">GET YOUR TICKET NOW.</p>
                </div>

                {/* Hero content */}
                <div className="relative z-10 text-center px-4 text-white">
                    <p className="text-xs uppercase tracking-[0.35em] text-purple-400 mb-4">
                        Pradipta 2026 · Spark of Radiance
                    </p>
                    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4">
                        Choose Your
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-300">
                            Ticket
                        </span>
                    </h1>
                    <p className="text-gray-400 max-w-md mx-auto text-sm md:text-base">
                        Secure your spot for the most epic graduation event of 2026. Limited
                        seats available.
                    </p>

                    {/* Event info pills */}
                    <div className="flex flex-wrap justify-center gap-3 mt-8">
                        <span className="px-4 py-2 bg-purple-950 border border-purple-800 rounded-full text-xs tracking-wide text-white">
                            📅 9 Mei 2026
                        </span>
                        <span className="px-4 py-2 bg-purple-950 border border-purple-800 rounded-full text-xs tracking-wide text-white">
                            📍 SMK Negeri 5 Malang
                        </span>
                        <span className="px-4 py-2 bg-purple-950 border border-purple-800 rounded-full text-xs tracking-wide text-white">
                            🎫 Terbatas
                        </span>
                    </div>
                </div>
            </section>

            {/* ===== TICKET CARDS ===== */}
            <section className="relative py-20 px-4 md:px-10 bg-[#1a0a2e]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-14 text-white">
                        <h2 className="text-3xl md:text-4xl font-bold mb-3">
                            Pilih Paket Tiketmu
                        </h2>
                        <p className="text-gray-400 text-sm">
                            Semua paket sudah termasuk akses ke seluruh rangkaian acara.
                        </p>
                    </div>

                    {/* Grid */}
                    <div className="grid md:grid-cols-3 gap-8 items-stretch">
                        {PACKAGES.map((pkg) => (
                            <div
                                key={pkg.id}
                                className={`ticket-card flex flex-col ${pkg.popular ? "card-popular relative" : ""
                                    }`}
                            >
                                {pkg.popular && (
                                    <div className="badge-popular">⭐ Popular</div>
                                )}

                                {/* Top section */}
                                <div className="p-8 pb-6 flex-1">
                                    <div className="flex items-center gap-3 mb-6">
                                        <span className="text-2xl">{pkg.emoji}</span>
                                        <div>
                                            <p
                                                className={`text-xs uppercase tracking-widest ${pkg.id === "vip"
                                                    ? "text-yellow-500"
                                                    : pkg.id === "firstclass"
                                                        ? "text-purple-400"
                                                        : "text-gray-500"
                                                    }`}
                                            >
                                                Paket
                                            </p>
                                            <h3
                                                className={`text-xl font-bold ${pkg.id === "vip" ? "text-yellow-300" : "text-white"
                                                    }`}
                                            >
                                                {pkg.label}
                                            </h3>
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <p className={`text-4xl font-extrabold ${pkg.priceClass}`}>
                                            {pkg.price}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">per tiket</p>
                                    </div>

                                    <ul className="space-y-3 text-sm text-gray-300">
                                        {pkg.features.map((f, idx) => (
                                            <li key={idx} className="flex gap-2">
                                                <span
                                                    className={f.ok ? pkg.checkClass : "text-gray-600"}
                                                >
                                                    {f.ok ? "✓" : "✗"}
                                                </span>
                                                <span className={f.ok ? "" : "text-gray-600"}>
                                                    {f.text}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Notch divider */}
                                <div className="notch-row">
                                    <div className="dot" />
                                    <div className="line" />
                                    <div className="dot" />
                                </div>

                                {/* CTA */}
                                <div className="p-6 pt-5">
                                    <button
                                        onClick={() => openModal(pkg.label, pkg.priceLabel)}
                                        className={pkg.btnClass}
                                    >
                                        Pesan Sekarang
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Info strip */}
                    <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-400">
                        <span className="flex items-center gap-2">
                            <div className="w-8 h-8 relative">
                                <Image src="/images/qr-putih.png" alt="QRIS" fill className="object-contain" />
                            </div>

                        </span>
                        <span className="flex items-center gap-2">
                            <div className="w-8 h-8 relative">
                                <Image src="/images/ovo.png" alt="OVO" fill className="object-contain" />
                            </div>

                        </span>
                        <span className="flex items-center gap-2">
                            <div className="w-8 h-8 relative">
                                <Image src="/images/dana.png" alt="Dana" fill className="object-contain" />
                            </div>

                        </span>
                        <span className="flex items-center gap-2 text-xs md:text-sm">
                            🔒 Pembayaran aman &amp; terverifikasi
                        </span>
                    </div>
                </div>
            </section>

            {/* ===== ORDER MODAL ===== */}
            <div
                className={`modal-overlay ${modalOpen ? "active" : ""}`}
                onClick={(e) => {
                    if (e.target === e.currentTarget) closeModal();
                }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
            >
                <div className="bg-[#0d0d0d] border border-[#2a2a2a] rounded-3xl w-full max-w-lg mx-4 overflow-hidden shadow-2xl text-white">
                    {/* Modal header */}
                    <div className="px-8 pt-7 pb-5 border-b border-[#2a2a2a] flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">
                                PRADIPTA 2026
                            </p>
                            <h2 id="modal-title" className="text-lg font-bold">
                                <span id="modal-package">{selectedPackage}</span>{" "}
                                <span className="text-gray-500 font-normal">—</span>{" "}
                                <span className="text-purple-400">{selectedPrice}</span>
                            </h2>
                        </div>
                        <button
                            onClick={closeModal}
                            className="text-gray-500 hover:text-white transition text-2xl leading-none"
                        >
                            &times;
                        </button>
                    </div>

                    {/* Step indicator */}
                    <div className="flex items-center justify-center gap-3 py-4 border-b border-[#1a1a1a]">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div
                                    className={`step-dot ${typeof currentStep === "number" && currentStep >= i
                                        ? "active"
                                        : ""
                                        }`}
                                />
                                {i < 3 && <div className="h-px w-10 bg-[#2a2a2a]" />}
                            </div>
                        ))}
                    </div>

                    {/* ===== STEP 1: Biodata ===== */}
                    {currentStep === 1 && (
                        <div className="px-8 py-7">
                            <h3 className="text-base font-semibold mb-5">
                                Isi Biodata Kamu
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Nama Lengkap"
                                    className="form-input col-span-2"
                                    value={form.nama}
                                    onChange={(e) =>
                                        setForm({ ...form, nama: e.target.value })
                                    }
                                />
                                <input
                                    type="text"
                                    placeholder="NIS"
                                    className="form-input"
                                    value={form.nis}
                                    onChange={(e) =>
                                        setForm({ ...form, nis: e.target.value })
                                    }
                                />
                                <input
                                    type="text"
                                    placeholder="Kelas"
                                    className="form-input"
                                    value={form.kelas}
                                    onChange={(e) =>
                                        setForm({ ...form, kelas: e.target.value })
                                    }
                                />
                                <input
                                    type="email"
                                    placeholder="E-mail"
                                    className="form-input col-span-2"
                                    value={form.email}
                                    onChange={(e) =>
                                        setForm({ ...form, email: e.target.value })
                                    }
                                />
                                <input
                                    type="tel"
                                    placeholder="No. HP / WhatsApp"
                                    className="form-input col-span-2"
                                    value={form.hp}
                                    onChange={(e) =>
                                        setForm({ ...form, hp: e.target.value })
                                    }
                                />
                            </div>
                            <label className="flex items-center gap-3 mt-5 cursor-pointer text-sm text-gray-400">
                                <input
                                    type="checkbox"
                                    className="accent-purple-500 w-4 h-4"
                                    checked={form.agreed}
                                    onChange={(e) =>
                                        setForm({ ...form, agreed: e.target.checked })
                                    }
                                />
                                Saya menyetujui syarat dan ketentuan pembelian tiket.
                            </label>
                            {step1Error && (
                                <p className="text-red-400 text-xs mt-3">
                                    Harap lengkapi semua data dan centang persetujuan.
                                </p>
                            )}
                            <button
                                onClick={() => goStep(2)}
                                className="mt-6 w-full py-3 rounded-full bg-gradient-to-r from-purple-600 to-violet-600 font-semibold text-sm hover:opacity-90 transition"
                            >
                                Lanjut ke Pembayaran →
                            </button>
                        </div>
                    )}

                    {/* ===== STEP 2: Pembayaran ===== */}
                    {currentStep === 2 && (
                        <div className="px-8 py-7">
                            <h3 className="text-base font-semibold mb-5">
                                Pilih Metode Pembayaran
                            </h3>
                            <div className="space-y-3">
                                {[
                                    { method: "QRIS", src: "/images/qr-putih.png", sub: "Scan & Pay" },
                                    { method: "OVO", src: "/images/ovo.png", sub: "Transfer wallet" },
                                    { method: "Dana", src: "/images/dana.png", sub: "Transfer wallet" },
                                ].map(({ method, src, sub }) => (
                                    <button
                                        key={method}
                                        className={`pay-btn ${selectedPay === method ? "selected" : ""}`}
                                        onClick={() => setSelectedPay(method)}
                                    >
                                        <div className="w-8 h-8 relative">
                                            <Image src={src} alt={method} fill className="object-contain" />
                                        </div>
                                        <span className="font-semibold">{method}</span>
                                        <span className="ml-auto text-gray-500 text-xs">{sub}</span>
                                    </button>
                                ))}
                            </div>
                            {step2Error && (
                                <p className="text-red-400 text-xs mt-3">
                                    Pilih metode pembayaran terlebih dahulu.
                                </p>
                            )}
                            <div className="flex gap-3 mt-6">
                                <button
                                    onClick={() => goStep(1)}
                                    className="flex-1 py-3 rounded-full border border-white/20 text-sm hover:bg-white/10 transition"
                                >
                                    ← Kembali
                                </button>
                                <button
                                    onClick={() => goStep(3)}
                                    className="flex-1 py-3 rounded-full bg-gradient-to-r from-purple-600 to-violet-600 font-semibold text-sm hover:opacity-90 transition"
                                >
                                    Konfirmasi →
                                </button>
                            </div>
                        </div>
                    )}

                    {/* ===== STEP 3: Ringkasan ===== */}
                    {currentStep === 3 && (
                        <div className="px-8 py-7">
                            <h3 className="text-base font-semibold mb-5">
                                Ringkasan Pesanan
                            </h3>
                            <div className="bg-[#141414] rounded-2xl p-5 text-sm space-y-3 border border-[#2a2a2a]">
                                {[
                                    { label: "Paket", value: selectedPackage, cls: "font-semibold" },
                                    { label: "Harga", value: selectedPrice, cls: "font-semibold text-purple-300" },
                                    null,
                                    { label: "Nama", value: form.nama, cls: "font-semibold" },
                                    { label: "NIS", value: form.nis, cls: "font-semibold" },
                                    { label: "Kelas", value: form.kelas, cls: "font-semibold" },
                                    { label: "E-mail", value: form.email, cls: "font-semibold text-xs break-all" },
                                    { label: "No. HP", value: form.hp, cls: "font-semibold" },
                                    null,
                                    { label: "Pembayaran", value: selectedPay, cls: "font-semibold text-purple-300" },
                                ].map((row, idx) =>
                                    row === null ? (
                                        <div key={idx} className="h-px bg-[#2a2a2a]" />
                                    ) : (
                                        <div key={idx} className="flex justify-between">
                                            <span className="text-gray-400">{row.label}</span>
                                            <span className={row.cls}>{row.value}</span>
                                        </div>
                                    )
                                )}
                            </div>
                            <div className="flex gap-3 mt-6">
                                <button
                                    onClick={() => goStep(2)}
                                    className="flex-1 py-3 rounded-full border border-white/20 text-sm hover:bg-white/10 transition"
                                >
                                    ← Kembali
                                </button>
                                <button
                                    onClick={submitOrder}
                                    className="flex-1 py-3 rounded-full bg-gradient-to-r from-purple-600 to-violet-600 font-semibold text-sm hover:opacity-90 transition"
                                >
                                    Konfirmasi Pesanan ✓
                                </button>
                            </div>
                        </div>
                    )}

                    {/* ===== SUCCESS ===== */}
                    {currentStep === "success" && (
                        <div className="px-8 py-12 text-center">
                            <div className="pop-in text-6xl mb-4">🎉</div>
                            <h3 className="text-xl font-bold mb-2">Pesanan Berhasil!</h3>
                            <p className="text-gray-400 text-sm mb-2">
                                Terima kasih,{" "}
                                <strong className="text-white">{form.nama}</strong>!
                                <br />
                                Tim kami akan segera menghubungi kamu via WhatsApp untuk
                                konfirmasi pembayaran.
                            </p>
                            <p className="text-xs text-gray-500 mb-6">
                                Simpan nomor WA panitia:{" "}
                                <span className="text-white">082xxxxxxxxx</span>
                            </p>
                            <button
                                onClick={closeModal}
                                className="px-8 py-3 rounded-full bg-gradient-to-r from-purple-600 to-violet-600 font-semibold text-sm hover:opacity-90 transition"
                            >
                                Tutup
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* ===== FOOTER ===== */}
            <Footer />
        </>
    );
}
