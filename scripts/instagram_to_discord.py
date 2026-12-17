import os, json, requests

TOKEN = os.environ["IG_ACCESS_TOKEN"].strip()
WEBHOOK = os.environ["DISCORD_WEBHOOK_URL"].strip()
IG_ID = os.environ.get("IG_USER_ID", "17841426050012745")  # account ID, not secret
SEEN_FILE = "state/seen.json"

os.makedirs("state", exist_ok=True)
seen = set(json.load(open(SEEN_FILE))) if os.path.exists(SEEN_FILE) else set()
first_run = not seen

URLS = [
    f"https://graph.facebook.com/v21.0/{IG_ID}/media",
    "https://graph.instagram.com/me/media",
]

data, problems = None, []
for url in URLS:
    try:
        r = requests.get(url, params={"fields": "id,permalink", "limit": 10, "access_token": TOKEN}, timeout=20)
    except requests.RequestException:
        problems.append(f"{url.split('/')[2]}: network error")
        continue
    if r.ok:
        data = r.json().get("data", [])
        break
    try:
        err = r.json().get("error", {})
    except ValueError:
        err = {}
    problems.append(f"{url.split('/')[2]}: {r.status_code} {err.get('message')} (code {err.get('code')})")

if data is None:
    raise SystemExit("Instagram request failed:\n" + "\n".join(problems))

for post in reversed(data):
    if post["id"] in seen:
        continue
    seen.add(post["id"])
    if not first_run:
        requests.post(WEBHOOK, json={"content": f"New Instagram post: {post['permalink']}"}, timeout=20)

json.dump(sorted(seen), open(SEEN_FILE, "w"))
