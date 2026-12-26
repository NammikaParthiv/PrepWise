import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../context/AuthProvider";
import { useTheme } from "../../context/ThemeProvider";
import { FaArrowLeft, FaCrown, FaPlus } from "react-icons/fa";

function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, setUser } = useAuth();
  const { darkMode, setDarkMode } = useTheme();
  const [open, setOpen] = useState(false);
  const profileMenuRef = useRef(null);

  const path = location.pathname;
  const isExcluded = path === "/u" || path === "/admin";

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!profileMenuRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  return (
    <nav className="relative z-50 flex h-16 md:h-20 w-full items-center justify-between border-b border-white/15 bg-linear-to-r from-[#0B1E4B] via-[#1558C9] to-[#312E81] px-3 sm:px-4 md:px-8 text-white shadow-lg shadow-blue-950/20">
      <div className="flex items-center gap-3">
        {!isExcluded && (
          <button
            onClick={() => navigate(path === "/u/history" || path === "/u/premium" ? "/u" : -1)}
            className="group relative flex items-center justify-center rounded-xl border border-white/20 bg-white/10 p-2.5 font-bold text-white shadow-sm transition-all duration-300 hover:border-white/40 hover:bg-white/20 active:scale-95 cursor-pointer overflow-hidden md:px-5 md:py-3"
            title="Go Back"
          >
            <span className="absolute inset-0 h-full w-full -translate-x-full bg-white/15 transition-transform duration-700 ease-in-out group-hover:translate-x-full"></span>
            <FaArrowLeft className="text-lg md:mr-2 transform group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="hidden md:inline tracking-wide">Back</span>
          </button>
        )}

        <button
          onClick={() => setDarkMode((prev) => !prev)}
          className={`rounded-xl border border-white/20 p-2 md:px-4 md:py-3 font-semibold transition-all duration-300 cursor-pointer hover:scale-105 ${
            darkMode ? "bg-white/95 text-[#0B1E4B]" : "bg-[#0B1E4B]/70 text-white"
          }`}
        >
          {darkMode ? "☀" : "🌙"}
        </button>
      </div>

      <div
        className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1 sm:gap-2 whitespace-nowrap"
      >
        <button
          type="button"
          className="flex items-center gap-1 sm:gap-2 bg-transparent p-0 text-white cursor-pointer"
          onClick={() =>
            navigate(user.role === "user" ? "/u" : "/admin", { replace: true })
          }
        >
          <h1 className="text-xl sm:text-2xl md:text-4xl font-handwritting tracking-wide">
            Prep<span className="text-[#D4FF24]">Wise</span>
          </h1>
          <img
            src="/logo.png"
            alt="Logo"
            className="hidden md:block rounded-full p-2 h-15"
          />
        </button>
      </div>

      <div ref={profileMenuRef} className="flex items-center gap-2 sm:gap-3">
        <h2 className="hidden md:block font-bold text-lg mr-4">
          <span className="text-white/85">{user?.name || "User"}</span>
        </h2>

        <img
          src={user?.profilePic_URL || "/user.png"}
          alt="Profile"
          className="h-10 w-10 rounded-full object-cover cursor-pointer shadow-sm md:h-12 md:w-12"
          onClick={() => setOpen(!open)}
        />

        {user?.role === "user" && (
          <div className="group relative flex items-center">
            <button
              type="button"
              aria-label={user?.isPremium ? "Premium member" : "View Premium"}
              onClick={() => !user?.isPremium && navigate("/u/premium", { replace: true })}
              className={`group inline-flex h-10 items-center justify-center overflow-hidden whitespace-nowrap rounded-xl shadow-md shadow-black/15 transition-[width,background-color,transform] duration-300 md:h-11 ${user?.isPremium ? "w-10 border border-[#D4FF24]/60 bg-[#D4FF24] text-[#0B1E4B] md:w-11" : "w-10 border border-[#D4FF24]/60 bg-[#D4FF24] text-[#0B1E4B] hover:w-28 hover:scale-105 hover:bg-[#E2FF5C] focus-visible:w-28 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:w-11 md:hover:w-28 md:focus-visible:w-28"}`}
            >
              {user?.isPremium ? (
                <FaCrown className="shrink-0 text-base md:text-lg" />
              ) : (
                <>
                  <FaPlus className="shrink-0 text-xl" />
                  <span className="ml-0 max-w-0 overflow-hidden text-sm font-extrabold opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-16 group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-16 group-focus-visible:opacity-100">
                    Premium
                  </span>
                </>
              )}
            </button>
          </div>
        )}

          <div inert={!open} aria-hidden={!open} className={`absolute right-0 top-16 z-50 w-40 origin-top-right overflow-hidden rounded-xl border border-blue-100 bg-white text-black shadow-xl transition-[transform,opacity,visibility] duration-300 ease-out md:top-20 ${open ? 'visible translate-y-0 scale-y-100 opacity-100' : 'invisible -translate-y-2 scale-y-90 opacity-0 pointer-events-none'}`}>
            {user?.role === "user" && (
              <button
                className="block w-full text-left px-4 py-3 hover:bg-gray-100"
                onClick={() => {
                  setOpen(false);
                  navigate("/u/profile", { replace: path === "/u/profile" });
                }}
              >
                Profile 👤
              </button>
            )}

            <button
              className="block w-full text-left px-4 py-3 hover:bg-gray-100 text-red-600"
              onClick={() => {
                if (window.confirm("Are you sure you want to logout?")) {
                  localStorage.removeItem("token");
                  localStorage.removeItem("user");
                  setUser(null);
                  window.location.replace("/login");
                }
              }}
            >
              Sign Out ➜
            </button>
          </div>
      </div>
    </nav>
  );
}

export default NavBar;
