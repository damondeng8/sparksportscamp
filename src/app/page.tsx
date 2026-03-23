import Image from "next/image";

export default function Home() {
  const scheduleWeeks = [
    "June 29",
    "July 6",
    "July 13",
    "July 20",
    "July 27",
    "August 10",
    "August 17",
  ];

  return (
    <main className="min-h-screen bg-background text-foreground font-playpen">
      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden pb-40">
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full z-0">
          <Image
            src="/hero-image.png"
            alt="Kids playing sports at camp"
            fill
            className="object-cover object-center opacity-40"
            priority
          />
          {/* Gradient Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white/90" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-12 text-center space-y-10 mt-16">
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold text-gray-900 tracking-tight leading-tight drop-shadow-sm">
            Sparks <span className="text-primary relative inline-block">Sports<svg className="absolute -bottom-2 left-0 w-full h-4 text-primary-light/60 -z-10" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0,10 Q50,20 100,10" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round"/></svg></span> Camp
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl text-gray-700 max-w-3xl mx-auto font-medium leading-relaxed">
            Fun, active, and engaging sports camp for ages 6-12!
          </p>
          <div className="pt-8">
            <a
              href="https://forms.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white bg-primary rounded-full overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></span>
              <span className="relative flex items-center gap-3">
                Get Started
                <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* At a Glance Section */}
      <section className="py-32 px-6 sm:px-12 lg:px-24 bg-white relative z-20 -mt-12 rounded-t-[4rem] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
        <div className="max-w-6xl mx-auto">
          {/* Fun Copy Section */}
          <div className="max-w-4xl mx-auto text-center mb-24 space-y-8">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              An Unforgettable Summer of <span className="text-primary">Play, Friends, and Growth!</span>
            </h2>
            <p className="text-xl lg:text-2xl text-gray-600 font-medium leading-relaxed">
              At Sparks Sports Camp, we believe summer should be all about moving, laughing, and trying new things. Whether your child is a seasoned athlete or just looking to run around and make new friends, our action-packed days are designed to keep them engaged, active, and smiling from drop-off to pick-up.
            </p>
          </div>

          <h2 className="text-4xl lg:text-5xl font-extrabold text-center text-gray-900 mb-16">Camp Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Age */}
            <div className="bg-white p-10 rounded-[2.5rem] text-center border-4 border-primary-light/20 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-20 h-20 mx-auto bg-primary-light/30 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:rotate-12 transition-all duration-300">
                <svg className="w-10 h-10 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-3">Ages</h3>
              <p className="text-2xl text-primary font-bold">6 - 12 years</p>
            </div>
            
            {/* Time */}
            <div className="bg-white p-10 rounded-[2.5rem] text-center border-4 border-primary-light/20 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-20 h-20 mx-auto bg-primary-light/30 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:-rotate-12 transition-all duration-300">
                <svg className="w-10 h-10 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-3">Time</h3>
              <p className="text-2xl text-primary font-bold">8:30 AM - 4:00 PM</p>
            </div>

            {/* Cost */}
            <div className="bg-white p-10 rounded-[2.5rem] text-center border-4 border-primary-light/20 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-20 h-20 mx-auto bg-primary-light/30 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:rotate-12 transition-all duration-300">
                <svg className="w-10 h-10 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-3">Cost</h3>
              <p className="text-2xl text-primary font-bold">$300 / Week</p>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="py-32 px-6 sm:px-12 lg:px-24 bg-primary text-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-light/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-5xl lg:text-6xl font-extrabold mb-20 drop-shadow-md">Summer Schedule</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {scheduleWeeks.map((week, index) => (
              <div 
                key={index} 
                className="bg-white/10 backdrop-blur-md border-2 border-white/20 p-10 rounded-[2.5rem] hover:bg-white/20 hover:scale-105 hover:-rotate-2 transition-all duration-300 shadow-lg"
              >
                <p className="text-xl font-bold tracking-wider text-primary-light uppercase mb-3">Week of</p>
                <p className="text-4xl font-extrabold text-white">{week}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / CTA Section */}
      <footer className="bg-gray-50 py-32 px-6 sm:px-12 lg:px-24 border-t-4 border-primary-light/30">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <h2 className="text-5xl font-extrabold text-gray-900">Ready to join the fun?</h2>
          <p className="text-2xl text-gray-600 font-medium">
            Secure your spot today and give your child a summer to remember!
          </p>
          <div className="pt-4">
            <a
              href="https://forms.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center px-12 py-6 text-2xl font-bold text-white bg-primary rounded-full overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></span>
              <span className="relative flex items-center gap-3">
                Get Started Now
                <svg className="w-8 h-8 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </span>
            </a>
          </div>
          
          <div className="pt-16 border-t-2 border-gray-200 mt-16">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h3 className="text-3xl font-extrabold text-primary tracking-tight">Sparks Sports Camp</h3>
                <p className="text-gray-500 mt-2 text-lg font-medium uppercase tracking-wider">Timmins, Ontario</p>
              </div>
              <div className="flex items-center gap-3 text-gray-600 hover:text-primary transition-colors bg-white px-6 py-3 rounded-full shadow-sm border border-gray-100">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <a href="mailto:sparkssportscamp@gmail.com" className="font-bold text-lg">
                  sparkssportscamp@gmail.com
                </a>
              </div>
            </div>
            <p className="text-gray-400 text-base mt-12 text-center font-medium">
              © {new Date().getFullYear()} Sparks Sports Camp. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
