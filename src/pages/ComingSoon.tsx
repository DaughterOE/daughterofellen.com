import { brand } from "@/lib/institutionalContent";

const ComingSoon = () => (
  <main id="main-content" className="flex min-h-screen flex-col items-center justify-center bg-[#163F50] px-6 text-center text-white">
    <img src="/images/doe-stacked.png" alt="Daughter of Ellen" className="mb-8 h-auto w-32 sm:w-40" />
    <div aria-hidden="true" className="mb-8 h-px w-16 bg-[#B87855]" />
    <h1 className="font-heading text-4xl font-semibold sm:text-5xl">Coming soon</h1>
    <p className="mt-4 max-w-xl text-lg text-white/90">Our new website is on its way. Please check back shortly.</p>
    <p className="mt-6 font-heading text-xl">{brand.tagline}</p>
    <a href="mailto:info@daughterofellen.org" className="mt-8 underline underline-offset-4 hover:text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">info@daughterofellen.org</a>
  </main>
);

export default ComingSoon;
