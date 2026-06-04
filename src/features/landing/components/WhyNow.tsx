export function WhyNow() {
  const cards = [
    {
      label: "SIGNAL",
      title: "Volume isn't an edge anymore.",
      description:
        "Everyone can apply faster. More applications don't give you an edge, it just adds to the noise.",
      borderColor: "border-t-blue-300",
      textColor: "text-blue-200"
    },
    {
      label: "TRUST",
      title: "Referrals still cut through everything.",
      description:
        "Recruiters now use AI to filter cold applications instantly, but an intro from someone they know still gets you through.",
      borderColor: "border-t-[#35B894]",
      textColor: "text-teal-200"
    },
    {
      label: "TIMING",
      title: "The best opportunities move before they post.",
      description:
        "The best opportunities get filled through networks before they ever hit a job board, and Liminl makes sure you hear about them first.",
      borderColor: "border-t-[#FF9B3D]",
      textColor: "text-orange-200"
    }
  ];

  return (
    <section
      id="why-now"
      className="w-full bg-white py-10 lg:py-14 px-8 sm:px-16 lg:px-24 border-t border-slate-100 scroll-mt-20"
    >
      <div className="max-w-7xl w-full mx-auto flex flex-col gap-16">
        {/* Upper Fold: Heading & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <span className="px-3.5 py-1 text-xs font-bold text-[#106bf0] bg-blue-50 border border-blue-100/60 rounded-full mb-6 uppercase tracking-wider">
              Why Now
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-800 leading-[1.1] mb-6">
              The market got louder.
              <span className="block text-[#106bf0] mt-2">The way in didn&apos;t change.</span>
            </h2>
            <p className="text-slate-500 text-base sm:text-lg lg:text-xl font-medium max-w-lg leading-relaxed">
              Everyone has better tools to apply, which only makes it harder to stand out.
            </p>
          </div>

          {/* Right Illustration Column */}
          <div className="lg:col-span-7 flex justify-center items-center relative lg:pl-4">
            <div className="relative w-full max-w-[700px] lg:w-full flex justify-center items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/why_now_illustration.png"
                alt="Why Now Illustration"
                className="w-auto h-auto max-h-[45vh] lg:max-h-[50vh] object-contain select-none mx-auto"
              />
            </div>
          </div>
        </div>

        {/* Lower Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
          {cards.map((card) => (
            <div
              key={card.label}
              className="bg-[#106bf0] rounded-2xl p-8 border border-blue-400/20 shadow-md hover:shadow-lg transition-shadow flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <span className={`text-xs font-bold tracking-widest ${card.textColor} uppercase block mb-4`}>
                  {card.label}
                </span>
                <h3 className="text-xl font-extrabold text-white tracking-tight mb-3">
                  {card.title}
                </h3>
                <p className="text-sm text-blue-50/90 leading-relaxed font-medium">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
