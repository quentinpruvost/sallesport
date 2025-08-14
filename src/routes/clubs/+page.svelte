<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	let container: HTMLElement;
	let textMain: HTMLElement;
	let textChaque: HTMLElement;
	let textClub: HTMLElement;
	let textPhrase: HTMLElement;
	let textVôtre: HTMLElement;
	let bgVideo: HTMLVideoElement;
	let clubsSection: HTMLElement;
	let clubItems: HTMLElement[] = [];

	// Données des clubs pour la section de défilement
	const clubs = [
		{
			name: 'CELAS',
			location: 'CLUB FITNESS COIMBRA',
			imgSrc: '/images/join-us/celas.a94a6f22.jpg',
			link: '#',
			buttonText: 'EXPLORER LE CLUB'
		},
		{
			name: 'LAGRIMAS',
			location: 'CLUB SANTÉ COIMBRA',
			imgSrc: '/images/join-us/club-lagrimas.08175e36.jpg',
			link: '#',
			buttonText: 'EXPLORER LE CLUB'
		},
		{
			name: 'LEIRIA',
			location: 'CLUB SANTÉ',
			imgSrc: '/images/join-us/leiria.35e989b0.jpg',
			link: '#',
			buttonText: 'EXPLORER LE CLUB'
		},
		{
			name: 'LISBOA',
			location: 'CLUB SANTÉ',
			imgSrc: '/images/join-us/lisboa.jpg',
			link: '#',
			buttonText: 'EXPLORER LE CLUB'
		},
		{
			name: 'PORTO',
			location: 'CLUB SANTÉ',
			imgSrc: '/images/join-us/3D-Porto-2-scaled.jpg',
			link: '#',
			buttonText: 'EN SAVOIR PLUS'
		}
	];

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		// Animation pour la section "CHAQUE CLUB"
		gsap.set(textChaque.children, { yPercent: 100, opacity: 0 });
		gsap.set(textClub.children, { yPercent: 100, opacity: 0 });
		gsap.set(textPhrase, { autoAlpha: 0, x: 200 });
		gsap.set(textVôtre, { autoAlpha: 0, scale: 0.5 });

		const tl = gsap.timeline({
			scrollTrigger: {
				trigger: container,
				start: 'top top',
				end: '+=2000',
				scrub: 1.2,
				pin: true
			}
		});

		tl.to(bgVideo, { autoAlpha: 1, duration: 0.1 }, 0)
			.to(textMain.children, { autoAlpha: 1 }, 0.1)
			.to(textChaque.children, {
				yPercent: 0,
				opacity: 1,
				stagger: 0.05,
				ease: 'power2.out'
			})
			.to(textClub.children, {
				yPercent: 0,
				opacity: 1,
				stagger: 0.05,
				ease: 'power2.out'
			}, '<')
			.to({}, { duration: 0.5 })
			.to(textMain, { scale: 0.7, duration: 1 })
			.to(textPhrase, { autoAlpha: 1, x: 0, duration: 1.5, ease: 'power2.out' }, '-=0.5')
			.to(textVôtre, { autoAlpha: 1, scale: 1, duration: 1.5, ease: 'back.out(1.7)' }, '-=1');

		// Animation pour la section de présentation des clubs
		gsap.set(clubItems, {
			rotationX: 90,
			transformOrigin: 'top center',
			autoAlpha: 0
		});
		gsap.set(clubItems[0], { rotationX: 0, autoAlpha: 1, zIndex: 1 });

		const clubTl = gsap.timeline({
			scrollTrigger: {
				trigger: clubsSection,
				start: 'top top',
				end: '+=3000',
				scrub: 1,
				pin: true
			}
		});

		clubItems.forEach((item, i) => {
			if (i > 0) {
				clubTl
					.to(clubItems[i-1], { rotationX: -90, autoAlpha: 0, duration: 1, zIndex: 0})
					.fromTo(item,
						{ rotationX: 90, autoAlpha: 0, zIndex: 1 },
						{ rotationX: 0, autoAlpha: 1, duration: 1 },
						'<');
			}
		});
	});
</script>

<div class="bg-black font-sans text-white">
	<section class="relative flex h-screen flex-col items-center justify-center overflow-hidden p-6 text-center">
		<div
			class="absolute top-0 left-0 w-full bg-yellow-400 py-2 text-black z-20 overflow-hidden whitespace-nowrap"
		>
			<div class="font-anton marquee-content flex">
				{#each Array(10) as _}
					<span class="font-semibold uppercase px-4">CAMPAGNE EN LIGNE — 1ER MOIS GRATUIT</span>
				{/each}
			</div>
		</div>

		<video
			src="/videos/fitnesshub.mp4"
			autoplay
			loop
			muted
			playsinline
			class="absolute inset-0 z-0 h-full w-full object-cover"
		/>

		<div class="absolute inset-0 z-10 bg-black/60" />
		
		<h1
			class="relative font-anton text-[15vw] leading-none text-yellow-400 md:text-[12rem] z-20"
		>
			FIVE CLUBS
		</h1>
		<p
			class="relative font-anton -mt-4 text-3xl italic md:-mt-8 md:text-5xl z-20"
		>
			COIMBRA ,LEIRIA, LISBOA & PORTO
		</p>
	</section>

	<section bind:this={container} class="relative h-screen bg-black text-white overflow-hidden">
		<video
			bind:this={bgVideo}
			src="/videos/smoke-effect.mp4"
			autoplay
			loop
			muted
			playsinline
			class="absolute inset-0 h-full w-full object-cover opacity-20"
		/>

		<div class="absolute inset-0 flex flex-col items-center justify-center p-8 z-10">


			<div bind:this={textMain} class="flex flex-col items-center text-center">
				<div class="flex">
					<h2 bind:this={textChaque} class="font-anton text-9xl uppercase text-yellow-400 lg:text-[13rem]">
						<span class="inline-block">C</span><span class="inline-block">H</span><span class="inline-block">A</span><span class="inline-block">Q</span><span class="inline-block">U</span><span class="inline-block">E</span><span class="inline-block">&nbsp;</span>
					</h2>
					<h2 class="font-anton text-9xl uppercase lg:text-[15rem]">FIVE</h2>
					<h2 bind:this={textClub} class="font-anton text-9xl uppercase lg:text-[13rem]">
						<span class="inline-block">&nbsp;</span><span class="inline-block">C</span><span class="inline-block">L</span><span class="inline-block">U</span><span class="inline-block">B</span>
					</h2>
				</div>
				<h3 bind:this={textPhrase} class="font-anton text-4xl uppercase tracking-widest text-zinc-400">EST UNIQUE.</h3>
				<h3 bind:this={textVôtre} class="font-anton text-7xl italic text-yellow-400">TROUVEZ LE VÔTRE.</h3>
			</div>
		</div>
	</section>
	
	<section bind:this={clubsSection} class="relative h-screen overflow-hidden" style="perspective: 1000px;">
		<div class="absolute inset-0 z-0">
			{#each clubs as club, i}
				<div bind:this={clubItems[i]} class="absolute inset-0 h-full w-full backface-hidden" style="transform-style: preserve-3d;">
					<div class="relative h-full w-full">
						<img src={club.imgSrc} alt={club.name} class="absolute inset-0 h-full w-full object-cover z-0" />
						<div class="absolute inset-0 bg-black/80 z-10" />
						
						<div class="absolute inset-0 flex flex-col items-center justify-center text-white z-20">
							<h2 class="text-mask font-anton text-[25vw] leading-none uppercase" style="background-image: url({club.imgSrc}); -webkit-text-stroke: 1px black;">
								{club.name}
							</h2>
							<p class="font-anton text-3xl italic">{club.location}</p>
							
							<div class="mt-8 flex gap-4">
								<a href={club.link} class="rounded-md bg-yellow-400 px-6 py-3 font-bold text-black"
									>{club.buttonText}</a
								>
								<button class="rounded-md bg-zinc-800 px-6 py-3 font-bold">PLANIFIER UNE VISITE</button>
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</section>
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

	.text-mask {
		-webkit-text-fill-color: transparent;
		-webkit-background-clip: text;
		background-size: cover;
		background-position: center;
	}
	
	.backface-hidden {
		backface-visibility: hidden;
	}
</style>