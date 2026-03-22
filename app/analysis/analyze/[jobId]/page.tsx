"use client";

import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import { api } from "@/app/lib/axios";
import { toast } from "react-toastify";
import Footer from "@/app/components/Footer";

interface AnalysisResult {
  jobFitScore: number;
  recommendations: string;
  company: string;
  jobTitle: string;
  analyzedAt: string;
}

const POLLING_INTERVAL = 3000;

const AnalyzePage = () => {
  const { jobId } = useParams(); // dynamic route
  const searchParams = useSearchParams(); // query params
  const resumeId = searchParams.get("resumeId"); // ?resumeId=10

  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);


  // console.log("DEBUG: jobId from route:", jobId);
  // console.log("DEBUG: resumeId from query:", resumeId);

  useEffect(() => {
  if (!resumeId || !jobId) {
    console.warn("Missing resumeId or jobId, cannot fetch analysis");
    setLoading(false);
    return;
  }

  let interval: NodeJS.Timeout;

  const fetchAnalysis = async () => {
    try {
      const res = await api.post("/api/analyses/analyze", {
        resumeId: parseInt(resumeId),
        jobId: parseInt(jobId),
      });

      if (res.data && res.data.jobFitScore !== undefined) {
        setResult(res.data);
        setLoading(false);
        clearInterval(interval); 
      }
    } catch (err: any) {
      console.warn("Backend not ready yet:", err.response?.status);
    }
  };

  fetchAnalysis();

  // keep polling every 3s until success
  interval = setInterval(fetchAnalysis, POLLING_INTERVAL);

  return () => clearInterval(interval);
}, [jobId, resumeId]);


  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-900 text-gray-100 py-12 px-4">
        <main className="max-w-4xl mx-auto bg-gray-800 p-8 rounded-2xl shadow-lg space-y-8">
          {loading ? (
            <div className="text-center text-gray-300">
              <p>Analyzing resume... please wait</p>
            </div>
          ) : result ? (
            <>
              <h1 className="text-3xl font-bold">{result.jobTitle}</h1>
              <p className="text-gray-400">{result.company}</p>
              <p className="mt-2">Job Fit Score: {result.jobFitScore}%</p>
              <p className="mt-4">Recommendations:</p>
              <p className="text-gray-200">{result.recommendations}</p>
            </>
          ) : (
            <p className="text-center text-gray-300">No analysis result available.</p>
          )}
        </main>
      </div>
      <Footer/>
    </>
  );
};

export default AnalyzePage;
