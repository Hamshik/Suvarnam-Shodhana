# Suvarnam Shodhana

This extension provides syntax highlighting and basic IntelliSense for the Suvarnam programming language.

The grammar was updated to reflect tokens and keywords used by the upstream lexer and parser, including imports, loops, control flow, booleans, and operator forms such as `..` and `^^`.

## Features

- Keywords from the upstream lexer and parser such as `import`, `if`, `else`, `while`, `for`, `in`, `break`, `continue`, `fn`, `return`, `ret`, `mut`, `var`, `class`, `pub`, `public`, `private`, `protected`, and `static`
- Types such as `i32`, `u64`, `f64`, `bool`, `str`, `void`, and the wider numeric family from the lexer
- Boolean literals `true` and `false`
- Numbers, strings, character literals, ranges, directives, and Suvarnam operators including `^^`, `..`, `::`, `->`, `-->`, and `--->
- Line comments `'' ...` and block comments `''' ... '''`
- Bracket/quote auto-closing + surrounding pairs
- Language server completions for keywords, types, and common code snippets

## Requirements

Node.js and npm are required to build the extension. The build script installs the extension's npm dependencies on its first run.

## Usage

- Install the extension (VSIX or Marketplace).
- Open any `.sv` file with the language selected as Suvarnam.

## Known Issues

- Completion currently offers language keywords, types, and snippets. It does not yet query the Suvarnam compiler, so compiler-backed diagnostics, symbol completion, and go to definition are not available yet.

## Building

Run the build script:

```bash
./build.sh
```

The script downloads a Node 20-compatible version of `@vscode/vsce` with `npx`, packages the extension as `suvarnam.vsix`, and installs it in VS Code. It does not require a global npm install. To install an existing package directly, run `./build.sh path/to/extension.vsix` or `code --install-extension path/to/extension.vsix`.

## Release Notes

### 0.0.1

Initial release with syntax highlighting and basic language-server completions.
