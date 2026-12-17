import os, json, requests

TOKEN = os.environ["IG_ACCESS_TOKEN"]
WEBHOOK = os.environ["DISCORD_WEBHOOK_URL"]
SEEN_FILE = "state/seen.json"

os.makedirs("state", exist_ok=True)
seen = set(json.load(open(SEEN_FILE))) if os.path.exists(SEEN_FILE) else set()
first_run = not seen

try:
    r = requests.get(
        "https://graph.instagram.com/me/media",
        params={"fields": "id,permalink", "limit": 10, "access_token": TOKEN},
        timeout=20,
    )
    r.raise_for_status()
except requests.RequestException as e:
    # don't print the URL: it contains the token
    raise SystemExit(f"Instagram request failed: {getattr(e.response, 'status_code', 'no response')}")

for post in reversed(r.json().get("data", [])):
    if post["id"] in seen:
        continue
    seen.add(post["id"])
    if not first_run:  # first run only records existing posts, no spam
        requests.post(WEBHOOK, json={"content": f"New Instagram post: {post['permalink']}"}, timeout=20)

json.dump(sorted(seen), open(SEEN_FILE, "w"))
