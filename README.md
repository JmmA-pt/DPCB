# Auto3D Showroom — Base de Criação 3D & Base de Dados (Python + HTML)

Plataforma automóvel interativa em **Python + HTML autónomo** com **base de dados inicialmente vazia** e **Estúdio de Criação 3D em tempo real** para desenhar carros, carrinhas/furgões, familiares, pick-ups, SUVs ou carregar modelos `.glb` reais.

## Arquitetura Base

- **`app.py`**: Gera `index.html` e `404.html` autónomos (CSS, Three.js r170 + GLTFLoader offline, shaders, oficina 3D), inicializa a base SQLite e serve a API REST (`/api/cars`, `/api/filters`, `/api/models`).
- **`database/seed_db.py`**: Schema SQLite vazio (`cars.db` com 0 registos iniciais).
- **`showroom_realism.py`**: Shaders PBR/GLSL (`DkmRealism`), softbox HDR, **Oficina 3D** (`__studioBg`), **Modo Leve** (`__perfMode`) e estilos do estúdio.
- **`showroom_modules.py`**: Motor de carroçarias procedurais (17 estilos incluindo carrinhas furgão/passageiros, carrinhas familiares, pick-ups, SUVs e supercarros), estúdio de design ao vivo, carregador `.glb` e **Autópsia 3D / SVG**.
- **`models/`**: Pasta para ficheiros `.glb`/`.gltf` reais carregados pela UI ou colocados por ID.

## Como Executar

```powershell
python3.14 app.py --port 8080
```

Gerar apenas HTML estático:

```powershell
python3.14 app.py --build-only
```

## Testes

```powershell
python3.14 tests/verify_all.py
```
