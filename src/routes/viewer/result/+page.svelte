<script lang="ts">
	import { onMount } from 'svelte';
	import DOMPurify from 'dompurify';
	import { marked } from 'marked';
	import Footer from '#lib/components/Footer.svelte';
	import { loadViewerDoc, type ViewerDocument } from '#lib/utils/viewer-storage.ts';
	import { ArrowLeft, Download, FileText } from 'lucide-svelte';

	let doc = $state<ViewerDocument | null>(null);
	let loaded = $state(false);

	const renderedHtml = $derived(
		typeof window !== 'undefined' && doc
			? DOMPurify.sanitize(
					marked.parse(doc.content, { async: false, gfm: true, breaks: true }) as string
				)
			: ''
	);

	onMount(() => {
		doc = loadViewerDoc();
		loaded = true;
	});

	function handlePrintPdf() {
		window.print();
	}
</script>

<svelte:head>
	<title>{doc ? `${doc.title} | ` : ''}마크다운 뷰어 | sv-markdown</title>
</svelte:head>

<div class="flex flex-1 flex-col">
	<div class="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
		{#if !loaded}
			<div
				class="flex h-80 items-center justify-center rounded-2xl border border-slate-200/80 bg-white shadow-sm"
			>
				<p class="text-sm text-slate-500">문서를 불러오는 중입니다...</p>
			</div>
		{:else if !doc}
			<div
				class="flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-6 py-20 text-center shadow-sm"
			>
				<div
					class="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500"
				>
					<FileText class="h-6 w-6" />
				</div>
				<h1 class="text-lg font-semibold text-slate-900">표시할 마크다운 문서가 없습니다</h1>
				<p class="mt-1.5 text-sm text-slate-500">
					마크다운 파일을 업로드하거나 직접 입력한 뒤 뷰어로 이동해 주세요.
				</p>
				<a
					href="/viewer"
					class="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-colors hover:bg-indigo-500"
				>
					<ArrowLeft class="h-4 w-4" />
					<span>입력 화면으로 이동</span>
				</a>
			</div>
		{:else}
			<!-- 상단 툴바 -->
			<div
				class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden"
			>
				<div class="flex items-center gap-3">
					<a
						href="/viewer"
						class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 hover:text-slate-900"
					>
						<ArrowLeft class="h-3.5 w-3.5" />
						<span>돌아가기</span>
					</a>
					<div class="flex items-center gap-2 text-sm font-medium text-slate-700">
						<FileText class="h-4 w-4 text-indigo-600" />
						<span class="truncate">{doc.title}</span>
					</div>
				</div>

				<button
					type="button"
					onclick={handlePrintPdf}
					class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-[0.99]"
				>
					<Download class="h-4 w-4" />
					<span>PDF 다운로드</span>
				</button>
			</div>

			<!-- 렌더링된 마크다운 문서 -->
			<article
				class="markdown-body rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10 print:border-none print:p-0 print:shadow-none"
			>
				{@html renderedHtml}
			</article>
		{/if}
	</div>

	<div class="print:hidden">
		<Footer />
	</div>
</div>

<style>
	.markdown-body :global(h1) {
		font-size: 1.875rem;
		font-weight: 700;
		line-height: 1.3;
		color: #0f172a;
		margin-bottom: 1rem;
		padding-bottom: 0.5rem;
		border-bottom: 1px solid #e2e8f0;
	}

	.markdown-body :global(h2) {
		font-size: 1.375rem;
		font-weight: 700;
		line-height: 1.35;
		color: #0f172a;
		margin-top: 2rem;
		margin-bottom: 0.75rem;
	}

	.markdown-body :global(h3) {
		font-size: 1.125rem;
		font-weight: 600;
		line-height: 1.4;
		color: #1e293b;
		margin-top: 1.5rem;
		margin-bottom: 0.5rem;
	}

	.markdown-body :global(p) {
		font-size: 0.95rem;
		line-height: 1.75;
		color: #334155;
		margin-bottom: 1rem;
	}

	.markdown-body :global(ul),
	.markdown-body :global(ol) {
		margin-bottom: 1rem;
		padding-left: 1.5rem;
		color: #334155;
		font-size: 0.95rem;
		line-height: 1.75;
	}

	.markdown-body :global(ul) {
		list-style-type: disc;
	}

	.markdown-body :global(ol) {
		list-style-type: decimal;
	}

	.markdown-body :global(li) {
		margin-bottom: 0.25rem;
	}

	.markdown-body :global(blockquote) {
		border-left: 4px solid #6366f1;
		background-color: #f8fafc;
		padding: 0.75rem 1rem;
		margin: 1.25rem 0;
		color: #475569;
		border-radius: 0 0.5rem 0.5rem 0;
	}

	.markdown-body :global(blockquote p:last-child) {
		margin-bottom: 0;
	}

	.markdown-body :global(code) {
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
		font-size: 0.85em;
		background-color: #f1f5f9;
		color: #0f172a;
		padding: 0.15rem 0.375rem;
		border-radius: 0.375rem;
	}

	.markdown-body :global(pre) {
		background-color: #0f172a;
		color: #f8fafc;
		padding: 1rem 1.25rem;
		border-radius: 0.75rem;
		overflow-x: auto;
		margin: 1.25rem 0;
	}

	.markdown-body :global(pre code) {
		background-color: transparent;
		color: inherit;
		padding: 0;
		font-size: 0.875rem;
	}

	.markdown-body :global(table) {
		width: 100%;
		border-collapse: collapse;
		margin: 1.25rem 0;
		font-size: 0.9rem;
	}

	.markdown-body :global(th),
	.markdown-body :global(td) {
		border: 1px solid #e2e8f0;
		padding: 0.625rem 0.875rem;
		text-align: left;
	}

	.markdown-body :global(th) {
		background-color: #f8fafc;
		font-weight: 600;
		color: #0f172a;
	}

	.markdown-body :global(a) {
		color: #4f46e5;
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	.markdown-body :global(hr) {
		border: 0;
		border-top: 1px solid #e2e8f0;
		margin: 1.75rem 0;
	}
</style>
