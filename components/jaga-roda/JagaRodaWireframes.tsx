/**
 * Low-fidelity wireframes derived directly from the Jaga Roda Hi-Fi screens
 * visible in the official flyer (Web Dashboard & Mobile Landing / Fleet Overview).
 */
export default function JagaRodaWireframes() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* WF 01: Web Dashboard (Desktop) */}
      <figure className="lg:col-span-8 border border-outline/20 bg-surface p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-outline/15 pb-2">
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-outline">
            WF 01 — Desktop Web
          </span>
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-on-surface font-semibold">
            Dashboard Operasional Rental
          </span>
        </div>

        {/* Desktop Wireframe Frame */}
        <div
          className="w-full rounded-lg border-2 border-[#1a1c1c]/70 bg-white overflow-hidden grid grid-cols-12 text-[8px] text-[#41484c]"
          aria-hidden="true"
        >
          {/* Sidebar */}
          <div className="col-span-3 border-r border-outline/30 bg-surface-container-low p-2.5 flex flex-col gap-2">
            <div className="flex items-center gap-1.5 pb-1.5 border-b border-outline/20">
              <div className="w-3.5 h-3.5 rounded-sm border border-[#1a1c1c]/60 bg-[#1a1c1c]/15" />
              <span className="font-bold text-[8px] text-[#1a1c1c]">JagaRoda</span>
            </div>
            {[
              "Dashboard",
              "Pemesanan",
              "Jadwal Kendaraan",
              "Kendaraan",
              "Maintenance",
              "Pembayaran",
              "Notifikasi",
              "Lainnya",
            ].map((item, idx) => (
              <div
                key={item}
                className={`px-1.5 py-1 rounded-sm truncate ${
                  idx === 0
                    ? "bg-[#1a1c1c]/80 text-white font-semibold"
                    : "border border-transparent text-outline"
                }`}
              >
                {item}
              </div>
            ))}
          </div>

          {/* Main Area */}
          <div className="col-span-9 p-3 flex flex-col gap-2.5">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-2 border-b border-outline/20 pb-2">
              <div className="w-24 h-2 bg-outline/30 rounded-sm" />
              <div className="flex items-center gap-1.5">
                <div className="w-20 h-3.5 border border-outline/40 rounded-sm bg-surface-container-low" />
                <div className="px-1.5 py-0.5 bg-[#1a1c1c]/85 text-white rounded-sm text-[7px] font-bold">
                  + Tambah Booking
                </div>
              </div>
            </div>

            {/* Greeting + Export */}
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="font-bold text-[10px] text-[#1a1c1c]">Halo, Nino!</span>
                <div className="w-36 h-1.5 bg-outline/30 rounded-sm" />
              </div>
              <div className="px-2 py-0.5 border border-[#1a1c1c]/60 rounded-sm text-[7px] font-semibold">
                Export Laporan
              </div>
            </div>

            {/* 4 KPI Cards */}
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { label: "Total Kendaraan", val: "12" },
                { label: "Tersedia", val: "7" },
                { label: "Sedang Disewa", val: "3" },
                { label: "Maintenance", val: "2" },
              ].map((kpi) => (
                <div key={kpi.label} className="border border-outline/35 rounded p-1.5 bg-surface-container-low">
                  <span className="block text-[6.5px] text-outline truncate">{kpi.label}</span>
                  <span className="font-bold text-[11px] text-[#1a1c1c]">{kpi.val}</span>
                </div>
              ))}
            </div>

            {/* Lower Split: Kondisi Kendaraan + Maintenance Terdekat */}
            <div className="grid grid-cols-12 gap-2">
              {/* Kondisi Kendaraan */}
              <div className="col-span-8 border border-outline/30 rounded p-2 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-bold text-[8px] text-[#1a1c1c]">Kondisi Kendaraan</span>
                  <div className="flex gap-1 text-[6.5px]">
                    <span className="px-1.5 py-0.5 bg-[#1a1c1c]/80 text-white rounded-sm">Semua</span>
                    <span className="px-1.5 py-0.5 border border-outline/30 rounded-sm">Tersedia</span>
                    <span className="px-1.5 py-0.5 border border-outline/30 rounded-sm">Disewa</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { name: "Avanza", status: "Tersedia" },
                    { name: "Brio", status: "Disewa" },
                    { name: "Xpander", status: "Servis" },
                  ].map((car) => (
                    <div key={car.name} className="border border-outline/30 rounded p-1 flex flex-col gap-1">
                      <span className="px-1 py-0.5 border border-outline/30 rounded-sm text-[6px] w-max">
                        {car.status}
                      </span>
                      <div className="w-full h-8 bg-surface-container border border-dashed border-outline/40 flex items-center justify-center text-[6px] text-outline">
                        Foto Unit
                      </div>
                      <span className="font-semibold text-[7px] text-[#1a1c1c]">{car.name}</span>
                      <div className="w-full h-1 bg-outline/25 rounded-sm" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Maintenance Terdekat */}
              <div className="col-span-4 border border-outline/30 rounded p-2 flex flex-col gap-1.5">
                <span className="font-bold text-[8px] text-[#1a1c1c]">Maintenance Terdekat</span>
                {["Xpander · Servis Berkala", "Avanza · Cek 20.000 km", "Mobilio · Jadwal Servis"].map((row) => (
                  <div key={row} className="border border-outline/25 rounded p-1 bg-surface-container-low">
                    <span className="block text-[6.5px] font-semibold text-[#1a1c1c] truncate">{row}</span>
                    <div className="w-3/4 h-1 bg-outline/25 rounded-sm mt-1" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <figcaption className="text-xs text-on-surface-variant leading-relaxed">
          Kerangka low-fidelity dashboard desktop: navigasi samping 8 modul, 4 ringkasan status armada, daftar kondisi
          kendaraan dengan filter cepat, serta panel pengingat maintenance terdekat.
        </figcaption>
      </figure>

      {/* WF 02: Mobile Landing & Fleet Ringkasan */}
      <figure className="lg:col-span-4 border border-outline/20 bg-surface p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-outline/15 pb-2">
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-outline">WF 02 — Mobile</span>
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-on-surface font-semibold">
            Alur Mobile Rental
          </span>
        </div>

        <div
          className="mx-auto w-full max-w-[205px] aspect-[9/18] rounded-[1.5rem] border-2 border-[#1a1c1c]/70 bg-white p-3 flex flex-col justify-between text-[8px] text-[#41484c]"
          aria-hidden="true"
        >
          <div className="flex flex-col gap-2.5">
            {/* Mobile Header */}
            <div className="flex items-center justify-between border-b border-outline/20 pb-1.5">
              <span className="font-bold text-[8.5px] text-[#1a1c1c]">JagaRoda</span>
              <div className="flex gap-1 text-[6.5px]">
                <span className="px-1.5 py-0.5 border border-outline/30 rounded-sm">Sign In</span>
                <span className="px-1.5 py-0.5 bg-[#1a1c1c]/80 text-white rounded-sm">Daftar</span>
              </div>
            </div>

            {/* Micro nav */}
            <div className="flex justify-between text-[6.5px] text-outline">
              <span>Beranda</span>
              <span>Layanan</span>
              <span>Cara Kerja</span>
              <span>Kontak</span>
            </div>

            {/* Hero Text Block */}
            <div className="border border-outline/30 rounded p-2.5 bg-surface-container-low flex flex-col gap-1.5">
              <span className="text-[6px] uppercase font-bold text-outline">Operasional Rental Kendaraan</span>
              <div className="w-full h-2.5 bg-[#1a1c1c]/80 rounded-sm" />
              <div className="w-4/5 h-2.5 bg-[#1a1c1c]/80 rounded-sm" />
              <div className="w-full h-1.5 bg-outline/30 rounded-sm mt-0.5" />
              <div className="w-3/4 h-1.5 bg-outline/30 rounded-sm" />
              <div className="flex gap-1.5 pt-1">
                <span className="px-2 py-1 bg-[#1a1c1c]/85 text-white rounded-sm text-[6.5px] font-bold">
                  Mulai JagaRoda
                </span>
                <span className="px-2 py-1 border border-outline/40 rounded-sm text-[6.5px]">Lihat Layanan</span>
              </div>
            </div>

            {/* Ringkasan Unit Card */}
            <div className="border border-outline/35 rounded p-2 flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <span className="font-bold text-[7.5px] text-[#1a1c1c]">Ringkasan Unit</span>
                <span className="px-1.5 py-0.5 border border-outline/40 rounded-full text-[6px]">Tersedia</span>
              </div>
              <div className="w-full h-14 border border-dashed border-outline/40 bg-surface-container flex items-center justify-center text-[7px] text-outline">
                Visual Armada
              </div>
            </div>
          </div>

          <div className="border-t border-outline/20 pt-1.5 text-center text-[6.5px] text-outline">
            Mobile Responsive Flow
          </div>
        </div>

        <figcaption className="text-xs text-on-surface-variant leading-relaxed">
          Kerangka low-fidelity tampilan mobile: autentikasi ringkas, pengenalan alur terpantau, CTA layanan, dan kartu
          ringkasan ketersediaan unit.
        </figcaption>
      </figure>
    </div>
  );
}

