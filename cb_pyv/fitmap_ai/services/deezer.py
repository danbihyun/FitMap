import random
import requests

def fallback_music():
    sample = [
        ("Get Moving", "Pulse City"),
        ("Lift Mode", "Crew"),
        ("Cool Down", "Deep Flow"),
    ]
    random.shuffle(sample)
    return [{"title": t, "artist": a} for t, a in sample]

def fetch_deezer_recommendations(workout_cat: str, mood: str, limit: int = 5):
    base_map = {
        "cardio": ["running", "workout", "cardio"],
        "strength": ["gym", "weightlifting", "power workout"],
        "stretch": ["yoga", "stretching"],
        "balance": ["pilates", "balance"],
        "sports": ["sports", "hype"],
        "daily": ["chill", "lofi"],
    }

    mood_map = {
        "upbeat": [" upbeat", " high energy", ""],
        "focused": [" focus", " concentration", ""],
        "chill": [" chill", ""],
    }

    base_list = base_map.get(workout_cat, ["workout"])
    suffix_list = mood_map.get(mood, [""])

    tried = set()

    for b in base_list:
        for s in suffix_list:
            q = (b + s).strip()

            if q in tried:
                continue
            tried.add(q)

            try:
                resp = requests.get(
                    "https://api.deezer.com/search/track",
                    params={"q": q, "limit": limit},
                    timeout=7
                )

                if resp.status_code != 200:
                    continue

                arr = resp.json().get("data", [])
                if not arr:
                    continue

                return [
                    {
                        "title": it.get("title", "Unknown"),
                        "artist": it.get("artist", {}).get("name", "Unknown")
                    }
                    for it in arr
                ]

            except:
                continue

    return None
