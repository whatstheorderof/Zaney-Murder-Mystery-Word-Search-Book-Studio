#!/bin/zsh
set -eu
cd "${0:A:h}"
url="http://127.0.0.1:4186/"
if /usr/bin/curl -fsS --max-time 2 "$url" 2>/dev/null | /usr/bin/grep -q '<title>Zaney Murder Mystery Word Search Book Studio</title>'; then
  /usr/bin/open "$url"
  exit 0
fi
python3 -m http.server 4186 --bind 127.0.0.1 &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
for attempt in {1..30}; do
  if /usr/bin/curl -fsS --max-time 1 "$url" 2>/dev/null | /usr/bin/grep -q '<title>Zaney Murder Mystery Word Search Book Studio</title>'; then
    /usr/bin/open "$url"
    echo 'Keep this window open while using the studio. Press Control-C to stop.'
    wait "$server"
    exit 0
  fi
  sleep 0.2
done
echo 'The studio could not open on port 4186. Check Python 3 and whether another app is using the port.'
exit 1
