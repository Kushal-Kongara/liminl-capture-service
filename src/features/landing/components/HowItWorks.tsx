export function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Name the destination",
      description: "Start with a role, company, team, or field. It can be specific or still taking shape.",
      badgeClass: "bg-blue-400/20 border-blue-300/30 text-blue-100"
    },
    {
      number: "2",
      title: "See who can help",
      description: "Liminl shows the people who can get you closer, including connections beyond your first circle.",
      badgeClass: "bg-teal-400/20 border-teal-300/30 text-teal-200"
    },
    {
      number: "3",
      title: "Know what to say",
      description: "Get a clear ask and a simple draft you can edit before you send.",
      badgeClass: "bg-orange-400/20 border-orange-300/30 text-orange-200"
    },
    {
      number: "4",
      title: "Keep it warm",
      description: "Track replies, remember next steps, and follow up before the thread goes cold.",
      badgeClass: "bg-blue-400/20 border-blue-300/30 text-blue-100"
    }
  ];

  return (
    <section
      id="how-it-works"
      className="w-full bg-white pt-10 lg:pt-14 pb-0 lg:pb-0 px-8 sm:px-16 lg:px-24 border-t border-slate-100 scroll-mt-20"
    >
      <div className="max-w-7xl w-full mx-auto flex flex-col gap-16">
        {/* Upper Fold: Heading & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <span className="px-3.5 py-1 text-xs font-bold text-[#106bf0] bg-blue-50 border border-blue-100/60 rounded-full mb-6 uppercase tracking-wider">
              How It Works
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-800 leading-[1.1] mb-6">
              Your network already has a path.
              <span className="block text-[#106bf0] mt-2">Liminl finds it.</span>
            </h2>
            <p className="text-slate-500 text-base sm:text-lg lg:text-xl font-medium max-w-lg leading-relaxed">
              It&apos;s not a one-time search. As your goals change, your route updates with them.
            </p>
          </div>

          {/* Right Illustration Column */}
          <div className="lg:col-span-7 flex justify-center items-center relative lg:pl-4">
            <div className="relative w-full max-w-[700px] lg:w-full flex justify-center items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/pathway_illustration.png"
                alt="How It Works Illustration"
                className="w-auto h-auto max-h-[45vh] lg:max-h-[50vh] object-contain select-none mx-auto"
              />
            </div>
          </div>
        </div>

        {/* Lower Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl p-6 border border-blue-400/20 shadow-md hover:shadow-lg transition-shadow relative overflow-hidden min-h-[180px] flex flex-col justify-between bg-[#106bf0]"
            >
              {/* Grid Background Pattern */}
              <div 
                className="absolute inset-0 opacity-[0.12] pointer-events-none"
                style={{
                  backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
                  backgroundSize: "16px 16px"
                }}
              />
              <div className="relative z-10">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-extrabold mb-4 shadow-sm ${step.badgeClass}`}>
                  {step.number}
                </span>
                <h3 className="text-lg font-extrabold text-white tracking-tight mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-blue-50/90 leading-relaxed font-semibold">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
