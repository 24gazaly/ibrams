/**
 * Low-fidelity wireframes derived directly from the RESQ.ID high-fidelity screens
 * (Home Screen, Detail Bencana, Panduan Darurat Adaptif, and Peta Evakuasi).
 */
export default function ResqWireframes() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Wireframe 01: Home Screen */}
      <figure className="border border-outline/20 bg-surface p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-outline/15 pb-2">
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-outline">WF 01</span>
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-on-surface font-semibold">
            Home Screen
          </span>
        </div>

        <div
          className="mx-auto w-full max-w-[210px] aspect-[9/19.5] rounded-[1.5rem] border-2 border-[#1a1c1c]/70 bg-white p-3 flex flex-col justify-between text-[9px] text-[#41484c]"
          aria-hidden="true"
        >
          <div className="flex flex-col gap-2.5">
            {/* Status bar */}
            <div className="flex justify-between items-center text-[8px] text-outline">
              <span>9:41</span>
              <span className="w-8 h-1.5 rounded-full bg-outline/30" />
            </div>

            {/* Greeting + Bell */}
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1">
                <div className="w-16 h-1.5 bg-outline/30 rounded-sm" />
                <div className="w-24 h-3 bg-[#1a1c1c]/80 rounded-sm" />
                <div className="w-20 h-1.5 bg-outline/30 rounded-sm" />
              </div>
              <div className="w-6 h-6 rounded border border-outline/40 flex items-center justify-center text-[8px]">
                Bell
              </div>
            </div>

            {/* Alert Card */}
            <div className="border-2 border-[#1a1c1c]/60 bg-surface-container p-2 rounded-md flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <span className="px-1.5 py-0.5 border border-outline/40 text-[7px] font-bold uppercase">
                  Alert Badge
                </span>
                <span className="text-[7px] text-outline">3m ago</span>
              </div>
              <div className="flex gap-1.5 items-center">
                <div className="w-6 h-6 border border-outline/50 rounded shrink-0 flex items-center justify-center text-[7px]">
                  !
                </div>
                <div className="flex flex-col gap-1 w-full">
                  <div className="w-4/5 h-2 bg-[#1a1c1c]/70 rounded-sm" />
                  <div className="w-full h-1.5 bg-outline/35 rounded-sm" />
                  <div className="w-2/3 h-1.5 bg-outline/35 rounded-sm" />
                </div>
              </div>
              <div className="flex justify-between items-center pt-1 border-t border-outline/20">
                <span className="text-[7px] text-outline">Source</span>
                <span className="px-1.5 py-0.5 bg-[#1a1c1c]/80 text-white rounded-sm text-[7px]">
                  CTA &gt;
                </span>
              </div>
            </div>

            {/* 4 Quick Actions */}
            <div className="grid grid-cols-4 gap-1.5 text-center">
              {["Alert", "Map", "Family", "Report"].map((label) => (
                <div key={label} className="flex flex-col items-center gap-1">
                  <div className="w-7 h-7 rounded border border-outline/40 bg-surface-container-low" />
                  <span className="text-[7px] text-outline">{label}</span>
                </div>
              ))}
            </div>

            {/* Section Title + 2x2 Cards */}
            <div className="w-28 h-2 bg-[#1a1c1c]/70 rounded-sm mt-0.5" />
            <div className="grid grid-cols-2 gap-1.5">
              {["Panduan", "Peta", "Lokasi", "Bantuan"].map((item) => (
                <div
                  key={item}
                  className="border border-outline/40 rounded p-1.5 flex flex-col gap-1 bg-surface-container-low"
                >
                  <div className="flex justify-between items-center">
                    <div className="w-4 h-4 border border-outline/40 rounded-sm" />
                    <span className="text-[7px]">&gt;</span>
                  </div>
                  <span className="text-[7px] font-semibold text-[#1a1c1c]">{item}</span>
                  <div className="w-full h-1 bg-outline/30 rounded-sm" />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Nav */}
          <div className="border-t border-outline/30 pt-1.5 grid grid-cols-5 gap-1 text-center text-[6px] text-outline">
            <span className="font-bold text-[#1a1c1c]">Home</span>
            <span>Peta</span>
            <span>Lapor</span>
            <span>Keluarga</span>
            <span>Profil</span>
          </div>
        </div>

        <figcaption className="text-xs text-on-surface-variant leading-relaxed">
          Hierarki beranda memprioritaskan kartu peringatan darurat di bagian atas sebelum akses cepat dan modul
          kebutuhan utama.
        </figcaption>
      </figure>

      {/* Wireframe 02: Detail Bencana */}
      <figure className="border border-outline/20 bg-surface p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-outline/15 pb-2">
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-outline">WF 02</span>
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-on-surface font-semibold">
            Detail Bencana
          </span>
        </div>

        <div
          className="mx-auto w-full max-w-[210px] aspect-[9/19.5] rounded-[1.5rem] border-2 border-[#1a1c1c]/70 bg-white p-3 flex flex-col justify-between text-[9px] text-[#41484c]"
          aria-hidden="true"
        >
          <div className="flex flex-col gap-2.5">
            {/* Header */}
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded border border-outline/40 flex items-center justify-center text-[8px]">
                &lt;
              </div>
              <div className="w-24 h-2.5 bg-[#1a1c1c]/75 rounded-sm mx-auto pr-5" />
            </div>

            {/* Incident Card */}
            <div className="border-2 border-[#1a1c1c]/50 bg-surface-container p-2 rounded-md flex flex-col gap-1.5">
              <span className="px-1.5 py-0.5 border border-outline/40 text-[7px] font-bold w-max">
                STATUS SIAGA
              </span>
              <div className="w-full h-2.5 bg-[#1a1c1c]/80 rounded-sm" />
              <div className="w-2/3 h-2.5 bg-[#1a1c1c]/80 rounded-sm" />
              <div className="w-4/5 h-1.5 bg-outline/35 rounded-sm mt-0.5" />
            </div>

            {/* Info Table */}
            <div className="border border-outline/40 rounded-md p-2 flex flex-col gap-1.5">
              {["Wilayah", "Ketinggian", "Cuaca", "Sumber"].map((row) => (
                <div key={row} className="flex justify-between items-center border-b border-outline/15 pb-1 last:border-0 last:pb-0">
                  <span className="text-[7px] text-outline">{row}</span>
                  <div className="w-16 h-1.5 bg-[#1a1c1c]/60 rounded-sm" />
                </div>
              ))}
            </div>

            {/* Action Steps */}
            <div className="w-28 h-2 bg-[#1a1c1c]/70 rounded-sm" />
            {[1, 2, 3].map((step) => (
              <div key={step} className="border border-outline/40 rounded p-1.5 flex items-center gap-2">
                <span className="w-4 h-4 rounded border border-outline/50 flex items-center justify-center text-[7px] font-bold shrink-0">
                  {step}
                </span>
                <div className="flex flex-col gap-1 w-full">
                  <div className="w-full h-1.5 bg-outline/40 rounded-sm" />
                  <div className="w-3/4 h-1.5 bg-outline/30 rounded-sm" />
                </div>
              </div>
            ))}
          </div>

          {/* Sticky CTA */}
          <div className="border-t border-outline/20 pt-2">
            <div className="w-full py-1.5 bg-[#1a1c1c]/85 text-white text-center rounded text-[7px] font-bold">
              CTA: Panduan Darurat
            </div>
          </div>
        </div>

        <figcaption className="text-xs text-on-surface-variant leading-relaxed">
          Data kondisi tervalidasi dipadukan dengan daftar tindakan awal bernomor agar mudah dibaca cepat.
        </figcaption>
      </figure>

      {/* Wireframe 03: Panduan Darurat Adaptif */}
      <figure className="border border-outline/20 bg-surface p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-outline/15 pb-2">
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-outline">WF 03</span>
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-on-surface font-semibold">
            Panduan Adaptif
          </span>
        </div>

        <div
          className="mx-auto w-full max-w-[210px] aspect-[9/19.5] rounded-[1.5rem] border-2 border-[#1a1c1c]/70 bg-white p-3 flex flex-col justify-between text-[9px] text-[#41484c]"
          aria-hidden="true"
        >
          <div className="flex flex-col gap-2">
            {/* Header */}
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded border border-outline/40 flex items-center justify-center text-[8px]">
                &lt;
              </div>
              <div className="w-28 h-2.5 bg-[#1a1c1c]/75 rounded-sm mx-auto pr-5" />
            </div>

            {/* Section prompt + 4 progress segments */}
            <div className="flex flex-col gap-1">
              <div className="w-3/4 h-2.5 bg-[#1a1c1c]/80 rounded-sm" />
              <div className="w-full h-1.5 bg-outline/30 rounded-sm" />
              <div className="grid grid-cols-4 gap-1 pt-1">
                <div className="h-1 bg-[#1a1c1c]/70 rounded-full" />
                <div className="h-1 bg-[#1a1c1c]/70 rounded-full" />
                <div className="h-1 bg-[#1a1c1c]/70 rounded-full" />
                <div className="h-1 bg-[#1a1c1c]/70 rounded-full" />
              </div>
            </div>

            {/* 4 Priority Cards */}
            {["PRIORITAS 1 · Segera", "PRIORITAS 2 · Wajib", "PRIORITAS 3 · Penting", "PRIORITAS 4 · Panduan"].map(
              (priority) => (
                <div
                  key={priority}
                  className="border border-outline/40 rounded p-1.5 flex items-start gap-2 bg-surface-container-low"
                >
                  <div className="w-5 h-5 rounded border border-outline/40 shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1 w-full">
                    <span className="text-[6.5px] font-bold uppercase text-outline">{priority}</span>
                    <div className="w-4/5 h-2 bg-[#1a1c1c]/75 rounded-sm" />
                    <div className="w-full h-1.5 bg-outline/30 rounded-sm" />
                  </div>
                </div>
              )
            )}
          </div>

          {/* Sticky CTA */}
          <div className="border-t border-outline/20 pt-2">
            <div className="w-full py-1.5 bg-[#1a1c1c]/85 text-white text-center rounded text-[7px] font-bold">
              CTA: Mulai Evakuasi &rarr;
            </div>
          </div>
        </div>

        <figcaption className="text-xs text-on-surface-variant leading-relaxed">
          Kartu berlabel tingkat prioritas membantu pengguna mengambil keputusan berurutan tanpa membaca paragraf panjang.
        </figcaption>
      </figure>

      {/* Wireframe 04: Peta Evakuasi */}
      <figure className="border border-outline/20 bg-surface p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-outline/15 pb-2">
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-outline">WF 04</span>
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-on-surface font-semibold">
            Peta Evakuasi
          </span>
        </div>

        <div
          className="mx-auto w-full max-w-[210px] aspect-[9/19.5] rounded-[1.5rem] border-2 border-[#1a1c1c]/70 bg-white overflow-hidden flex flex-col justify-between text-[9px] text-[#41484c]"
          aria-hidden="true"
        >
          {/* Map Area */}
          <div className="relative flex-1 bg-surface-container p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-1.5 z-10">
              <div className="w-5 h-5 rounded border border-outline/50 bg-white flex items-center justify-center text-[8px]">
                &lt;
              </div>
              <div className="flex-1 bg-white border border-outline/40 rounded-full px-2 py-0.5 text-[6.5px] text-center">
                Bahaya · Jalur · Shelter
              </div>
            </div>

            {/* Abstract Wire Map */}
            <svg viewBox="0 0 160 180" className="w-full h-36 my-auto">
              <line x1="25" y1="0" x2="25" y2="180" stroke="#c1c7cc" strokeWidth="3" />
              <line x1="115" y1="0" x2="115" y2="180" stroke="#c1c7cc" strokeWidth="3" />
              <line x1="0" y1="55" x2="160" y2="55" stroke="#c1c7cc" strokeWidth="3" />
              <line x1="0" y1="130" x2="160" y2="130" stroke="#c1c7cc" strokeWidth="3" />
              <circle cx="80" cy="92" r="34" fill="none" stroke="#71787c" strokeDasharray="4 3" strokeWidth="1.5" />
              <polyline points="25,145 25,55 115,55 115,24" fill="none" stroke="#1a1c1c" strokeWidth="2.5" />
              <circle cx="25" cy="145" r="5" fill="#1a1c1c" />
              <circle cx="115" cy="24" r="7" fill="#ffffff" stroke="#1a1c1c" strokeWidth="2" />
              <circle cx="80" cy="92" r="5" fill="#71787c" />
            </svg>

            <div className="flex justify-between text-[7px] text-outline">
              <span>Pin: User</span>
              <span>Pin: Hazard</span>
              <span>Pin: Shelter</span>
            </div>
          </div>

          {/* Bottom Sheet */}
          <div className="border-t-2 border-[#1a1c1c]/60 bg-white p-2.5 flex flex-col gap-1.5">
            <div className="w-8 h-1 bg-outline/30 rounded-full mx-auto" />
            <div className="flex justify-between items-center">
              <span className="px-1.5 py-0.5 border border-outline/40 text-[6.5px] font-bold">JALUR TERSEDIA</span>
              <span className="text-[7px] text-outline">Kapasitas</span>
            </div>
            <div className="w-4/5 h-2.5 bg-[#1a1c1c]/80 rounded-sm" />
            <div className="w-3/4 h-1.5 bg-outline/30 rounded-sm" />
            <div className="w-full py-1.5 bg-[#1a1c1c]/85 text-white text-center rounded text-[7px] font-bold mt-1">
              Lihat Rute Turn-by-turn
            </div>
            <div className="w-full py-1 border border-outline/40 text-center rounded text-[7px] font-semibold">
              Daftar Shelter
            </div>
          </div>
        </div>

        <figcaption className="text-xs text-on-surface-variant leading-relaxed">
          Area peta penuh digabungkan dengan bottom sheet shelter dan tombol navigasi turn-by-turn.
        </figcaption>
      </figure>
    </div>
  );
}

