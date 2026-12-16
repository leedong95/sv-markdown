# sv-markdown

## 프로젝트 생성 절차

`npx sv create svt-layout` 실행 시 선택한 옵션입니다.

| 항목                     | 선택값                              |
| ------------------------ | ----------------------------------- |
| **Proceed**              | `y`                                 |
| **Template**             | SvelteKit minimal                   |
| **TypeScript**           | Yes, using TypeScript syntax        |
| **Add-ons**              | Prettier, ESLint, Tailwind CSS      |
| **Tailwind CSS plugins** | 없음 (`typography`, `forms` 미선택) |
| **Package manager**      | `npm`                               |

동일한 설정으로 재생성하는 명령어:

```sh
npx sv@1.10.0 create --template minimal --types ts --add prettier eslint tailwindcss="plugins:none" --install npm sv-markdown
```

Node 26.15.0

## 추가 명령어

| 명령어 | 비고 |
| --- | --- |
| `npm i -D lucide-svelte` | Svelte/Tailwind용 Lucide 아이콘 |
---