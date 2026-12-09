import { ShieldCheck, Zap, Eye, FlaskConical, Sparkles, Camera } from 'lucide-react';

const features = [
  {
    Icon: Camera,
    title: 'Snap any dish',
    body: 'Upload a photo of your meal and let Dish Decoder figure out what is on the plate.',
  },
  {
    Icon: Zap,
    title: 'Instant nutrition',
    body: 'Get estimated calories, protein, carbs, fat and fibre in beautifully simple cards.',
  },
  {
    Icon: Eye,
    title: 'Recipes included',
    body: 'Every analysis comes with a simple home-cook recipe and an estimated prep time.',
  },
  {
    Icon: ShieldCheck,
    title: 'Smart shopping list',
    body: 'Tick the ingredients you already have and we will list only what you still need.',
  },
];

export default function HomePage({ onAnalyze }: { onAnalyze: () => void }) {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1600')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/40" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-green-800">
              <Sparkles className="w-3.5 h-3.5" /> AI-powered food intelligence
            </span>
            <h1 className="mt-5 text-4xl sm:text-6xl font-extrabold tracking-tight text-neutral-900 leading-[1.1]">
              Decode every dish,<br />
              <span className="text-green-600">one photo</span> at a time.
            </h1>
            <p className="mt-5 text-lg text-neutral-600 leading-relaxed">
              Upload a photo of your food. Dish Decoder identifies the dish, estimates its nutrition,
              and gives you the recipe and shopping list to cook it yourself.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={onAnalyze}
                className="inline-flex items-center gap-2 rounded-full bg-green-600 px-8 py-4 font-semibold text-white shadow-lg shadow-green-600/25 hover:bg-green-700 hover:shadow-green-700/30 active:scale-[0.98] transition-all"
              >
                <Camera className="w-5 h-5" /> Analyze a dish
              </button>
            </div>
            <p className="mt-4 text-xs text-neutral-400">
              Nutrition values are estimates, not laboratory measurements.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 text-center">How it works</h2>
        <p className="text-neutral-500 text-center mt-2">From photo to plate in three simple steps.</p>
        <div className="mt-10 grid sm:grid-cols-3 gap-5">
          {[
            { n: '1', title: 'Upload a photo', body: 'Choose a JPG, PNG or WEBP photo of your dish.' },
            { n: '2', title: 'AI analyzes it', body: 'The dish is identified along with its visible ingredients.' },
            { n: '3', title: 'Cook it yourself', body: 'Get nutrition, a recipe, and a ready-made shopping list.' },
          ].map((s) => (
            <div key={s.n} className="bg-white rounded-3xl p-6 ring-1 ring-neutral-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
              <div className="w-10 h-10 rounded-full bg-green-600 text-white font-bold flex items-center justify-center">
                {s.n}
              </div>
              <h3 className="mt-4 font-bold text-neutral-900">{s.title}</h3>
              <p className="mt-1 text-sm text-neutral-500 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(({ Icon, title, body }) => (
            <div key={title} className="bg-white rounded-3xl p-6 ring-1 ring-neutral-200 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                <Icon className="w-5 h-5 text-green-700" />
              </div>
              <h3 className="mt-4 font-bold text-neutral-900">{title}</h3>
              <p className="mt-1 text-sm text-neutral-500 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-green-700 rounded-3xl px-8 py-12 text-center">
          <FlaskConical className="w-8 h-8 text-green-200 mx-auto" />
          <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-white">Ready to decode your dinner?</h2>
          <p className="mt-2 text-green-100">Upload a photo and get nutrition, recipe and shopping list in seconds.</p>
          <button
            onClick={onAnalyze}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-semibold text-green-800 hover:bg-green-50 active:scale-[0.98] transition-all"
          >
            Start analyzing
          </button>
        </div>
      </section>
    </div>
  );
}
