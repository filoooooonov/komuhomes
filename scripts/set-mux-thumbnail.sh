#!/usr/bin/env bash
# Set the poster frame (the preview image shown before you press play) for a Mux
# video. Mux only serves frames extracted from the video itself, so this picks
# *which* second to use -- it cannot upload a custom image.
#
# The frame is stored on the Mux asset as thumbnail_time, so every block that
# uses this video (BannerGreen, PostVideo, VideoBlock) picks it up automatically.
#
# Usage:
#   ./scripts/set-mux-thumbnail.sh <playback-id-or-mux-url> <seconds>
#   ./scripts/set-mux-thumbnail.sh <playback-id-or-mux-url> --unset
#
# Examples:
#   ./scripts/set-mux-thumbnail.sh nLAJW86DHAcEtvEtsxOziAx500339YSPuGcgQvRmsscQ 1
#   ./scripts/set-mux-thumbnail.sh https://stream.mux.com/nLAJ....m3u8 4.5
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
INPUT="${1:-}"
TIME="${2:-}"

if [ -z "$INPUT" ] || [ -z "$TIME" ]; then
  sed -n '2,17p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'
  exit 1
fi

# Accept a bare playback ID or any stream.mux.com URL containing one.
PID="$INPUT"
case "$INPUT" in
  *stream.mux.com/*) PID="${INPUT#*stream.mux.com/}"; PID="${PID%%.*}"; PID="${PID%%\?*}" ;;
esac

ENV_FILE="$ROOT/.env.local"
[ -f "$ENV_FILE" ] || { echo "error: $ENV_FILE not found" >&2; exit 1; }
MUX_ID=$(grep -m1 '^MUX_TOKEN_ID=' "$ENV_FILE" | cut -d= -f2- | tr -d '"'\''\r ')
MUX_SEC=$(grep -m1 '^MUX_TOKEN_SECRET=' "$ENV_FILE" | cut -d= -f2- | tr -d '"'\''\r ')
[ -n "$MUX_ID" ] && [ -n "$MUX_SEC" ] || { echo "error: MUX_TOKEN_ID / MUX_TOKEN_SECRET missing from .env.local" >&2; exit 1; }

api() { curl -sS -u "$MUX_ID:$MUX_SEC" -H 'Content-Type: application/json' "$@"; }

ASSET=$(api "https://api.mux.com/video/v1/playback-ids/$PID" \
  | grep -o '"type":"asset","id":"[^"]*"' | cut -d'"' -f8)
[ -n "$ASSET" ] || { echo "error: no asset found for playback ID $PID" >&2; exit 1; }

# Tracks carry their own duration, so take the longest rather than the first.
DURATION=$(api "https://api.mux.com/video/v1/assets/$ASSET" \
  | grep -o '"duration":[0-9.]*' | cut -d: -f2 | sort -n | tail -1)
echo "asset:    $ASSET"
echo "duration: ${DURATION}s"

if [ "$TIME" = "--unset" ]; then
  api -X DELETE "https://api.mux.com/video/v1/assets/$ASSET/thumbnail-time" >/dev/null
  echo "thumbnail_time cleared -- Mux falls back to the midpoint frame."
else
  # Mux errors on a time past the end; catch it here with a clearer message.
  if [ -n "$DURATION" ] && awk "BEGIN{exit !($TIME >= $DURATION)}"; then
    echo "error: ${TIME}s is past the end of the video (${DURATION}s)" >&2
    exit 1
  fi
  RESULT=$(api -X PATCH -d "{\"thumbnail_time\":$TIME}" \
    "https://api.mux.com/video/v1/assets/$ASSET" \
    | grep -o '"thumbnail_time":[0-9.]*' | cut -d: -f2)
  [ -n "$RESULT" ] || { echo "error: Mux did not accept thumbnail_time=$TIME" >&2; exit 1; }
  echo "thumbnail_time set to ${RESULT}s"
fi

echo
echo "poster URL now serving:"
echo "  https://image.mux.com/$PID/thumbnail.webp?width=1600"
echo
echo "Note: this URL is cached for up to 7 days (Cache-Control: max-age=604800),"
echo "so returning visitors may keep seeing the old frame for a while."
echo "Preview any candidate frame first with:"
echo "  https://image.mux.com/$PID/thumbnail.webp?width=600&time=<seconds>"
