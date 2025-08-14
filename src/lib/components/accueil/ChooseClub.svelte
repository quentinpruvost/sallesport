<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	// Assurez-vous d'avoir 12 images ici
const images = [
		'/images/chooseclub/chooseclub (1).jpg',
		'/images/chooseclub/chooseclub (2).jpg',
		'/images/chooseclub/chooseclub (3).jpg',
		'/images/chooseclub/chooseclub (4).jpg',
		'/images/chooseclub/chooseclub (5).jpg',
		'/images/chooseclub/chooseclub (6).jpg',
		'/images/chooseclub/chooseclub (7).jpg',
		'/images/chooseclub/chooseclub (8).jpg',
		'/images/chooseclub/chooseclub (9).jpg',
		'/images/chooseclub/chooseclub (10).jpg',
		'/images/chooseclub/chooseclub (11).jpg',
		'/images/chooseclub/chooseclub (12).jpg'
	];

	let container: HTMLElement;
	let imagesRef: HTMLDivElement[] = [];
	let contentRef: HTMLElement;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		// Crée la timeline principale liée au défilement
		const tl = gsap.timeline({
			scrollTrigger: {
				trigger: container,
				start: 'top top',
				end: '+=3000', // La distance de défilement pour l'animation
				scrub: 1.2,
				pin: true,
			},
		});

		// Cache le contenu textuel au début
		gsap.set(contentRef, { autoAlpha: 0 });

		// Définit la position initiale des images (dispersées et hors champ)
		imagesRef.forEach((img) => {
			gsap.set(img, {
				x: gsap.utils.random(window.innerWidth * -1, window.innerWidth * 1),
				y: gsap.utils.random(window.innerHeight * -1, window.innerHeight * 1),
				scale: 0.8,
			});
		});

		// Anime les images pour qu'elles se regroupent au centre
		tl.to(imagesRef, {
			x: 0, // Position finale X au centre
			y: 0, // Position finale Y au centre
			scale: 1, // Taille finale
			stagger: 0.05, // Léger décalage entre chaque image
		})
		// Fait apparaître le texte et les boutons par-dessus les images regroupées
		.to(contentRef, {
				autoAlpha: 1,
			},
			'-=0.5' // Commence un peu avant la fin de l'animation des images
		);
	});
</script>

<section bind:this={container} class="relative h-screen bg-black text-white">
	<div class="relative h-full w-full overflow-hidden">
		<div class="absolute inset-0 flex items-center justify-center">
			{#each images as src, i}
				<div bind:this={imagesRef[i]} class="absolute h-[30vh] w-[20vw]">
					<img {src} alt="Club view {i + 1}" class="h-full w-full object-cover" />
				</div>
			{/each}
		</div>

		<div
			bind:this={contentRef}
			class="absolute inset-0 flex flex-col items-center justify-center bg-black/60"
		>
			<h2 class="font-anton text-8xl text-yellow-400 md:text-[10rem]">FIVE</h2>
			<p class="font-anton -mt-4 text-3xl italic md:-mt-8 md:text-5xl">VOTRE CLUB</p>
		</div>
	</div>
</section>