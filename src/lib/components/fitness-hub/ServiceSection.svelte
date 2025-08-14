<script lang="ts">
	// Ce composant est purement visuel, sans animation interne.
	export let title: string;
	export let description: string;
	export let bgColor: string;
	export let items: { number: number; title: string; description: string }[];
</script>

<section class="relative h-full w-full overflow-hidden {bgColor} flex flex-col justify-center p-8 md:p-12">
	<div class="w-full max-w-6xl mx-auto">
		<h2 class="text-6xl md:text-8xl font-black uppercase">{title}</h2>
		<p class="mt-4 max-w-3xl text-lg">{description}</p>
	</div>

	<div class="w-full overflow-hidden mt-16">
		<div class="flex items-start">
			<!-- svelte-ignore element_invalid_self_closing_tag -->
			<div class="w-[5vw] flex-shrink-0" />
			{#each items as item (item.title)}
				<div class="w-[300px] md:w-[400px] mx-4 flex-shrink-0">
					<div class="bg-black text-white p-6 rounded-2xl aspect-square flex flex-col justify-between">
						<div>
							<span class="text-2xl font-bold">+</span>
						</div>
						<div>
							<span
								class="bg-white text-black rounded-full w-10 h-10 flex items-center justify-center font-bold text-xl"
							>
								{item.number}
							</span>
							<h3 class="mt-4 text-2xl font-bold uppercase">{item.title}</h3>
						</div>
					</div>
					<p class="mt-4 text-base font-semibold">{item.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>