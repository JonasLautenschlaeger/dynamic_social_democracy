#!/bin/bash
set -euo pipefail
app="Dynamic Social Democracy.app"
dest="$app/Contents"
res="$dest/Resources"
mkdir -p "$dest/MacOS" "$res"
cp "macOS/$app/Contents/Info.plist" "$dest/"
plutil -replace CFBundleVersion -string "$GITHUB_RUN_NUMBER" "$dest/Info.plist"
plutil -replace CFBundleShortVersionString -string "2.0.$GITHUB_RUN_NUMBER" "$dest/Info.plist"
for arch in arm64 x86_64; do
  xcrun swiftc -swift-version 5 -target "$arch-apple-macos13.0" macOS/native/Game.swift -o "$RUNNER_TEMP/$arch"
done
lipo -create "$RUNNER_TEMP/arm64" "$RUNNER_TEMP/x86_64" -output "$dest/MacOS/DSD"
lipo -verify_arch arm64 x86_64 "$dest/MacOS/DSD"
git config --global url.https://github.com/.insteadOf ssh://git@github.com/
npm install --no-audit --no-fund
npm run dendrynexus make-html -- --pretty > "$RUNNER_TEMP/build.log" || { tail -50 "$RUNNER_TEMP/build.log"; exit 1; }
cp out/game.json out/html/
mv out/html "$res/Game"
cp LICENSE macOS/native/smoke.js "$res/"
sed "s@self !== top || !.* return;@self !== top || location.protocol !== 'file:') return;@" "macOS/$app/Contents/Resources/picker.js" > "$res/picker.js"
node --check "$res/picker.js"
node macOS/test.cjs
codesign --force --sign - "$app"
ditto -c -k --keepParent "$app" DSD-Mac.zip
ditto -x -k DSD-Mac.zip "$RUNNER_TEMP/test"
target="$RUNNER_TEMP/test/$app"
codesign --verify --strict --verbose "$target"
open -n -W --stdout "$RUNNER_TEMP/out.txt" --stderr "$RUNNER_TEMP/err.txt" "$target" --args --smoke &
pid=$!
for i in {1..100}; do
  kill -0 "$pid" 2>/dev/null || break
  sleep 1
done
cat "$RUNNER_TEMP/out.txt"
tail -30 "$RUNNER_TEMP/err.txt"
grep -q '^PASS nine modes' "$RUNNER_TEMP/out.txt"
shasum -a 256 DSD-Mac.zip
