import resumeImg from "../../assets/resume_analyser.png";
import interviewImg from "../../assets/mock_interview.png";
import historyImg from "../../assets/history.png";
import studyPlannerImg from "../../assets/study_planner.png";
import notesImg from "../../assets/notes.png";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthProvider";
import { FaLock } from "react-icons/fa";

function HomePage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen transition-all duration-500 bg-linear-to-br from-[#CFE3FF] via-[#E6E9FF] to-[#F0DFFF] dark:from-[#030407] dark:via-[#030407] dark:to-[#1558C9] overflow-x-hidden">
      <div className="px-4 sm:px-8 lg:px-16 pt-8 sm:pt-12 max-w-7xl mx-auto">

        <div className="pt-12 pb-10 sm:pt-28 sm:pb-18 px-6 sm:px-10 text-center border-2 sm:border-4 rounded-3xl sm:rounded-4xl my-6 sm:my-10 shadow-2xl border-[#1558C9] dark:border-[#D4FF24] bg-linear-to-br from-[#1558C9] via-[#4F46E5] to-[#7C3AED] dark:from-[#030407] dark:via-[#1558C9] dark:to-[#030407]">
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold text-white tracking-tight">
            Prep<span className="text-[#D4FF24]">Wise</span>
          </h1>

          <p className="text-xl sm:text-3xl font-semibold mt-4 sm:mt-6 text-indigo-100 dark:text-white">
            Prepare with purpose. Interview with confidence.
          </p>

          <p className="text-sm sm:text-lg max-w-4xl mx-auto mt-4 sm:mt-6 leading-relaxed text-indigo-50/90 dark:text-white/80">
            Analyze resumes, practice interviews, organize your preparation
            journey and track your progress — all in one place.
          </p>
        </div>

        <div className="px-2 sm:px-6 pb-16 sm:pb-20">
          <h2 className="text-3xl sm:text-5xl font-bold text-center mb-10 sm:mb-16 text-[#123A7A] dark:text-white">
            Explore Features
          </h2>

          {/* Increased horizontal and vertical gaps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-y-12 sm:gap-y-16 gap-x-6 lg:gap-x-8 max-w-7xl mx-auto">
            <div className="min-w-0 w-full">
              <FeatureCard
                color="from-rose-500 to-rose-700"
                heading="📑 Resume Analyzer"
                description="AI-powered feedback to improve resume quality and ATS compatibility."
                image={resumeImg}
                link="/u/resume_analyser"
              />
            </div>

            <div className="min-w-0 w-full">
              <FeatureCard
                color="from-indigo-500 to-blue-700"
                heading="🗣️ Mock Interview"
                description="Practice realistic interviews with AI evaluation and scoring."
                image={interviewImg}
                link="/u/interview_simulator"
              />
            </div>

            <div className="min-w-0 w-full">
              <FeatureCard
                color="from-orange-500 to-amber-700"
                heading="🎯 Study Planner"
                description="Organize preparation goals and stay consistent every day."
                image={studyPlannerImg}
                link="/u/study_planner"
              />
            </div>

            {/* Center the final two cards under the first row on wide screens. */}
            <div className="min-w-0 w-full lg:col-start-1 lg:translate-x-1/2">
              <FeatureCard
                color="from-emerald-500 to-green-700"
                heading="📝 Notes"
                description="Unlock detailed technical notes and revision guides with Premium."
                image={notesImg}
                link="/u/references"
                locked={!user?.isPremium}
              />
            </div>

            <div className="min-w-0 w-full lg:col-start-2 lg:translate-x-1/2">
              <FeatureCard
                color="from-amber-600 to-amber-800"
                heading="🕒 History"
                description="Track previous analyses and interview performance."
                image={historyImg}
                link="/u/history"
              />
            </div>
          </div>
        </div>

        <div className="text-center py-12 sm:py-20">
          <h2 className="text-3xl sm:text-5xl font-bold text-[#123A7A] dark:text-white">
            Your Journey Starts Here
          </h2>
          <p className="mt-4 sm:mt-5 text-base sm:text-xl text-indigo-900/80 dark:text-white/80 font-medium">
            • Analyze • Practice • Improve • Get Hired •
          </p>
        </div>

      </div>
    </div>
  );
}

export default HomePage;

function FeatureCard({ color, heading, description, image, link, locked = false }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(link)}
      className="group w-full max-w-[370px] bg-white dark:bg-[#030407] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-2 border-[#AFC8F2] dark:border-[#1558C9]"
    >
      <div className="h-48 sm:h-56 overflow-hidden">
        <img
          src={image}
          alt={heading}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className={`bg-linear-to-r ${color} dark:bg-linear-to-br dark:from-[#1558C9] dark:to-[#030407] p-6 h-40 flex flex-col justify-center text-white`}>
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2 text-center text-white whitespace-nowrap">
          {heading}
          {locked && <FaLock aria-label="Premium notes" className="ml-2 inline-block text-sm sm:text-base" />}
        </h2>
        <p className="text-white text-center text-xs sm:text-sm leading-relaxed font-medium">
          {description}
        </p>
      </div>
    </div>
  );
}
