"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { jobSchema, JobFormData } from "@/app/lib/schemas/job.schema";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import { api } from "@/app/lib/axios";
import { toast } from "react-toastify";
import Footer from "@/app/components/Footer";

const JobPage = () => {
  const { userId } = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<JobFormData>({
    resolver: zodResolver(jobSchema),
  });

  const onSubmit = async (data: JobFormData) => {
    console.log("onSubmit fired", userId, data);
  if (!userId) {
    console.error("userId is missing!");
    return;
  }
    setLoading(true);
    try {
      const res = await api.post(
        `/api/job-descriptions/user/${userId}`, 
      {
        title: data.title,
        company : data.company,
        description : data.description,
      }
    );

    const jobId = res.data.id;
    const resumeId = searchParams.get("resumeId");
      router.push(`/analysis/analyze/${jobId}?resumeId=${resumeId}`);
    } catch (err: any) {
      console.error(err);
      toast.error("❌ Failed to submit job description");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-900 text-gray-100 py-12 px-4">
        <main className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-2">
            Add Job Description
          </h1>
          <p className="text-gray-400 text-center mb-8">
            Enter job details for the user
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-gray-800 p-6 rounded-xl shadow-md space-y-6"
          >
            <div>
              <label className="block mb-2 font-medium">Job Title</label>
              <input
                autoFocus
                type="text"
                placeholder="Software Engineer"
                {...register("title")}
                className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {errors.title && (
                <p className="text-red-500 text-sm mt-2">{errors.title.message}</p>
              )}
            </div>

            <div>
              <label className="block mb-2 font-medium">Company</label>
              <input
                type="text"
                placeholder="Brain Station 23"
                {...register("company")}
                className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {errors.company && (
                <p className="text-red-500 text-sm mt-2">{errors.company.message}</p>
              )}
            </div>

            <div>
              <label className="block mb-2 font-medium">Job Description</label>
              <textarea
                placeholder="This is the demo description for BS23..."
                {...register("description")}
                className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {errors.description && (
                <p className="text-red-500 text-sm mt-2">{errors.description.message}</p>
              )}
            </div>

            <div className="text-center">
              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-lg text-white font-bold text-lg hover:scale-105 transition-transform shadow-lg disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Submit Job"}
              </button>
            </div>
          </form>
        </main>
      </div>
      <Footer/>
    </>
  );
};

export default JobPage;
