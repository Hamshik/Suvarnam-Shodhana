## Suvarnam Shodhana

This extension provides syntax highlighting and basic IntelliSense for the Suvarnam programming language.

The grammar is based on the Suvarnam lexer and parser, including declarations, classes, loops, ranges, imports, pointer/member operators, and the complete primitive type set.

## Features

- Keywords from the upstream lexer and parser such as `import`, `if`, `else`, `while`, `for`, `in`, `break`, `continue`, `fn`, `return`, `ret`, `mut`, `var`, `class`, `pub`, `public`, `private`, `protected`, and `static`
- Primitive types: `i8`, `i16`, `i32`, `i64`, `i128`, `u8`, `u16`, `u32`, `u64`, `u128`, `f32`, `f64`, `f128`, `uf32`, `uf64`, `uf128`, `str`, `char`, `bool`, `void`, and `any`
- Class declarations with `class`, fields with `var`/`mut`, access labels (`pub`, `public`, `private`, `protected`), and `static` members
- Function declarations and modifiers with `fn`, including parameter types, variadic parameters with `...`, and return values with `ret` or `return`
- Variable declarations with `var`, mutable declarations with `mut`, list literals, indexing, and range expressions such as `start..end` and `start..=end`
- Control flow with `if`, `else`, `for`/`in`, `while`, `break`, and `continue`
- Import statements and directives beginning with `#`
- Boolean literals `true` and `false`
- Numbers, strings, character literals, and operators including `^^`, `&&`, `||`, shifts, assignments, `::`, `.`, `->`, `-->`, and `--->`
- Line comments `'' ...` and block comments `''' ... '''`
- Bracket/quote auto-closing + surrounding pairs
- Language server completions for keywords, types, and common code snippets

## Requirements

Node.js and npm are required to build the extension. The build script installs the extension's npm dependencies on its first run.

## Usage

- Install the extension (VSIX or Marketplace).
- Open any `.sv` or `.sa` file with the language selected as Suvarnam.

## Known Issues

- Completion currently offers language keywords, types, and snippets. It does not yet query the Suvarnam compiler, so compiler-backed diagnostics, symbol completion, and go to definition are not available yet.

## Building

Run the build script:

```bash
./build.sh
```

The script downloads a Node 20-compatible version of `@vscode/vsce` with `npx`, packages the extension as `suvarnam.vsix`, and installs it in VS Code. It does not require a global npm install. To install an existing package directly, run `./build.sh path/to/extension.vsix` or `code --install-extension path/to/extension.vsix`.

## Release Notes

### 0.0.3

Updated syntax highlighting and completions from the Suvarnam lexer and parser.
