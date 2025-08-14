import { writable } from 'svelte/store';
import type { Plan } from '$lib/types';

// Type pour un club
export type Club = {
	name: string;
	imgSrc: string;
};

// Le store qui contiendra la sélection
export const selectionStore = writable<{
	club: Club | null;
	plan: Plan | null;
}>({
	club: null,
	plan: null
});