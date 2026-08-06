/**
 * vite.config.ts
 * ---------------------------------------------------------------------------
 * 목적: Vite 개발 서버 및 프로덕션 빌드 설정을 정의합니다.
 * 기능:
 *   - React 플러그인 활성화 (JSX/TSX 변환)
 *   - GitHub Pages 배포를 위한 base 경로 설정 (환경 변수 VITE_BASE_PATH)
 *   - 개발 서버 포트 및 자동 브라우저 열기 옵션
 * ---------------------------------------------------------------------------
 */

// React JSX 변환을 위한 Vite 공식 플러그인
import react from '@vitejs/plugin-react'
// Vite 설정 타입 및 defineConfig 헬퍼 함수
import { defineConfig } from 'vite'

// https://vitejs.dev/config/
export default defineConfig({
  // base: 정적 자산의 기본 URL 경로 (GitHub Pages 서브 경로 배포 시 '/저장소명/' 설정)
  base: process.env.VITE_BASE_PATH || '/',

  // plugins: Vite 빌드 파이프라인에 적용할 플러그인 목록
  plugins: [
    // .tsx 파일을 브라우저가 이해할 수 있는 JavaScript로 변환
    react(),
  ],

  // server: 로컬 개발 서버(npm run dev) 동작 설정
  server: {
    // 로컬 개발 서버 포트 번호
    port: 5173,
    // npm run dev 실행 시 브라우저 자동 실행
    open: true,
  },

  // build: 프로덕션 빌드(npm run build) 출력 설정
  build: {
    // 빌드 결과물이 저장될 폴더 이름
    outDir: 'dist',
    // 소스맵 생성 (디버깅 및 TESTING_AND_DEBUGGING.md 참고)
    sourcemap: true,
  },
})
