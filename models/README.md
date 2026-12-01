# Modelos 3D Reais (`.glb` / `.gltf`)

Esta pasta permite substituir a geometria procedural de qualquer carro do catálogo por um **modelo 3D real em glTF/GLB** (por exemplo, modelos com licença Creative Commons do Sketchfab), mantendo o fallback procedural automático para os restantes carros.

## Como Descarregar Modelos no Sketchfab

1. Procura pelo nome do carro em [sketchfab.com](https://sketchfab.com) e ativa o filtro **Downloadable**.
2. Escolhe um modelo com **licença livre / Creative Commons** (por exemplo, `CC BY` ou `CC0`). Se a licença exigir atribuição (`CC BY`), inclui o autor no ficheiro JSON opcional.
3. Clica em **Download 3D Model** e escolhe o formato **glTF** (`.glb` único ou pasta com `scene.gltf` + `scene.bin` + texturas).

> **Notas Importantes:**
> - Ficheiros comprimidos com **Draco** ou **Meshopt** **não são suportados** no carregador offline atual. Caso um ficheiro falhe, reexporta-o (ex.: no Blender) sem compressão Draco.
> - Para carregar modelos externos desta pasta, o showroom **tem de ser aberto através do servidor Python** (`python3.14 app.py`), não por duplo clique em `index.html` (o protocolo `file://` bloqueia pedidos `fetch` locais).

## Convenção de Nomes

Coloca o modelo usando o **ID exato do carro** numa destas localizações (por ordem de prioridade):

1. `models/<id>.glb`
2. `models/<id>.gltf`
3. `models/<id>/scene.gltf` (ideal ao extrair um arquivo do Sketchfab)
4. `models/<id>/scene.glb`
5. `models/<id>/<qualquer-ficheiro>.glb` ou `.gltf` (quando existir apenas um modelo nessa subpasta)

Exemplo para o Rimac Nevera:

- `models/rimac-nevera-2023.glb` **ou** `models/rimac-nevera-2023/scene.gltf`

## Ficheiro JSON Opcional (Sidecar)

Podes criar `models/<id>.json` ou `models/<id>/model.json` para ajustar orientação, escala, pintura e créditos:

```json
{
  "rotationY": 180,
  "scale": 1.0,
  "offsetY": 0.0,
  "paintMaterials": ["CarPaint", "Body_Main"],
  "author": "Nome do Autor",
  "source": "https://sketchfab.com/...",
  "license": "CC BY 4.0"
}
```

- `rotationY`: rotação em graus no eixo Y (usa `180` se o carro ficar virado ao contrário).
- `scale`: multiplicador extra após a escala automática pelo comprimento do carro.
- `offsetY`: deslocamento vertical em metros (`0.0` alinha automaticamente o fundo dos pneus ao chão).
- `paintMaterials`: lista opcional com nomes de materiais da carroçaria para troca de cor/acabamento ao vivo.
- `author`, `source`, `license`: créditos opcionais do autor mostrados na descrição do carro.

Depois de adicionares ou alterares modelos em `models/`, reinicia `python3.14 app.py` (ou corre `python3.14 app.py --build-only`) para atualizar a lista embutida no `index.html`.

## Lista Completa de IDs do Catálogo (58 Carros)

| ID do Carro | Marca & Modelo | Ano | Categoria |
|---|---|---:|---|
| `bugatti-chiron-ss-2022` | Bugatti Chiron Super Sport | 2022 | Hipercarro |
| `koenigsegg-jesko-absolut-2023` | Koenigsegg Jesko Absolut | 2023 | Hipercarro |
| `mclaren-p1-2013` | McLaren P1 | 2013 | Hipercarro |
| `ferrari-laferrari-2013` | Ferrari LaFerrari | 2013 | Hipercarro |
| `pagani-huayra-r-2021` | Pagani Huayra R | 2021 | Hipercarro |
| `aston-martin-valkyrie-2022` | Aston Martin Valkyrie | 2022 | Hipercarro |
| `porsche-918-spyder-2014` | Porsche 918 Spyder | 2014 | Hipercarro |
| `rimac-nevera-2023` | Rimac Nevera | 2023 | Hipercarro |
| `ferrari-f40-1987` | Ferrari F40 | 1987 | Superdesportivo |
| `lamborghini-countach-1985` | Lamborghini Countach LP5000 QV | 1985 | Superdesportivo |
| `lamborghini-aventador-svj-2019` | Lamborghini Aventador SVJ | 2019 | Superdesportivo |
| `lamborghini-huracan-sto-2021` | Lamborghini Huracán STO | 2021 | Superdesportivo |
| `porsche-911-gt3-rs-2023` | Porsche 911 GT3 RS (992) | 2023 | Superdesportivo |
| `ferrari-458-italia-2010` | Ferrari 458 Italia | 2010 | Superdesportivo |
| `mclaren-720s-2018` | McLaren 720S | 2018 | Superdesportivo |
| `audi-r8-v10-2022` | Audi R8 V10 Performance | 2022 | Superdesportivo |
| `ford-gt-2017` | Ford GT | 2017 | Superdesportivo |
| `honda-nsx-na1-1991` | Honda NSX (NA1) | 1991 | Superdesportivo |
| `nissan-skyline-gtr-r34-1999` | Nissan Skyline GT-R V-Spec II (R34) | 1999 | Desportivo |
| `nissan-gtr-r35-nismo-2024` | Nissan GT-R NISMO (R35) | 2024 | Desportivo |
| `toyota-supra-mk4-1994` | Toyota Supra RZ (A80 / MK4) | 1994 | Desportivo |
| `mazda-rx7-fd3s-1993` | Mazda RX-7 Spirit R (FD3S) | 1993 | Desportivo |
| `toyota-ae86-trueno-1985` | Toyota Sprinter Trueno GT-Apex (AE86) | 1985 | Desportivo |
| `chevrolet-corvette-c8-z06-2023` | Chevrolet Corvette Z06 (C8) | 2023 | Desportivo |
| `dodge-viper-acr-2017` | Dodge Viper ACR | 2017 | Desportivo |
| `lexus-lfa-2012` | Lexus LFA | 2012 | Desportivo |
| `alpine-a110-r-2023` | Alpine A110 R | 2023 | Desportivo |
| `ford-mustang-boss-429-1969` | Ford Mustang Boss 429 | 1969 | Muscle Car |
| `dodge-charger-rt-1969` | Dodge Charger R/T 440 | 1969 | Muscle Car |
| `dodge-challenger-hellcat-2022` | Dodge Challenger SRT Hellcat Redeye | 2022 | Muscle Car |
| `chevrolet-camaro-zl1-1le-2022` | Chevrolet Camaro ZL1 1LE | 2022 | Muscle Car |
| `ford-mustang-gt500-2022` | Ford Mustang Shelby GT500 | 2022 | Muscle Car |
| `pontiac-firebird-trans-am-1977` | Pontiac Firebird Trans Am | 1977 | Muscle Car |
| `mercedes-300sl-gullwing-1954` | Mercedes-Benz 300 SL Gullwing (W198) | 1954 | Clássico |
| `ferrari-250-gto-1962` | Ferrari 250 GTO | 1962 | Clássico |
| `shelby-cobra-427-1965` | Shelby Cobra 427 S/C | 1965 | Clássico |
| `jaguar-e-type-1961` | Jaguar E-Type Series 1 | 1961 | Clássico |
| `aston-martin-db5-1964` | Aston Martin DB5 | 1964 | Clássico |
| `porsche-911-turbo-930-1975` | Porsche 911 Turbo (930) | 1975 | Clássico |
| `delorean-dmc12-1981` | DeLorean DMC-12 | 1981 | Clássico |
| `tesla-cybertruck-2024` | Tesla Cybertruck Cyberbeast | 2024 | Elétrico |
| `porsche-taycan-turbo-gt-2024` | Porsche Taycan Turbo GT | 2024 | Elétrico |
| `tesla-model-s-plaid-2023` | Tesla Model S Plaid | 2023 | Elétrico |
| `hyundai-ioniq-5-n-2024` | Hyundai IONIQ 5 N | 2024 | Elétrico |
| `lucid-air-sapphire-2024` | Lucid Air Sapphire | 2024 | Elétrico |
| `mercedes-amg-g63-2024` | Mercedes-AMG G 63 | 2024 | SUV & 4x4 |
| `lamborghini-urus-performante-2023` | Lamborghini Urus Performante | 2023 | SUV & 4x4 |
| `land-rover-defender-110-v8-2024` | Land Rover Defender 110 V8 | 2024 | SUV & 4x4 |
| `ford-f150-raptor-r-2024` | Ford F-150 Raptor R | 2024 | SUV & 4x4 |
| `bmw-m3-e30-1990` | BMW M3 Sport Evolution (E30) | 1990 | Sedan & Rally |
| `lancia-delta-integrale-1993` | Lancia Delta HF Integrale Evo II | 1993 | Sedan & Rally |
| `audi-rs6-avant-gt-2024` | Audi RS 6 Avant GT | 2024 | Sedan & Rally |
| `subaru-impreza-22b-sti-1998` | Subaru Impreza 22B STi | 1998 | Sedan & Rally |
| `mitsubishi-lancer-evo-ix-2006` | Mitsubishi Lancer Evolution IX MR | 2006 | Sedan & Rally |
| `alfa-romeo-giulia-gtam-2021` | Alfa Romeo Giulia GTAm | 2021 | Sedan & Rally |
| `volkswagen-golf-gti-mk1-1983` | Volkswagen Golf GTI (Mk1 1.8) | 1983 | Sedan & Rally |
| `bmw-m5-cs-2022` | BMW M5 CS (F90) | 2022 | Sedan & Rally |
| `aston-martin-valour-2024` | Aston Martin Valour | 2024 | Desportivo |
