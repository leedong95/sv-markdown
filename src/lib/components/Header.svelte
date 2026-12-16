<script lang="ts">
	import { page } from '$app/state';
	import { FileText, Menu, X } from 'lucide-svelte';

	const navItems = [
		{ href: '/viewer', label: '뷰어' },
		{ href: '/workspace', label: '내 드라이브' }
	];

	let mobileMenuOpen = $state(false);

	function isActive(href: string) {
		return page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);
	}
</script>

<header
	class="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/75"
>
	<div class="mx-auto flex h-15 max-w-6xl items-center justify-between px-4 sm:px-6">
		<div class="flex items-center gap-8">
			<a
				href="/"
				class="group flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900"
				onclick={() => (mobileMenuOpen = false)}
			>
				<span
					class="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-slate-900 text-white shadow-xs shadow-indigo-500/20 transition-transform duration-200 group-hover:scale-105"
				>
					<FileText class="h-4 w-4" />
				</span>
				<span>sv-markdown</span>
			</a>

			<nav class="hidden items-center gap-1 md:flex" aria-label="주요 메뉴">
				{#each navItems as item (item.href)}
					<a
						href={item.href}
						class="rounded-lg px-3 py-1.5 text-sm font-medium transition-colors {isActive(
							item.href
						)
							? 'bg-indigo-50/80 text-indigo-700'
							: 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'}"
					>
						{item.label}
					</a>
				{/each}
			</nav>
		</div>

		<div class="hidden items-center gap-2 md:flex">
			<a
				href="/login"
				class="rounded-lg px-3.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100/80 hover:text-slate-900"
			>
				로그인
			</a>
			<a
				href="/signup"
				class="rounded-lg bg-slate-900 px-4 py-1.5 text-sm font-medium text-white shadow-xs transition-all hover:bg-indigo-600"
			>
				시작하기
			</a>
		</div>

		<button
			type="button"
			class="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 md:hidden"
			aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
			aria-expanded={mobileMenuOpen}
			onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
		>
			{#if mobileMenuOpen}
				<X class="h-5 w-5" />
			{:else}
				<Menu class="h-5 w-5" />
			{/if}
		</button>
	</div>

	{#if mobileMenuOpen}
		<div class="border-t border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur-md md:hidden">
			<nav class="flex flex-col gap-1" aria-label="모바일 메뉴">
				{#each navItems as item (item.href)}
					<a
						href={item.href}
						onclick={() => (mobileMenuOpen = false)}
						class="rounded-lg px-3 py-2 text-sm font-medium transition-colors {isActive(
							item.href
						)
							? 'bg-indigo-50/80 text-indigo-700'
							: 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'}"
					>
						{item.label}
					</a>
				{/each}
			</nav>
			<div class="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
				<a
					href="/login"
					onclick={() => (mobileMenuOpen = false)}
					class="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-center text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
				>
					로그인
				</a>
				<a
					href="/signup"
					onclick={() => (mobileMenuOpen = false)}
					class="flex-1 rounded-lg bg-slate-900 px-3 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-indigo-600"
				>
					시작하기
				</a>
			</div>
		</div>
	{/if}
</header>
