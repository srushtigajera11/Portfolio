import type { Metadata } from "next";
import { site } from "@/data/site";
import Skills from "@/components/sections/Skills";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="px-6 pt-28 pb-16 max-w-3xl mx-auto">
      <h1 className="display text-4xl text-cream mb-6">About Me</h1>
      <div className="space-y-4 text-mist leading-relaxed">
        <p>
          Full-stack developer. I started with the MERN stack and have been
          going deeper into the backend: PostgreSQL, background job queues,
          file storage and workflows that stay correct under retries.
        </p>
        <p>
          My projects include Receiptry, an invoice review app with
          open-source OCR and a full audit trail, and Learnify, a learning
          management system with Razorpay payments and role-based access.
        </p>
        <p>{site.seeking}</p>
      </div>
      <Skills />
    </div>
  );
}
