<script lang="ts">
	import ClubCircle from '../fitness-hub/ClubCircle.svelte';

	// Les données sont maintenant à jour avec vos nouveaux noms d'images.
	const clubs = [
		{
			initials: 'IG',
			images: [
				'/images/footer/img1 (1).png',
				'/images/footer/img1 (2).png',
				'/images/footer/img1 (3).png',
				'/images/footer/img1 (4).png'
			]
		},
		{
			initials: 'FB',
			images: [
				'/images/footer/img1 (5).png',
				'/images/footer/img1 (6).png',
				'/images/footer/img1 (7).png',
				'/images/footer/img1 (8).png'
			]
		},
		{
			initials: 'YT',
			images: [
				'/images/footer/img1 (9).png',
				'/images/footer/img1 (10).png',
				'/images/footer/img1 (11).png',
				'/images/footer/img1 (12).png'
			]
		},
		{
			initials: 'TK',
			images: [
				'/images/footer/img1 (13).png',
				'/images/footer/img1 (14).png',
				'/images/footer/img1 (15).png',
				'/images/footer/img1 (16).png'
			]
		}
	];
</script>

<footer
	class="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#fde047] p-6 text-black"
>
	<div class="absolute inset-0 z-0 opacity-20">
		<svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
			<path d="M-100 0 C 300 200, 500 600, 100% 100" stroke="black" fill="none" stroke-width="2" />
			<path d="M0 100% C 400 800, 800 200, 100% 0" stroke="black" fill="none" stroke-width="2" />
		</svg>
	</div>

	<div class="z-10 flex w-full flex-col items-center">
		<button
			class="mb-8 rounded-full bg-black px-8 py-3 font-bold uppercase text-white transition-transform hover:scale-105"
		>
			Know More
		</button>

		<div class="flex w-full max-w-5xl items-center justify-center gap-x-4 md:gap-x-8">
			<div class="h-48 w-48 md:h-64 md:w-64 -translate-y-8">
				<ClubCircle initials={clubs[0].initials} images={clubs[0].images} />
			</div>

			<div class="h-56 w-56 md:h-80 md:w-80 translate-y-12">
				<ClubCircle initials={clubs[1].initials} images={clubs[1].images} />
			</div>

			<div class="h-48 w-48 md:h-72 md:w-72 -translate-y-4">
				<ClubCircle initials={clubs[2].initials} images={clubs[2].images} />
			</div>

			<div class="h-52 w-52 md:h-64 md:w-64 translate-y-10">
				<ClubCircle initials={clubs[3].initials} images={clubs[3].images} />
			</div>
		</div>

		<p class="mt-8 text-center font-anton text-2xl font-bold uppercase tracking-wider">
			KEEP UP WITH OUR SOCIALS!
		</p>
	</div>
</footer>

<style>
	@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');
	.font-anton {
		font-family: 'Anton', sans-serif;
	}
</style>