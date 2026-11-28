import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Bishopric Sign In",
  description:
    "Sign in as a bishopric member to manage sacrament meeting schedules and agendas.",
};

export default function LoginPage() {
  return (
    <section className="flex flex-grow items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Bishopric Sign In
        </h1>
        <p className="text-sm text-gray-600 mb-6">
          Sign in to access and manage the sacrament meeting schedule.
        </p>
        <LoginForm />
      </div>
    </section>
  );
}