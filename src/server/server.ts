import {
  CompletionItem,
  CompletionItemKind,
  createConnection,
  InsertTextFormat,
  InitializeParams,
  InitializeResult,
  ProposedFeatures,
  TextDocumentSyncKind,
} from 'vscode-languageserver/node';
import { TextDocuments } from 'vscode-languageserver/node';
import { TextDocument } from 'vscode-languageserver-textdocument';

const connection = createConnection(ProposedFeatures.all);
const documents: TextDocuments<TextDocument> = new TextDocuments(TextDocument);

const keywords: CompletionItem[] = [
  'import', 'else', 'if', 'for', 'var', 'class', 'pub', 'public',
  'private', 'protected', 'static', 'while', 'in', 'break', 'continue',
  'mut', 'fn', 'ret', 'return', 'true', 'false', 'null', 'nil'
].map((label) => ({ label, kind: CompletionItemKind.Keyword }));

const types: CompletionItem[] = [
  'i8', 'i16', 'i32', 'i64', 'i128', 'u8', 'u16', 'u32', 'u64', 'u128',
  'f32', 'f64', 'f128', 'uf32', 'uf64', 'uf128', 'str', 'char', 'bool',
  'void', 'any'
].map((label) => ({ label, kind: CompletionItemKind.TypeParameter }));

const snippets: CompletionItem[] = [
  {
    label: 'import',
    detail: 'Import module',
    kind: CompletionItemKind.Snippet,
    insertText: 'import "${1:path}";',
    insertTextFormat: InsertTextFormat.Snippet,
  },
  {
    label: 'class',
    detail: 'Class declaration',
    kind: CompletionItemKind.Snippet,
    insertText: 'class ${1:Name} {\n\t${2}\n}',
    insertTextFormat: InsertTextFormat.Snippet,
  },
  {
    label: 'fn',
    detail: 'Function declaration',
    kind: CompletionItemKind.Snippet,
    insertText: 'fn ${1:name}(${2}) {\n\t$0\n}',
    insertTextFormat: InsertTextFormat.Snippet,
  },
  {
    label: 'var',
    detail: 'Variable declaration',
    kind: CompletionItemKind.Snippet,
    insertText: 'var ${1:name} = ${2:value};$0',
    insertTextFormat: InsertTextFormat.Snippet,
  },
  {
    label: 'if',
    detail: 'If statement',
    kind: CompletionItemKind.Snippet,
    insertText: 'if ${1:condition} {\n\t$0\n}',
    insertTextFormat: InsertTextFormat.Snippet,
  },
  {
    label: 'for',
    detail: 'For loop',
    kind: CompletionItemKind.Snippet,
    insertText: 'for ${1:item} in ${2:items} {\n\t$0\n}',
    insertTextFormat: InsertTextFormat.Snippet,
  },
  {
    label: 'while',
    detail: 'While loop',
    kind: CompletionItemKind.Snippet,
    insertText: 'while ${1:condition} {\n\t$0\n}',
    insertTextFormat: InsertTextFormat.Snippet,
  },
];

connection.onInitialize((_params: InitializeParams): InitializeResult => ({
  capabilities: {
    textDocumentSync: TextDocumentSyncKind.Incremental,
    completionProvider: { triggerCharacters: [':', '#', '.'] },
  },
  serverInfo: { name: 'Suvarnam Language Server', version: '0.1.0' },
}));

connection.onCompletion(() => [...snippets, ...keywords, ...types]);

documents.listen(connection);
connection.listen();
