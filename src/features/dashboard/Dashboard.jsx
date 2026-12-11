import {
  ArrowDownRight,
  ArrowRight,
  Bell,
  CalendarDays,
  CarFront,
  CheckCircle2,
  Clock3,
  MapPin,
  Navigation,
  Pause,
  Radio,
  Signal,
  Truck,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const vehicles = [
  {
    id: 1,
    name: "Toyota Hiace",
    plateNumber: "DHK-11-2344",
    status: "MOVING",
    speed: "55 km/h",
    location: "Gulshan-2, Dhaka",
    driver: "Rahim Uddin",
    lastUpdate: "Just now",
  },
  {
    id: 2,
    name: "Tata Pickup",
    plateNumber: "CTG-12-9812",
    status: "ENGINE OFF",
    speed: "0 km/h",
    location: "Agrabad, Chattogram",
    driver: "Karim Mia",
    lastUpdate: "5 mins ago",
  },
  {
    id: 3,
    name: "Mitsubishi Canter",
    plateNumber: "SYL-22-4411",
    status: "OFFLINE",
    speed: "—",
    location: "Sylhet Bypass",
    driver: "Tanvir Ahmed",
    lastUpdate: "2 hours ago",
  },
];

const weeklyDistance = [
  { day: "Mon", value: 8.4 },
  { day: "Tue", value: 12.6 },
  { day: "Wed", value: 6 },
  { day: "Thu", value: 15.2 },
  { day: "Fri", value: 9.7 },
  { day: "Sat", value: 21.1 },
  { day: "Sun", value: 16.6 },
];

const statusStyles = {
  MOVING: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  "ENGINE OFF": "bg-amber-50 text-amber-700 ring-amber-600/15",
  OFFLINE: "bg-rose-50 text-rose-700 ring-rose-600/15",
};

function getStatusIcon(status) {
  if (status === "MOVING") return Navigation;
  if (status === "ENGINE OFF") return Pause;
  return Signal;
}

export default function Dashboard({ setActiveTab }) {
  const [activeModalFilter, setActiveModalFilter] = useState(null);
  const today = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

  useEffect(() => {
    if (!activeModalFilter) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") setActiveModalFilter(null);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalFilter]);

  const metricCards = [
    {
      id: "all",
      label: "Total vehicles",
      value: vehicles.length,
      note: "Across your fleet",
      icon: Truck,
      iconStyle: "bg-blue-50 text-blue-600",
      filter: "all",
    },
    {
      id: "MOVING",
      label: "On the move",
      value: vehicles.filter((vehicle) => vehicle.status === "MOVING").length,
      note: "Currently in transit",
      icon: Navigation,
      iconStyle: "bg-emerald-50 text-emerald-600",
      filter: "MOVING",
    },
    {
      id: "ENGINE OFF",
      label: "Parked",
      value: vehicles.filter((vehicle) => vehicle.status === "ENGINE OFF").length,
      note: "Engine switched off",
      icon: Pause,
      iconStyle: "bg-amber-50 text-amber-600",
      filter: "ENGINE OFF",
    },
    {
      id: "OFFLINE",
      label: "Offline",
      value: vehicles.filter((vehicle) => vehicle.status === "OFFLINE").length,
      note: "Needs attention",
      icon: Radio,
      iconStyle: "bg-rose-50 text-rose-600",
      filter: "OFFLINE",
    },
  ];

  const modalVehicles =
    activeModalFilter === "all"
      ? vehicles
      : vehicles.filter((vehicle) => vehicle.status === activeModalFilter);

  const navigateTo = (tab) => {
    if (setActiveTab) setActiveTab(tab);
  };

  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-slate-50">
      <div className="mx-auto w-full max-w-[1440px] space-y-6 p-4 sm:p-6 lg:p-8">
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              Fleet overview
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Good to see you
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Here&apos;s what&apos;s happening with your fleet today.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 shadow-sm">
              <CalendarDays size={16} className="text-slate-400" />
              {today}
            </div>
            <button
              type="button"
              onClick={() => navigateTo("live-track")}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"
            >
              <MapPin size={16} />
              Live tracking
              <ArrowRight size={15} />
            </button>
          </div>
        </header>

        <section
          aria-label="Fleet summary"
          className="grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {metricCards.map((metric) => {
            const Icon = metric.icon;
            return (
              <button
                key={metric.id}
                type="button"
                onClick={() => setActiveModalFilter(metric.filter)}
                aria-label={`View ${metric.label.toLowerCase()} vehicles`}
                className="group flex min-h-24 items-center justify-between rounded-xl border border-slate-200/80 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 sm:text-sm">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400 sm:text-xs">
                    {metric.note}
                  </p>
                </div>
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl sm:h-10 sm:w-10 ${metric.iconStyle}`}
                >
                  <Icon size={18} strokeWidth={1.9} />
                </span>
              </button>
            );
          })}
        </section>

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.9fr)]">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Distance traveled
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Fleet mileage over the last 7 days
                </p>
              </div>
              <div className="rounded-xl bg-blue-50 px-3 py-2">
                <p className="text-[11px] font-medium text-blue-600">
                  This week
                </p>
                <p className="mt-0.5 text-lg font-bold leading-none text-slate-900">
                  89.6{" "}
                  <span className="text-xs font-semibold text-slate-500">
                    km
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-[32px_minmax(0,1fr)] gap-2">
              <div className="flex h-48 flex-col justify-between pb-5 text-[10px] font-medium text-slate-400">
                <span>24 km</span>
                <span>16 km</span>
                <span>8 km</span>
                <span>0 km</span>
              </div>
              <div className="relative h-48">
                <div className="absolute inset-0 flex flex-col justify-between pb-5">
                  {[0, 1, 2, 3].map((line) => (
                    <div
                      key={line}
                      className="border-t border-dashed border-slate-100"
                    />
                  ))}
                </div>
                <svg
                  className="absolute inset-0 h-[calc(100%-20px)] w-full overflow-visible"
                  viewBox="0 0 700 180"
                  preserveAspectRatio="none"
                  role="img"
                  aria-label="Weekly distance chart: Monday through Sunday"
                >
                  <defs>
                    <linearGradient id="distanceFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 117 C 45 110, 55 95, 116 86 S 175 130, 233 135 S 292 69, 350 66 S 410 112, 466 107 S 525 30, 583 24 S 645 65, 700 54 L 700 180 L 0 180 Z"
                    fill="url(#distanceFill)"
                  />
                  <path
                    d="M 0 117 C 45 110, 55 95, 116 86 S 175 130, 233 135 S 292 69, 350 66 S 410 112, 466 107 S 525 30, 583 24 S 645 65, 700 54"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="3"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  {[0, 116, 233, 350, 466, 583, 700].map((x, index) => {
                    const y = [117, 86, 135, 66, 107, 24, 54][index];
                    return (
                      <circle
                        key={x}
                        cx={x}
                        cy={y}
                        r="4"
                        fill="white"
                        stroke="#3b82f6"
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                      />
                    );
                  })}
                </svg>
                <div className="absolute inset-x-0 bottom-0 flex justify-between text-[11px] font-medium text-slate-400">
                  {weeklyDistance.map(({ day }) => (
                    <span key={day}>{day}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                Total fleet distance
              </div>
              <button
                type="button"
                onClick={() => navigateTo("reports")}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition hover:text-blue-700"
              >
                View reports <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Fleet pulse
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Live vehicle connectivity
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Live
                </span>
              </div>
              <div className="mt-5 space-y-4">
                {[
                  {
                    label: "Moving",
                    value: metricCards[1].value,
                    color: "bg-emerald-500",
                  },
                  {
                    label: "Parked",
                    value: metricCards[2].value,
                    color: "bg-amber-400",
                  },
                  {
                    label: "Offline",
                    value: metricCards[3].value,
                    color: "bg-rose-400",
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="mb-1.5 flex justify-between text-xs">
                      <span className="font-medium text-slate-600">
                        {item.label}
                      </span>
                      <span className="font-semibold text-slate-800">
                        {item.value}{" "}
                        <span className="font-normal text-slate-400">
                          vehicle{item.value === 1 ? "" : "s"}
                        </span>
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{
                          width: `${(item.value / vehicles.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 text-xs text-slate-500">
                <CheckCircle2 size={15} className="text-emerald-500" />
                {vehicles.length -
                  vehicles.filter((vehicle) => vehicle.status === "OFFLINE")
                    .length}{" "}
                of {vehicles.length} vehicles are connected
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigateTo("alarms")}
              className="group flex items-center justify-between rounded-2xl border border-rose-100 bg-rose-50/70 p-5 text-left transition hover:border-rose-200 hover:bg-rose-50"
            >
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-rose-500 shadow-sm">
                  <Bell size={18} />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    2 alerts need review
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Check today&apos;s fleet notifications and safety events.
                  </p>
                </div>
              </div>
              <ArrowRight
                size={17}
                className="shrink-0 text-rose-400 transition group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Vehicle activity
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Latest location and status updates
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveModalFilter("all")}
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
            >
              All vehicles <ArrowRight size={15} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead>
                <tr className="bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="px-5 py-3 sm:px-6">Vehicle</th>
                  <th className="px-4 py-3">Driver</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Last location</th>
                  <th className="px-5 py-3 text-right sm:px-6">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {vehicles.map((vehicle) => {
                  const StatusIcon = getStatusIcon(vehicle.status);
                  return (
                    <tr
                      key={vehicle.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-500">
                            <CarFront size={18} />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {vehicle.name}
                            </p>
                            <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                              {vehicle.plateNumber}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-slate-600">
                        {vehicle.driver}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 ring-inset ${statusStyles[vehicle.status]}`}
                        >
                          <StatusIcon size={12} />
                          {vehicle.status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1.5 text-sm text-slate-600">
                          <MapPin
                            size={14}
                            className="shrink-0 text-slate-400"
                          />
                          {vehicle.location}
                        </div>
                        <p className="ml-5 mt-0.5 text-[11px] text-slate-400">
                          {vehicle.speed}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-right text-xs text-slate-400 sm:px-6">
                        <span className="inline-flex items-center justify-end gap-1">
                          <Clock3 size={12} />
                          {vehicle.lastUpdate}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <div className="flex items-center justify-between gap-2 pb-1 text-[11px] text-slate-400">
          <span>Fleet data is based on the latest device updates.</span>
          <span className="inline-flex items-center gap-1">
            <ArrowDownRight size={13} />
            Sample data
          </span>
        </div>
      </div>

      {activeModalFilter && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setActiveModalFilter(null);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="vehicles-dialog-title"
            className="max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
                  <Truck size={19} />
                </span>
                <div>
                  <h2
                    id="vehicles-dialog-title"
                    className="text-base font-bold text-slate-900"
                  >
                    {activeModalFilter === "all"
                      ? "All vehicles"
                      : `${activeModalFilter === "MOVING" ? "Moving" : activeModalFilter === "ENGINE OFF" ? "Parked" : "Offline"} vehicles`}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {modalVehicles.length}{" "}
                    {modalVehicles.length === 1 ? "vehicle" : "vehicles"} in
                    this group
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalFilter(null)}
                aria-label="Close vehicle list"
                className="grid h-9 w-9 place-items-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>
            <div className="max-h-[calc(85vh-80px)] overflow-auto p-5 sm:p-6">
              {modalVehicles.length > 0 ? (
                <div className="space-y-3">
                  {modalVehicles.map((vehicle) => {
                    const StatusIcon = getStatusIcon(vehicle.status);
                    return (
                      <article
                        key={vehicle.id}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                      >
                        <div className="flex items-center gap-3">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-500">
                            <CarFront size={19} />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {vehicle.name}
                            </p>
                            <p className="mt-0.5 font-mono text-xs text-blue-600">
                              {vehicle.plateNumber}
                            </p>
                          </div>
                        </div>
                        <div className="sm:text-right">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 ring-inset ${statusStyles[vehicle.status]}`}
                          >
                            <StatusIcon size={12} />
                            {vehicle.status}
                          </span>
                          <p className="mt-2 flex items-center gap-1 text-xs text-slate-500 sm:justify-end">
                            <MapPin size={13} />
                            {vehicle.location} · {vehicle.speed}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <p className="py-8 text-center text-sm text-slate-500">
                  No vehicles found in this group.
                </p>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
