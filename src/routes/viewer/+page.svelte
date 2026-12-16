<script lang="ts">
	import { ArrowRight, FileText, FileUp, ShieldCheck, Sparkles, Upload } from 'lucide-svelte';

	let mode = $state<'upload' | 'write'>('upload');
	let markdownText = $state('');
</script>

<svelte:head>
	<title>마크다운 뷰어 | sv-markdown</title>
</svelte:head>

<div class="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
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
				onclick={() => (mode = 'upload')}
				class="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all {mode ===
				'upload'
					? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200/60'
					: 'text-slate-600 hover:text-slate-900'}"
			>
				<FileUp class="h-4 w-4 {mode === 'upload' ? 'text-indigo-600' : 'text-slate-400'}" />
				<span>파일 업로드</span>
			</button>
			<button
				type="button"
				role="tab"
				aria-selected={mode === 'write'}
				onclick={() => (mode = 'write')}
				class="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all {mode ===
				'write'
					? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200/60'
					: 'text-slate-600 hover:text-slate-900'}"
			>
				<FileText class="h-4 w-4 {mode === 'write' ? 'text-indigo-600' : 'text-slate-400'}" />
				<span>직접 입력</span>
			</button>
		</div>
	</div>

	{#if mode === 'upload'}
		<!-- 파일 업로드 모드 -->
		<div class="space-y-4">
			<div class="rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm">
				<label
					class="group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/60 px-6 py-16 text-center transition-all duration-200 hover:border-indigo-300 hover:bg-indigo-50/30 sm:py-20"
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
					<input type="file" accept=".md,.markdown,.txt" class="sr-only" />
				</label>
			</div>

			<div class="flex items-center gap-2 px-1 text-xs text-slate-500">
				<ShieldCheck class="h-4 w-4 shrink-0 text-emerald-600" />
				<span>업로드한 파일은 서버로 전송되지 않으며 브라우저에서만 안전하게 처리됩니다.</span>
			</div>
		</div>
	{:else}
		<!-- 직접 입력 모드 -->
		<div class="space-y-4">
			<div
				class="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-500/10"
			>
				<div
					class="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/80 px-4 py-3"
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
						class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 shadow-2xs transition-colors hover:border-indigo-200 hover:bg-indigo-50/60 hover:text-indigo-700"
					>
						<Sparkles class="h-3.5 w-3.5 text-indigo-500" />
						<span>예시 불러오기</span>
					</button>
				</div>

				<textarea
					bind:value={markdownText}
					rows={14}
					placeholder="# 제목을 입력하세요&#10;&#10;여기에 마크다운 내용을 작성하거나 붙여넣으세요.&#10;&#10;- 목록 항목 1&#10;- 목록 항목 2&#10;&#10;```ts&#10;console.log('Hello, Markdown!');&#10;```"
					class="block w-full resize-y bg-white p-5 font-mono text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 focus:outline-none"
				></textarea>
			</div>

			<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<div class="flex items-center gap-2 px-1 text-xs text-slate-500">
					<ShieldCheck class="h-4 w-4 shrink-0 text-emerald-600" />
					<span>작성한 내용은 서버에 저장되지 않으며 브라우저에서만 처리됩니다.</span>
				</div>
				<button
					type="button"
					class="group inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-[0.99]"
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
