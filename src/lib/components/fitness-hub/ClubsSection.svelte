<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { fade } from 'svelte/transition';

	// Les nouvelles "props" : les initiales et une liste d'images
	export let initials: string;
	export let images: string[];

	let currentImageIndex = 0;
	let interval: ReturnType<typeof setInterval>;

	// Fait défiler les images toutes les 2.5 secondes
	onMount(() => {
		interval = setInterval(() => {
			currentImageIndex = (currentImageIndex + 1) % images.length;
		}, 2500);
	});

	// Nettoie l'intervalle quand le composant est détruit pour éviter les fuites de mémoire
	onDestroy(() => {
		clearInterval(interval);
	});
</script>

<div class="relative aspect-square w-full cursor-pointer overflow-hidden rounded-full bg-black">
	{#each [images[currentImageIndex]] as image (image)}
		<img
			src={image}
			alt="Club {initials}"
			class="absolute inset-0 h-full w-full object-cover"
			in:fade={{ duration: 600 }}
			out:fade={{ duration: 600 }}
		/>
	{/each}

	<div class="absolute inset-0 flex items-center justify-center bg-black/30">
		<span
			class="font-black text-white/80"
			style="font-size: clamp(3rem, 15vw, 8rem); -webkit-text-stroke: 2px black;"
		>{initials}</span>
	</div>
</div>