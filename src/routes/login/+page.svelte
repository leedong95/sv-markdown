<script lang="ts">
	import Footer from '#lib/components/Footer.svelte';
	import { FileText } from 'lucide-svelte';
</script>

<svelte:head>
	<title>로그인 | sv-markdown</title>
</svelte:head>

<div class="flex flex-1 flex-col">
	<div class="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
	<div class="w-full max-w-sm">
		<div class="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm">
			<div class="mb-7 text-center">
				<a
					href="/"
					class="mx-auto mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-slate-900 text-white shadow-xs shadow-indigo-500/20"
					aria-label="홈으로 이동"
				>
					<FileText class="h-5 w-5" />
				</a>
				<h1 class="text-xl font-bold tracking-tight text-slate-900">로그인</h1>
				<p class="mt-1.5 text-sm text-slate-500">
					Google 계정으로 간편하게 시작하세요.
				</p>
			</div>

			<button
				type="button"
				class="flex h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 active:bg-slate-100"
			>
				<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
					<path
						d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
						fill="#4285F4"
					/>
					<path
						d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
						fill="#34A853"
					/>
					<path
						d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
						fill="#FBBC05"
					/>
					<path
						d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
						fill="#EA4335"
					/>
				</svg>
				<span>Google로 계속하기</span>
			</button>

			<div class="mt-6 border-t border-slate-100 pt-5 text-center">
				<p class="text-xs leading-relaxed text-slate-400">
					로그인 시 클라우드 폴더 및 문서 저장 기능을 이용할 수 있습니다.
				</p>
			</div>
		</div>

		<p class="mt-5 text-center text-xs text-slate-500">
			로그인 없이 이용하시겠어요?
			<a href="/viewer" class="ml-1 font-medium text-indigo-600 hover:text-indigo-500">
				마크다운 뷰어 열기
			</a>
		</p>
	</div>
	</div>

	<Footer />
</div>
