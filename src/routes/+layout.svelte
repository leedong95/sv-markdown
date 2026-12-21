<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import Header from '#lib/components/Header.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div
	class="flex min-h-dvh flex-col bg-gradient-to-b from-slate-50 via-white to-slate-50/80 text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-900"
>
	<Header />
	<main class="flex flex-1 flex-col">
		{@render children()}
	</main>
</div>
