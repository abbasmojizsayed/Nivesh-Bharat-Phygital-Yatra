import React from 'react';
import { Languages, GraduationCap, Users, ChevronDown } from 'lucide-react';

export const WorkshopsPage: React.FC = () => {
  return (
    <div className="flex flex-col gap-10 md:gap-16 pb-20 pt-5">
      {/* Hero Section */}
      <section className="px-4 md:px-10 lg:px-20 xl:px-40">
        <div className="mx-auto max-w-4xl">
          <div 
            className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-start justify-end p-6 md:p-10 shadow-lg"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.5) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCSbkEI2yq89M6URL9MkRRVKbyksuv1_CfgIjV3JFxi1lWeKVS8C04zEyuuogQlp-d3SR2NsJH-sDMc_iac4sLfAfU4Z-8p670j96loRcnf2mX5aF3MJcmIq9h3YpN1l81wY1ECXo8UZcB6DkeK65k_V1B-wqMGm_Q44Seygp6Lairop4PhnHPP0suMeHuRVsdfntkPdSjRVxqs4KisvyG6ZffkCy0H0ueU5ifJ2aUulduXaFDQgBzzIJOsskZbvab3fcCDL3LGZJY")`
            }}
          >
            <div className="flex flex-col gap-3 text-left max-w-2xl animate-in slide-in-from-bottom-5 fade-in duration-500">
                <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-5xl">
                    Master Your Finances. Secure Your Future.
                </h1>
                <p className="text-white text-base font-normal leading-normal md:text-lg">
                    Join our free, in-person financial literacy workshop in your city, conducted in your local language.
                </p>
            </div>
            <a href="#register" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 md:h-12 md:px-5 bg-secondary text-[#333333] text-sm font-bold leading-normal tracking-[0.015em] md:text-base hover:opacity-90 transition-opacity animate-in slide-in-from-bottom-5 fade-in duration-700 delay-100">
                <span className="truncate">Register Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* Workshop Details Section */}
      <section className="px-4 md:px-10 lg:px-20 xl:px-40">
        <div className="mx-auto max-w-4xl flex flex-col gap-4">
             <h2 className="text-2xl font-bold leading-tight tracking-[-0.015em]">Workshop Details</h2>
            <div className="bg-white dark:bg-white/5 rounded-xl shadow-sm border border-primary/20 p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2">
                    <div className="flex flex-col gap-1 border-t border-gray-200 dark:border-gray-700 py-4 pr-2 sm:border-t-0 sm:border-b">
                        <p className="text-primary text-sm font-medium leading-normal">Location</p>
                        <p className="text-base font-normal leading-normal">Pune, Community Hall, Main Street</p>
                    </div>
                    <div className="flex flex-col gap-1 border-t border-gray-200 dark:border-gray-700 py-4 sm:pl-2 sm:border-t-0 sm:border-b">
                        <p className="text-primary text-sm font-medium leading-normal">Date & Time</p>
                        <p className="text-base font-normal leading-normal">January 26-27, 2026, 10:00 AM - 1:00 PM</p>
                    </div>
                    <div className="flex flex-col gap-1 border-t border-gray-200 dark:border-gray-700 py-4 pr-2">
                        <p className="text-primary text-sm font-medium leading-normal">Language</p>
                        <p className="text-base font-normal leading-normal">Marathi</p>
                    </div>
                    <div className="flex flex-col gap-1 border-t border-gray-200 dark:border-gray-700 py-4 sm:pl-2">
                        <p className="text-primary text-sm font-medium leading-normal">Topics Covered</p>
                        <p className="text-base font-normal leading-normal">Budgeting Basics, Introduction to Savings, Understanding Investments</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

       {/* Registration Form Section */}
       <section id="register" className="px-4 md:px-10 lg:px-20 xl:px-40">
         <div className="mx-auto max-w-4xl">
            <div className="flex flex-col gap-6 bg-white dark:bg-white/5 rounded-xl shadow-sm border border-primary/20 p-6 sm:p-8">
                <div className="flex flex-wrap justify-between gap-3">
                    <div className="flex min-w-72 flex-col gap-2">
                        <p className="text-3xl font-bold leading-tight">Reserve Your Free Spot Now!</p>
                        <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal">Limited seats available. Register today.</p>
                    </div>
                </div>
                <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium" htmlFor="fullName">Full Name</label>
                        <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-700 focus:border-primary focus:ring-primary" id="fullName" name="fullName" placeholder="Enter your full name" type="text"/>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium" htmlFor="mobileNumber">Mobile Number</label>
                        <div className="flex items-center">
                            <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-lg dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">+91</span>
                            <input className="w-full rounded-none rounded-e-lg border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-700 focus:border-primary focus:ring-primary" id="mobileNumber" name="mobileNumber" placeholder="Enter your mobile number" type="tel"/>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium" htmlFor="city">City</label>
                        <select className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-700 focus:border-primary focus:ring-primary" id="city" name="city">
                            <option>Select your city</option>
                            <option value="pune">Pune</option>
                            <option value="nagpur">Nagpur</option>
                            <option value="nashik">Nashik</option>
                        </select>
                    </div>
                    <button className="w-full sm:w-auto self-start flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-primary text-black text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity shadow-lg shadow-primary/20" type="submit">
                        <span className="truncate">Confirm My Spot</span>
                    </button>
                    <p className="text-xs text-gray-500 dark:text-gray-400">We respect your privacy. Your information is safe with us.</p>
                </form>
            </div>
         </div>
       </section>

       {/* Why Join Us? Section */}
       <section className="px-4 md:px-10 lg:px-20 xl:px-40">
        <div className="mx-auto max-w-4xl flex flex-col gap-6">
            <h2 className="text-2xl font-bold leading-tight tracking-[-0.015em]">Why Join Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col items-start gap-4 p-6 bg-white dark:bg-white/5 border border-primary/20 rounded-xl shadow-sm hover:border-primary/50 transition-colors">
                    <div className="flex items-center justify-center size-12 rounded-full bg-secondary/20 text-secondary">
                        <Languages size={28} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="text-lg font-bold">Learn in Your Language</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Our workshops are conducted by experts in your own local language for better understanding.</p>
                    </div>
                </div>
                <div className="flex flex-col items-start gap-4 p-6 bg-white dark:bg-white/5 border border-primary/20 rounded-xl shadow-sm hover:border-primary/50 transition-colors">
                    <div className="flex items-center justify-center size-12 rounded-full bg-secondary/20 text-secondary">
                         <GraduationCap size={28} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="text-lg font-bold">Beginner Friendly</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">No prior financial knowledge is needed. We start with the basics and build from there.</p>
                    </div>
                </div>
                <div className="flex flex-col items-start gap-4 p-6 bg-white dark:bg-white/5 border border-primary/20 rounded-xl shadow-sm hover:border-primary/50 transition-colors">
                    <div className="flex items-center justify-center size-12 rounded-full bg-secondary/20 text-secondary">
                         <Users size={28} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="text-lg font-bold">Supportive Community</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Join a safe and supportive environment to learn and ask questions freely.</p>
                    </div>
                </div>
            </div>
        </div>
       </section>

       {/* FAQ Section */}
       <section className="px-4 md:px-10 lg:px-20 xl:px-40">
         <div className="mx-auto max-w-4xl flex flex-col gap-4">
            <h2 className="text-2xl font-bold leading-tight tracking-[-0.015em]">Frequently Asked Questions</h2>
            <div className="flex flex-col divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-white/5 border border-primary/20 rounded-xl shadow-sm">
                {[
                    { q: "Is this workshop really free?", a: "Yes, absolutely. This initiative is completely free of charge. There are no hidden costs. Our goal is to empower communities with financial knowledge." },
                    { q: "Who can attend this workshop?", a: "Anyone above the age of 18 who is interested in improving their financial literacy is welcome to attend. No prior experience is required." },
                    { q: "What should I bring with me?", a: "We recommend bringing a notebook and a pen to take notes. All other learning materials will be provided at the venue." }
                ].map((item, i) => (
                    <details key={i} className="group p-6">
                        <summary className="flex cursor-pointer items-center justify-between list-none">
                            <h3 className="text-base font-medium">{item.q}</h3>
                            <div className="transition-transform duration-300 group-open:rotate-180">
                                <ChevronDown size={20} />
                            </div>
                        </summary>
                        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">{item.a}</p>
                    </details>
                ))}
            </div>
         </div>
       </section>
    </div>
  );
};