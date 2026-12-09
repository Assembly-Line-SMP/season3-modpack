# season3-modpack
The modpack of Assembly Line SMP, upcoming Season 3!

## Generate a changelog

Compare two modpack index versions and print a Markdown changelog:

```bash
python3 modpackmanager.py changelog HEAD~1 HEAD
```

Git revisions default to `src/modrinth.index.json`. You can also compare two JSON files:

```bash
python3 modpackmanager.py changelog old/modrinth.index.json new/modrinth.index.json -o changelog.md
```
