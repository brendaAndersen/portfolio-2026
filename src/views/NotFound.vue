<template>
  <main class="min-h-screen bg-bg-darker pt-28 text-white flex items-center justify-center">
    <section class="mx-auto w-full max-w-2xl px-4 pb-20 sm:px-6 lg:px-8 text-center animate-fade-in">
      <p class="font-mono text-purple-light/50 mb-4 text-sm">ERROR_404 // PÁGINA NÃO ENCONTRADA</p>
      <h1 class="text-5xl font-bold font-orbitron mb-4 bg-linear-to-r from-white via-purple-light to-pink bg-clip-text text-transparent">404</h1>
      <p class="text-slate-400 mb-8">A página que você procura não existe.</p>
      
      <RouterLink
        to="/"
        class="inline-flex items-center gap-2 rounded-lg border border-purple-light/40 bg-purple/20 px-6 py-3 text-sm font-semibold text-purple-light font-mono transition-all duration-300 hover:border-purple-light hover:text-white hover:shadow-[0_0_20px_rgba(125,72,201,0.3)]"
      >
        ← Voltar ao início
      </RouterLink>
    </section>
  </main>
</template>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.6s ease-out;
}
</style>