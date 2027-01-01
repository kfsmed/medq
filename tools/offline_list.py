"""Rebuild offline.json (files + versions for the offline download). Run from the repo root after any change to the site."""
import hashlib, json, os
files = [f for f in ("index.html", "questions.json", "histo-practical.json", "anat-practical.json") if os.path.exists(f)]
for d, _, names in os.walk("img"):
    files += [os.path.join(d, n).replace(os.sep, "/") for n in names]
out = {("./" if f == "index.html" else f): hashlib.sha1(open(f, "rb").read()).hexdigest()[:10] for f in sorted(files)}
size = sum(os.path.getsize(f) for f in files)
json.dump({"mb": max(1, round(size / 1048576)), "files": out}, open("offline.json", "w"), indent=0)
print(len(out), "files", round(size / 1048576, 1), "MB")
