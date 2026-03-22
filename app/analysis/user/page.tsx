// app/analyze/page.tsx
"use client";
import { useForm } from "react-hook-form";
import { userSchema, UserFormData } from "../../lib/schemas/user.schema";
import { FaUpload } from "react-icons/fa";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import Navbar from "../../components/Navbar";
import { api } from "../../lib/axios";
import { toast, ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";
import Footer from "@/app/components/Footer";

const User = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
  });

  const onSubmit = async (data: UserFormData) => {

    try {
      const res = await api.post(
        "/api/users",
        {
          name: data.fullName,
          email: data.email,
        }
      )

      const userId = res.data.id;

      router.push(`resume/${userId}`);

    } catch (err: any) {
      if (err.response?.status === 500 || err.response?.data?.message?.includes("email")) {
        toast.error("❌ This email is already in use", { theme: "dark" });
      } else {
        toast.error("❌ User creation failed", { theme: "dark" });
      }
    }

  };

  return (
    <>
    <ToastContainer/>
      <Navbar />
      <div className="min-h-screen bg-gray-900 text-gray-100 py-12 px-4">
        <main className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-2">
            Analyze Your Resume
          </h1>
          <p className="text-gray-400 text-center mb-8">
            Fill in your details and upload your resume to get started
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Your Information */}
            <div className="bg-gray-800 p-6 rounded-xl shadow-md">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <FaUpload /> Your Information
              </h2>
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Full Name"
                    {...register("fullName")}
                    className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    {...register("email")}
                    className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-lg text-white font-bold text-lg hover:scale-105 transition-transform shadow-lg"
              >
                Next
              </button>
            </div>
          </form>
        </main>
      </div>
      <Footer />
    </>
  );
};

export default User;
