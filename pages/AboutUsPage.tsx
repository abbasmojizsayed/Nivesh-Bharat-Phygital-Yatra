import React from 'react';
import { Shield, Users, MapPin, Landmark, Smartphone, Target, Lightbulb } from 'lucide-react';

export const AboutUsPage: React.FC = () => {
  return (
    <div className="flex flex-col gap-10 md:gap-16 pb-20 pt-10">
      {/* Hero Section */}
      <section className="px-4 md:px-10 lg:px-20 xl:px-40">
        <div className="mx-auto max-w-4xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
            <Lightbulb size={16} /> Our Vision
          </div>
          <h1 className="text-4xl font-black leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Nivesh Bharat Phygital Yatra
            <span className="block text-primary text-2xl md:text-3xl mt-2">
              Tier 2 Financial Literacy & Digital On-Ramping
            </span>
          </h1>
          <p className="text-lg opacity-80 max-w-2xl mx-auto">
            A phased, localized financial literacy initiative targeting Tier 2 Indian cities. We bridge the gap between vernacular education and digital financial inclusion.
          </p>
        </div>
      </section>

      {/* Summary */}
      <section className="px-4 md:px-10 lg:px-20 xl:px-40 bg-white/5 py-16">
        <div className="mx-auto max-w-[960px] grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
                <h2 className="text-2xl font-bold">Bridging the Gap</h2>
                <p className="opacity-80 leading-relaxed">
                    It starts with in-person, vernacular language workshops (Phase 1) to build foundational trust and awareness. This transitions into a digital ecosystem (Phase 2) using a brokerage partnership to provide advanced learning, demo trading, and community engagement. Finally, it builds long-term engagement through college-level finance club collaborations (Phase 3).
                </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <div className="bg-background-light dark:bg-background-dark p-6 rounded-xl border border-primary/20 flex flex-col items-center text-center gap-3 hover:scale-105 transition-transform duration-300">
                    <Shield className="text-primary h-8 w-8" />
                    <span className="font-bold text-sm">Trust Building</span>
                 </div>
                 <div className="bg-background-light dark:bg-background-dark p-6 rounded-xl border border-primary/20 flex flex-col items-center text-center gap-3 hover:scale-105 transition-transform duration-300">
                    <Users className="text-primary h-8 w-8" />
                    <span className="font-bold text-sm">Inclusion</span>
                 </div>
                 <div className="bg-background-light dark:bg-background-dark p-6 rounded-xl border border-primary/20 flex flex-col items-center text-center gap-3 hover:scale-105 transition-transform duration-300">
                    <MapPin className="text-primary h-8 w-8" />
                    <span className="font-bold text-sm">Hyper-Local</span>
                 </div>
                 <div className="bg-background-light dark:bg-background-dark p-6 rounded-xl border border-primary/20 flex flex-col items-center text-center gap-3 hover:scale-105 transition-transform duration-300">
                    <Smartphone className="text-primary h-8 w-8" />
                    <span className="font-bold text-sm">Digital First</span>
                 </div>
            </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-4 md:px-10 lg:px-20 xl:px-40">
        <div className="mx-auto max-w-[960px] space-y-12">
            <h2 className="text-3xl font-bold text-center">Empowerment & Trust</h2>
            <div className="grid md:grid-cols-2 gap-8">
                <div className="p-8 rounded-2xl bg-primary/5 border border-primary/10 space-y-4 hover:bg-primary/10 transition-colors">
                    <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-black">
                        <Target size={24} />
                    </div>
                    <h3 className="text-xl font-bold">Empowerment & Inclusion</h3>
                    <p className="opacity-70">
                        Phase 1 directly addresses the access and language barrier by offering free, local-language education in under-served Tier 2 cities, making investing feel less intimidating.
                    </p>
                </div>
                 <div className="p-8 rounded-2xl bg-primary/5 border border-primary/10 space-y-4 hover:bg-primary/10 transition-colors">
                    <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-black">
                        <Landmark size={24} />
                    </div>
                    <h3 className="text-xl font-bold">Building Legitimacy</h3>
                    <p className="opacity-70">
                        Collaborating with Municipal Corporations lends official legitimacy. Using a local, known tutor enhances credibility, moving away from purely online, impersonal education.
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* Unique Aspects */}
       <section className="px-4 md:px-10 lg:px-20 xl:px-40">
        <div className="mx-auto max-w-[960px] space-y-8">
             <h2 className="text-3xl font-bold text-center">What Sets Us Apart</h2>
             <div className="grid md:grid-cols-3 gap-6">
                {[
                    { title: "Vernacular Focus", desc: "Teaching in regional languages by local tutors." },
                    { title: "Public Partnership", desc: "Leveraging Municipal Corporation infrastructure for trust." },
                    { title: "Hybrid Model", desc: "Seamless transition from offline workshops to online community." }
                ].map((item, i) => (
                    <div key={i} className="text-center p-6 border border-gray-200 dark:border-gray-800 rounded-xl hover:border-primary/50 transition-colors">
                        <h4 className="font-bold text-lg mb-2 text-primary">{item.title}</h4>
                        <p className="text-sm opacity-70">{item.desc}</p>
                    </div>
                ))}
             </div>
        </div>
       </section>

       {/* Roadmap */}
       <section className="px-4 md:px-10 lg:px-20 xl:px-40 pb-20">
         <div className="mx-auto max-w-[960px] space-y-12">
             <h2 className="text-3xl font-bold text-center">Implementation Roadmap</h2>
             <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-primary before:to-transparent">
                
                {/* Phase 1 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-primary text-black font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 shadow-lg shadow-primary/20">
                        1
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white/5 border border-primary/20 shadow-sm hover:-translate-y-1 transition-transform">
                        <h3 className="font-bold text-lg mb-1 text-primary">Local Foundations & Content</h3>
                        <ul className="list-disc list-inside text-sm opacity-70 space-y-1">
                            <li>Surveys in 5-10 Tier 2 cities.</li>
                            <li>Pilot workshop in top-ranked city (e.g., Bhopal).</li>
                            <li>Record sessions for YouTube content assets.</li>
                        </ul>
                    </div>
                </div>

                {/* Phase 2 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-primary text-black font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 shadow-lg shadow-primary/20">
                        2
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white/5 border border-primary/20 shadow-sm hover:-translate-y-1 transition-transform">
                        <h3 className="font-bold text-lg mb-1 text-primary">Digital On-Ramping</h3>
                        <ul className="list-disc list-inside text-sm opacity-70 space-y-1">
                            <li>Brokerage partnership for Demat drive.</li>
                            <li>Launch community app with advanced courses.</li>
                            <li>Demo trading leaderboard.</li>
                        </ul>
                    </div>
                </div>

                 {/* Phase 3 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-primary text-black font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 shadow-lg shadow-primary/20">
                        3
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white/5 border border-primary/20 shadow-sm hover:-translate-y-1 transition-transform">
                        <h3 className="font-bold text-lg mb-1 text-primary">Sustainable Ecosystem</h3>
                        <ul className="list-disc list-inside text-sm opacity-70 space-y-1">
                            <li>"College Finance Club Starter Kit" for campuses.</li>
                            <li>Quarterly expert-led workshops for clubs.</li>
                            <li>Long-term community engagement.</li>
                        </ul>
                    </div>
                </div>

             </div>
         </div>
       </section>
    </div>
  );
};