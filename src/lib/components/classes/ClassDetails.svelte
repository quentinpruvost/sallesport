<script lang="ts">
	import { fly } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { X, Clock, BarChart3 } from 'lucide-svelte';

	// Type pour un cours
	type ClassItem = {
		name: string;
		category: string;
		imgSrc: string;
		videoSrc: string;
		// Vous pouvez ajouter ces propriétés à vos données de cours
		duration?: number;
		intensity?: number;
		description?: string;
	};

	export let selectedClass: ClassItem;
</script>

<div
	class="fixed inset-0 z-40 bg-black/50"
	transition:fly={{ duration: 300 }}
	on:click
/>

<div
	class="fixed right-0 top-0 z-50 h-full w-full overflow-y-auto bg-yellow-400 text-black md:w-2/3 lg:w-1/2"
	transition:fly={{ x: '100%', duration: 500, easing: quintOut }}
>
	<div class="relative min-h-full w-full p-8 md:p-12">
		<button on:click class="absolute left-8 top-8 z-10 rounded-full bg-black p-2 text-white transition-transform hover:scale-110">
			<X size={24} />
		</button>

		<div class="flex h-full flex-col pt-16">
			<h2 class="font-anton text-6xl uppercase leading-none md:text-8xl lg:text-9xl">
				{selectedClass.name}
			</h2>

			<div class="my-12 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
				<div class="flex justify-center gap-8 text-center">
					<div class="flex flex-col items-center gap-2">
						<Clock size={40} />
						<p class="font-bold">{selectedClass.duration || 45}</p>
						<p class="text-xs font-semibold uppercase">Minutes</p>
					</div>
					<div class="flex flex-col items-center gap-2">
						<BarChart3 size={40} />
						<p class="font-bold">{selectedClass.intensity || 3}</p>
						<p class="text-xs font-semibold uppercase">Intensity</p>
					</div>
				</div>

				<video
					src={selectedClass.videoSrc}
					autoplay
					loop
					muted
					playsinline
					class="w-full max-w-md mx-auto"
				/>
			</div>

			<p class="max-w-xl text-sm font-semibold">
				{selectedClass.description ||
					'Description par défaut du cours. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'}
			</p>
		</div>
	</div>
</div>