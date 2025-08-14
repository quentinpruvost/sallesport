<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import ServiceSection from '$lib/components/fitness-hub/ServiceSection.svelte';

	// Les données des services ne changent pas
	const services = [
		{
			title: 'FIVE COACH™',
			bgColor: 'bg-[#fde047]',
			description:
				"QUEL QUE SOIT L'OBJECTIF, AMÉLIORER VOS PERFORMANCES, VOUS SENTIR AU MIEUX, RÉCUPÉRER D'UNE BLESSURE OU AMÉLIORER VOTRE QUALITÉ DE VIE, C'EST TOUJOURS PLUS FACILE AVEC LE BON SOUTIEN. NOTRE ÉQUIPE MULTIDISCIPLINAIRE EST LÀ POUR VOUS AIDER À ATTEINDRE VOS OBJECTIFS AVEC UN PLAN PERSONNALISÉ, SÉCURISÉ ET MOTIVANT.",
			items: [
				{ number: 1, title: "DÉFINITION D'OBJECTIFS", description: 'Programmes personnalisés et suivi.' },
				{ number: 2, title: "GESTION DE L'ENTRAÎNEMENT", description: "Suivi des progrès et adaptation de l'entraînement." },
				{ number: 3, title: 'PLANIFICATION', description: 'Programmes sur mesure pour les besoins individuels.' }
			]
		},
		{
			title: 'FIVE PHYSIO™',
			bgColor: 'bg-[#fde047]',
			description:
				"CE SERVICE AMÉLIORE ET RENFORCE NOTRE OFFRE GLOBALE, ASSURANT UN PLUS GRAND BIEN-ÊTRE DANS VOTRE VIE QUOTIDIENNE. NOTRE ÉQUIPE DE PHYSIOTHÉRAPEUTES FOURNIT DES SOINS DE HAUTE QUALITÉ AXÉS SUR LA PRÉVENTION ET LE TRAITEMENT DES BLESSURES, LA CORRECTION POSTURALE ET LE SOULAGEMENT DE LA DOULEUR.",
			items: [
				{ number: 1, title: 'TRAITEMENT DES BLESSURES', description: 'Techniques de rééducation pour la récupération.' },
				{ number: 2, title: 'CORRECTION POSTURALE', description: 'Techniques pour améliorer la posture.' },
				{ number: 3, title: 'RÉDUCTION DE LA DOULEUR', description: 'Traitement personnalisé pour la réduction de la douleur.' }
			]
		},
		{
			title: 'FIVE NUTRI™',
			bgColor: 'bg-[#dcfce7]',
			description:
				"NOUS CROYONS QUE L'ÉDUCATION NUTRITIONNELLE EST ESSENTIELLE AU SUCCÈS À LONG TERME. NOTRE ÉQUIPE DE NUTRITIONNISTES EST LÀ POUR VOUS ACCOMPAGNER DANS VOTRE PARCOURS AVEC UN PLAN ALIMENTAIRE PERSONNALISÉ ADAPTÉ À VOS BESOINS, PRÉFÉRENCES, ENTRAÎNEMENT ET STYLE DE VIE.",
			items: [
				{ number: 1, title: 'SCAN CORPOREL', description: 'Analyse personnalisée avec une technologie de pointe.' },
				{ number: 2, title: 'PLAN NUTRITIONNEL', description: 'Plans alimentaires sur mesure.' },
				{ number: 3, title: 'JOURNAL ALIMENTAIRE', description: 'Analyse du journal alimentaire et du mode de vie.' }
			]
		},
		{
			title: 'FIVE PILATES™',
			bgColor: 'bg-[#f3e8ff]',
			description:
				"NOTRE OBJECTIF EST D'AMÉLIORER LA CONSCIENCE DE VOTRE CORPS ET DE VOS SENS EN CRÉANT UN PLAN PERSONNALISÉ AVEC LE BON NIVEAU DE DÉFI, SOIGNEUSEMENT ADAPTÉ À VOS BESOINS ET OBJECTIFS, ET MIS EN ŒUVRE DE MANIÈRE SÛRE, SAINE ET EFFICACE.",
			items: [
				{ number: 1, title: 'RENFORCEMENT DU CENTRE', description: 'Renforcez vos muscles abdominaux.' },
				{ number: 2, title: 'CONDITION PHYSIQUE', description: 'Pilates adapté à votre condition physique.' },
				{ number: 3, title: 'SOUPLESSE', description: 'Améliorez votre souplesse et votre posture.' }
			]
		}
	];

	let sections: HTMLElement[] = [];
	let container: HTMLElement;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		// Applique les animations uniquement sur les écrans larges (desktop)
		ScrollTrigger.matchMedia({
			'(min-width: 768px)': function () {
				// Logique pour l'effet 3D
				gsap.set(sections, {
					zIndex: (i) => sections.length - i,
					transformOrigin: 'center bottom'
				});
				gsap.set(sections.slice(1), { autoAlpha: 0 });

				const tl = gsap.timeline({
					scrollTrigger: {
						trigger: container,
						start: 'top top',
						end: '+=3000',
						pin: true,
						scrub: 1.5,
						invalidateOnRefresh: true
					}
				});

				sections.forEach((section, i) => {
					if (i < sections.length - 1) {
						const nextSection = sections[i + 1];
						tl.to(section, {
							rotationX: 90,
							autoAlpha: 0,
							duration: 1
						})
							.fromTo(
								nextSection,
								{ rotationX: -90, autoAlpha: 0 },
								{
									rotationX: 0,
									autoAlpha: 1,
									duration: 1
								},
								'<'
							)
							.to({}, { duration: 0.5 });
					}
				});
			}
		});
	});
</script>

<div class="bg-black text-black">
	<section class="relative h-screen bg-black flex items-center justify-center overflow-hidden">
		<div class="absolute top-0 left-0 w-full bg-yellow-400 text-black py-2 z-20 overflow-hidden whitespace-nowrap">
			<div class="marquee-content flex">
				{#each Array(10) as _}
					<span class="font-semibold uppercase px-4">— ONLINE CAMPAIGN — 1ST MONTH FREE</span>
				{/each}
			</div>
		</div>
		<video
			src="videos/fitnesshub.mp4"
			autoplay loop muted playsinline
			class="absolute top-0 left-0 w-full h-full object-cover opacity-40"
		></video>
		<div class="text-center z-10 px-4">
			<h1 class="text-6xl md:text-[150px] lg:text-[200px] font-black text-yellow-400 uppercase tracking-tighter leading-none">
				Fitness Hub
			</h1>
			<p class="text-xl md:text-3xl text-white italic" style="font-family: 'Times New Roman', Times, serif;">
				All About Fitness
			</p>
		</div>
	</section>

	<div bind:this={container} class="hidden md:block relative h-screen w-full" style="perspective: 1000px;">
		{#each services as service, i}
			<div bind:this={sections[i]} class="absolute top-0 left-0 h-full w-full">
				<ServiceSection {...service} />
			</div>
		{/each}
	</div>

	<div class="block md:hidden">
		{#each services as service}
			<ServiceSection {...service} />
		{/each}
	</div>
</div>

<style>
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