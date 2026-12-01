# Auto3D Showroom — Python + HTML Autónomo (Realismo 3D)

Showroom automóvel interativo em **Python + HTML único autossuficiente** com **58 carros icónicos** em 8 categorias (Hipercarros, Superdesportivos, Desportivos, Muscle Cars, Clássicos, Elétricos, SUV & 4x4, Sedan & Rally).

## Arquitetura Python + HTML

- **`app.py`**: Gera `index.html` e `404.html` autónomos na raiz (com CSS, Three.js r170 offline, shaders de realismo, oficina 3D e catálogo completo de 58 modelos embutidos) e inclui servidor HTTP + API SQLite opcional.
- **`showroom_realism.py`**: Motor de realismo GLSL (`DkmRealism` com microtexturas procedimentais CNC e fundido, oclusão espacial/cavidade, reflexos softbox e Fresnel), texturas automóveis procedimentais e a **Oficina 3D** completa (`__studioBg`) + **Modo Leve** (`__perfMode`).
- **`showroom_modules.py`**: Geometria esculpida dos carros (`CarBuilder`), DNA por modelo (`CarDesignDNA`), mecânica interna animada (`Autopsy3D`) e diagramas técnicos (`AutopsySvg`).
- **`index.html` / `404.html`**: Funcionam diretamente ao abrir em HTML (`file://` ou alojamento estático) ou servidos por `app.py`.
- **`models/`**: Pasta opcional para modelos 3D reais em `.glb` / `.gltf` por ID do carro (ver [models/README.md](models/README.md)), carregados automaticamente quando servido via `python3.14 app.py`.

## Como Executar

Gerar HTML e iniciar servidor Python local:

```powershell
python3.14 app.py --port 8080
```

Gerar apenas `index.html` e `404.html` estáticos (sem servidor):

```powershell
python3.14 app.py --build-only
```

## Testes

```powershell
python3.14 tests/verify_all.py
```
