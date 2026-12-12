import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import vm from 'node:vm';
import { resolveProjectRoot, saveStaticPages } from '../src/build';
import { getBoardsCatalog } from '../src/data/boards';
import { createBoardMapServer } from '../src/server';
import type { BoardType, HardwareBoard, Platform } from '../src/types';

function testStandaloneHtmlBuild(rootDir: string): void {
  const indexPath = saveStaticPages(rootDir);
  const html = fs.readFileSync(indexPath, 'utf-8');
  const css = fs.readFileSync(path.join(rootDir, 'assets', 'styles.css'), 'utf-8');
  const boardsJs = fs.readFileSync(path.join(rootDir, 'assets', 'boards.js'), 'utf-8');
  const appJs = fs.readFileSync(path.join(rootDir, 'assets', 'app.js'), 'utf-8');
  const bundleText = `${html}\n${css}\n${boardsJs}\n${appJs}`;
  const page404 = fs.readFileSync(path.join(rootDir, '404.html'), 'utf-8');

  assert.ok(!bundleText.includes('cdn.jsdelivr.net'), 'Expected zero external CDN scripts');
  assert.ok(!html.includes('<script type="importmap">'), 'Expected no importmap');
  assert.ok(html.includes('./assets/styles.css'), 'Expected external styles.css reference');
  assert.ok(html.includes('./assets/boards.js'), 'Expected external boards.js reference');
  assert.ok(html.includes('./assets/app.js'), 'Expected external app.js reference');

  const htmlIds = new Set(Array.from(html.matchAll(/id=["']([^"']+)["']/g), (m) => String(m[1])));
  const getByIdMatches = Array.from(appJs.matchAll(/getElementById\(["']([^"']+)["']\)/g), (m) => String(m[1]));
  const mustElMatches = Array.from(appJs.matchAll(/mustEl(?:<[^>]+>)?\(["']([^"']+)["']\)/g), (m) => String(m[1]));
  const jsIds = new Set([...getByIdMatches, ...mustElMatches]);
  const dynamicSafe = new Set(['pcbWorldGroup']);
  const missing = Array.from(jsIds).filter((id) => !htmlIds.has(id) && !dynamicSafe.has(id));
  assert.deepEqual(missing, [], `Missing DOM IDs referenced in JS: ${missing.join(', ')}`);
  assert.ok(jsIds.size >= 30, `Expected >= 30 DOM IDs verified, got ${jsIds.size}`);

  // Parse emitted JS modules with Node's JS parser to guarantee valid JS output
  new vm.Script(boardsJs);
  new vm.Script(appJs);

  for (const required of [
    'startMenuOverlay',
    'choosePcBtn',
    'chooseMobileBtn',
    'openAssembleBtn',
    'topAssembleBtn',
    'platformSwitchBtn',
    'slotQuickPicker',
    'enterAssembleMode',
    'openSlotQuickPicker',
    'computeAssembleTotals',
    'assembleTotalsCard',
    'assemblePriceBox',
    'MARKET_PART_PRICES',
    'MARKET_TREND_PROFILES',
    'formatRamCapacity',
    'formatStorageCapacity',
    'boardTypeTabs',
    'boardModelSelect',
    'grid-template-columns: 1fr 440px',
    'mfg-backdrop',
    'UV PHOTOLITHOGRAPHY',
    'DYNAMIC PCB',
    'Dynamic PCB',
    'beauty of Hardware',
    'secretLithoBtn',
    'secretLithoMenuBtn',
    'lithoModal',
    'openLithoModal',
    'renderLithoForgeTab',
    'renderLithoPcbTab',
    'PCB_STEPS',
    'computeForgeMetrics',
    'simulateWaferDies',
    'LITHO_WAVES',
    'LITHO_COMPONENTS',
  ]) {
    assert.ok(bundleText.includes(required), `Expected '${required}' in generated modular build`);
  }

  for (const forbidden of [
    'Click any component or copper circuit trace',
    'catalogSidebar',
    'layerPlanesBtn',
    'layerTracesBtn',
    'layerComponentsBtn',
    'Auto3D',
  ]) {
    assert.ok(!bundleText.includes(forbidden), `Unexpected legacy string '${forbidden}' in generated build`);
  }

  assert.ok(page404.includes('Back to Board Map'), '404.html missing return link');
  console.log(`[PASS] Modular HTML + Vite/TS assets + 404 build verified (${bundleText.length} bytes, ${jsIds.size} DOM IDs).`);
}

function testBoardCatalogIntegrity(): HardwareBoard[] {
  const boards = getBoardsCatalog();
  assert.equal(boards.length, 63, `Expected 63 2018-present boards/modules, found ${boards.length}`);

  const expectedTypes: BoardType[] = ['motherboard', 'gpu', 'cpu', 'ram', 'nvme'];
  const expectedPlatforms: Platform[] = ['pc', 'mobile'];

  for (const plat of expectedPlatforms) {
    const platTypes = new Set(boards.filter((b) => b.platform === plat).map((b) => b.boardType));
    for (const t of expectedTypes) {
      assert.ok(platTypes.has(t), `Platform '${plat}' missing category '${t}'`);
    }
  }

  const ramNames = boards.filter((b) => b.boardType === 'ram').map((b) => b.name);
  assert.ok(ramNames.some((n) => n.includes('DDR4')), 'Expected DDR4 RAM module');
  assert.ok(ramNames.some((n) => n.includes('DDR5')), 'Expected DDR5 RAM module');
  for (const pre2018Id of ['z97_ddr3_atx', 'i7_4790k_cpu', 'ddr3_udimm', 'ddr3l_sodimm', 'gtx_1080_ti_pcb', 'core_i7_6700k_cpu', 'ryzen7_1800x_cpu']) {
    assert.ok(!boards.some((b) => b.id === pre2018Id), `Unexpected pre-2018 hardware '${pre2018Id}'`);
  }

  const boardMap = new Map(boards.map((b) => [b.id, b]));
  for (const expectedId of [
    'dgx_spark_pcb',
    'grace_gb10_soc',
    'z390_ddr4_atx',
    'rtx_2080_ti_pcb',
    'rtx_3090_pcb',
    'rx_6800_xt_pcb',
    'arc_b580_pcb',
    'rtx_5060_ti_pcb',
    'core_i9_9900k_cpu',
    'ryzen9_5950x_cpu',
    'core_i9_13900k_cpu',
    'ryzen5_9600x_cpu',
    'ddr4_sodimm_mobile',
    'ryzen_z1_extreme_apu',
    'apple_a14_soc',
    'blackwell_gb10_gpu',
    'rtx_pro_6000_blackwell',
    'rtx_5080_blackwell',
    'rtx_5070_ti_pcb',
    'rx_9070_xt_pcb',
    'ryzen9_9950x3d_cpu',
    'ryzen7_7800x3d_cpu',
    'ryzen7_5700x3d_cpu',
    'epyc_9755_turin_cpu',
    'lpddr5x_128g_unified',
    'pcie5_nvme_4tb_2280',
  ]) {
    assert.ok(boardMap.has(expectedId), `Expected new hardware model '${expectedId}'`);
  }

  for (const ram of boards.filter((b) => b.boardType === 'ram')) {
    assert.ok((ram.ramCapacityGb ?? 0) > 0, `RAM module '${ram.id}' missing ramCapacityGb`);
  }
  for (const nvme of boards.filter((b) => b.boardType === 'nvme')) {
    assert.ok((nvme.storageCapacityGb ?? 0) > 0, `Storage module '${nvme.id}' missing storageCapacityGb`);
  }

  const mobos = boards.filter((b) => b.boardType === 'motherboard');
  assert.ok(mobos.length >= 10, `Expected >= 10 motherboards, found ${mobos.length}`);

  for (const mobo of mobos) {
    if (!mobo.compat) {
      throw new Error(`Motherboard ${mobo.id} missing compat object`);
    }
    const compat = mobo.compat;
    const checks: Array<[keyof NonNullable<HardwareBoard['compat']>, BoardType]> = [
      ['cpus', 'cpu'],
      ['gpus', 'gpu'],
      ['rams', 'ram'],
      ['nvmes', 'nvme'],
    ];
    for (const [compatKey, expectedType] of checks) {
      const list = compat[compatKey];
      assert.ok(Array.isArray(list) && list.length > 0, `Motherboard ${mobo.id} missing ${compatKey}`);
      for (const pid of list) {
        const part = boardMap.get(pid);
        if (!part) {
          throw new Error(`Motherboard ${mobo.id} references unknown part '${pid}'`);
        }
        assert.equal(part.boardType, expectedType, `Motherboard ${mobo.id} ${compatKey} points to '${part.boardType}'`);
      }
    }
  }

  // Dual-CPU server board check
  const epyc = boardMap.get('epyc_2p_eatx');
  if (!epyc) {
    throw new Error('Missing epyc_2p_eatx board');
  }
  const epycCpuSockets = epyc.components.filter((c) => c.kind === 'cpu_socket');
  assert.equal(epycCpuSockets.length, 2, 'Expected 2 CPU sockets on epyc_2p_eatx');
  assert.ok((epyc.compat?.cpus.length ?? 0) >= 2, 'Expected >= 2 compatible CPUs on epyc_2p_eatx');
  assert.ok(epyc.components.filter((c) => c.kind === 'm2_slot').length >= 2, 'Expected >= 2 NVMe slots on epyc_2p_eatx');

  for (const board of boards) {
    assert.ok(board.width > 0 && board.height > 0);
    assert.ok(!('planes' in board), `Unexpected planes field in ${board.id}`);
    assert.ok(board.essentialSummary && board.tdpPower && board.peakBandwidth && board.voltageRails, `Missing summary specs on ${board.id}`);

    const compIds = board.components.map((c) => c.id);
    const traceIds = board.traces.map((t) => t.id);
    assert.equal(compIds.length, new Set(compIds).size, `Duplicate component IDs in ${board.id}`);
    assert.equal(traceIds.length, new Set(traceIds).size, `Duplicate trace IDs in ${board.id}`);

    const compSet = new Set(compIds);
    for (const tr of board.traces) {
      assert.ok(compSet.has(tr.from), `Unknown trace source '${tr.from}' in ${board.id}`);
      assert.ok(compSet.has(tr.to), `Unknown trace dest '${tr.to}' in ${board.id}`);
      assert.ok(tr.paths.length > 0, `Empty trace paths in ${tr.id}`);
    }
  }

  console.log(`[PASS] Catalog integrity & multi-slot Assemble compatibility verified across ${boards.length} boards (PC + Mobile + NVMe).`);
  return boards;
}

function httpGet(url: string): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    http
      .get(url, (res) => {
        let data = '';
        res.on('data', (chunk) => {
          data += String(chunk);
        });
        res.on('end', () => {
          resolve({ status: res.statusCode ?? 0, body: data });
        });
      })
      .on('error', reject);
  });
}

async function testHttpServer(rootDir: string): Promise<void> {
  const server = createBoardMapServer(rootDir);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    const addr = server.address();
    assert.ok(addr && typeof addr === 'object');
    const base = `http://127.0.0.1:${addr.port}`;

    const rootRes = await httpGet(`${base}/`);
    assert.equal(rootRes.status, 200);
    assert.ok(rootRes.body.includes('DYNAMIC PCB'));

    const healthRes = await httpGet(`${base}/api/health`);
    assert.equal(healthRes.status, 200);
    const health = JSON.parse(healthRes.body) as { ok: boolean; app: string; runtime: string; boards: number };
    assert.equal(health.ok, true);
    assert.equal(health.app, 'Board Map');
    assert.equal(health.runtime, 'TypeScript');
    assert.equal(health.boards, 63);

    const listRes = await httpGet(`${base}/api/boards`);
    assert.equal(listRes.status, 200);
    const listPayload = JSON.parse(listRes.body) as { boards: HardwareBoard[] };
    assert.equal(listPayload.boards.length, 63);

    const boardRes = await httpGet(`${base}/api/boards/epyc_2p_eatx`);
    assert.equal(boardRes.status, 200);
    const board = JSON.parse(boardRes.body) as HardwareBoard;
    assert.equal(board.platform, 'pc');
    assert.ok((board.compat?.nvmes.length ?? 0) >= 3);

    const notFound = await httpGet(`${base}/nonexistent-route`);
    assert.equal(notFound.status, 404);
    console.log('[PASS] TypeScript HTTP server & JSON API endpoints verified.');
  } finally {
    await new Promise<void>((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
  }
}

async function run(): Promise<void> {
  const rootDir = resolveProjectRoot();
  testStandaloneHtmlBuild(rootDir);
  testBoardCatalogIntegrity();
  await testHttpServer(rootDir);
  console.log('ALL BOARD MAP TYPESCRIPT TESTS PASSED.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
