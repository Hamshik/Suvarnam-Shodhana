#!/usr/bin/env bash
set -euo pipefail

# Pass an existing VSIX to install it without running the package step:
#   ./build.sh path/to/extension.vsix
if [[ $# -gt 0 ]]; then
    vsix="$1"
    if [[ ! -f "$vsix" ]]; then
        printf 'VSIX file not found: %s\n' "$vsix" >&2
        exit 1
    fi
else
    if ! command -v npm >/dev/null 2>&1; then
        printf 'npm is required to package this extension. Install Node.js (which includes npm), or install an existing VSIX with:\n  code --install-extension path/to/extension.vsix\n' >&2
        exit 1
    fi
    if ! command -v vsce >/dev/null 2>&1; then
        printf 'vsce is required to package this extension. Install it with:\n  npm install --global @vscode/vsce\n' >&2
        exit 1
    fi

    if [[ ! -d node_modules ]]; then
        npm install
    fi

    vsix="suvarnam.vsix"
    vsce package --out "$vsix"
fi

if ! command -v code >/dev/null 2>&1; then
    printf 'VS Code command-line tool "code" was not found. Install with:\n  code --install-extension "%s"\n' "$vsix" >&2
    exit 1
fi

code --install-extension "$vsix"
