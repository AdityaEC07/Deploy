@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Outfit", sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  @apply antialiased text-slate-900 bg-white transition-colors duration-300;
}

.dark body {
  @apply text-slate-100 bg-slate-950;
}

.glass {
  @apply bg-white/70 backdrop-blur-xl border border-white/20 transition-colors duration-300;
}

.dark .glass {
  @apply bg-slate-900/70 border-white/10;
}

.glass-dark {
  @apply bg-slate-900/70 backdrop-blur-xl border border-white/10;
}

.text-gradient {
  @apply bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-500;
}

.bento-card {
  @apply relative overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1;
}

.dark .bento-card {
  @apply bg-slate-900 border-white/5;
}

/* Custom grid background */
.bg-grid {
  background-image: radial-gradient(circle at 1px 1px, #e2e8f0 1px, transparent 0);
  background-size: 40px 40px;
}

.dark .bg-grid {
  background-image: radial-gradient(circle at 1px 1px, #1e293b 1px, transparent 0);
}
