import {
  Calendar,
  Clock3,
  Download,
  FileSpreadsheet,
  FileText,
  Gauge,
  Route,
  Search,
  Timer,
  Truck,
  Zap,
} from "lucide-react";
import { useState } from "react";

export default function ReportsModule() {
  // Form filter states
  const [selectedVehicle, setSelectedVehicle] = useState("v1");
  const [reportType, setReportType] = useState("trip"); // 'trip' | 'distance' | 'engine'
  const [startDate, setStartDate] = useState("2026-10-18T00:00");
  const [endDate, setEndDate] = useState("2026-10-18T23:59");
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportData, setReportData] = useState(null);

  // Mock vehicle list
  const vehicles = [
    { id: "v1", name: "DHAKA-METRO-G-11-2233" },
    { id: "v2", name: "DHAKA-METRO-HA-15-9012" },
    { id: "v3", name: "CHATTO-METRO-KA-09-4455" },
  ];

  // Handler to simulate generating report data
  const handleGenerateReport = (e) => {
    e.preventDefault();
    setIsGenerating(true);
    setTimeout(() => {
      setReportData({
        vehicleName:
          vehicles.find((v) => v.id === selectedVehicle)?.name ||
          "DHAKA-METRO-G-11-2233",
        generatedAt: new Date().toLocaleString(),
        totalDistance: "89.62 KM",
        totalDuration: "4 hrs 12 mins",
        maxSpeed: "68 KM/H",
        idleTime: "35 mins",
        engineOnCount: "6 starts",
        periodStart: startDate,
        periodEnd: endDate,
        trips: [
          {
            id: 1,
            startLocation: "Uttara Sector 7, Dhaka",
            endLocation: "Gulshan-2, Dhaka",
            startTime: "09:00 AM",
            endTime: "09:45 AM",
            distance: "12.4 KM",
            maxSpeed: "55 KM/H",
            status: "Completed",
          },
          {
            id: 2,
            startLocation: "Gulshan-2, Dhaka",
            endLocation: "Motijheel C/A, Dhaka",
            startTime: "10:30 AM",
            endTime: "11:20 AM",
            distance: "18.1 KM",
            maxSpeed: "68 KM/H",
            status: "Completed",
          },
          {
            id: 3,
            startLocation: "Motijheel C/A, Dhaka",
            endLocation: "Banani Chairman Bari",
            startTime: "02:00 PM",
            endTime: "02:50 PM",
            distance: "15.3 KM",
            maxSpeed: "60 KM/H",
            status: "Completed",
          },
          {
            id: 4,
            startLocation: "Banani Chairman Bari",
            endLocation: "Uttara Sector 7, Dhaka",
            startTime: "04:10 PM",
            endTime: "05:00 PM",
            distance: "13.8 KM",
            maxSpeed: "52 KM/H",
            status: "Completed",
          },
        ],
        stops: [
          {
            location: "Gulshan-2 (Client Office)",
            arrival: "09:45 AM",
            departure: "10:30 AM",
            duration: "45 mins",
            engine: "OFF",
          },
          {
            location: "Motijheel (Bank Branch)",
            arrival: "11:20 AM",
            departure: "02:00 PM",
            duration: "2 hrs 40 mins",
            engine: "OFF",
          },
          {
            location: "Banani (Warehouse)",
            arrival: "02:50 PM",
            departure: "04:10 PM",
            duration: "1 hr 20 mins",
            engine: "IDLE",
          },
        ],
      });
      setIsGenerating(false);
    }, 600);
  };

  const summaryMetrics = reportData
    ? [
        {
          label: "Distance",
          value: reportData.totalDistance,
          icon: Route,
          color: "text-blue-600 bg-blue-50",
        },
        {
          label: "Trip duration",
          value: reportData.totalDuration,
          icon: Clock3,
          color: "text-emerald-600 bg-emerald-50",
        },
        {
          label: "Top speed",
          value: reportData.maxSpeed,
          icon: Gauge,
          color: "text-amber-600 bg-amber-50",
        },
        {
          label: "Idle time",
          value: reportData.idleTime,
          icon: Timer,
          color: "text-purple-600 bg-purple-50",
        },
        {
          label: "Engine status",
          value: reportData.engineOnCount,
          icon: Zap,
          color: "text-rose-600 bg-rose-50",
        },
      ]
    : [];

  return (
    <div className="flex h-full w-full flex-col gap-4 overflow-y-auto bg-slate-50 p-4 font-sans sm:p-6">
      {/* Filter Configuration Panel */}
      <section className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-slate-900">Build a report</h2>
          <div className="flex flex-wrap items-center gap-2">
            <button
              disabled={!reportData}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-semibold transition-all ${
                reportData
                  ? "bg-emerald-600 text-white shadow-sm hover:bg-emerald-700"
                  : "cursor-not-allowed bg-gray-100 text-gray-400"
              }`}
            >
              <FileSpreadsheet size={13} />
              <span>Export Excel</span>
            </button>
            <button
              disabled={!reportData}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-semibold transition-all ${
                reportData
                  ? "bg-blue-600 text-white shadow-sm hover:bg-blue-700"
                  : "cursor-not-allowed bg-gray-100 text-gray-400"
              }`}
            >
              <Download size={13} />
              <span>Export PDF</span>
            </button>
          </div>
        </div>
        <form
          onSubmit={handleGenerateReport}
          className="grid grid-cols-1 items-end gap-2 sm:grid-cols-2 xl:grid-cols-5"
        >
          {/* Vehicle Select */}
          <div className="flex min-w-0 flex-col gap-1">
            <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
              <Truck size={13} className="text-blue-600" />
              <span>Vehicle</span>
            </label>
            <select
              value={selectedVehicle}
              onChange={(e) => setSelectedVehicle(e.target.value)}
              className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
            >
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>

          {/* Report Type */}
          <div className="flex min-w-0 flex-col gap-1">
            <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
              <FileText size={13} className="text-blue-600" />
              <span>Report type</span>
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
            >
              <option value="trip">Trip & Route Summary</option>
              <option value="distance">Travel Distance Report</option>
              <option value="engine">Engine & Idle Status</option>
            </select>
          </div>

          {/* Start Date */}
          <div className="flex min-w-0 flex-col gap-1">
            <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
              <Calendar size={13} className="text-blue-600" />
              <span>From</span>
            </label>
            <input
              type="datetime-local"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* End Date */}
          <div className="flex min-w-0 flex-col gap-1">
            <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
              <Calendar size={13} className="text-blue-600" />
              <span>To</span>
            </label>
            <input
              type="datetime-local"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={isGenerating}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-70"
            >
              {isGenerating ? (
                <span className="animate-pulse">Generating...</span>
              ) : (
                <>
                  <Search size={16} />
                  <span>Run Report</span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {/* Report Results Section */}
      {reportData ? (
        <div className="space-y-5">
          {/* Summary Metric Cards */}
          <div className="overflow-x-auto">
            <div className="grid min-w-[700px] grid-cols-5 gap-2">
            {summaryMetrics.map((metric) => {
              const Icon = metric.icon;
              const [textColor, backgroundColor] = metric.color.split(" ");

              return (
                <article
                  key={metric.label}
                  className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-500">
                      {metric.label}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${textColor} ${backgroundColor}`}
                    >
                      <Icon size={15} />
                    </span>
                  </div>
                  <p className="mt-2 text-lg font-bold tracking-tight text-slate-900">
                    {metric.value}
                  </p>
                </article>
              );
            })}
            </div>
          </div>

          {/* Detailed Trip Table */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Trip activity
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {reportData.vehicleName} ·{" "}
                  {reportData.periodStart.replace("T", " ")} to{" "}
                  {reportData.periodEnd.replace("T", " ")}
                </p>
              </div>
              <span className="w-fit rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[11px] font-semibold text-blue-700">
                {reportData.trips.length} trips · Generated{" "}
                {reportData.generatedAt}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50 text-[11px] font-bold text-gray-500 uppercase">
                    <th className="px-6 py-3">#</th>
                    <th className="px-6 py-3">Start Location</th>
                    <th className="px-6 py-3">End Location</th>
                    <th className="px-6 py-3">Time Window</th>
                    <th className="px-6 py-3">Distance</th>
                    <th className="px-6 py-3">Max Speed</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-xs text-gray-700">
                  {reportData.trips.map((trip) => (
                    <tr
                      key={trip.id}
                      className="hover:bg-gray-50/80 transition-colors"
                    >
                      <td className="px-6 py-3 font-semibold text-gray-900">
                        0{trip.id}
                      </td>
                      <td className="px-6 py-3 font-medium text-gray-800">
                        {trip.startLocation}
                      </td>
                      <td className="px-6 py-3 font-medium text-gray-800">
                        {trip.endLocation}
                      </td>
                      <td className="px-6 py-3 text-gray-500">
                        {trip.startTime} - {trip.endTime}
                      </td>
                      <td className="px-6 py-3 font-bold text-blue-600">
                        {trip.distance}
                      </td>
                      <td className="px-6 py-3 font-semibold text-emerald-600">
                        {trip.maxSpeed}
                      </td>
                      <td className="px-6 py-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
                          {trip.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Stops & Idle Locations Summary */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-6">
              <h3 className="text-sm font-bold text-slate-900">
                Stops & parking
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Locations where the vehicle stopped or idled during this period.
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {reportData.stops.map((stop, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between gap-3 px-5 py-4 text-xs transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:px-6"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 font-bold text-blue-600">
                      {idx + 1}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {stop.location}
                      </p>
                      <p className="mt-0.5 text-slate-400">
                        Arrival: {stop.arrival} | Departure: {stop.departure}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <span className="font-semibold text-slate-600">
                      Duration: {stop.duration}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-md text-[10px] font-bold ${stop.engine === "OFF" ? "bg-red-50 text-red-600 border border-red-100" : "bg-amber-50 text-amber-600 border border-amber-100"}`}
                    >
                      ENGINE {stop.engine}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm sm:py-16">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <FileText size={22} />
          </div>
          <h3 className="mt-4 text-base font-bold text-slate-900">
            Ready to build your report?
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Select a vehicle and reporting period, then choose{" "}
            <strong className="font-semibold text-slate-700">Run Report</strong>{" "}
            to view trip activity and fleet insights.
          </p>
        </div>
      )}
    </div>
  );
}
