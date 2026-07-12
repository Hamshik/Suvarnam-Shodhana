# Suvarnam Shodhana

This extension provides syntax highlighting for the Suvarnam programming language.

The grammar was updated to reflect tokens and keywords used by the upstream lexer and parser, including imports, loops, control flow, booleans, and operator forms such as `..` and `^^`.

## Features

- Keywords from the upstream parser such as `import`, `if`, `else`, `while`, `for`, `in`, `break`, `continue`, `fn`, `return`, `ret`, `mut`, and `var`
- Types such as `i32`, `u64`, `f64`, `bool`, `str`, `void`, and the wider numeric family from the lexer
- Boolean literals `true` and `false`
- Numbers, strings, operators, and punctuation
- Line comments `'' ...` and block comments `''' ... '''`
- Bracket/quote auto-closing + surrounding pairs

## Requirements

None.

## Usage

- Install the extension (VSIX or Marketplace).
- Open any `.sv` file with the language selected as Suvarnam.

## Known Issues

- This extension provides syntax highlighting only (no IntelliSense/LSP yet).

## Release Notes

### 0.0.1

Initial release.
