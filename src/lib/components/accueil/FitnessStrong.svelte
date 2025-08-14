<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	let container: HTMLElement;
	let textOverlay: HTMLElement; // Nouveau conteneur pour le texte
	let fitnessContainer: HTMLElement;
	let strongContainer: HTMLElement;
	let goText: HTMLElement;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		const tl = gsap.timeline({
			scrollTrigger: {
				trigger: container,
				start: 'top top',
				end: '+=3000',
				scrub: 1,
				pin: true
			}
		});

		// --- ANIMATIONS ---
		gsap.set(goText, { autoAlpha: 1 });
		// L'élément vidéo est déjà à l'arrière-plan et visible

		// Étape 1: Effet d'écrasement
		tl.to(fitnessContainer, { height: '0%' }).to(strongContainer, { height: '100%' }, '<');

		// Étape 2: Le texte "GO" disparaît
		tl.to(goText, { autoAlpha: 0 }, '<0.1');

		// 👇 NOUVELLE ÉTAPE : ZOOM DU CONTENEUR DE TEXTE ET FADE OUT 👇
		tl.to(textOverlay, {
			scale: 15, // Le zoom s'applique uniquement au conteneur de texte
			autoAlpha: 0, // Le texte devient transparent
			ease: 'power1.in'
		});
	});
</script>

<section bind:this={container} class="relative h-screen overflow-hidden text-black">
	<video
		src="/videos/videoszoom.mp4"
		autoplay
		loop
		muted
		playsinline
		class="absolute inset-0 h-full w-full object-cover z-0"
	/>

	<div bind:this={textOverlay} class="absolute inset-0 z-10">
		<div class="flex h-full w-full flex-col">
			<div
				bind:this={fitnessContainer}
				class="flex h-full w-full items-center justify-center overflow-hidden bg-yellow-400"
			>
				<h1 class="fitness-text">FITNESS</h1>
			</div>
			<div
				bind:this={strongContainer}
				class="flex h-0 w-full items-center justify-center overflow-hidden bg-yellow-400"
			>
				<h1 class="strong-text">STRONG</h1>
			</div>
		</div>

		<div class="absolute inset-0 flex items-center justify-center">
			<p
				bind:this={goText}
				class="overlay-text"
				style="-webkit-text-stroke: 2px black; transform: rotate(-15deg);"
			>
				GO
			</p>
		</div>
	</div>
</section>

<style>
	.fitness-text {
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;
		font-weight: 300;
		font-size: 30.5vw;
		line-height: 0.8;
		text-align: center;
	}

	.strong-text {
		font-family: 'Anton', sans-serif;
		font-weight: 900;
		font-size: 37vw;
		line-height: 1;
		text-align: center;
	}

	.overlay-text {
		font-family: 'Anton', sans-serif;
		font-size: 10vw;
		font-weight: 900;
		font-style: italic;
		color: white;
		position: absolute;
	}
</style>