import {
  BarChart2,
  Bell,
  ChevronDown,
  ChevronUp,
  FileText,
  Fuel,
  History,
  LayoutDashboard,
  MapPin,
  Receipt,
  Settings,
  ShieldAlert,
  Truck,
  User,
  Users,
  Wrench,
} from "lucide-react";
import { useState } from "react";

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isVmsOpen, setIsVmsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const standardMenuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "live-track", label: "Live Track", icon: MapPin },
    { id: "history", label: "History", icon: History },
    { id: "reports", label: "Reports", icon: BarChart2 },
  ];

  const vmsSubItems = [
    { id: "alarms", label: "Alarms", icon: Bell },
    { id: "geofences", label: "Geofences", icon: ShieldAlert },
    { id: "sub-user-list", label: "Sub User List", icon: Users },
    { id: "vehicle-list", label: "Vehicle List", icon: Truck },
    { id: "paper-information", label: "Paper information", icon: FileText },
    { id: "vehicle-maintenance", label: "Vehicle Maintenance", icon: Wrench },
    { id: "expenses", label: "Expenses", icon: Receipt },
    { id: "fuel-management", label: "Fuel Management", icon: Fuel },
  ];
  const isVmsActive = vmsSubItems.some((item) => item.id === activeTab);

  const getNavItemClassName = (isActive) =>
    `flex flex-none items-center gap-2 whitespace-nowrap px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
      isActive
        ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
    }`;

  return (
    <aside className="vts-sidebar w-full flex-none bg-white border-b border-gray-200 shadow-sm z-20">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2">
        <img
          src="/bahan-tracker-logo.png"
          alt="Bahan Tracker"
          className="w-[190px] max-h-[50px] object-contain flex-none"
        />

        <nav
          aria-label="Main navigation"
          className="flex flex-1 flex-wrap items-center justify-center gap-1"
        >
          {standardMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={getNavItemClassName(isActive)}
              >
                <Icon
                  size={16}
                  className={isActive ? "text-white" : "text-gray-500"}
                />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="relative flex-none">
            <button
              onClick={() => setIsVmsOpen(!isVmsOpen)}
              aria-expanded={isVmsOpen}
              aria-current={isVmsActive ? "page" : undefined}
              className={`flex items-center gap-2 whitespace-nowrap px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isVmsActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Truck
                size={16}
                className={isVmsActive ? "text-white" : "text-blue-600"}
              />
              <span>VMS</span>
              {isVmsOpen ? (
                <ChevronUp
                  size={14}
                  className={isVmsActive ? "text-white" : "text-gray-400"}
                />
              ) : (
                <ChevronDown
                  size={14}
                  className={isVmsActive ? "text-white" : "text-gray-400"}
                />
              )}
            </button>

            {isVmsOpen && (
              <div className="absolute right-0 top-full z-30 mt-1 max-h-[70vh] min-w-52 overflow-y-auto rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
                {vmsSubItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsVmsOpen(false);
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex w-full items-center gap-2 px-3 py-2 rounded-lg text-left text-xs font-medium transition-all cursor-pointer ${
                        isActive
                          ? "bg-blue-600 text-white"
                          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                      }`}
                    >
                      <Icon
                        size={15}
                        className={isActive ? "text-white" : "text-gray-400"}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setActiveTab("alarms")}
          aria-label="Notifications"
          className={`relative flex-none rounded-xl p-2.5 transition-all cursor-pointer ${
            activeTab === "alarms"
              ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
          }`}
        >
          <Bell
            size={18}
            className={activeTab === "alarms" ? "text-white" : "text-gray-500"}
          />
          <span className="absolute -right-1 -top-1 rounded-full border-2 border-white bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
            24
          </span>
        </button>

        <div className="relative flex-none">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            aria-expanded={isProfileOpen}
            aria-label="Profile menu"
            className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
              isProfileOpen || activeTab === "profile" || activeTab === "settings"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
            }`}
          >
            <User
              size={16}
              className={
                isProfileOpen || activeTab === "profile" || activeTab === "settings"
                  ? "text-white"
                  : "text-gray-500"
              }
            />
            <span>Profile</span>
            {isProfileOpen ? (
              <ChevronUp size={14} className="text-current" />
            ) : (
              <ChevronDown size={14} className="text-current" />
            )}
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 top-full z-30 mt-1 min-w-48 rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
              {[
                { id: "profile", label: "Profile", icon: User },
                { id: "settings", label: "Settings", icon: Settings },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsProfileOpen(false);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    <Icon
                      size={15}
                      className={isActive ? "text-white" : "text-gray-400"}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
