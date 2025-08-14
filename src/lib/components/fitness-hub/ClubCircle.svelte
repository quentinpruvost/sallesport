<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { fade } from 'svelte/transition';

	export let initials: string;
	export let images: string[];

	let currentImageIndex = 0;
	let interval: ReturnType<typeof setInterval> | undefined = undefined;
	let isHovering = false;

	function startSlideshow() {
		if (interval) clearInterval(interval); // Sécurité
		interval = setInterval(() => {
			currentImageIndex = (currentImageIndex + 1) % images.length;
		}, 1500);
	}

	function stopSlideshow() {
		if (interval) clearInterval(interval);
		currentImageIndex = 0;
	}

	onDestroy(() => {
		if (interval) clearInterval(interval);
	});
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="relative aspect-square w-full cursor-pointer overflow-hidden rounded-full bg-black transition-all duration-300 ease-in-out"
	class:scale-105={isHovering}
	class:ring-4={isHovering}
	class:ring-white={isHovering}
	on:mouseenter={() => {
		isHovering = true;
		startSlideshow();
	}}
	on:mouseleave={() => {
		isHovering = false;
		stopSlideshow();
	}}
>
	{#key currentImageIndex}
		<img
			src={images[currentImageIndex]}
			alt="Club {initials}"
			class="absolute inset-0 h-full w-full object-cover"
			in:fade={{ duration: 400 }}
		/>
	{/key}

	<div class="absolute inset-0 flex items-center justify-center bg-black/30">
		<span
			class="font-black text-white/80 transition-opacity duration-100"
			class:opacity-50={isHovering}
			style="font-size: clamp(3rem, 15vw, 8rem); -webkit-text-stroke: 2px black;"
		>{initials}</span>
	</div>
</div>