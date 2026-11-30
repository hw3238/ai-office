#!/usr/bin/env bash
# AI 오피스 배포: 웹 빌드(+선택 APK) → gh-pages(dist, releases/ai-office.apk, version.json/version.js)
#   실행: bash scripts/deploy.sh [--web-only]
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

export PATH="/workspace/.deps/node/node-v20.18.1-linux-x64/bin:$PATH"
export JAVA_HOME="${JAVA_HOME:-/workspace/.deps/jdk17/jdk-17.0.21.1+2}"
export ANDROID_HOME="${ANDROID_HOME:-/workspace/.deps/android-sdk}"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export GRADLE_USER_HOME="${GRADLE_USER_HOME:-/workspace/.deps/gradle-home}"
export HOME="${HOME:-/workspace}"
export LD_LIBRARY_PATH="/workspace/.deps/root/usr/lib/x86_64-linux-gnu:/workspace/.cache/chromium-deps/root/usr/lib/x86_64-linux-gnu:${LD_LIBRARY_PATH:-}"

REPO="https://github.com/hw3238/ai-office.git"
VERSION="$(node -p "require('./package.json').version")"
WEB_ONLY="${1:-}"

echo "▶ 웹 빌드 (base=/ai-office/)"
npm run build

if [ "$WEB_ONLY" != "--web-only" ]; then
  echo "▶ APK 빌드"
  npx vite build --mode apk --outDir dist-apk
  npx cap sync android
  (cd android && ./gradlew assembleDebug -x lint --no-daemon -q)
  cp android/app/build/outputs/apk/debug/app-debug.apk /workspace/downloads/ai-office.apk
fi

echo "▶ gh-pages 스테이징"
STAGE=".deploy-stage"
rm -rf "$STAGE" 2>/dev/null || true
mkdir -p "$STAGE/releases"
find "$STAGE" -mindepth 1 -maxdepth 1 ! -name releases -exec rm -rf {} + 2>/dev/null || true
cp -r dist/* "$STAGE/"
touch "$STAGE/.nojekyll"

APK_SIZE=0
if [ -f /workspace/downloads/ai-office.apk ]; then
  cp /workspace/downloads/ai-office.apk "$STAGE/releases/ai-office.apk"
  APK_SIZE=$(stat -c %s /workspace/downloads/ai-office.apk)
fi

cat > "$STAGE/version.json" <<JSON
{
  "app": "ai-office",
  "name": "AI 오피스",
  "version": "$VERSION",
  "versionCode": 1,
  "web": "https://hw3238.github.io/ai-office/",
  "apk": "https://hw3238.github.io/ai-office/releases/ai-office.apk",
  "apkSize": $APK_SIZE,
  "releasedAt": "$(date +%Y-%m-%d)"
}
JSON

cat > "$STAGE/version.js" <<JSON
window.AI_OFFICE_VERSION = {
  "version": "$VERSION",
  "versionCode": 1,
  "apk": "https://hw3238.github.io/ai-office/releases/ai-office.apk",
  "apkSize": $APK_SIZE,
  "releasedAt": "$(date +%Y-%m-%d)"
};
JSON

cd "$STAGE"
git init -b gh-pages -q
git config user.name COTA
git config user.email deploy@local
git add -A
git commit -q -m "deploy: ai-office v$VERSION (web + APK)"
env -u GH_TOKEN git push -f "$REPO" gh-pages
cd "$ROOT"
echo "✓ 완료 — https://hw3238.github.io/ai-office/"
