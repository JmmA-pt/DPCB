# Auto3D Showroom — Base de Dados Automóvel 3D

Showroom interativo em **Three.js + WebGL** ligado a uma base de dados **SQLite** com **58 carros icónicos** distribuídos por 8 categorias (Hipercarros, Superdesportivos, Desportivos, Muscle Cars, Clássicos, Elétricos, SUV & 4x4, Sedan & Rally).

## Funcionalidades Principais

- **Base de Dados SQLite (`database/cars.db`)**: 58 modelos reais com especificações técnicas completas, paletas de cores de fábrica e parâmetros geométricos 3D individuais.
- **Motor 3D Procedural (`public/js/carBuilder.js`)**: Renderiza cada modelo com carroçaria esculpida, habitáculo interior visível, jantes específicas, pinças de travão, difusor, escapes, asas traseiras e detalhes característicos.
- **Interatividade em Tempo Real**:
  - Orbitar, zoom e ângulos pré-definidos (`3/4 Frente`, `Perfil`, `Traseira`, `Topo`, `Roda & Travões`, `Interior`).
  - Abertura animada de portas (Normais, Tesoura/Diédricas e Asa de Gaivota).
  - Faróis escamoteáveis animados (nos clássicos compatíveis) e luzes funcionais.
  - Pintura configurável (cores de fábrica, seletor personalizado e acabamentos Metálico, Sólido, Pérola, Fosco e Inox).
  - 4 ambientes de estúdio (`Estúdio Obsidian`, `Garagem Neon`, `Ciclorama Branco`, `Pôr do Sol`) e modo `Wireframe 3D`.
- **Comparador & Criação de Modelos**: Compare dois carros lado a lado ou adicione novos carros personalizados diretamente para a base de dados SQLite através da interface.

## Como Executar

```powershell
python3.14 server.py --port 8080
```

Depois abra no navegador: `http://127.0.0.1:8080` (ou execute `start_showroom.bat`).

## Testes

```powershell
python3.14 tests/verify_all.py
```
