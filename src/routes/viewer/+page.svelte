<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { loadViewerDoc, saveViewerDoc } from '#lib/utils/viewer-storage.ts';
	import { ArrowRight, FileText, FileUp, ShieldCheck, Sparkles, Upload } from 'lucide-svelte';

	const SAMPLE_MARKDOWN = `# sv-markdown 샘플 문서

마크다운 파일을 업로드하거나 직접 작성해 깔끔한 문서로 확인하고 PDF로 저장할 수 있습니다.

## 주요 기능

- **실시간 변환**: 작성한 마크다운을 깔끔한 문서 레이아웃으로 렌더링합니다.
- **브라우저 처리**: 입력한 내용은 서버에 저장되지 않고 브라우저에서만 처리됩니다.
- **PDF 내보내기**: 인쇄 및 PDF 저장에 최적화된 화면을 제공합니다.

> "단순함이 궁극의 정교함이다."

### 코드 예시

\`\`\`ts
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}
\`\`\`

| 항목 | 비회원 | 회원 |
| :--- | :---: | :---: |
| 마크다운 뷰어 | O | O |
| PDF 다운로드 | O | O |
| 클라우드 폴더 관리 | X | O |
`;

	let mode = $state<'upload' | 'write'>('upload');
	let markdownText = $state('');
	let isDragging = $state(false);
	let errorMessage = $state('');

	onMount(() => {
		const saved = loadViewerDoc();
		if (saved && saved.source === 'write') {
			markdownText = saved.content;
		}
	});

	async function handleFile(file: File | undefined) {
		if (!file) return;
		errorMessage = '';

		const content = await file.text();
		saveViewerDoc({
			title: file.name,
			content,
			source: 'upload'
		});
		await goto('/viewer/result');
	}

	function handleFileChange(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		void handleFile(file);
		input.value = '';
	}

	function handleDrop(event: DragEvent) {
		event.preventDefault();
		isDragging = false;
		const file = event.dataTransfer?.files?.[0];
		void handleFile(file);
	}

	function handleDragOver(event: DragEvent) {
		event.preventDefault();
		isDragging = true;
	}

	function handleDragLeave() {
		isDragging = false;
	}

	function loadSample() {
		markdownText = SAMPLE_MARKDOWN;
		errorMessage = '';
	}

	async function openViewer() {
		if (!markdownText.trim()) {
			errorMessage = '마크다운 내용을 입력해 주세요.';
			return;
		}
		errorMessage = '';
		saveViewerDoc({
			title: '직접 작성한 문서.md',
			content: markdownText,
			source: 'write'
		});
		await goto('/viewer/result');
	}
</script>

<svelte:head>
	<title>마크다운 뷰어 | sv-markdown</title>
</svelte:head>

<div class="flex flex-1 flex-col">
	<div class="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
		<!-- 상단 헤더 -->
		<div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
			<div>
				<span
					class="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-2.5 py-0.5 text-xs font-medium text-indigo-700"
				>
					<FileText class="h-3 w-3" />
					<span>Markdown Viewer &amp; PDF</span>
				</span>
				<h1 class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
					마크다운 뷰어
				</h1>
				<p class="mt-1.5 text-sm text-slate-600 sm:text-base">
					파일을 올리거나 직접 작성한 뒤, 깔끔한 문서 화면으로 확인하고 PDF로 저장하세요.
				</p>
			</div>

			<!-- 입력 방식 선택 탭 -->
			<div
				class="inline-flex self-start rounded-xl border border-slate-200/80 bg-slate-100/80 p-1 shadow-2xs sm:self-auto"
				role="tablist"
				aria-label="마크다운 입력 방식"
			>
				<button
					type="button"
					role="tab"
					aria-selected={mode === 'upload'}
					onclick={() => {
						mode = 'upload';
						errorMessage = '';
					}}
					class="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all {mode ===
					'upload'
						? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200/60'
						: 'text-slate-600 hover:text-slate-900'}"
				>
					<FileUp
						class="h-4 w-4 {mode === 'upload' ? 'text-indigo-600' : 'text-slate-400'}"
					/>
					<span>파일 업로드</span>
				</button>
				<button
					type="button"
					role="tab"
					aria-selected={mode === 'write'}
					onclick={() => {
						mode = 'write';
						errorMessage = '';
					}}
					class="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all {mode ===
					'write'
						? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200/60'
						: 'text-slate-600 hover:text-slate-900'}"
				>
					<FileText
						class="h-4 w-4 {mode === 'write' ? 'text-indigo-600' : 'text-slate-400'}"
					/>
					<span>직접 입력</span>
				</button>
			</div>
		</div>

		{#if mode === 'upload'}
			<!-- 파일 업로드 모드 -->
			<div class="space-y-4">
				<div class="h-80 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm sm:h-[22rem]">
					<label
						ondrop={handleDrop}
						ondragover={handleDragOver}
						ondragleave={handleDragLeave}
						class="group flex h-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 text-center transition-all duration-200 {isDragging
							? 'border-indigo-400 bg-indigo-50/50'
							: 'border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-indigo-50/30'}"
					>
						<div
							class="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-xs ring-1 ring-slate-200/80 transition-all duration-200 group-hover:scale-105 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:ring-indigo-200"
						>
							<Upload class="h-6 w-6" />
						</div>
						<p class="text-base font-semibold text-slate-900">
							마크다운 파일을 여기에 끌어다 놓으세요
						</p>
						<p class="mt-1.5 text-sm text-slate-500">
							또는 클릭해서 내 컴퓨터에서 파일을 선택할 수 있습니다
						</p>

						<div class="mt-4 flex items-center gap-1.5">
							{#each ['.md', '.markdown', '.txt'] as ext (ext)}
								<span
									class="rounded-md border border-slate-200/80 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-slate-500"
								>
									{ext}
								</span>
							{/each}
						</div>

						<span
							class="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors group-hover:border-indigo-200 group-hover:text-indigo-700"
						>
							<FileUp class="h-3.5 w-3.5" />
							<span>파일 선택하기</span>
						</span>
						<input
							type="file"
							accept=".md,.markdown,.txt"
							class="sr-only"
							onchange={handleFileChange}
						/>
					</label>
				</div>

				<div class="flex min-h-[42px] items-center gap-2 px-1 text-xs text-slate-500">
					<ShieldCheck class="h-4 w-4 shrink-0 text-emerald-600" />
					<span>업로드한 파일은 서버로 전송되지 않으며 브라우저에서만 안전하게 처리됩니다.</span>
				</div>
			</div>
		{:else}
			<!-- 직접 입력 모드 -->
			<div class="space-y-4">
				<div
					class="flex h-80 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-500/10 sm:h-[22rem]"
				>
					<div
						class="flex shrink-0 items-center justify-between border-b border-slate-200/80 bg-slate-50/80 px-4 py-3"
					>
						<div class="flex items-center gap-2 text-xs font-semibold text-slate-700">
							<span class="h-2 w-2 rounded-full bg-indigo-500"></span>
							<span>Markdown 에디터</span>
							<span class="font-mono font-normal text-slate-400">
								· {markdownText.length}자
							</span>
						</div>
						<button
							type="button"
							onclick={loadSample}
							class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 shadow-2xs transition-colors hover:border-indigo-200 hover:bg-indigo-50/60 hover:text-indigo-700"
						>
							<Sparkles class="h-3.5 w-3.5 text-indigo-500" />
							<span>예시 불러오기</span>
						</button>
					</div>

					<textarea
						bind:value={markdownText}
						oninput={() => {
							if (errorMessage) errorMessage = '';
						}}
						placeholder="# 제목을 입력하세요&#10;&#10;여기에 마크다운 내용을 작성하거나 붙여넣으세요.&#10;&#10;- 목록 항목 1&#10;- 목록 항목 2&#10;&#10;```ts&#10;console.log('Hello, Markdown!');&#10;```"
						class="block min-h-0 w-full flex-1 resize-none bg-white p-5 font-mono text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 focus:outline-none"
					></textarea>
				</div>

				<div class="flex min-h-[42px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<div class="flex items-center gap-2 px-1 text-xs">
						{#if errorMessage}
							<span class="font-medium text-rose-600">{errorMessage}</span>
						{:else}
							<ShieldCheck class="h-4 w-4 shrink-0 text-emerald-600" />
							<span class="text-slate-500">
								작성한 내용은 서버에 저장되지 않으며 브라우저에서만 처리됩니다.
							</span>
						{/if}
					</div>
					<button
						type="button"
						onclick={openViewer}
						class="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-[0.99]"
					>
						<span>뷰어로 보기</span>
						<ArrowRight
							class="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
						/>
					</button>
				</div>
			</div>
		{/if}
	</div>

	<Footer />
</div>
