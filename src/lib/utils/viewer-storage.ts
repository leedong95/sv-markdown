export interface ViewerDocument {
	title: string;
	content: string;
	source: 'upload' | 'write';
}

const STORAGE_KEY = 'sv-markdown:viewer-doc';

export function saveViewerDoc(doc: ViewerDocument): void {
	if (typeof window === 'undefined') return;
	sessionStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
}

export function loadViewerDoc(): ViewerDocument | null {
	if (typeof window === 'undefined') return null;

	const raw = sessionStorage.getItem(STORAGE_KEY);
	if (!raw) return null;

	try {
		const parsed = JSON.parse(raw) as Partial<ViewerDocument>;
		if (typeof parsed.content !== 'string') return null;
		return {
			title: typeof parsed.title === 'string' && parsed.title ? parsed.title : '문서.md',
			content: parsed.content,
			source: parsed.source === 'upload' ? 'upload' : 'write'
		};
	} catch {
		return null;
	}
}
