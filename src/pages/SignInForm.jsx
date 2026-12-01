import React, { useActionState } from "react";
import { useNavigate } from "react-router-dom";

function SignInForm() {
  const navigate = useNavigate()
  const [state, formAction, isPending] = useActionState(
    async (prevData, formData) => {
      const name = formData.get("fullName");
      const email = formData.get("email");
      const password = formData.get("password");

      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        if (!response.ok) {
          return { error: `The database could not post request (${response.status})`, data: null };
        }

        const result = await response.json();
        const userName = result.name?? name
        localStorage.setItem("SignIn", userName )
        navigate("/dashboard/politics")
         
        return {
          error: null,
          data: { name: result.name, email: result.email },
        };
          
        
      } catch (error) {
        return { error: error.message || "Network is not good", data: null };
      }
    },
    { error: null, data: null }
  );

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8 flex items-center justify-center">
      <div className="w-full max-w-md">
        <h2 className="text-center text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
          ENTER YOUR DETAILS TO LOGIN
        </h2>

        {state.error && (
          <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-center text-sm font-semibold text-red-600">
            {state.error}
          </p>
        )}

        {state.data && (
          <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-center text-sm font-medium text-emerald-800">
            <span>Email:</span>{" "}
            <span className="font-bold text-emerald-950">{state.data.email}</span>
          </p>
        )}

        <form
          action={formAction}
          className="mt-6 flex flex-col gap-4 rounded-xl bg-white p-5 sm:p-6 shadow-md border border-gray-200"
        >
          <input
            type="text"
            name="fullName"
            required
            placeholder="Enter Your Full Name Here"
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm sm:text-base font-medium text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          />

          <input
            type="email"
            name="email"
            required
            placeholder="Enter Your Email"
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm sm:text-base font-medium text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          />

          <input
            type="password"
            name="password"
            required
            placeholder="Enter Your Password Here"
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm sm:text-base font-medium text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          />

          <button
            disabled={isPending}
            type="submit"
            className="mt-2 w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignInForm;