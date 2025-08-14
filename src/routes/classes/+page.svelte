<script lang="ts">
	import ClassCard from '$lib/components/classes/ClassCard.svelte';
	import ClassDetails from '$lib/components/classes/ClassDetails.svelte'; // Importer le composant du panneau

	// --- Définition des types ---
	type ClassCategory = 'ALL' | 'MOVES' | 'AQUA' | 'FLOW' | 'POWER' | 'KIDS' | 'RIDE';

	type ClassItem = {
		name: string;
		category: ClassCategory;
		imgSrc: string;
		videoSrc: string;
	};

	// --- Données de tous les cours avec vos images et vidéos ---
	const all_classes: ClassItem[] = [
		{ name: 'BODY BALANCE', category: 'FLOW', imgSrc: '/images/classes/classes (1).jpg', videoSrc: '/videos/classes/classesvideo (1).mp4' },
		{ name: 'BODY COMBAT', category: 'MOVES', imgSrc: '/images/classes/classes (2).jpg', videoSrc: '/videos/classes/classesvideo (2).mp4' },
		{ name: 'BODY PUMP', category: 'POWER', imgSrc: '/images/classes/classes (3).jpg', videoSrc: '/videos/classes/classesvideo (3).mp4' },
		{ name: 'BODY STEP', category: 'POWER', imgSrc: '/images/classes/classes (4).jpg', videoSrc: '/videos/classes/classesvideo (4).mp4' },
		{ name: 'ABDOMINAL', category: 'MOVES', imgSrc: '/images/classes/classes (5).jpg', videoSrc: '/videos/classes/classesvideo (5).mp4' },
		{ name: 'AQUA AEROBICS', category: 'AQUA', imgSrc: '/images/classes/classes (6).jpg', videoSrc: '/videos/classes/classesvideo (6).mp4' },
		{ name: 'BABY SWIMMING', category: 'AQUA', imgSrc: '/images/classes/classes (7).jpg', videoSrc: '/videos/classes/classesvideo (7).mp4' },
		{ name: 'BODY ATTACK', category: 'MOVES', imgSrc: '/images/classes/classes (8).jpg', videoSrc: '/videos/classes/classesvideo (8).mp4' },
		{ name: 'SPINNING', category: 'RIDE', imgSrc: '/images/classes/classes (9).jpg', videoSrc: '/videos/classes/classesvideo (9).mp4' },
		{ name: 'STRETCHING', category: 'FLOW', imgSrc: '/images/classes/classes (10).jpg', videoSrc: '/videos/classes/classesvideo (10).mp4' },
		{ name: 'TRX', category: 'POWER', imgSrc: '/images/classes/classes (11).jpg', videoSrc: '/videos/classes/classesvideo (11).mp4' },
		{ name: 'YOGA', category: 'FLOW', imgSrc: '/images/classes/classes (12).jpg', videoSrc: '/videos/classes/classesvideo (12).mp4' }
	];

	// --- Données des filtres ---
	const filters: ClassCategory[] = ['ALL', 'MOVES', 'AQUA', 'FLOW', 'POWER', 'KIDS', 'RIDE'];

	// --- Logique de la page ---
	let activeFilter: ClassCategory = 'ALL';
	let selectedClass: ClassItem | null = null;

	// Déclaration réactive pour mettre à jour les cours filtrés
	$: filtered_classes =
		activeFilter === 'ALL'
			? all_classes
			: all_classes.filter((c) => c.category === activeFilter);
</script>

<div class="bg-black text-white font-sans">
	<section class="relative flex min-h-[70vh] flex-col items-center justify-center p-6 text-center overflow-hidden">
		<div class="absolute top-0 left-0 w-full bg-zinc-800 text-yellow-400 py-2 z-20 whitespace-nowrap">
			<div class="marquee-content flex">
				{#each Array(10) as _}
					<span class="font-semibold uppercase px-4">BOOK YOUR VISIT NOW!</span>
				{/each}
			</div>
		</div>
		<h1 class="font-anton text-[15vw] leading-none text-yellow-400 md:text-[12rem]">CLASSES</h1>
		<p class="font-anton -mt-4 text-3xl italic md:-mt-8 md:text-5xl">
			LET'S START MOVING!
		</p>
	</section>

	<section class="p-6 py-16">
		<div class="mx-auto max-w-7xl">
			<div class="mb-12 flex flex-wrap justify-center gap-2">
				{#each filters as filter}
					<button
						on:click={() => (activeFilter = filter)}
						class="rounded-full px-6 py-2 font-semibold uppercase transition-colors duration-300"
						class:bg-yellow-400={activeFilter === filter}
						class:text-black={activeFilter === filter}
						class:bg-zinc-800={activeFilter !== filter}
					>
						{filter}
					</button>
				{/each}
			</div>

			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
				{#each filtered_classes as item (item.name)}
					<div on:click={() => (selectedClass = item)}>
						<ClassCard {item} />
					</div>
				{/each}
			</div>
		</div>
	</section>

	{#if selectedClass}
		<ClassDetails {selectedClass} on:click={() => (selectedClass = null)} />
	{/if}
</div>

<style>
	@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');
	.font-anton {
		font-family: 'Anton', sans-serif;
	}

	@keyframes marquee {
		from {
			transform: translateX(0);
		}
		to {
			transform: translateX(-50%);
		}
	}

	.marquee-content {
		animation: marquee 30s linear infinite;
	}
</style>