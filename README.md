# Siemens SCL

**English** | [Русский](README.ru.md)

Siemens SCL language support for Visual Studio Code.
The syntax highlighting (and most snippets) work for other IEC 61131-3 StructuredText flavors as well. However, it has not been tailored to every flavor of ST.

This [fork](https://github.com/Svyatogor3757/vscode-scl) of [Gunders89/vscode-scl](https://github.com/Gunders89/vscode-scl) adds highlighting for FUNCTION and ORGANIZATION_BLOCK keywords, matching block keyword highlights, and support for the STEP 7 SCL language mode used by [Step7ProjectExplorer](https://github.com/Svyatogor3757/vscode-step7-project-explorer).

## Installation

Install this fork's VSIX using **Extensions → … → Install from VSIX**, then run **Developer: Reload Window**. The original [Marketplace extension](https://marketplace.visualstudio.com/items?itemName=Gunders89.vscode-scl) is published by Gunders89; installing it does not install this fork's changes.

To build the current version from the repository, install Node.js with npm and run:

```powershell
npx --yes @vscode/vsce package --out Releases/vscode-scl-0.2.2.vsix
code --install-extension .\Releases\vscode-scl-0.2.2.vsix --force
```

Create the `Releases` directory first if it does not exist. This fork keeps the extension ID `Gunders89.vscode-scl`, so installing it replaces the original extension rather than adding a second copy. A Marketplace update can replace the fork; disable automatic updates for this extension if you want to keep the local build.

## Features

Adds syntax highlighting and snippets to SCL files in Visual Studio Code. Recognized file extensions include `.scl`, `.SCL`, `.udt`, `.TcPOU`, `.TcGVL` and `.db`; XML wrappers in TwinCAT files are not parsed.

Place the cursor on FUNCTION, FUNCTION_BLOCK, ORGANIZATION_BLOCK or DATA_BLOCK (or its END_ keyword) to highlight the matching pair. Keywords inside comments and quoted text are skipped. This is editor assistance, not a compiler or PLC validation tool.

## Using with Step7ProjectExplorer

Use [Step7ProjectExplorer](https://github.com/Svyatogor3757/vscode-step7-project-explorer) to open and export STEP 7 Classic projects, check changes and apply them to the native project. This extension supplies SCL editing assistance and also works on ordinary files without the project explorer.

Matching block highlights work in both **Siemens SCL** (`siemensscl`) and **STEP 7 SCL** (`step7-scl`), including read-only project views. Snippets are offered in both modes for editable documents. In STEP 7 SCL mode, syntax colors come from Step7ProjectExplorer; in Siemens SCL mode, they come from this extension. Select the language in the editor status bar. For a consistent choice across `.scl` files, add this workspace setting:

```json
"files.associations": { "*.scl": "siemensscl" }
```

Project checks and Apply Changes remain available in either mode. Install this fork's [v0.2.2 release](https://github.com/Svyatogor3757/vscode-scl/releases/tag/v0.2.2) or build it from source.

### Snippets:
There are snippets included in this extension. To use them, type the prefixes listed below.

| Prefix    | Description               |
| ------    | ------------              |
|if         |If-clause                  |
|ife        |If-else clause             |
|iff        |If-elsif clause            |
|iffe       |If-elsif-else clause       |
|case       |Case clause                |
|for        |For-loop                   |
|while      |While-loop                 |
|repeat     |Repeat-loop                |
|nvar       |Variable declaration       |
|struct     |Struct clause              |
|arr        |Array declaration          |
|varat      |Variable AT declaration    |
|fb         |Function-block template    |
|fn         |Function template          |
|bo2\<x\>   |Convert bool to x          |
|b2\<x\>    |Convert byte to x          |
|c2\<x\>    |Convert char to x          |
|d2\<x\>    |Convert date to x          |
|di2\<x\>   |Convert dint to x          |
|dw2\<x\>   |Convert dword to x         |
|i2\<x\>    |Convert int to x           |
|r2\<x\>    |Convert real to x          |
|s2\<x\>    |Convert string to x        |
|t2\<x\>    |Convert time to x          |
|tod2\<x\>  |Convert time of day to x   |
|w2\<x\>    |Convert word to x          |
|db2\<x\>   |Convert block DB to x      |
|bcd2\<x\>  |Convert bcd to x           |
|ws2\<x\>   |Convert wstring to x       |


In addition a lot of the S7_xx-attributes has been added as snippets, with descriptions. Most likely some are still missing. Let me know if you are missing some, or if you find any misspellings.


## Contributions

Contributions are greatly appreciated. Please fork this repository and open a pull request to add snippets, make grammar changes, etc.

