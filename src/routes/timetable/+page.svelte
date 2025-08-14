<script lang="ts">
	// --- Types pour nos données ---
	type Day = 'LUNDI' | 'MARDI' | 'MERCREDI' | 'JEUDI' | 'VENDREDI' | 'SAMEDI' | 'DIMANCHE';

	type ScheduleItem = {
		class: string;
		schedule: string;
		duration: string;
		studio: string;
		instructor: string;
		icon: string;
		iconBgColor: string; // Nouvelle propriété pour la couleur de fond de l'icône
	};

	type Club = {
		name: string;
		location: string;
		imgSrc: string;
	};

	// --- Données ---
	const clubs: Club[] = [
		{ name: 'CLUB', location: 'COIMBRA CELAS', imgSrc: '/images/join-us/3D-Porto-2-scaled.jpg' },
		{ name: 'CLUB', location: 'COIMBRA LAGRIMAS', imgSrc: '/images/join-us/lisboa.jpg' },
		{ name: 'CLUB', location: 'LEIRIA', imgSrc: '/images/join-us/celas.a94a6f22.jpg' },
		{ name: 'CLUB', location: 'LISBON 5 DE OUTUBRO', imgSrc: '/images/join-us/leiria.35e989b0.jpg' },
		{ name: 'CLUB', location: 'PORTO BOAVISTA', imgSrc: '/images/join-us/club-lagrimas.08175e36.jpg' }
	];

	const days: Day[] = ['LUNDI', 'MARDI', 'MERCREDI', 'JEUDI', 'VENDREDI', 'SAMEDI', 'DIMANCHE'];

	// Planning complet pour chaque jour avec les nouvelles couleurs d'icônes
	const timetable: Record<Day, ScheduleItem[]> = {
		LUNDI: [
			{ class: 'CROSSFIVE', schedule: '09:00 - 09:50', duration: '50 MIN', studio: 'ESTÚDIO POWER', instructor: 'PEDRO NEVES', icon: '🏋️', iconBgColor: 'bg-black' },
			{ class: 'YOGA', schedule: '10:00 - 10:50', duration: '50 MIN', studio: 'ESTÚDIO FLOW', instructor: 'CAROLINA PINTO', icon: '🧘', iconBgColor: 'bg-pink-400' }
		],
		MARDI: [
			{ class: 'HYBRIDFIVE', schedule: '07:15 - 08:00', duration: '45 MIN', studio: 'ESTÚDIO POWER', instructor: 'PEDRO NEVES', icon: '🅿️', iconBgColor: 'bg-yellow-400 text-black' },
			{ class: 'PILATES', schedule: '08:30 - 09:15', duration: '45 MIN', studio: 'ESTÚDIO FLOW', instructor: 'CAROLINA PINTO', icon: '🤸', iconBgColor: 'bg-gray-400' },
			{ class: 'MOBILIDADE', schedule: '09:30 - 10:00', duration: '30 MIN', studio: 'ESTÚDIO FLOW', instructor: 'DIOGO REIS', icon: '🧘‍♀️', iconBgColor: 'bg-pink-400' },
			{ class: 'FLYOGA', schedule: '10:00 - 10:50', duration: '50 MIN', studio: 'ESTÚDIO FLOW', instructor: 'CAROLINA PINTO', icon: '🕊️', iconBgColor: 'bg-blue-300' },
			{ class: 'RPM', schedule: '12:30 - 13:15', duration: '45 MIN', studio: 'ESTÚDIO RIDE', instructor: 'DAVID OLIM NUNES', icon: '🚴', iconBgColor: 'bg-blue-500' },
            { class: 'CROSSFIVE', schedule: '12:30 - 13:20', duration: '50 MIN', studio: 'ESTÚDIO POWER', instructor: 'PEDRO NEVES', icon: '🏋️', iconBgColor: 'bg-black' }
		],
		MERCREDI: [],
		JEUDI: [
			{ class: 'SPINNING', schedule: '18:00 - 18:45', duration: '45 MIN', studio: 'ESTÚDIO RIDE', instructor: 'PEDRO MATOS', icon: '🚴‍♀️', iconBgColor: 'bg-blue-800' }
		],
		VENDREDI: [],
		SAMEDI: [],
		DIMANCHE: []
	};

	// --- Logique de la page ---
	let selectedClubIndex = 0;
	let selectedDay: Day = 'MARDI';
</script>

<div class="bg-black text-white font-sans">
	<section class="flex min-h-[70vh] flex-col items-center justify-center p-6 text-center">
		<h1 class="font-anton text-[15vw] leading-none text-yellow-400 md:text-[12rem]">TIMETABLE</h1>
		<p class="font-anton -mt-4 text-3xl italic md:-mt-8 md:text-5xl">
			IT'S TIME FOR SOME ACTION
		</p>
	</section>

	<section class="bg-[#1c1c1c] p-6 py-16">
		<div class="mx-auto max-w-7xl">
			<div class="flex justify-center gap-4 overflow-x-auto pb-8">
				{#each clubs as club, i}
					<div
						class="group w-48 flex-shrink-0 cursor-pointer border-2 transition-all duration-300"
						class:border-yellow-400={selectedClubIndex === i}
						class:border-transparent={selectedClubIndex !== i}
						on:click={() => (selectedClubIndex = i)}
					>
						<div class="overflow-hidden">
							<img
								src={club.imgSrc}
								alt={club.name}
								class="h-32 w-full object-cover transition-transform duration-300 group-hover:scale-110"
							/>
						</div>
						<div
							class="bg-zinc-800 p-3 text-center font-semibold uppercase transition-colors duration-300"
							class:bg-yellow-400={selectedClubIndex === i}
							class:text-black={selectedClubIndex === i}
						>
							<p class="text-sm">{club.name}</p>
							<p class="text-xs text-zinc-400 group-hover:text-black">{club.location}</p>
						</div>
					</div>
				{/each}
			</div>

			<div class="my-12 flex flex-wrap justify-center gap-2 border-b-2 border-zinc-800 pb-4">
				{#each days as day}
					<button
						on:click={() => (selectedDay = day)}
						class="relative px-4 py-2 font-semibold uppercase transition-colors duration-300"
						class:text-yellow-400={selectedDay === day}
					>
						{day}
						{#if selectedDay === day}
							<div class="absolute -bottom-1 left-0 h-1 w-full bg-yellow-400" />
						{/if}
					</button>
				{/each}
			</div>

			<div class="rounded-lg bg-amber-100 p-4 text-black md:p-8">
				<div class="grid grid-cols-5 gap-4 text-left text-xs font-bold uppercase text-zinc-500">
					<div class="col-span-2 p-4 md:col-span-1">Cours</div>
					<div class="hidden p-4 md:block">Horaire</div>
					<div class="hidden p-4 md:block">Durée</div>
					<div class="p-4">Studio</div>
					<div class="p-4">Instructeur</div>
				</div>

				{#if timetable[selectedDay].length > 0}
					{#each timetable[selectedDay] as item}
						<div class="grid grid-cols-5 items-center gap-4 border-t-2 border-amber-200 py-4 text-left font-semibold">
							<div class="col-span-2 flex items-center gap-4 p-4 md:col-span-1">
								<span class="flex h-10 w-10 items-center justify-center rounded-full text-xl {item.iconBgColor}">{item.icon}</span>
								{item.class}
							</div>
							<div class="hidden p-4 text-zinc-600 md:block">{item.schedule}</div>
							<div class="hidden p-4 text-zinc-600 md:block">{item.duration}</div>
							<div class="p-4 text-zinc-600">{item.studio}</div>
							<div class="p-4 text-zinc-600">{item.instructor}</div>
						</div>
					{/each}
				{:else}
					<div class="border-t-2 border-amber-200 p-8 text-center text-zinc-500">
						Aucun cours prévu pour ce jour.
					</div>
				{/if}
			</div>
		</div>
	</section>
</div>

<style>
	@import url('https://fonts.googleapis.com/css2?family=Anton&display.swap');
	.font-anton {
		font-family: 'Anton', sans-serif;
	}
</style>