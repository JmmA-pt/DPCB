# Modelos 3D Reais (`.glb` / `.gltf`)

Esta pasta permite associar modelos 3D reais em `.glb` / `.gltf` a qualquer veículo criado na base de dados do showroom.

## Como Adicionar Modelos Reais

1. No site (`python3.14 app.py --port 8080`), cria um veículo com **`+ Criar Veículo`** e seleciona o ficheiro `.glb` diretamente no formulário **ou** usa **`⬆ Carregar .GLB Real`** na ficha técnica do veículo.
2. Também podes colocar ficheiros manualmente nesta pasta usando o **ID do veículo** gravado na base de dados:
   - `models/<id>.glb`
   - `models/<id>.gltf`
   - `models/<id>/scene.gltf`
3. Se precisares ajustar orientação, escala ou pintura manualmente, cria `models/<id>.json`:

```json
{
  "rotationY": 180,
  "scale": 1.0,
  "offsetY": 0.0,
  "paintMaterials": ["CarPaint", "Body_Main"],
  "author": "Nome do Autor",
  "license": "CC BY 4.0"
}
```

> **Notas:**
> - Ficheiros com compressão **Draco** ou **Meshopt** não são suportados diretamente pelo carregador offline.
> - Para carregar ficheiros da pasta `models/`, inicia a aplicação pelo servidor Python (`python3.14 app.py`), pois `file://` bloqueia pedidos `fetch` locais.
