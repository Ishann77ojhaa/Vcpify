import { ArrowBigRightIcon } from "lucide-react";
import { Link } from "react-router-dom";

const EmptySessions = () => {
  return (
    <div
      className="w-full bg-white/50 backdrop-blur rounded-3xl p-12 xl:py-24 text-center
    border border-slate-100 shadow-sm flex flex-col items-center justify-center space-y-4"
    >
      <h3 className="text-xl lg:text-2xl font-medium text-slate-700">
        {" "}
        No Meeting History Yet{" "}
      </h3>
      <p className="text-sm text-slate-400 max-w-md">
        {" "}
        Once You create or join meeting calls, Your Meeting Sessions,
        Participants, and chat logs will be Displayed here.
      </p>

      <Link
        to="/dashboard"
        className="bg-primary hover:bg-primary-hover text-white font-medium px-6 py-3 rounded-full
      text-sm transition-all inline-flex items-center"
      >
        Start a Meeting
        <ArrowBigRightIcon className="w-4 h-4" />
      </Link>
    </div>
  );
};

export default EmptySessions;
