import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../../utils/axios.js";
import { showErrorAlert } from "../../../utils/errorMessage.js";
import { FaArrowRight, FaBriefcase, FaCheck, FaClock, FaPen, FaVideo } from "react-icons/fa";
import { notifyError } from "../../../utils/notifications.js";

function InterviewSimulator() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");
  const [interviewType, setInterviewType] = useState("written"); // "written" or "live"
  const [loading, setLoading] = useState(false);

  const handleTypeSelect = (type) => {
    if (type === "live") {
      notifyError("This feature is unavailable because the server does not have enough memory right now.");
    }
    setInterviewType(type);
  };

  const startInterview = async () => {
    if (!role) {
      notifyError("Please select a job role.");
      return;
    }
    try {
      setLoading(true);
      console.log("Sending:", { job_role: role, interview_type: interviewType });
      const res = await axios.post("/api/interview/generate", {
        job_role: role,
        interview_type: interviewType,
      });

      const sessionRoute =
        interviewType === "live"
          ? "/u/interview_simulator/v-session"
          : "/u/interview_simulator/w-session";

      if (res.data.interview) {
        navigate(sessionRoute, {
          state: {
            interview: res.data.interview,
            interviewType: interviewType,
          },
          replace: true,
        });
      } else {
        const interviewId = res.data.interviewId;
        const interval = setInterval(async () => {
          try {
            const response = await axios.get(`/api/interview/${interviewId}`);

            if (response.data.interview.status === "completed") {
              clearInterval(interval);
              setLoading(false);
              navigate(sessionRoute, {
                state: {
                  interview: response.data.interview,
                  interviewType: interviewType,
                },
                replace: true,
              });
            }
            if (response.data.interview.status === "failed") {
              clearInterval(interval);
              notifyError(
                response.data.interview.aiErrorMessage ||
                  "AI could not generate interview questions right now. The AI limit may be reached, the API key may have a problem, or the server may be unavailable. Please try again later."
              );
              setLoading(false);
            }
          } catch (error) {
            clearInterval(interval);
            setLoading(false);
            showErrorAlert(error, "Interview generation failed. Please try again.");
          }
        }, 2000); // 2 sec
      }
    } catch (error) {
      console.log(error);
      showErrorAlert(error, "Interview generation failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-[#F4F5F8] via-[#EAF0F9] to-[#F5F0E8] px-4 pb-16 text-slate-900 dark:from-[#090D16] dark:via-[#101827] dark:to-[#11172A] dark:text-white sm:px-6">
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#07152E]/65 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-white/15 bg-white p-8 text-center shadow-2xl dark:bg-slate-900 sm:p-10">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#1558C9]/20 border-t-[#1558C9] dark:border-[#D4FF24]/20 dark:border-t-[#D4FF24]" />
            <h1 className="mt-6 text-2xl font-black text-[#0B1E4B] dark:text-white sm:text-3xl">Putting your questions together</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">This usually takes a few seconds. Hang tight.</p>
          </div>
        </div>
      )}

      <div
        className={`mx-auto max-w-6xl transition-opacity duration-300 ${loading ? "pointer-events-none opacity-30" : "opacity-100"}`}
      >
        <header className="pb-5 pt-8 sm:pb-6 sm:pt-10">
          <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight text-[#0B1E4B] dark:text-white sm:text-6xl">
            Mock Interview
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            A little practice can make the real conversation feel easier. Choose a role and a format to get started.
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-5">
          <section className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-8">
            <div>
              <h2 className="text-xl font-bold text-[#0B1E4B] dark:text-white sm:text-2xl">Choose a role</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">What are you preparing for?</p>
            </div>

            <label htmlFor="interview-role" className="mb-2 mt-8 block text-sm font-bold text-slate-700 dark:text-slate-200">Job role</label>
            <div className="relative">
              <FaBriefcase className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                id="interview-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-300 bg-slate-50 py-3.5 pl-11 pr-4 text-base font-semibold text-slate-800 outline-none transition focus:border-[#1558C9] focus:ring-4 focus:ring-[#1558C9]/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-[#D4FF24] dark:focus:ring-[#D4FF24]/10"
              >
                <option value="">Select a role</option>
                <option value="frontend">Frontend Developer</option>
                <option value="backend">Backend Developer</option>
                <option value="fullstack">MERN Full Stack Developer</option>
                <option value="data_analyst">Data Analyst</option>
              </select>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">Questions will be shaped around the role you choose.</p>
          </section>

          <section className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-8">
            <div>
              <h2 className="text-xl font-bold text-[#0B1E4B] dark:text-white sm:text-2xl">Choose how to practise</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Go at your own pace or practise out loud.</p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                aria-pressed={interviewType === "written"}
                onClick={() => handleTypeSelect("written")}
                className={`rounded-xl border p-5 text-left transition-colors ${interviewType === "written" ? "border-[#1558C9] bg-[#EFF5FF] dark:border-[#D4FF24] dark:bg-[#1558C9]/15" : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"}`}
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${interviewType === "written" ? "bg-[#1558C9] text-white dark:bg-[#D4FF24] dark:text-[#0B1E4B]" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}><FaPen /></span>
                <span className="mt-4 flex items-center justify-between gap-2 text-base font-extrabold text-[#0B1E4B] dark:text-white">
                  Written practice
                  {interviewType === "written" && <FaCheck className="text-sm text-[#1558C9] dark:text-[#D4FF24]" />}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-500 dark:text-slate-400">Think through each question and write your answer.</span>
              </button>

              <button
                type="button"
                aria-pressed={interviewType === "live"}
                onClick={() => handleTypeSelect("live")}
                className={`rounded-xl border p-5 text-left transition-colors ${interviewType === "live" ? "border-[#1558C9] bg-[#EFF5FF] dark:border-[#D4FF24] dark:bg-[#1558C9]/15" : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"}`}
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${interviewType === "live" ? "bg-[#1558C9] text-white dark:bg-[#D4FF24] dark:text-[#0B1E4B]" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}><FaVideo /></span>
                <span className="mt-4 flex items-center justify-between gap-2 text-base font-extrabold text-[#0B1E4B] dark:text-white">
                  Live video practice
                  {interviewType === "live" && <FaCheck className="text-sm text-[#1558C9] dark:text-[#D4FF24]" />}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-500 dark:text-slate-400">Speak your answers with your camera on.</span>
              </button>
            </div>
          </section>
        </div>

        <section className="mt-4 rounded-2xl border-l-4 border-[#1558C9] bg-[#EAF2FF] p-5 text-slate-700 dark:bg-[#1558C9]/15 dark:text-slate-200 sm:p-6">
          <div className="flex items-center gap-2 text-[#123A7A] dark:text-[#D4FF24]">
            <FaClock className="text-base" />
            <h2 className="text-base font-extrabold">Quick Guidelines</h2>
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-relaxed">
              {(interviewType === "written"
                ? ["Answer each question in your own words", "Take your time before moving on", "Get feedback after you submit"]
                : ["Choose a quiet, well-lit place", "Keep your camera and microphone ready", "Speak naturally and take your time"]
              ).map((item) => (
                <li key={item} className="pl-1">{item}</li>
              ))}
          </ul>
        </section>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            disabled={loading}
            onClick={startInterview}
            className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#1558C9] px-7 py-4 text-base font-extrabold text-white shadow-lg shadow-blue-900/20 transition hover:bg-[#124CA9] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1558C9] disabled:cursor-wait disabled:opacity-60 dark:bg-[#D4FF24] dark:text-[#0B1E4B] dark:hover:bg-[#E2FF5C] sm:w-auto"
          >
            Start practice <FaArrowRight className="text-sm" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default InterviewSimulator;
