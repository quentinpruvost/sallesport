<script lang="ts">
	export let item: {
		name: string;
		category: string;
		imgSrc: string;
		videoSrc: string;
	};

	let isHovering = false;
</script>

<div
	class="group relative aspect-[3/5] cursor-pointer overflow-hidden border-2 border-zinc-800"
	on:mouseenter={() => (isHovering = true)}
	on:mouseleave={() => (isHovering = false)}
>
	<img
		src={item.imgSrc}
		alt={item.name}
		class="h-full w-full object-cover transition-opacity duration-300"
		class:opacity-0={isHovering}
	/>

	{#if isHovering}
		<video
			src={item.videoSrc}
			autoplay
			loop
			muted
			playsinline
			class="absolute inset-0 h-full w-full object-cover"
		/>
	{/if}

	<div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
	<div class="absolute bottom-0 left-0 p-4">
		<h3 class="font-semibold uppercase">{item.name}</h3>
		<span class="rounded-full bg-zinc-700 px-2 py-1 text-xs font-bold uppercase"
			>{item.category}</span
		>
	</div>
</div>