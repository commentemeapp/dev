#!/usr/bin/env bash
# Promueve a producción lo que ya se probó localmente en dev, con tag anotado (sin qa).
#
#   ./scripts/release.sh 1.2.0
#
# No construye nada nuevo: hace merge de origin/dev en main, marca la versión y hace push
# de los dos. La versión se sube antes en dev, por pull request, como cualquier cambio.
set -euo pipefail
cd "$(dirname "$0")/.." || exit 1

VERSION="${1:-}"
if [ -z "$VERSION" ]; then
	printf 'Uso: ./scripts/release.sh <versión>   (ejemplo: 1.2.0)\n'
	exit 1
fi
if ! printf '%s' "$VERSION" | grep -qE '^[0-9]+\.[0-9]+\.[0-9]+$'; then
	printf 'Versión inválida: %s. Usa mayor.menor.parche.\n' "$VERSION"
	exit 1
fi
if [ -n "$(git status --porcelain)" ]; then
	printf 'Hay cambios sin commit. Limpia el árbol antes de promover.\n'
	exit 1
fi

git fetch --quiet --tags origin

if git rev-parse --verify --quiet "refs/tags/v$VERSION" >/dev/null; then
	printf 'El tag v%s ya existe. Una versión publicada no se reescribe.\n' "$VERSION"
	exit 1
fi

if git cat-file -e origin/dev:package.json 2>/dev/null; then
	VERSION_EN_DEV=$(git show origin/dev:package.json | node -e '
		let s = "";
		process.stdin.on("data", (d) => (s += d)).on("end", () => console.log(JSON.parse(s).version ?? ""));
	')
	if [ "$VERSION_EN_DEV" != "$VERSION" ]; then
		printf 'origin/dev está en la versión "%s" y pediste %s.\n\n' "$VERSION_EN_DEV" "$VERSION"
		printf 'La versión se sube en dev y se promueve como cualquier cambio:\n'
		printf '  git switch -c chore/release-%s dev\n' "$VERSION"
		printf '  npm version %s --no-git-tag-version\n' "$VERSION"
		printf '  git commit -am "chore(release): v%s"   # y PR contra dev\n' "$VERSION"
		exit 1
	fi
fi

ORIGEN=$(git symbolic-ref --short HEAD 2>/dev/null || git rev-parse HEAD)
git switch --quiet main
git pull --quiet --ff-only origin main
git merge --no-ff origin/dev -m "chore(release): v$VERSION"
git tag -a "v$VERSION" -m "v$VERSION"
git push origin main "v$VERSION"
git switch --quiet "$ORIGEN"

printf '\nv%s en producción: es lo mismo que se probó en dev.\n' "$VERSION"
