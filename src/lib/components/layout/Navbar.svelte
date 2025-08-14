<script lang="ts">
	import { afterUpdate } from 'svelte';
	import { gsap } from 'gsap';
	import { Menu, Waves, X, ChevronRight } from 'lucide-svelte';
	import { fade } from 'svelte/transition';

	let isOpen = false;
	let menuItems: HTMLLIElement[] = [];
	let menuHeader: HTMLElement;
	let menuFooter: HTMLElement;

	// J'utilise la version avec les liens de navigation dans un tableau pour plus de propreté
	const navLinks = [
		{ href: '/join-us', label: 'Join us', special: true },
		{ href: '/', label: 'Homepage' },
		{ href: '/fitness-hub', label: 'Fitness Hub' },
		{ href: '/clubs', label: 'Clubs', hasArrow: true },
		{ href: '/classes', label: 'Classes' },
		{ href: '/timetable', label: 'Timetable' }
	];

	function toggleMenu() {
		isOpen = !isOpen;
	}

	afterUpdate(() => {
		if (isOpen) {
			const tl = gsap.timeline();
			tl.fromTo(
				[menuHeader, menuFooter],
				{ opacity: 0 },
				{ opacity: 1, duration: 0.5, ease: 'power2.out' }
			).fromTo(
				menuItems,
				{
					opacity: 0,
					y: 50
				},
				{
					opacity: 1,
					y: 0,
					duration: 0.5,
					ease: 'power2.out',
					stagger: 0.07
				},
				'-=0.3'
			);
		}
	});
</script>

{#if isOpen}
	<div
		transition:fade={{ duration: 300 }}
		class="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-6 md:p-8"
		aria-modal="true"
		role="dialog"
	>
		<div class="flex h-full w-full max-w-md flex-col">
			<!-- svelte-ignore element_invalid_self_closing_tag -->
			<div bind:this={menuHeader} class="flex-grow" />

			<div class="border-t border-b border-amber-400/30">
				<ul class="text-center">
					{#each navLinks as item, i}
						<li bind:this={menuItems[i]} class="border-b border-amber-400/30 last:border-b-0 opacity-0">
							<a
								href={item.href}
								class="flex w-full items-center justify-center px-4 py-4 text-2xl font-bold uppercase tracking-wider transition-colors md:py-5 md:text-3xl"
								class:text-amber-400={item.special}
								class:text-yellow-200={!item.special}
								class:hover:bg-amber-400={!item.special}
								class:hover:text-black={!item.special}
								on:click={() => (isOpen = false)}
							>
								<span class="flex-grow text-center">{item.label}</span>
								{#if item.hasArrow}
									<ChevronRight class="h-8 w-8 text-amber-400" />
								{/if}
							</a>
						</li>
					{/each}
				</ul>
			</div>

			<div bind:this={menuFooter} class="flex flex-grow flex-col justify-end">
				<div class="flex items-center justify-between py-8 text-white">
					<button
						on:click={toggleMenu}
						class="p-2 text-amber-400 transition-transform hover:scale-110"
					>
						<X size={32} />
					</button>
					<a href="/" class="flex items-center gap-2 text-2xl font-bold uppercase tracking-tighter">
						FIVE
					</a>
					<Waves class="text-amber-400" size={32} />
				</div>
			</div>
		</div>
	</div>
{/if}

{#if !isOpen}
	<div class="fixed bottom-8 left-1/2 z-40 -translate-x-1/2">
		<button
			on:click={toggleMenu}
			class="flex items-center gap-4 rounded-md bg-black px-6 py-3 text-white transition-transform hover:scale-105"
		>
			<Menu size={24} />
			<span class="text-2xl font-bold uppercase tracking-tighter">FIVE</span>
			<Waves class="text-amber-400" />
		</button>
	</div>
{/if}

<style>
	:global(a, button, span) {
		font-family: 'Anton', sans-serif;
	}
</style>