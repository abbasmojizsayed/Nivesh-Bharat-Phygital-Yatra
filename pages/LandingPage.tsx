import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Users, BarChart2 } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col gap-10 md:gap-16 lg:gap-20 pb-20">
      {/* Hero Section */}
      <section className="px-4 pt-5 md:px-10 lg:px-20 xl:px-40">
        <div className="mx-auto max-w-[960px]">
          <div 
            className="relative flex min-h-[520px] w-full flex-col justify-end overflow-hidden rounded-2xl bg-cover bg-center px-6 pb-12 pt-40 shadow-2xl md:px-12"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(19, 34, 16, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDvmLkl7CsyoKo8-lEP9o3wmg0O1uUBUgA9ld8o6GbMC0i_G0ZnKO8t9_yi4_a6O3OKShm7xrQX6CyvE97KtYavfV5vpdGitBsu9IQjurGhKdxKTxdSJzdQyuuOS4fDGGglQZZY1kTq6Am6l-XcPBTbsqhhaGkknmJCgwnMnbwDqUeEluM4nlcvhOxdHN6UlAPff2VXltzD-PONvpsepoH14agedKFuedb6-Wg3G0FLCmsHMrM03dj4RWiqA5cVn46TURGLfli8lO8")`
            }}
          >
            <div className="relative z-10 flex flex-col items-start gap-6 animate-in slide-in-from-bottom-10 fade-in duration-700">
              <div className="space-y-2">
                <h1 className="max-w-2xl text-4xl font-black leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
                  Empowering Your Financial Future, Locally
                </h1>
                <h2 className="max-w-xl text-lg font-medium text-white/90 md:text-xl">
                  Bringing financial literacy and investment skills to Tier 2 cities across India.
                </h2>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link to="/signup">
                    <button className="h-12 rounded-lg bg-primary px-6 text-base font-bold text-black transition-all hover:bg-primary-dark hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
                    Register for Workshop
                    </button>
                </Link>
                <Link to="/learning">
                    <button className="h-12 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 px-6 text-base font-bold text-white transition-all hover:bg-white/20 hover:scale-105 active:scale-95">
                    Explore Dashboard
                    </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 md:px-10 lg:px-20 xl:px-40">
        <div className="mx-auto max-w-[960px] space-y-12">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-primary md:text-3xl">Why The Local Investor?</h2>
            <h3 className="max-w-3xl text-3xl font-black leading-tight tracking-tight md:text-4xl lg:text-5xl">
              Everything you need to start your investment journey.
            </h3>
            <p className="max-w-2xl text-lg opacity-80">
              We provide the knowledge, tools, and community support to help you grow your wealth with confidence.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: <GraduationCap className="h-8 w-8 text-primary" />,
                title: "Financial Literacy",
                desc: "Learn the fundamentals of investing from experts, explained in simple terms."
              },
              {
                icon: <Users className="h-8 w-8 text-primary" />,
                title: "Community Support",
                desc: "Connect with a network of fellow learners and mentors in your own city."
              },
              {
                icon: <BarChart2 className="h-8 w-8 text-primary" />,
                title: "Demo Trading",
                desc: "Practice your new skills in a risk-free environment with our virtual trading platform."
              }
            ].map((feature, i) => (
              <div key={i} className="group relative flex flex-col gap-4 rounded-2xl border border-primary/20 bg-white/5 p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 dark:bg-white/5">
                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold">{feature.title}</h4>
                <p className="opacity-70">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-primary/5 py-16">
        <div className="px-4 md:px-10 lg:px-20 xl:px-40">
          <div className="mx-auto max-w-[960px] space-y-10">
            <h2 className="text-center text-3xl font-black md:text-4xl">How It Works</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  step: 1,
                  title: "Learn the Basics",
                  desc: "Attend our workshops, either online or in your city, to grasp the core concepts of investing."
                },
                {
                  step: 2,
                  title: "Practice Risk-Free",
                  desc: "Use our demo platform to apply what you've learned with virtual money. Make mistakes without consequence."
                },
                {
                  step: 3,
                  title: "Connect & Grow",
                  desc: "Join our local community to discuss strategies, ask questions, and grow with fellow investors."
                }
              ].map((item, i) => (
                <div key={i} className="relative flex flex-col items-center gap-4 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-black text-black shadow-lg shadow-primary/20">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-sm opacity-80">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};