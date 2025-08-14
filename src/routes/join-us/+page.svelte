<script lang="ts">
import type { Plan } from '$lib/types';
import { selectionStore, type Club } from '$lib/stores/stores';
	import { goto } from '$app/navigation'; // Importer pour la navigation

	// --- Données pour les clubs avec les images correctes ---
	const clubs: Club[] = [
		{ name: 'CLUB DE PORTO', imgSrc: '/images/join-us/3D-Porto-2-scaled.jpg' },
		{ name: 'CLUB DE LISBONNE', imgSrc: '/images/join-us/lisboa.jpg' },
		{ name: 'CLUB DE FARO', imgSrc: '/images/join-us/celas.a94a6f22.jpg' },
		{ name: 'CLUB DE LEIRIA', imgSrc: '/images/join-us/leiria.35e989b0.jpg' },
		{ name: 'CLUB DE COIMBRA', imgSrc: '/images/join-us/club-lagrimas.08175e36.jpg' }
	];

	// --- Données pour les abonnements Adultes ---
	const adultPlans: Plan[] = [
		{
			title: 'ACCÈS TOTAL',
			subtitle: 'AVEC ENGAGEMENT',
			price: '14,40€',
			period: 'PAR SEMAINE',
			features: [
				'Horaires complets (6h30 - 22h)',
				'Accès à tous les cours de groupe',
				"Accès à toutes les zones d'entraînement"
			],
			tag: 'LE PLUS POPULAIRE'
		},
		{
			title: 'ACCÈS TOTAL',
			subtitle: 'SANS ENGAGEMENT',
			price: '16,40€',
			period: 'PAR SEMAINE',
			features: [
				'Horaires complets (6h30 - 22h)',
				'Accès à tous les cours de groupe',
				"Accès à toutes les zones d'entraînement"
			]
		},
		{
			title: 'ACCÈS PARTIEL',
			subtitle: 'AVEC ENGAGEMENT',
			price: '13,40€',
			period: 'PAR SEMAINE',
			features: [
				'Horaires restreints (6h30 - 16h; 20h30 - 22h)',
				'Carte des cours de groupe restreinte',
				"Accès à toutes les zones d'entraînement"
			]
		}
	];

	// --- Données pour les abonnements Enfants ---
	const kidsPlans: Plan[] = [
		{
			title: 'JUDO ENFANTS',
			subtitle: 'DE 6 À 12 ANS',
			price: '9,50€',
			period: 'PAR SEMAINE',
			features: ['2 cours par semaine', 'Kimono fourni la première année', 'Passage de ceintures inclus']
		},
		{
			title: 'ÉVEIL DANSE',
			subtitle: 'DE 4 À 6 ANS',
			price: '8,00€',
			period: 'PAR SEMAINE',
			features: ['1 cours par semaine', 'Développement de la motricité', "Spectacle de fin d'année"]
		}
	];

	// --- États pour la logique de la page ---
	let activePlanType = 'ADULTES';
	let selectedClubName = clubs[0].name;

	// Variable réactive qui change les abonnements affichés
	$: displayedPlans = activePlanType === 'ADULTES' ? adultPlans : kidsPlans;

	// Fonction pour gérer la sélection et la navigation
	function handleSelectPlan(plan: Plan) {
		const selectedClub = clubs.find((c) => c.name === selectedClubName);
		if (selectedClub) {
			selectionStore.set({
				club: selectedClub,
				plan: plan
			});
			goto('/aderir');
		}
	}
</script>

<div class="bg-black text-white font-sans">
	<section class="flex min-h-[70vh] flex-col items-center justify-center p-6 text-center">
		<h1 class="font-anton text-[15vw] leading-none text-yellow-400 md:text-[12rem]">
			REJOIGNEZ-NOUS
		</h1>
		<p class="font-anton -mt-4 text-3xl italic md:-mt-8 md:text-5xl">
			PLONGEZ DANS LA FAMILLE FIVE
		</p>
	</section>

	<section class="mb-24 px-6">
		<h2 class="mb-6 text-center text-sm font-semibold uppercase tracking-widest">
			CHOISIS TON CLUB
		</h2>
		<div
			class="flex justify-start gap-4 overflow-x-auto pb-4 md:justify-center"
		>
			{#each clubs as club}
				<!-- svelte-ignore a11y_click_events_have_key_events -->
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<div
					class="group w-48 flex-shrink-0 cursor-pointer border-2 transition-all duration-300"
					class:border-yellow-400={selectedClubName === club.name}
					class:border-transparent={selectedClubName !== club.name}
					on:click={() => (selectedClubName = club.name)}
				>
					<div class="overflow-hidden">
						<img
							src={club.imgSrc}
							alt={club.name}
							class="h-32 w-full object-cover transition-transform duration-300 group-hover:scale-110"
						/>
					</div>
					<p
						class="bg-zinc-800 p-3 text-center font-semibold uppercase transition-colors duration-300"
						class:bg-yellow-400={selectedClubName === club.name}
						class:text-black={selectedClubName === club.name}
					>
						{club.name}
					</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="bg-[#1c1c1c] p-6 py-20">
		<div class="mx-auto max-w-7xl">
			<div class="mb-12 flex justify-center">
				<div class="inline-flex rounded-md border border-zinc-700">
					<button
						on:click={() => (activePlanType = 'ADULTES')}
						class="px-8 py-3 font-semibold uppercase transition-colors duration-300"
						class:bg-yellow-400={activePlanType === 'ADULTES'}
						class:text-black={activePlanType === 'ADULTES'}
					>
						Adultes
					</button>
					<button
						on:click={() => (activePlanType = 'KIDS')}
						class="px-8 py-3 font-semibold uppercase transition-colors duration-300"
						class:bg-yellow-400={activePlanType === 'KIDS'}
						class:text-black={activePlanType === 'KIDS'}
					>
						Kids
					</button>
				</div>
			</div>

			<div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
				{#each displayedPlans as plan, i (i)}
					<div
						class="group relative flex flex-col border-2 border-zinc-800 bg-zinc-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-yellow-400"
					>
						{#if plan.tag}
							<div
								class="absolute left-4 top-0 -translate-y-1/2 rotate-[-10deg] bg-yellow-400 px-3 py-1 text-sm font-bold uppercase text-black"
							>
								{plan.tag}
							</div>
						{/if}
						<div class="flex-grow">
							<h3 class="font-anton text-4xl">{plan.title}</h3>
							<p class="text-sm font-semibold text-zinc-400">{plan.subtitle}</p>
							<p class="font-anton my-6 text-6xl text-yellow-400">{plan.price}</p>
							<p class="-mt-6 mb-8 text-sm font-semibold text-zinc-400">{plan.period}</p>
							<!-- svelte-ignore element_invalid_self_closing_tag -->
							<div class="mb-8 h-px bg-zinc-700" />
							<ul class="space-y-3 text-zinc-300">
								{#each plan.features as feature}
									<li>{feature}</li>
								{/each}
							</ul>
						</div>
						<button
							on:click={() => handleSelectPlan(plan)}
							class="mt-12 w-full border-2 border-yellow-400 py-3 font-bold uppercase text-yellow-400 transition-colors duration-300 group-hover:bg-yellow-400 group-hover:text-black"
						>
							Sélectionner
						</button>
					</div>
				{/each}
			</div>
		</div>
	</section>
</div>

<style>
	@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');
	.font-anton {
		font-family: 'Anton', sans-serif;
	}

	/* Style pour la barre de défilement des clubs */
	div::-webkit-scrollbar {
		height: 4px;
	}
	div::-webkit-scrollbar-thumb {
		background: #fde047;
		border-radius: 2px;
	}
	div::-webkit-scrollbar-track {
		background: rgba(255, 255, 255, 0.1);
	}
</style>