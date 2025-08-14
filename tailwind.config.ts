/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{html,js,svelte,ts}',
    // IMPORTANT : Ajoutez cette ligne pour que Tailwind scanne les classes de la librairie Marquee
    './node_modules/@selemondev/svelte-marquee/dist/*.svelte'
  ],
  theme: {
    extend: {
      // On ajoute les keyframes pour les animations du marquee
      keyframes: {
        'marquee-left': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(calc(-100% - var(--gap)))' },
        },
        'marquee-up': {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(calc(-100% - var(--gap)))' },
        },
      },
      // On déclare les animations pour pouvoir les utiliser avec des classes comme `animate-marquee-left`
      animation: {
        'marquee-left': 'marquee-left var(--duration, 40s) linear infinite',
        'marquee-up': 'marquee-up var(--duration, 40s) linear infinite',
      },
    },
  },
  // IMPORTANT : Ajoutez le plugin ici
	plugins: [
		require("tailwindcss-animate"),
	],
};
