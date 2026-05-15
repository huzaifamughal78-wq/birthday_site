export default function BirthdayWebsite() {
  const reasons = [
    "YOUR SMILEEEE!!!🥺♥️",
    "YOUR GORGEOUS HAIR!!!!!🤭💗😍",
    "YOUR TEETH!! 💋🤭",
    "YOUR NOSE!!!!😋😋😋",
    "YOUR CHEEKS!!!!!!🥵♥️",
    "YOUR EYES!!!!!🫠💗",
    "YOUR HANDS😭♥️",
    "The way you make me feel special ♥️🥺",
    "The way you look at me🫠♥️",
    "The way you care for me😭💗",
    "The way you loveeee meeeee😭💋"
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden font-sans relative">
      <div className="absolute inset-0 bg-gradient-to-b from-pink-950/40 via-black to-black"></div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-400 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 25 + 10}px`,
            }}
          >
            ✨
          </div>
        ))}
      </div>

      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-pink-300 via-rose-400 to-pink-600 text-transparent bg-clip-text mb-6 animate-pulse">
          Happy Birthday My Love 💗
        </h1>

        <p className="text-lg md:text-2xl text-pink-100 max-w-3xl leading-relaxed mb-10">
          The most awaited and most special day of the year for me 💋
        </p>

        <div className="w-full max-w-4xl rounded-3xl overflow-hidden border border-pink-500/40 shadow-2xl shadow-pink-500/20 backdrop-blur-xl bg-white/5">
          <video
            controls
            autoPlay
            className="w-full h-full"
          >
            <source src="/WhatsApp Video 2026-05-15 at 10.52.39 PM.mp4" type="video/mp4" />
          </video>
        </div>

        <p className="mt-6 text-pink-200 italic text-sm md:text-base">
          “Still remember the day when I first saw you at city tour 😭💗”
        </p>
      </section>

      <section className="relative z-10 px-6 py-24 max-w-5xl mx-auto">
        <div className="bg-white/5 border border-pink-500/20 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-md">
          <h2 className="text-4xl font-bold text-center text-pink-300 mb-10">
            A Message For You 💌
          </h2>

          <div className="space-y-6 text-pink-50 leading-8 text-lg">
            <p>
              Happpppiiiesssssssstttttt Birthday toooooooo loveeeeeee offff myyyyy lifeeeeeeeee 💗💗💗💗💗💗💋💋💋💋
            </p>

            <p>
              I loveeeeee youuuu soooo mucccchhhhhhh. I am soooo sooo happy with youuuuu 💗😭
              I literally can’t thank Allah Almighty enough for blessing me with you.
            </p>

            <p>
              You are my day ☀️, my night 🌌, my sunshine, my moonlight, my stars 🌟,
              my universe 🌌, my princess 👸, my queen 👸 and my forever home 💗.
            </p>

            <p>
              Still remember the day you said “Ban bhe gai” in the cutest possible way 😭
              and literally melted me on the spot.
            </p>

            <p>
              Thank God I gathered the courage to text you for ludo 😭 because after that,
              the rest became the most beautiful history of my life 💗.
            </p>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-24 px-6 bg-gradient-to-b from-black to-pink-950/30">
        <h2 className="text-center text-4xl md:text-5xl font-bold text-pink-300 mb-16">
          Reasons I Fall For You Everyday 💗
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white/5 border border-pink-500/20 rounded-2xl p-6 backdrop-blur-md hover:scale-105 transition duration-300 shadow-xl"
            >
              <p className="text-pink-100 text-lg">{reason}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 px-6 py-28 text-center">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-pink-900/40 to-rose-900/20 rounded-3xl border border-pink-500/20 p-10 shadow-2xl backdrop-blur-md">
          <h2 className="text-4xl md:text-6xl font-bold text-pink-300 mb-8">
            Forever & Always 💋
          </h2>

          <p className="text-xl md:text-2xl text-pink-100 leading-relaxed">
            Happy 22nd birthday to my pretty little baby 💗💋
            <br /><br />
            Your 2nd birthday as my partner 🤭💗
            <br /><br />
            I loveeeeeeee youuuuuuuuu sooooo sooo much myyyyy baby girl 💗💋
            <br /><br />
            May Allah always protect our love and keep evil eyes away from us. Ameen 💗
          </p>

          <div className="mt-12 text-5xl animate-bounce">
            💗💋✨🌙
          </div>
        </div>
      </section>

      <footer className="relative z-10 text-center py-10 text-pink-300/70 text-sm border-t border-pink-900/40">
        Made with love 💗
      </footer>
    </div>
  );
}
