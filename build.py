import json, shutil, pathlib
from jinja2 import Environment, FileSystemLoader, select_autoescape

env = Environment(
    loader=FileSystemLoader("templates"),
    autoescape=select_autoescape(["html"]),
)

site = json.loads(pathlib.Path("site.json").read_text(encoding="utf-8"))

def load_projects(category):
    folder = pathlib.Path("projects") / category
    items = [
        json.loads(p.read_text(encoding="utf-8"))
        for p in folder.glob("*.json")
    ]
    items.sort(key=lambda p: p.get("order", 999))
    return items

projects = {
    "games": load_projects("games"),
    "ai": load_projects("ai"),
}

about = json.loads(pathlib.Path("about.json").read_text(encoding="utf-8"))

out = pathlib.Path("dist")
shutil.rmtree(out, ignore_errors=True)
out.mkdir()
shutil.copytree("static", out / "static")
shutil.copytree("dynamic", out / "dynamic")

(out / "index.html").write_text(
    env.get_template("index.html").render(projects=projects, site=site, about=about),
    encoding="utf-8",
)