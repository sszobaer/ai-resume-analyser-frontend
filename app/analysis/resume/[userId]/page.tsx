"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resumeSchema, ResumeFormData } from "@/app/lib/schemas/resume.schema";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import { api } from "@/app/lib/axios";
import { toast, ToastContainer } from "react-toastify";
import { FaFilePdf } from "react-icons/fa";
import Footer from "@/app/components/Footer";

const ResumeUploadPage = () => {
  const { userId } = useParams();
  const router = useRouter();

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResumeFormData>({
    resolver: zodResolver(resumeSchema),
  });

  const onSubmit = async (data: ResumeFormData) => {
    const formData = new FormData();
    formData.append("file", data.resume[0]); 
    formData.append("userId", userId as string);
    try {
      const res = await api.post("/api/resumes/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const resumeId = res.data.id;
      // toast.success("✅ Resume uploaded successfully");
      router.push(`/analysis/job/${userId}?resumeId=${resumeId}/`);
    } catch (err: any) {
      toast.error("❌ Resume upload failed");
    }
  };

  const handlePreview = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const file = fileList[0];
    setPreviewUrl(URL.createObjectURL(file));
  };

  return (
    <>
    <ToastContainer/>
      <Navbar />
      <div className="min-h-screen bg-gray-900 text-gray-100 py-12 px-4">
        <main className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-2">
            Upload Your Resume
          </h1>
          <p className="text-gray-400 text-center mb-8">
            Upload your PDF resume to continue
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-gray-800 p-6 rounded-xl shadow-md space-y-6"
          >
            {/* Upload Field */}
            <div>
              <label className="block mb-2 font-medium">
                Resume (PDF only)
              </label>

              <input
                type="file"
                accept="application/pdf"
                {...register("resume")}
                onChange={(e) => handlePreview(e.target.files)}
                className="block w-full text-sm text-gray-300
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-lg file:border-0
                  file:bg-purple-600 file:text-white
                  hover:file:bg-purple-700"
              />

              {errors.resume && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.resume.message}
                </p>
              )}
            </div>

            {/* Preview */}
            {previewUrl && (
              <div className="border border-gray-700 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <FaFilePdf className="text-red-500 text-xl" />
                  <span className="font-medium">Resume Preview</span>
                </div>

                <iframe
                  src={previewUrl}
                  className="w-full h-96 rounded-lg border border-gray-700"
                />
              </div>
            )}

            {/* Submit */}
            <div className="text-center">
              <button
                type="submit"
                className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-lg text-white font-bold text-lg hover:scale-105 transition-transform shadow-lg"
              >
                Continue
              </button>
            </div>
          </form>
        </main>
      </div>
      <Footer/>
    </>
  );
};

export default ResumeUploadPage;
