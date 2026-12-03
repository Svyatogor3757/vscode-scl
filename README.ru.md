# Siemens SCL

[English](README.md) | **Русский**

Поддержка языка Siemens SCL в Visual Studio Code: синтаксическая подсветка, сниппеты и подсветка парных ключевых слов блоков. Подсветка и большинство сниппетов подходят и для других вариантов Structured Text стандарта IEC 61131-3, но расширение не адаптировано под каждый из них.

Этот [форк](https://github.com/Svyatogor3757/vscode-scl) проекта [Gunders89/vscode-scl](https://github.com/Gunders89/vscode-scl) добавляет подсветку FUNCTION и ORGANIZATION_BLOCK, выделение парных ключевых слов блоков и поддержку режима STEP 7 SCL из [Step7ProjectExplorer](https://github.com/Svyatogor3757/vscode-step7-project-explorer).

## Установка

Установите VSIX этого форка через **Extensions → … → Install from VSIX**, затем выполните **Developer: Reload Window**. Исходное [расширение в Marketplace](https://marketplace.visualstudio.com/items?itemName=Gunders89.vscode-scl) публикует Gunders89; его установка не устанавливает изменения форка.

Для сборки текущей версии из репозитория установите Node.js с npm и выполните:

```powershell
npx --yes @vscode/vsce package --out Releases/vscode-scl-0.2.2.vsix
code --install-extension .\Releases\vscode-scl-0.2.2.vsix --force
```

Если папки `Releases` ещё нет, сначала создайте её. Форк сохраняет идентификатор `Gunders89.vscode-scl`, поэтому заменяет установленное исходное расширение. Обновление из Marketplace может заменить форк; чтобы сохранить локальную сборку, отключите автоматические обновления для этого расширения.

## Возможности

Распознаются файлы `.scl`, `.SCL`, `.udt`, `.TcPOU`, `.TcGVL` и `.db`. XML-обёртки файлов TwinCAT не разбираются.

Поставьте курсор на FUNCTION, FUNCTION_BLOCK, ORGANIZATION_BLOCK или DATA_BLOCK либо соответствующее END_-слово: расширение выделит начало и конец блока. Слова внутри комментариев и кавычек пропускаются. Это помощь при редактировании, а не компилятор или средство проверки программы на ПЛК.

## Вместе со Step7ProjectExplorer

[Step7ProjectExplorer](https://github.com/Svyatogor3757/vscode-step7-project-explorer) открывает и экспортирует проекты STEP 7 Classic, проверяет изменения и применяет их к оригиналу. Siemens SCL помогает редактировать исходники и работает также с обычными файлами без обозревателя проекта.

Подсветка пар блоков доступна в режимах **Siemens SCL** (`siemensscl`) и **STEP 7 SCL** (`step7-scl`), включая представления только для чтения. В редактируемых документах обоих режимов доступны сниппеты. В режиме STEP 7 SCL синтаксические цвета задаёт Step7ProjectExplorer, в режиме Siemens SCL – это расширение. Язык выбирается в строке состояния редактора. Чтобы все `.scl` открывались в одном режиме, добавьте в настройки рабочей области:

```json
"files.associations": { "*.scl": "siemensscl" }
```

Проверка проекта и применение изменений доступны в обоих режимах. Установите [релиз v0.2.2 этого форка](https://github.com/Svyatogor3757/vscode-scl/releases/tag/v0.2.2) или соберите его из исходников.

## Сниппеты

Введите префикс и выберите нужную подсказку редактора.

| Префикс | Назначение |
| --- | --- |
| `if`, `ife`, `iff`, `iffe` | IF, IF–ELSE, IF–ELSIF, IF–ELSIF–ELSE |
| `case` | Выбор CASE |
| `for`, `while`, `repeat` | Циклы |
| `nvar` | Объявление переменной |
| `struct` | Структура |
| `arr` | Массив |
| `varat` | Объявление с AT |
| `fb`, `fn` | Шаблон функционального блока или функции |
| `bo2<x>`, `b2<x>`, `c2<x>` | Преобразование BOOL, BYTE, CHAR |
| `d2<x>`, `di2<x>`, `dw2<x>` | Преобразование DATE, DINT, DWORD |
| `i2<x>`, `r2<x>`, `s2<x>` | Преобразование INT, REAL, STRING |
| `t2<x>`, `tod2<x>`, `w2<x>` | Преобразование TIME, TIME_OF_DAY, WORD |
| `db2<x>`, `bcd2<x>`, `ws2<x>` | Преобразование BLOCK_DB, BCD, WSTRING |

Также есть сниппеты атрибутов `S7_xx` с описаниями. Полный набор находится в [snippets/vscode-scl.json](snippets/vscode-scl.json).

## Участие в разработке

Создайте форк и предложите изменения через pull request: можно добавлять сниппеты, улучшать грамматику и исправлять ошибки.
