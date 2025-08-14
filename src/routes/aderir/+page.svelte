<script lang="ts">
	import { onMount } from 'svelte';
import { selectionStore } from '$lib/stores/stores';
	import { goto } from '$app/navigation';

	// Récupère les données du store avec la syntaxe '$'
	const selection = $selectionStore;

	// Si l'utilisateur arrive ici sans sélection, on le redirige
	onMount(() => {
		if (!selection || !selection.plan || !selection.club) {
			goto('/join-us');
		}
	});

	// Données statiques pour le résumé
	const registrationFee = 35.0;
	const sportFee = 16.0;
	const onlineDiscount = -12.0; // Le "desconto online" est une réduction
</script>

{#if selection.plan && selection.club}
	<div class="bg-black text-white font-sans">
		<section class="flex min-h-[40vh] flex-col items-center justify-center p-6 text-center">
			<h1 class="font-anton text-[15vw] leading-none text-yellow-400 md:text-[12rem]">ADHÉRER</h1>
			<p class="font-anton -mt-4 text-3xl italic md:-mt-8 md:text-5xl">
				PASSO 1 – DONNÉES PERSONNELLES
			</p>
		</section>

		<main class="mx-auto max-w-7xl p-6 lg:p-8">
			<div class="grid grid-cols-1 gap-12 lg:grid-cols-3">
				<div class="lg:col-span-2">
					<h2 class="font-anton mb-8 text-3xl text-zinc-300">INFORMATIONS PERSONNELLES</h2>
					<form class="grid grid-cols-1 gap-6 md:grid-cols-2">
						<div>
							<label for="name" class="text-xs font-bold uppercase text-zinc-400">Nom *</label>
							<input type="text" id="name" class="mt-2 w-full border-b-2 border-zinc-700 bg-transparent p-2 focus:border-yellow-400 focus:outline-none" />
						</div>
						<div>
							<label for="surname" class="text-xs font-bold uppercase text-zinc-400">Prénom *</label>
							<input type="text" id="surname" class="mt-2 w-full border-b-2 border-zinc-700 bg-transparent p-2 focus:border-yellow-400 focus:outline-none" />
						</div>
						<div>
							<label for="email" class="text-xs font-bold uppercase text-zinc-400">E-mail *</label>
							<input type="email" id="email" class="mt-2 w-full border-b-2 border-zinc-700 bg-transparent p-2 focus:border-yellow-400 focus:outline-none" />
						</div>
						<div>
							<label for="contact" class="text-xs font-bold uppercase text-zinc-400">Contact *</label>
							<input type="tel" id="contact" placeholder="+33" class="mt-2 w-full border-b-2 border-zinc-700 bg-transparent p-2 focus:border-yellow-400 focus:outline-none" />
						</div>

						<div class="md:col-span-2 mt-8">
							<h3 class="text-sm font-bold uppercase text-zinc-400">Traitement des données personnelles</h3>
							<div class="mt-4 flex items-center gap-4 text-zinc-400">
								<label><input type="radio" name="consent" class="mr-2 accent-yellow-400" />Oui</label>
								<label><input type="radio" name="consent" class="mr-2 accent-yellow-400" />Non</label>
							</div>
							<p class="mt-2 text-xs text-zinc-500">
								<!-- svelte-ignore a11y_invalid_attribute -->
								En soumettant vos données, vous acceptez que Five utilise vos données personnelles conformément à notre <a href="#" class="underline">Politique de Confidentialité</a>.
							</p>
						</div>

						<div class="md:col-span-2 mt-8 flex justify-end">
							<button class="rounded-md bg-yellow-400 px-8 py-4 font-bold uppercase text-black transition-transform hover:scale-105">
								Procéder au paiement
							</button>
						</div>
					</form>
				</div>

				<div class="lg:col-span-1">
					<h2 class="font-anton mb-8 text-3xl text-zinc-300">RÉSUMÉ DE L'OFFRE</h2>
					<div class="bg-zinc-900 p-6">
						<p class="text-xs font-bold uppercase text-zinc-400">Abonnement choisi</p>
						<div class="mt-4 flex gap-4">
							<img src={selection.club.imgSrc} alt={selection.club.name} class="h-24 w-24 object-cover" />
							<div>
								<p class="font-bold uppercase">{selection.club.name}</p>
								<p class="text-lg font-bold text-yellow-400">{selection.plan.title}</p>
								<p class="text-xs text-zinc-400">{selection.plan.price} {selection.plan.period}, {selection.plan.subtitle}</p>
							</div>
						</div>
						<div class="mt-6 space-y-2 text-zinc-300">
							<p class="font-semibold">– Frais d'inscription</p>
							<p class="font-semibold">– Cotisation sportive annuelle</p>
							<p class="font-semibold text-green-400">Réduction en ligne immédiate</p>
							<p class="text-xs text-zinc-500">
								{onlineDiscount.toFixed(2)}€ sur l'inscription <br/>
								0€ sur le premier mois
							</p>
						</div>
					</div>

					<div class="mt-8 bg-yellow-400 p-6 text-black">
						<h3 class="font-anton text-2xl">Total à payer</h3>
						<div class="mt-4 space-y-2">
							<div class="flex justify-between font-semibold"><p>Premières 2 semaines</p> <p>0,00 €</p></div>
							<div class="flex justify-between font-semibold"><p>Cotisation sportive</p> <p>{sportFee.toFixed(2)} €</p></div>
							<div class="flex justify-between font-semibold"><p>Frais d'inscription</p> <p>{registrationFee.toFixed(2)} €</p></div>
							<div class="flex justify-between text-xl font-bold"><p>TOTAL</p> <p>{(sportFee + registrationFee).toFixed(2)} €</p></div>
						</div>
					</div>

					<div class="mt-8">
						<h3 class="font-anton text-2xl text-zinc-300">Paiements futurs</h3>
						<div class="mt-4 space-y-2 text-zinc-300">
							<div class="flex justify-between"><p>Prochaines 2 semaines</p> <p>0,00 €</p></div>
							<div class="flex justify-between"><p>Semaines suivantes</p> <p>{selection.plan.price}</p></div>
						</div>
					</div>
				</div>
			</div>
		</main>
	</div>
{/if}

<style>
	@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');
	.font-anton {
		font-family: 'Anton', sans-serif;
	}
</style>