(function () {
    const BOARDS = Array.isArray(window.__BOARDS__) ? window.__BOARDS__ : [];
    const HARDWARE_TYPES = [
        { key: 'motherboard', label: 'Motherboard' },
        { key: 'gpu', label: 'GPU' },
        { key: 'cpu', label: 'CPU' },
        { key: 'ram', label: 'RAM' },
        { key: 'nvme', label: 'NVMe SSD' },
    ];
    const BUS_COLORS = {
        power: '#f59e0b',
        memory: '#38bdf8',
        pcie: '#a78bfa',
        data: '#10b981',
        storage: '#fb7185',
        clock: '#facc15',
        control: '#facc15',
        io: '#2dd4bf',
        audio: '#f472b6',
    };
    const CATEGORY_LABELS = {
        compute: 'Compute / Logic',
        memory: 'Memory',
        power: 'Power / VRM',
        expansion: 'Expansion / Interface',
        storage: 'Storage',
        io: 'I/O & Display',
        control: 'Control / Firmware',
        clock: 'Clocking',
        pcie: 'PCIe Interface',
        data: 'Interconnect',
        chassis: 'Mounting',
    };
    const PCB_THEMES = {
        emerald: {
            boardFill: '#0b4a33',
            boardEdge: '#1b7a55',
            silkscreen: '#e2f5ea',
            gridStroke: 'rgba(255, 255, 255, 0.045)',
        },
        obsidian: {
            boardFill: '#121722',
            boardEdge: '#334155',
            silkscreen: '#cbd5e1',
            gridStroke: 'rgba(255, 255, 255, 0.035)',
        },
        cobalt: {
            boardFill: '#0c2748',
            boardEdge: '#2563eb',
            silkscreen: '#dbeafe',
            gridStroke: 'rgba(147, 197, 253, 0.06)',
        },
        crimson: {
            boardFill: '#451118',
            boardEdge: '#b91c1c',
            silkscreen: '#fee2e2',
            gridStroke: 'rgba(254, 202, 202, 0.05)',
        },
        blueprint: {
            boardFill: '#0a2540',
            boardEdge: '#38bdf8',
            silkscreen: '#bae6fd',
            gridStroke: 'rgba(56, 189, 248, 0.10)',
        },
    };
    const ROLE_COLORS = {
        cpu: '#38bdf8',
        ram: '#34d399',
        gpu: '#a855f7',
        nvme: '#fb7185',
    };
    const ROLE_TITLES = {
        cpu: 'CPU Socket',
        ram: 'RAM Slot',
        gpu: 'GPU / PCIe Slot',
        nvme: 'NVMe Storage Slot',
    };
    const state = {
        mode: 'browse',
        platform: 'pc',
        boardType: BOARDS.length ? BOARDS[0].boardType : 'motherboard',
        boardId: BOARDS.length ? BOARDS[0].id : '',
        assemble: {
            moboId: '',
            slots: {},
            activeSlotId: null,
            inspectPartId: null,
        },
        selectedKind: null,
        selectedId: null,
        theme: 'emerald',
        layers: {
            xray: false,
            silkscreen: true,
            vias: true,
            flow: true,
        },
        pan: { x: 0, y: 0, scale: 1 },
        dragging: false,
        dragStart: { x: 0, y: 0, panX: 0, panY: 0 },
        dragMoved: false,
    };
    const MARKET_TREND_PROFILES = {
        spot: {
            label: 'Current Spot Avg (2025/26)',
            note: 'Weighted retail/distributor averages with tight Blackwell & DDR5/Gen5 NAND supply.',
            multByType: { motherboard: 1.0, gpu: 1.0, cpu: 1.0, ram: 1.0, nvme: 1.0 },
        },
        ai_boom: {
            label: 'AI & Memory Boom (+Surge)',
            note: 'Simulated AI cluster scarcity: GPUs +22%, DRAM +26%, Gen5 NVMe +18%, Flagship CPUs +10%.',
            multByType: { motherboard: 1.06, gpu: 1.22, cpu: 1.10, ram: 1.26, nvme: 1.18 },
        },
        holiday_dip: {
            label: 'Seasonal Promo / Oversupply (-Dip)',
            note: 'Channel inventory clearance & bundle rebates pulling street prices ~14% lower.',
            multByType: { motherboard: 0.86, gpu: 0.88, cpu: 0.85, ram: 0.84, nvme: 0.86 },
        },
        msrp: {
            label: 'Launch MSRP Baseline',
            note: 'Day-one manufacturer suggested retail baseline before street markups or depreciation.',
            multByType: { motherboard: 1.0, gpu: 1.0, cpu: 1.0, ram: 1.0, nvme: 1.0 },
        },
    };
    const MARKET_PART_PRICES = {
        x870e_atx: { avgUsd: 479, msrpUsd: 499, trendPct: -4.0, driver: 'Steady AM5 Enthusiast Supply' },
        b760m_matx: { avgUsd: 169, msrpUsd: 189, trendPct: -10.6, driver: 'LGA1700 Channel Discounts' },
        b650i_itx: { avgUsd: 259, msrpUsd: 279, trendPct: -7.2, driver: 'ITX Niche Price Hold' },
        b550_ddr4_atx: { avgUsd: 119, msrpUsd: 159, trendPct: -25.2, driver: 'Mature AM4 Value Clearance' },
        z97_ddr3_atx: { avgUsd: 65, msrpUsd: 189, trendPct: -65.6, driver: 'Legacy Secondary Refurb' },
        epyc_2p_eatx: { avgUsd: 1280, msrpUsd: 1350, trendPct: -5.2, driver: 'Enterprise OEM Lead Stable' },
        dgx_spark_pcb: { avgUsd: 1299, msrpUsd: 1199, trendPct: 8.3, driver: 'Compact AI Workstation Demand' },
        zenbook_mobile_pcb: { avgUsd: 540, msrpUsd: 590, trendPct: -8.5, driver: 'OEM Service Board Avg' },
        smartphone_mainboard: { avgUsd: 310, msrpUsd: 340, trendPct: -8.8, driver: 'Flagship Mobile Logic BOM' },
        handheld_tablet_pcb: { avgUsd: 290, msrpUsd: 320, trendPct: -9.4, driver: 'APU Handheld Mainboard Avg' },
        rtx_5090_pcb: { avgUsd: 2450, msrpUsd: 1999, trendPct: 22.6, driver: 'AI / 32GB GDDR7 Scarcity Premium' },
        rtx_pro_6000_blackwell: { avgUsd: 7950, msrpUsd: 7500, trendPct: 6.0, driver: 'Workstation 96GB ECC Demand' },
        rtx_5080_blackwell: { avgUsd: 1120, msrpUsd: 999, trendPct: 12.1, driver: 'Tight Enthusiast Street Stock' },
        rtx_5070_ti_pcb: { avgUsd: 810, msrpUsd: 749, trendPct: 8.1, driver: 'High 1440p/4K Retail Turnover' },
        rx_9070_xt_pcb: { avgUsd: 615, msrpUsd: 599, trendPct: 2.7, driver: 'Strong RDNA 4 Price/Perf Demand' },
        rx_7900_xtx_pcb: { avgUsd: 849, msrpUsd: 999, trendPct: -15.0, driver: 'Prev-Gen Flagship Price Drop' },
        rtx_4070s_pcb: { avgUsd: 569, msrpUsd: 599, trendPct: -5.0, driver: 'Mid-Tier Inventory Softening' },
        h100_sxm_gpu: { avgUsd: 26500, msrpUsd: 29999, trendPct: -11.7, driver: 'Data-Center Hopper Ease vs Blackwell' },
        blackwell_gb10_gpu: { avgUsd: 900, msrpUsd: 800, trendPct: 12.5, driver: 'Co-Packaged AI Tensor Allocation' },
        mobile_mxm_gpu: { avgUsd: 640, msrpUsd: 750, trendPct: -14.7, driver: 'Laptop MXM Replacement Market' },
        mobile_tbdr_gpu: { avgUsd: 115, msrpUsd: 125, trendPct: -8.0, driver: 'Integrated SoC Silicon Allocation' },
        ryzen9_9950x3d_cpu: { avgUsd: 699, msrpUsd: 699, trendPct: 0.0, driver: 'Balanced Flagship X3D Demand' },
        ryzen7_9800x3d_cpu: { avgUsd: 489, msrpUsd: 479, trendPct: 2.1, driver: 'Top Gaming CPU Sell-Through' },
        zen5_cpu_pkg: { avgUsd: 589, msrpUsd: 649, trendPct: -9.2, driver: 'Post-Launch Retailer Rebates' },
        ryzen7_7800x3d_cpu: { avgUsd: 389, msrpUsd: 449, trendPct: -13.4, driver: 'Previous-Gen X3D Discounting' },
        ryzen7_5700x3d_cpu: { avgUsd: 199, msrpUsd: 249, trendPct: -20.1, driver: 'AM4 Upgrade Best-Seller' },
        r7_5800x3d_cpu: { avgUsd: 279, msrpUsd: 449, trendPct: -37.9, driver: 'End-of-Line Scarcity Stabilization' },
        core_i9_14900ks_cpu: { avgUsd: 579, msrpUsd: 689, trendPct: -16.0, driver: 'LGA1700 Clearance Markdowns' },
        arl_cpu_pkg: { avgUsd: 549, msrpUsd: 589, trendPct: -6.8, driver: 'Arrow Lake Street Normalization' },
        i7_4790k_cpu: { avgUsd: 58, msrpUsd: 339, trendPct: -82.9, driver: 'Legacy Used Silicon Market' },
        epyc_9755_turin_cpu: { avgUsd: 11200, msrpUsd: 10850, trendPct: 3.2, driver: 'Cloud Hyperscale 128C Ramp' },
        epyc_9654_cpu: { avgUsd: 7850, msrpUsd: 11805, trendPct: -33.5, driver: 'Genoa Transition Pricing' },
        tr_7995wx_cpu: { avgUsd: 9650, msrpUsd: 9999, trendPct: -3.5, driver: 'HEDT Workstation Contract Pricing' },
        grace_gb10_soc: { avgUsd: 950, msrpUsd: 850, trendPct: 11.8, driver: 'Edge Supercomputer SoC Allocation' },
        m4_max_cpu: { avgUsd: 690, msrpUsd: 690, trendPct: 0.0, driver: 'Captive 3nm SoC BOM Estimate' },
        snapdragon_8_soc: { avgUsd: 210, msrpUsd: 200, trendPct: 5.0, driver: 'TSMC 3nm Mobile Wafer Inflation' },
        ddr5_64g_udimm: { avgUsd: 215, msrpUsd: 188, trendPct: 14.4, driver: 'DDR5 Spot Contract Uptrend' },
        ddr5_udimm: { avgUsd: 168, msrpUsd: 154, trendPct: 9.1, driver: 'High-Clock 8000MT/s IC Binning' },
        ddr5_rdimm: { avgUsd: 685, msrpUsd: 616, trendPct: 11.2, driver: 'AI Server RDIMM Supply Tightness' },
        ddr4_32g_udimm: { avgUsd: 68, msrpUsd: 64, trendPct: 6.3, driver: 'DDR4 Fab Reallocation Tightening' },
        ddr4_udimm: { avgUsd: 64, msrpUsd: 61, trendPct: 4.9, driver: 'Steady Legacy Kit Pricing' },
        ddr4_rdimm: { avgUsd: 145, msrpUsd: 165, trendPct: -12.1, driver: 'Decommissioned Fleet Surplus' },
        ddr3_udimm: { avgUsd: 18, msrpUsd: 50, trendPct: -64.0, driver: 'Legacy Refurbished Commodity' },
        ddr3l_sodimm: { avgUsd: 16, msrpUsd: 45, trendPct: -64.4, driver: 'Legacy Laptop Pull Surplus' },
        ddr5_camm2_mobile: { avgUsd: 185, msrpUsd: 170, trendPct: 8.8, driver: 'Early CAMM2 Low-Volume Premium' },
        lpddr5x_pop_ram: { avgUsd: 78, msrpUsd: 72, trendPct: 8.3, driver: 'Mobile PoP DRAM Spot Rise' },
        lpddr5x_128g_unified: { avgUsd: 380, msrpUsd: 330, trendPct: 15.2, driver: 'Wide Co-Packaged LPDDR5X Surge' },
        pcie5_nvme_4tb_2280: { avgUsd: 529, msrpUsd: 445, trendPct: 18.9, driver: '3D NAND & Gen5 Controller Surge' },
        pcie5_nvme_2280: { avgUsd: 269, msrpUsd: 240, trendPct: 12.1, driver: 'NAND Wafer Price Rebound' },
        pcie4_nvme_4tb_2280: { avgUsd: 299, msrpUsd: 264, trendPct: 13.3, driver: 'High-Capacity TLC NAND Climb' },
        pcie4_nvme_2280: { avgUsd: 149, msrpUsd: 130, trendPct: 14.6, driver: 'Mainstream SSD Spot Uptick' },
        pcie3_nvme_2280: { avgUsd: 69, msrpUsd: 64, trendPct: 7.8, driver: 'Entry NAND Floor Rising' },
        nvme_2230_mobile: { avgUsd: 109, msrpUsd: 100, trendPct: 9.0, driver: 'Compact 2230 Handheld Demand' },
        ufs4_bga_mobile: { avgUsd: 74, msrpUsd: 69, trendPct: 7.2, driver: 'Mobile UFS 4.0 Contract Firming' },
        z390_ddr4_atx: { avgUsd: 135, msrpUsd: 219, trendPct: -38.4, driver: '2018 LGA1151 Enthusiast Secondary' },
        gtx_1080_ti_pcb: { avgUsd: 185, msrpUsd: 699, trendPct: -73.5, driver: '2017 Pascal Classic Used Market' },
        rtx_2080_ti_pcb: { avgUsd: 295, msrpUsd: 999, trendPct: -70.5, driver: '2018 Turing Used Value' },
        rtx_3090_pcb: { avgUsd: 780, msrpUsd: 1499, trendPct: -48.0, driver: '24GB Local AI / VRAM Resale Strength' },
        rx_6800_xt_pcb: { avgUsd: 390, msrpUsd: 649, trendPct: -39.9, driver: '16GB RDNA 2 Midrange Resale' },
        arc_b580_pcb: { avgUsd: 269, msrpUsd: 249, trendPct: 8.0, driver: 'Strong Battlemage 12GB Street Demand' },
        rtx_5060_ti_pcb: { avgUsd: 449, msrpUsd: 429, trendPct: 4.7, driver: '16GB Mainstream Blackwell Demand' },
        core_i7_6700k_cpu: { avgUsd: 72, msrpUsd: 350, trendPct: -79.4, driver: '2015 Skylake Legacy Market' },
        core_i9_9900k_cpu: { avgUsd: 219, msrpUsd: 488, trendPct: -55.1, driver: 'LGA1151 Collector Drop-In Floor' },
        ryzen7_1800x_cpu: { avgUsd: 65, msrpUsd: 499, trendPct: -87.0, driver: '2017 Zen 1 Legacy Resale' },
        ryzen9_5950x_cpu: { avgUsd: 329, msrpUsd: 799, trendPct: -58.8, driver: 'AM4 16-Core Workstation Value' },
        core_i9_13900k_cpu: { avgUsd: 429, msrpUsd: 589, trendPct: -27.2, driver: 'Raptor Lake Street Discounting' },
        ryzen5_9600x_cpu: { avgUsd: 229, msrpUsd: 279, trendPct: -17.9, driver: 'Zen 5 Mainstream Promo Drop' },
        ddr4_sodimm_mobile: { avgUsd: 34, msrpUsd: 69, trendPct: -50.7, driver: 'Laptop DDR4-3200 Upgrade Avg' },
        ryzen_z1_extreme_apu: { avgUsd: 240, msrpUsd: 260, trendPct: -7.7, driver: 'Handheld 4nm APU Tray Estimate' },
        apple_a14_soc: { avgUsd: 120, msrpUsd: 140, trendPct: -14.3, driver: '5nm Mobile Logic BOM Avg' },
    };
    let marketTrendMode = 'spot';
    function getPartMarketQuote(part, trendMode = marketTrendMode) {
        const fallbackByType = {
            motherboard: { avgUsd: 249, msrpUsd: 269, trendPct: -7.4, driver: 'Category Motherboard Avg' },
            gpu: { avgUsd: 799, msrpUsd: 749, trendPct: 6.7, driver: 'Category GPU Avg' },
            cpu: { avgUsd: 429, msrpUsd: 459, trendPct: -6.5, driver: 'Category CPU Avg' },
            ram: { avgUsd: 149, msrpUsd: 139, trendPct: 7.2, driver: 'Category Memory Avg' },
            nvme: { avgUsd: 159, msrpUsd: 145, trendPct: 9.7, driver: 'Category Storage Avg' },
        };
        const base = MARKET_PART_PRICES[part.id] || fallbackByType[part.boardType] || fallbackByType.motherboard;
        if (trendMode === 'msrp') {
            return {
                priceUsd: base.msrpUsd,
                msrpUsd: base.msrpUsd,
                effectiveTrendPct: 0,
                driver: 'Launch MSRP Reference',
            };
        }
        const mult = MARKET_TREND_PROFILES[trendMode].multByType[part.boardType] ?? 1.0;
        const priceUsd = Math.max(10, Math.round(base.avgUsd * mult));
        const effectiveTrendPct = ((priceUsd - base.msrpUsd) / Math.max(1, base.msrpUsd)) * 100;
        return {
            priceUsd,
            msrpUsd: base.msrpUsd,
            effectiveTrendPct,
            driver: base.driver,
        };
    }
    function formatTrendBadge(trendPct) {
        if (Math.abs(trendPct) < 0.8) {
            return { text: '● Flat vs MSRP', cls: 'flat' };
        }
        const sign = trendPct > 0 ? '+' : '';
        const arrow = trendPct > 0 ? '↗' : '↘';
        return {
            text: `${arrow} ${sign}${trendPct.toFixed(1)}% vs MSRP`,
            cls: trendPct > 0 ? 'up' : 'down',
        };
    }
    const lithoState = {
        open: false,
        tab: 'process',
        stepIndex: 3,
        wavelengthKey: 'euv',
        autoPlay: false,
        timerId: null,
        waferStageIndex: 1,
        waferDiePreset: 'gpu_flagship',
        waferDefectRate: 0.05,
        selectedWaferDieIdx: null,
        componentKey: 'motherboard',
        pcbStepIndex: 1,
        pcbClassKey: 'mobo_8l',
        pcbAutoPlay: false,
        forge: {
            stage: 0,
            completedMax: 0,
            crystalOrientation: '100',
            cleanroomIso: 'iso1',
            spinRpm: 3000,
            waveKey: 'euv',
            diePreset: 'cpu_ccd',
            doseMj: 35,
            focusNm: 0,
            etchMode: 'gaa',
            probed: false,
            selectedDieIdx: null,
        },
    };
    function mustEl(id) {
        const node = document.getElementById(id);
        if (!node) {
            throw new Error(`Missing required DOM element #${id}`);
        }
        return node;
    }
    const el = {
        startMenuOverlay: mustEl('startMenuOverlay'),
        choosePcBtn: mustEl('choosePcBtn'),
        chooseMobileBtn: mustEl('chooseMobileBtn'),
        openAssembleBtn: mustEl('openAssembleBtn'),
        pcBoardCount: mustEl('pcBoardCount'),
        mobileBoardCount: mustEl('mobileBoardCount'),
        assembleMoboCount: mustEl('assembleMoboCount'),
        platformSwitchBtn: mustEl('platformSwitchBtn'),
        platformPillLabel: mustEl('platformPillLabel'),
        topAssembleBtn: mustEl('topAssembleBtn'),
        hardwareMenu: mustEl('hardwareMenu'),
        workspace: mustEl('workspaceShell'),
        toggleSpecsBtn: mustEl('toggleSpecsBtn'),
        boardTypeTabs: mustEl('boardTypeTabs'),
        boardModelSelect: mustEl('boardModelSelect'),
        zoomOutBtn: mustEl('zoomOutBtn'),
        zoomInBtn: mustEl('zoomInBtn'),
        zoomFitBtn: mustEl('zoomFitBtn'),
        zoomReadout: mustEl('zoomReadout'),
        pcbStage: mustEl('pcbStage'),
        pcbSvg: mustEl('pcbSvg'),
        pcbTooltip: mustEl('pcbTooltip'),
        slotQuickPicker: mustEl('slotQuickPicker'),
        overlayType: mustEl('overlayType'),
        overlayFormFactor: mustEl('overlayFormFactor'),
        overlayLayers: mustEl('overlayLayers'),
        overlayTitle: mustEl('overlayTitle'),
        overlaySubtitle: mustEl('overlaySubtitle'),
        layerXrayBtn: mustEl('layerXrayBtn'),
        layerSilkBtn: mustEl('layerSilkBtn'),
        layerViasBtn: mustEl('layerViasBtn'),
        layerFlowBtn: mustEl('layerFlowBtn'),
        pcbThemeSelect: mustEl('pcbThemeSelect'),
        clearSelectionBtn: mustEl('clearSelectionBtn'),
        inspectorHost: mustEl('inspectorHost'),
        secretLithoBtn: mustEl('secretLithoBtn'),
        secretLithoMenuBtn: mustEl('secretLithoMenuBtn'),
        lithoModal: mustEl('lithoModal'),
        closeLithoModalBtn: mustEl('closeLithoModalBtn'),
        lithoTabBar: mustEl('lithoTabBar'),
        lithoBody: mustEl('lithoBody'),
    };
    function svgEl(tag, attrs, children) {
        const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
        if (attrs) {
            for (const [k, v] of Object.entries(attrs)) {
                if (v !== undefined && v !== null)
                    node.setAttribute(k, String(v));
            }
        }
        if (Array.isArray(children)) {
            for (const ch of children) {
                if (ch)
                    node.appendChild(ch);
            }
        }
        return node;
    }
    function svgText(x, y, text, attrs) {
        const t = svgEl('text', Object.assign({ x, y }, attrs || {}));
        t.textContent = text;
        return t;
    }
    function formatRamCapacity(gb) {
        if (gb <= 0)
            return '0 GB';
        if (gb >= 1024 && gb % 1024 === 0) {
            return `${gb.toLocaleString()} GB (${gb / 1024} TB)`;
        }
        return `${gb.toLocaleString()} GB`;
    }
    function formatStorageCapacity(gb) {
        if (gb <= 0)
            return '0 GB';
        if (gb >= 1000) {
            const tb = gb / 1000;
            const tbText = Number.isInteger(tb) ? `${tb}` : tb.toFixed(2).replace(/\.?0+$/, '');
            return `${tbText} TB (${gb.toLocaleString()} GB)`;
        }
        return `${gb.toLocaleString()} GB`;
    }
    function formatPartChoiceLabel(part) {
        const capParts = [];
        if (part.ramCapacityGb)
            capParts.push(formatRamCapacity(part.ramCapacityGb));
        if (part.storageCapacityGb)
            capParts.push(part.storageCapacityGb >= 1000 ? `${part.storageCapacityGb / 1000} TB` : `${part.storageCapacityGb} GB`);
        if (part.tdpWatts && (part.boardType === 'cpu' || part.boardType === 'gpu')) {
            capParts.push(`${part.tdpWatts}W`);
        }
        const quote = getPartMarketQuote(part);
        capParts.push(`~$${quote.priceUsd.toLocaleString()}`);
        return `${part.name} [${capParts.join(' • ')}]`;
    }
    function computeAssembleTotals(mobo, slots) {
        let totalWatts = mobo.tdpWatts || 35;
        let totalRamGb = 0;
        let ramSticks = 0;
        let totalStorageGb = 0;
        let storageDrives = 0;
        let cpuCount = 0;
        let cpuTotal = 0;
        let gpuCount = 0;
        let gpuTotal = 0;
        let ramSlotsTotal = 0;
        let storageSlotsTotal = 0;
        const moboQuote = getPartMarketQuote(mobo);
        const moboUsd = moboQuote.priceUsd;
        let totalMarketUsd = moboUsd;
        let totalMsrpUsd = moboQuote.msrpUsd;
        let cpuUsd = 0;
        let gpuUsd = 0;
        let ramUsd = 0;
        let nvmeUsd = 0;
        for (const slot of slots) {
            if (slot.role === 'cpu')
                cpuTotal++;
            else if (slot.role === 'gpu')
                gpuTotal++;
            else if (slot.role === 'ram')
                ramSlotsTotal++;
            else if (slot.role === 'nvme')
                storageSlotsTotal++;
            const part = getBoardById(state.assemble.slots[slot.componentId]);
            if (!part)
                continue;
            const partQuote = getPartMarketQuote(part);
            totalMarketUsd += partQuote.priceUsd;
            totalMsrpUsd += partQuote.msrpUsd;
            totalWatts += part.tdpWatts || 0;
            if (slot.role === 'cpu') {
                cpuCount++;
                cpuUsd += partQuote.priceUsd;
            }
            else if (slot.role === 'gpu') {
                gpuCount++;
                gpuUsd += partQuote.priceUsd;
            }
            else if (slot.role === 'ram') {
                ramSticks++;
                totalRamGb += part.ramCapacityGb || 0;
                ramUsd += partQuote.priceUsd;
            }
            else if (slot.role === 'nvme') {
                storageDrives++;
                totalStorageGb += part.storageCapacityGb || 0;
                nvmeUsd += partQuote.priceUsd;
            }
        }
        const priceDeltaPct = totalMsrpUsd > 0 ? ((totalMarketUsd - totalMsrpUsd) / totalMsrpUsd) * 100 : 0;
        let recommendedPsuLabel = '';
        if (mobo.platform === 'mobile') {
            recommendedPsuLabel = totalWatts <= 30 ? 'Fast Charge / PD' : `${Math.ceil((totalWatts * 1.2) / 10) * 10}W USB-PD / Adapter`;
        }
        else if (mobo.id === 'dgx_spark_pcb') {
            recommendedPsuLabel = '240W USB-PD EPR';
        }
        else {
            const psuWatts = Math.max(450, Math.ceil((totalWatts * 1.25) / 50) * 50);
            recommendedPsuLabel = `Rec. ${psuWatts}W PSU`;
        }
        return {
            totalWatts,
            recommendedPsuLabel,
            totalRamGb,
            ramSticks,
            totalStorageGb,
            storageDrives,
            cpuCount,
            cpuTotal,
            gpuCount,
            gpuTotal,
            ramSlotsTotal,
            storageSlotsTotal,
            totalMarketUsd,
            totalMsrpUsd,
            priceDeltaPct,
            moboUsd,
            cpuUsd,
            gpuUsd,
            ramUsd,
            nvmeUsd,
        };
    }
    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }
    function getBoardById(id) {
        if (!id)
            return null;
        return BOARDS.find((b) => b.id === id) || null;
    }
    function getMotherboards() {
        return BOARDS.filter((b) => b.boardType === 'motherboard' && Boolean(b.compat));
    }
    function isGpuSlotComponent(comp) {
        if (comp.kind === 'pcie_slot') {
            return /gpu|x16|mxm/i.test(comp.name) || comp.id.includes('x16') || comp.id.startsWith('pcie_s');
        }
        return comp.id === 'lap_dgpu';
    }
    function isNvmeSlotComponent(comp) {
        if (comp.kind === 'm2_slot') {
            return !/wi-fi|wifi|bluetooth/i.test(comp.name);
        }
        return comp.id === 'ph_ufs';
    }
    function isRamSlotComponent(comp) {
        if (comp.kind === 'dimm_slot' || comp.kind === 'ram_slot')
            return true;
        if (comp.kind === 'dram_ic') {
            return !/ufs|nand|rom/i.test(comp.name) && comp.id !== 'ph_ufs';
        }
        return false;
    }
    function getMotherboardSlots(mobo) {
        const compat = mobo.compat || {
            cpus: [],
            gpus: [],
            rams: [],
            nvmes: [],
            socketLabel: 'Matched Socket',
            gpuSlotLabel: 'Matched GPU Slot',
            ramSlotLabel: 'Matched RAM',
            nvmeSlotLabel: 'Matched NVMe',
        };
        const slots = [];
        // 1. CPU sockets (supports dual-CPU boards like EPYC 2P E-ATX)
        const cpuComps = mobo.components.filter((c) => c.kind === 'cpu_socket');
        const cpuTargets = cpuComps.length
            ? cpuComps
            : mobo.components.filter((c) => c.kind === 'gpu_die' && /soc|apu|cpu/i.test(c.name));
        cpuTargets.forEach((c, idx) => {
            slots.push({
                componentId: c.id,
                role: 'cpu',
                label: c.name,
                designator: c.designator,
                compatLabel: compat.socketLabel,
                options: compat.cpus || [],
                allowEmpty: idx > 0,
            });
        });
        // 2. RAM slots
        const ramTargets = mobo.components.filter(isRamSlotComponent);
        if (ramTargets.length) {
            ramTargets.forEach((c, idx) => {
                slots.push({
                    componentId: c.id,
                    role: 'ram',
                    label: c.name,
                    designator: c.designator,
                    compatLabel: compat.ramSlotLabel,
                    options: compat.rams || [],
                    allowEmpty: idx > 0,
                });
            });
        }
        else if ((compat.rams || []).length) {
            // PoP stacked LPDDR5X on smartphone SoC
            slots.push({
                componentId: '__ram_pop__',
                role: 'ram',
                label: 'Stacked PoP Memory Channel',
                designator: 'POP_RAM',
                compatLabel: compat.ramSlotLabel,
                options: compat.rams || [],
                allowEmpty: false,
            });
        }
        // 3. GPU slots
        const gpuTargets = mobo.components.filter(isGpuSlotComponent);
        if (gpuTargets.length) {
            gpuTargets.forEach((c, idx) => {
                slots.push({
                    componentId: c.id,
                    role: 'gpu',
                    label: c.name,
                    designator: c.designator,
                    compatLabel: compat.gpuSlotLabel,
                    options: compat.gpus || [],
                    allowEmpty: idx > 0,
                });
            });
        }
        else if ((compat.gpus || []).length) {
            slots.push({
                componentId: '__igpu__',
                role: 'gpu',
                label: 'Integrated SoC / APU Graphics',
                designator: 'iGPU',
                compatLabel: compat.gpuSlotLabel,
                options: compat.gpus || [],
                allowEmpty: false,
            });
        }
        // 4. NVMe / UFS Storage slots
        const nvmeTargets = mobo.components.filter(isNvmeSlotComponent);
        nvmeTargets.forEach((c, idx) => {
            slots.push({
                componentId: c.id,
                role: 'nvme',
                label: c.name,
                designator: c.designator,
                compatLabel: compat.nvmeSlotLabel,
                options: compat.nvmes || [],
                allowEmpty: idx > 0,
            });
        });
        return slots;
    }
    function findSlotByComponentId(mobo, compId) {
        return getMotherboardSlots(mobo).find((s) => s.componentId === compId) || null;
    }
    function syncAssembleDefaults(moboId, resetSlots = false) {
        const mobos = getMotherboards();
        const mobo = mobos.find((m) => m.id === moboId) || mobos[0] || null;
        if (!mobo)
            return null;
        const changedMobo = state.assemble.moboId !== mobo.id;
        state.assemble.moboId = mobo.id;
        const slots = getMotherboardSlots(mobo);
        const nextMap = changedMobo || resetSlots ? {} : { ...state.assemble.slots };
        const seenPrimary = { cpu: false, ram: false, gpu: false, nvme: false };
        for (const slot of slots) {
            const currentVal = nextMap[slot.componentId];
            const valid = Boolean(currentVal && slot.options.includes(currentVal));
            if (slot.role === 'cpu') {
                // Populate ALL CPU sockets (e.g. Socket 0 & Socket 1 on 2P board) by default when switching mobo
                if (changedMobo || resetSlots) {
                    nextMap[slot.componentId] = slot.options[0] || '';
                }
                else if (currentVal !== '' && !valid) {
                    nextMap[slot.componentId] = slot.options[0] || '';
                }
                seenPrimary.cpu = true;
            }
            else if (!seenPrimary[slot.role]) {
                seenPrimary[slot.role] = true;
                nextMap[slot.componentId] = valid ? currentVal : (slot.options[0] || '');
            }
            else {
                if (currentVal && !valid) {
                    nextMap[slot.componentId] = '';
                }
                else if (nextMap[slot.componentId] === undefined) {
                    nextMap[slot.componentId] = '';
                }
            }
        }
        state.assemble.slots = nextMap;
        if (state.assemble.activeSlotId && !slots.some((s) => s.componentId === state.assemble.activeSlotId)) {
            state.assemble.activeSlotId = null;
        }
        const mountedIds = Object.values(nextMap).filter(Boolean);
        if (state.assemble.inspectPartId && !mountedIds.includes(state.assemble.inspectPartId)) {
            state.assemble.inspectPartId = null;
        }
        return mobo;
    }
    function getActiveBoard() {
        if (state.mode === 'assemble') {
            const mobo = syncAssembleDefaults(state.assemble.moboId);
            if (state.assemble.inspectPartId) {
                const part = getBoardById(state.assemble.inspectPartId);
                if (part)
                    return part;
            }
            if (mobo)
                return mobo;
        }
        return getBoardById(state.boardId) || BOARDS[0] || null;
    }
    function getComponentById(board, id) {
        return board && id ? board.components.find((c) => c.id === id) || null : null;
    }
    function getTraceById(board, id) {
        return board && id ? board.traces.find((t) => t.id === id) || null : null;
    }
    function getConnectedTraceIds(board, compId) {
        if (!board || !compId)
            return new Set();
        const ids = new Set();
        for (const tr of board.traces) {
            if (tr.from === compId || tr.to === compId)
                ids.add(tr.id);
        }
        return ids;
    }
    function getBusColor(busType) {
        return BUS_COLORS[busType] || '#38bdf8';
    }
    /* ======================== 2D COMPONENT DRAWING ======================== */
    function drawComponentGraphic(comp, theme, isSlotTarget) {
        const g = svgEl('g', {
            class: `pcb-comp${isSlotTarget ? ' is-slot-target' : ''}`,
            'data-comp-id': comp.id,
        });
        const { x, y, w, h, kind, designator, hasHeatsink, heatsinkLabel, meta } = comp;
        const cx = x + w / 2;
        const cy = y + h / 2;
        g.appendChild(svgEl('rect', { x: x - 3, y: y - 3, width: w + 6, height: h + 6, fill: 'transparent' }));
        if (kind === 'mounting_hole') {
            const r = Math.min(w, h) * 0.48;
            g.appendChild(svgEl('circle', { cx, cy, r, fill: '#d4af37', stroke: '#856404', 'stroke-width': 1.2 }));
            for (let i = 0; i < 8; i++) {
                const a = (i * Math.PI) / 4;
                g.appendChild(svgEl('circle', { cx: cx + Math.cos(a) * (r * 0.72), cy: cy + Math.sin(a) * (r * 0.72), r: 1.3, fill: '#1e293b' }));
            }
            g.appendChild(svgEl('circle', { cx, cy, r: r * 0.44, fill: '#05080e', stroke: '#fef08a', 'stroke-width': 0.8 }));
        }
        else if (kind === 'cpu_socket') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 10, fill: '#1f2937', stroke: '#94a3b8', 'stroke-width': 2.5 }));
            g.appendChild(svgEl('rect', { x: x + 8, y: y + 8, width: w - 16, height: h - 16, rx: 6, fill: '#cbd5e1', stroke: '#64748b', 'stroke-width': 1.5 }));
            g.appendChild(svgEl('rect', { x: x + 22, y: y + 22, width: w - 44, height: h - 44, rx: 4, fill: '#0f172a', stroke: '#d4af37', 'stroke-width': 1.4 }));
            g.appendChild(svgEl('polygon', { points: `${x + 12},${y + 12} ${x + 28},${y + 12} ${x + 12},${y + 28}`, fill: '#facc15' }));
            const padStartX = x + 30;
            const padStartY = y + 30;
            const padSpanW = w - 60;
            const padSpanH = h - 60;
            for (let r = 0; r < 10; r++) {
                for (let c = 0; c < 10; c++) {
                    if (r >= 3 && r <= 6 && c >= 3 && c <= 6)
                        continue;
                    const px = padStartX + (c + 0.5) * (padSpanW / 10);
                    const py = padStartY + (r + 0.5) * (padSpanH / 10);
                    g.appendChild(svgEl('rect', { x: px - 2.2, y: py - 2.2, width: 4.4, height: 4.4, rx: 0.7, fill: '#eab308', opacity: 0.85 }));
                }
            }
            g.appendChild(svgEl('rect', { x: cx - 26, y: cy - 26, width: 52, height: 52, rx: 4, fill: '#1e293b', stroke: '#475569', 'stroke-width': 1 }));
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 4; c++) {
                    g.appendChild(svgEl('rect', { x: cx - 19 + c * 10, y: cy - 16 + r * 12, width: 7, height: 5, rx: 1, fill: '#b45309', stroke: '#fde68a', 'stroke-width': 0.5 }));
                }
            }
            g.appendChild(svgEl('path', {
                d: `M ${x + w + 2},${y + 26} L ${x + w + 9},${y + 26} L ${x + w + 9},${y + h - 22} L ${x + w + 2},${y + h - 22}`,
                fill: 'none', stroke: '#cbd5e1', 'stroke-width': 3, 'stroke-linecap': 'round',
            }));
            g.appendChild(svgText(cx, cy + 3, designator, { 'text-anchor': 'middle', fill: '#f8fafc', 'font-size': 12, 'font-weight': 800, 'letter-spacing': '0.08em' }));
        }
        else if (kind === 'gpu_die') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 10, fill: '#064e3b', stroke: '#34d399', 'stroke-width': 2 }));
            for (let i = 0; i < 9; i++) {
                const px = x + 22 + i * ((w - 44) / 8);
                g.appendChild(svgEl('rect', { x: px - 4, y: y + 10, width: 8, height: 5, rx: 1, fill: '#b45309', stroke: '#fde68a', 'stroke-width': 0.5 }));
                g.appendChild(svgEl('rect', { x: px - 4, y: y + h - 15, width: 8, height: 5, rx: 1, fill: '#b45309', stroke: '#fde68a', 'stroke-width': 0.5 }));
            }
            for (let i = 0; i < 7; i++) {
                const py = y + 32 + i * ((h - 64) / 6);
                g.appendChild(svgEl('rect', { x: x + 10, y: py - 4, width: 5, height: 8, rx: 1, fill: '#b45309', stroke: '#fde68a', 'stroke-width': 0.5 }));
                g.appendChild(svgEl('rect', { x: x + w - 15, y: py - 4, width: 5, height: 8, rx: 1, fill: '#b45309', stroke: '#fde68a', 'stroke-width': 0.5 }));
            }
            g.appendChild(svgEl('rect', { x: x + 28, y: y + 28, width: w - 56, height: h - 56, rx: 4, fill: 'url(#siliconGrad)', stroke: '#94a3b8', 'stroke-width': 1.8 }));
            for (let gx = x + 44; gx < x + w - 40; gx += 22) {
                g.appendChild(svgEl('line', { x1: gx, y1: y + 34, x2: gx, y2: y + h - 34, stroke: 'rgba(56, 189, 248, 0.25)', 'stroke-width': 1 }));
            }
            for (let gy = y + 44; gy < y + h - 40; gy += 22) {
                g.appendChild(svgEl('line', { x1: x + 34, y1: gy, x2: x + w - 34, y2: gy, stroke: 'rgba(56, 189, 248, 0.25)', 'stroke-width': 1 }));
            }
            g.appendChild(svgText(cx, cy + 4, designator, { 'text-anchor': 'middle', fill: '#f8fafc', 'font-size': 12.5, 'font-weight': 800, 'letter-spacing': '0.08em' }));
        }
        else if (kind === 'vram_bank') {
            const horiz = !meta || meta.orientation !== 'vertical';
            const chips = Number(meta && meta.chips) || 4;
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 5, fill: 'rgba(15, 23, 42, 0.48)', stroke: '#334155', 'stroke-width': 1 }));
            if (horiz) {
                const cw = (w - 14) / chips;
                for (let i = 0; i < chips; i++) {
                    const cx0 = x + 7 + i * cw;
                    g.appendChild(svgEl('rect', { x: cx0 + 3, y: y + 5, width: cw - 6, height: h - 10, rx: 3, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.2 }));
                    g.appendChild(svgEl('circle', { cx: cx0 + 9, cy: y + 11, r: 1.8, fill: '#facc15' }));
                    g.appendChild(svgText(cx0 + cw / 2, cy + 3, `VRAM${i + 1}`, { 'text-anchor': 'middle', fill: '#94a3b8', 'font-size': 7.5, 'font-weight': 700 }));
                }
            }
            else {
                const ch = (h - 14) / chips;
                for (let i = 0; i < chips; i++) {
                    const cy0 = y + 7 + i * ch;
                    g.appendChild(svgEl('rect', { x: x + 5, y: cy0 + 3, width: w - 10, height: ch - 6, rx: 3, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.2 }));
                    g.appendChild(svgEl('circle', { cx: x + 11, cy: cy0 + 9, r: 1.8, fill: '#facc15' }));
                    g.appendChild(svgText(cx, cy0 + ch / 2 + 3, `VRAM${i + 1}`, { 'text-anchor': 'middle', fill: '#94a3b8', 'font-size': 7.2, 'font-weight': 700 }));
                }
            }
        }
        else if (kind === 'pcie_fingers') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 4, fill: '#0c3a27', stroke: '#64748b', 'stroke-width': 1.4 }));
            if (w >= h) {
                const step = 6.5;
                const notch1 = x + w * 0.24;
                const notch2 = x + w * 0.56;
                for (let px = x + 8; px < x + w - 8; px += step) {
                    if (Math.abs(px - notch1) < 5 || (w > 500 && Math.abs(px - notch2) < 5))
                        continue;
                    g.appendChild(svgEl('rect', { x: px, y: y + 5, width: 3.6, height: h - 9, rx: 1, fill: '#eab308', opacity: 0.92 }));
                }
                g.appendChild(svgText(cx, y + 16, designator, { 'text-anchor': 'middle', fill: '#f8fafc', 'font-size': 8.5, 'font-weight': 800 }));
            }
            else {
                const step = 6.5;
                const notch = y + h * 0.28;
                for (let py = y + 8; py < y + h - 8; py += step) {
                    if (Math.abs(py - notch) < 5)
                        continue;
                    g.appendChild(svgEl('rect', { x: x + 5, y: py, width: w - 9, height: 3.6, rx: 1, fill: '#eab308', opacity: 0.92 }));
                }
                g.appendChild(svgText(cx, cy + 3, designator, { 'text-anchor': 'middle', fill: '#f8fafc', 'font-size': 8, 'font-weight': 800 }));
            }
        }
        else if (kind === 'display_io') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 4, fill: '#334155', stroke: '#cbd5e1', 'stroke-width': 1.8 }));
            const ports = ['DP 2.1', 'DP 2.1', 'DP 2.1', 'HDMI'];
            const ph = (h - 20) / ports.length;
            for (let i = 0; i < ports.length; i++) {
                const py = y + 10 + i * ph;
                g.appendChild(svgEl('rect', { x: x + 6, y: py + 4, width: w - 12, height: ph - 10, rx: 3, fill: '#0f172a', stroke: '#94a3b8', 'stroke-width': 1.2 }));
                g.appendChild(svgText(cx, py + ph / 2 + 3, ports[i], { 'text-anchor': 'middle', fill: '#e2e8f0', 'font-size': 8.2, 'font-weight': 700 }));
            }
        }
        else if (kind === 'gold_pads') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 5, fill: 'rgba(15, 23, 42, 0.72)', stroke: '#eab308', 'stroke-width': 1.2 }));
            const cols = Math.max(4, Math.floor((w - 12) / 14));
            const rows = Math.max(2, Math.floor((h - 12) / 14));
            const cw = (w - 12) / cols;
            const rh = (h - 12) / rows;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    g.appendChild(svgEl('rect', {
                        x: x + 6 + c * cw + cw * 0.22,
                        y: y + 6 + r * rh + rh * 0.22,
                        width: Math.max(4, cw * 0.55),
                        height: Math.max(4, rh * 0.55),
                        rx: 1,
                        fill: '#eab308',
                        opacity: 0.78,
                    }));
                }
            }
            g.appendChild(svgText(cx, cy + 4, designator, { 'text-anchor': 'middle', fill: '#fef08a', 'font-size': 10, 'font-weight': 800 }));
        }
        else if (kind === 'silicon_block') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 6, fill: 'url(#siliconGrad)', stroke: '#38bdf8', 'stroke-width': 1.8 }));
            for (let gx = x + 28; gx < x + w - 16; gx += 32) {
                g.appendChild(svgEl('line', { x1: gx, y1: y + 8, x2: gx, y2: y + h - 8, stroke: 'rgba(56, 189, 248, 0.22)', 'stroke-width': 1 }));
            }
            for (let gy = y + 28; gy < y + h - 16; gy += 32) {
                g.appendChild(svgEl('line', { x1: x + 8, y1: gy, x2: x + w - 8, y2: gy, stroke: 'rgba(56, 189, 248, 0.22)', 'stroke-width': 1 }));
            }
            g.appendChild(svgText(cx, cy + 4, designator, { 'text-anchor': 'middle', fill: '#f8fafc', 'font-size': 12, 'font-weight': 800, 'letter-spacing': '0.06em' }));
        }
        else if (kind === 'dram_ic') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 4, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.6 }));
            g.appendChild(svgEl('rect', { x: x + 7, y: y + 7, width: w - 14, height: h - 14, rx: 2, fill: '#1e293b', stroke: '#334155', 'stroke-width': 1 }));
            g.appendChild(svgEl('circle', { cx: x + 13, cy: y + 13, r: 2.3, fill: '#facc15' }));
            g.appendChild(svgText(cx, cy + 3, designator, { 'text-anchor': 'middle', fill: '#e2e8f0', 'font-size': 9.2, 'font-weight': 800 }));
        }
        else if (kind === 'dram_bank') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 5, fill: '#0c1c30', stroke: '#38bdf8', 'stroke-width': 1.6 }));
            const subW = (w - 18) / 2;
            const subH = (h - 32) / 2;
            for (let r = 0; r < 2; r++) {
                for (let c = 0; c < 2; c++) {
                    const sx = x + 6 + c * (subW + 6);
                    const sy = y + 22 + r * (subH + 6);
                    g.appendChild(svgEl('rect', { x: sx, y: sy, width: subW, height: subH, rx: 2, fill: '#082f49', stroke: '#0ea5e9', 'stroke-width': 0.9 }));
                    for (let ly = sy + 8; ly < sy + subH - 4; ly += 8) {
                        g.appendChild(svgEl('line', { x1: sx + 3, y1: ly, x2: sx + subW - 3, y2: ly, stroke: 'rgba(56, 189, 248, 0.35)', 'stroke-width': 0.7 }));
                    }
                    for (let lx = sx + 8; lx < sx + subW - 4; lx += 8) {
                        g.appendChild(svgEl('line', { x1: lx, y1: sy + 3, x2: lx, y2: sy + subH - 3, stroke: 'rgba(16, 185, 129, 0.32)', 'stroke-width': 0.7 }));
                    }
                }
            }
            g.appendChild(svgText(cx, y + 15, designator, { 'text-anchor': 'middle', fill: '#e0f2fe', 'font-size': 10.5, 'font-weight': 800 }));
        }
        else if (kind === 'dimm_slot') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 3, fill: '#0f172a', stroke: '#475569', 'stroke-width': 1.4 }));
            g.appendChild(svgEl('rect', { x: x - 2, y: y - 4, width: w + 4, height: 12, rx: 2, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 1 }));
            g.appendChild(svgEl('rect', { x: x - 2, y: y + h - 8, width: w + 4, height: 12, rx: 2, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 1 }));
            const innerX = x + w * 0.28;
            const innerW = w * 0.44;
            g.appendChild(svgEl('rect', { x: innerX, y: y + 12, width: innerW, height: h - 24, fill: '#020617' }));
            const notchY = y + h * 0.54;
            g.appendChild(svgEl('rect', { x: innerX - 1, y: notchY, width: innerW + 2, height: 8, fill: '#475569' }));
            for (let py = y + 16; py < y + h - 16; py += 6) {
                if (Math.abs(py - notchY) < 7)
                    continue;
                g.appendChild(svgEl('line', { x1: x + 4, y1: py, x2: x + w - 4, y2: py, stroke: '#eab308', 'stroke-width': 1.1, opacity: 0.78 }));
            }
        }
        else if (kind === 'pcie_slot') {
            const reinforced = Boolean(meta && meta.reinforced);
            g.appendChild(svgEl('rect', {
                x, y, width: w, height: h, rx: 4,
                fill: reinforced ? '#94a3b8' : '#0f172a',
                stroke: reinforced ? '#e2e8f0' : '#475569',
                'stroke-width': reinforced ? 2 : 1.4,
            }));
            g.appendChild(svgEl('rect', { x: x + 6, y: y + 5, width: w - 22, height: h - 10, rx: 2, fill: '#020617' }));
            const keyX = x + 42;
            g.appendChild(svgEl('rect', { x: keyX, y: y + 4, width: 8, height: h - 8, fill: reinforced ? '#cbd5e1' : '#334155' }));
            for (let px = x + 12; px < x + w - 24; px += 5) {
                if (px > keyX - 2 && px < keyX + 10)
                    continue;
                g.appendChild(svgEl('line', { x1: px, y1: y + 7, x2: px, y2: y + h - 7, stroke: '#facc15', 'stroke-width': 1.2, opacity: 0.85 }));
            }
            g.appendChild(svgEl('rect', { x: x + w - 16, y: y - 3, width: 18, height: h + 6, rx: 3, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 1 }));
        }
        else if (kind === 'm2_slot') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 4, fill: 'rgba(15, 23, 42, 0.7)', stroke: '#64748b', 'stroke-dasharray': '5 3', 'stroke-width': 1.2 }));
            g.appendChild(svgEl('rect', { x, y: y + 3, width: 22, height: h - 6, rx: 2, fill: '#0f172a', stroke: '#94a3b8', 'stroke-width': 1.2 }));
            for (let py = y + 7; py < y + h - 7; py += 4) {
                g.appendChild(svgEl('line', { x1: x + 4, y1: py, x2: x + 18, y2: py, stroke: '#eab308', 'stroke-width': 1.2 }));
            }
            g.appendChild(svgEl('circle', { cx: x + w * 0.72, cy, r: 4, fill: '#eab308', stroke: '#0f172a', 'stroke-width': 1 }));
            g.appendChild(svgEl('circle', { cx: x + w - 12, cy, r: 5.5, fill: '#eab308', stroke: '#0f172a', 'stroke-width': 1.2 }));
            g.appendChild(svgEl('circle', { cx: x + w - 12, cy, r: 2.4, fill: '#0f172a' }));
            g.appendChild(svgText(cx + 8, cy + 4, `${designator} NVMe`, { 'text-anchor': 'middle', fill: '#94a3b8', 'font-size': 10.5, 'font-weight': 700 }));
        }
        else if (kind === 'vrm_bank') {
            const horiz = !meta || meta.orientation !== 'vertical';
            const phases = Number(meta && meta.phases) || 8;
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 6, fill: 'rgba(15, 23, 42, 0.55)', stroke: '#475569', 'stroke-width': 1 }));
            if (horiz) {
                const step = (w - 14) / phases;
                for (let i = 0; i < phases; i++) {
                    const sx = x + 7 + i * step;
                    g.appendChild(svgEl('circle', { cx: sx + step * 0.45, cy: y + 12, r: 6.5, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1 }));
                    g.appendChild(svgEl('path', { d: `M ${sx + step * 0.45 - 6},${y + 12} A 6 6 0 0 1 ${sx + step * 0.45 + 6},${y + 12}`, fill: '#1d4ed8' }));
                    g.appendChild(svgEl('rect', { x: sx + 3, y: y + 23, width: Math.max(10, step - 6), height: 14, rx: 2, fill: '#0f172a', stroke: '#94a3b8', 'stroke-width': 0.8 }));
                    g.appendChild(svgEl('rect', { x: sx + 2, y: y + 41, width: Math.max(12, step - 4), height: 20, rx: 2.5, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 1 }));
                    g.appendChild(svgText(sx + step * 0.5, y + 54, 'R22', { 'text-anchor': 'middle', fill: '#cbd5e1', 'font-size': 6.8, 'font-weight': 700 }));
                }
            }
            else {
                const step = (h - 14) / phases;
                for (let i = 0; i < phases; i++) {
                    const sy = y + 7 + i * step;
                    g.appendChild(svgEl('circle', { cx: x + 12, cy: sy + step * 0.48, r: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1 }));
                    g.appendChild(svgEl('path', { d: `M ${x + 12},${sy + step * 0.48 - 5.5} A 5.5 5.5 0 0 1 ${x + 12},${sy + step * 0.48 + 5.5}`, fill: '#1d4ed8' }));
                    g.appendChild(svgEl('rect', { x: x + 23, y: sy + 2, width: 15, height: Math.max(10, step - 4), rx: 2, fill: '#0f172a', stroke: '#94a3b8', 'stroke-width': 0.8 }));
                    g.appendChild(svgEl('rect', { x: x + 42, y: sy + 2, width: 22, height: Math.max(11, step - 4), rx: 2.5, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 1 }));
                }
            }
        }
        else if (kind === 'pch_chip') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 6, fill: '#064e3b', stroke: '#10b981', 'stroke-width': 1.6 }));
            g.appendChild(svgEl('rect', { x: x + 22, y: y + 22, width: w - 44, height: h - 44, rx: 3, fill: '#1e293b', stroke: '#94a3b8', 'stroke-width': 1.5 }));
            g.appendChild(svgEl('rect', { x: x + 30, y: y + 30, width: w - 60, height: h - 60, rx: 2, fill: '#38bdf8', opacity: 0.25 }));
            for (let i = 0; i < 6; i++) {
                g.appendChild(svgEl('rect', { x: x + 18 + i * 14, y: y + 8, width: 7, height: 4, fill: '#b45309' }));
                g.appendChild(svgEl('rect', { x: x + 18 + i * 14, y: y + h - 12, width: 7, height: 4, fill: '#b45309' }));
            }
            g.appendChild(svgText(cx, cy + 4, designator, { 'text-anchor': 'middle', fill: '#e2e8f0', 'font-size': 11, 'font-weight': 800 }));
        }
        else if (kind === 'atx_24' || kind === 'eps_8') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 4, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.8 }));
            const cols = kind === 'atx_24' ? 2 : Math.max(4, Math.round(w / 14));
            const rows = kind === 'atx_24' ? 12 : 2;
            const cw = (w - 10) / cols;
            const rh = (h - 10) / rows;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const px = x + 5 + c * cw + cw * 0.2;
                    const py = y + 5 + r * rh + rh * 0.2;
                    g.appendChild(svgEl('rect', { x: px, y: py, width: cw * 0.6, height: rh * 0.6, rx: 1, fill: '#1e293b', stroke: '#eab308', 'stroke-width': 0.9 }));
                }
            }
        }
        else if (kind === 'cmos_battery') {
            const r = Math.min(w, h) * 0.46;
            g.appendChild(svgEl('circle', { cx, cy, r: r + 3, fill: '#0f172a', stroke: '#475569', 'stroke-width': 1.6 }));
            g.appendChild(svgEl('circle', { cx, cy, r: r - 2, fill: '#cbd5e1', stroke: '#94a3b8', 'stroke-width': 1.2 }));
            g.appendChild(svgEl('circle', { cx, cy, r: r - 6, fill: '#e2e8f0', opacity: 0.7 }));
            g.appendChild(svgText(cx, cy - 2, 'CR2032', { 'text-anchor': 'middle', fill: '#334155', 'font-size': 7.5, 'font-weight': 800 }));
            g.appendChild(svgText(cx, cy + 9, '+ 3V', { 'text-anchor': 'middle', fill: '#334155', 'font-size': 8.5, 'font-weight': 800 }));
        }
        else if (kind === 'sata_port') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 4, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.5 }));
            const count = Math.max(2, Math.round(h / 32));
            const bh = (h - 10) / count;
            for (let i = 0; i < count; i++) {
                const py = y + 5 + i * bh;
                g.appendChild(svgEl('rect', { x: x + 5, y: py + 2, width: w - 10, height: bh - 4, rx: 2, fill: '#1e293b', stroke: '#475569', 'stroke-width': 1 }));
                g.appendChild(svgEl('path', { d: `M ${x + 12},${py + 8} L ${x + w - 14},${py + 8} L ${x + w - 14},${py + bh - 8}`, fill: 'none', stroke: '#eab308', 'stroke-width': 2.2 }));
            }
        }
        else if (kind === 'rear_io') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 5, fill: '#1e293b', stroke: '#94a3b8', 'stroke-width': 1.8 }));
            const labels = ['USB4 / C', 'USB 3.2', 'DP / HDMI', '2.5G LAN', 'AUDIO'];
            const colors = ['#0ea5e9', '#ef4444', '#64748b', '#eab308', '#ec4899'];
            const bh = (h - 18) / labels.length;
            for (let i = 0; i < labels.length; i++) {
                const py = y + 9 + i * bh;
                g.appendChild(svgEl('rect', { x: x + 7, y: py + 3, width: w - 14, height: bh - 6, rx: 3, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 1 }));
                g.appendChild(svgEl('rect', { x: x + 10, y: py + 7, width: 8, height: bh - 14, rx: 1.5, fill: colors[i] }));
                g.appendChild(svgText(cx + 5, py + bh / 2 + 3, labels[i], { 'text-anchor': 'middle', fill: '#f1f5f9', 'font-size': 8.2, 'font-weight': 700 }));
            }
        }
        else if (kind === 'ic_qfp') {
            for (let px = x + 6; px < x + w - 5; px += 7) {
                g.appendChild(svgEl('line', { x1: px, y1: y - 4, x2: px, y2: y + h + 4, stroke: '#cbd5e1', 'stroke-width': 1.8 }));
            }
            for (let py = y + 6; py < y + h - 5; py += 7) {
                g.appendChild(svgEl('line', { x1: x - 4, y1: py, x2: x + w + 4, y2: py, stroke: '#cbd5e1', 'stroke-width': 1.8 }));
            }
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 3, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.4 }));
            g.appendChild(svgEl('circle', { cx: x + 7, cy: y + 7, r: 2.2, fill: '#facc15' }));
            g.appendChild(svgText(cx, cy + 3, designator, { 'text-anchor': 'middle', fill: '#cbd5e1', 'font-size': 8.5, 'font-weight': 700 }));
        }
        else if (kind === 'audio_caps') {
            const count = 5;
            const step = h / count;
            for (let i = 0; i < count; i++) {
                const capY = y + step * (i + 0.5);
                g.appendChild(svgEl('circle', { cx, cy: capY, r: 9.5, fill: '#d97706', stroke: '#fef08a', 'stroke-width': 1.2 }));
                g.appendChild(svgEl('path', { d: `M ${cx - 8},${capY} A 8 8 0 0 1 ${cx + 8},${capY}`, fill: '#1e293b' }));
            }
        }
        else if (kind === 'post_led') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 5, fill: '#090d16', stroke: '#475569', 'stroke-width': 1.5 }));
            g.appendChild(svgEl('rect', { x: x + 8, y: y + 8, width: w - 16, height: 38, rx: 3, fill: '#1f0a10', stroke: '#f43f5e', 'stroke-width': 1 }));
            g.appendChild(svgText(cx, y + 34, 'A0', { 'text-anchor': 'middle', fill: '#fb7185', 'font-size': 20, 'font-weight': 800, 'font-family': 'monospace' }));
            const leds = ['CPU', 'RAM', 'VGA', 'BOOT'];
            const ledColors = ['#22c55e', '#22c55e', '#22c55e', '#38bdf8'];
            for (let i = 0; i < 4; i++) {
                const ly = y + 54 + i * 7.5;
                g.appendChild(svgEl('circle', { cx: x + 14, cy: ly, r: 2.3, fill: ledColors[i] }));
                g.appendChild(svgText(x + 22, ly + 2.5, leds[i], { fill: '#94a3b8', 'font-size': 6.8, 'font-weight': 700 }));
            }
        }
        else if (kind === 'header_pins') {
            g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 3, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.4 }));
            const cols = Math.max(2, Math.round(w / 13));
            const rows = Math.max(2, Math.round(h / 15));
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    g.appendChild(svgEl('rect', { x: x + 6 + c * ((w - 12) / cols), y: y + 6 + r * ((h - 12) / rows), width: 4.5, height: 4.5, fill: '#facc15' }));
                }
            }
        }
        if (hasHeatsink) {
            const hs = svgEl('g', { class: 'pcb-heatsink' });
            hs.appendChild(svgEl('rect', {
                x: x - 2, y: y - 2, width: w + 4, height: h + 4, rx: 7,
                fill: 'url(#heatsinkGrad)', stroke: '#94a3b8', 'stroke-width': 1.6,
                'stroke-dasharray': state.layers.xray ? '6 4' : 'none',
            }));
            for (let fy = y + 10; fy < y + h - 8; fy += 10) {
                hs.appendChild(svgEl('line', { x1: x + 6, y1: fy, x2: x + w - 6, y2: fy, stroke: 'rgba(255,255,255,0.12)', 'stroke-width': 1 }));
            }
            hs.appendChild(svgText(cx, cy + 4, heatsinkLabel || 'HEATSINK', {
                'text-anchor': 'middle', fill: '#e2e8f0', 'font-size': 10, 'font-weight': 800, 'letter-spacing': '0.1em',
            }));
            g.appendChild(hs);
        }
        if (state.layers.silkscreen && kind !== 'mounting_hole') {
            g.appendChild(svgText(x, y - 5, designator, {
                class: 'pcb-silk', fill: theme.silkscreen, 'font-size': 9.5, 'font-weight': 700, 'letter-spacing': '0.05em',
            }));
        }
        return g;
    }
    /* ======================== RENDER FULL 2D HARDWARE SVG ======================== */
    function renderBoardSvg() {
        const board = getActiveBoard();
        if (!board)
            return;
        const theme = PCB_THEMES[state.theme] || PCB_THEMES.emerald;
        const svg = el.pcbSvg;
        svg.innerHTML = '';
        svg.setAttribute('viewBox', `0 0 ${board.width} ${board.height}`);
        svg.classList.toggle('xray-on', state.layers.xray);
        const defs = svgEl('defs');
        defs.appendChild(svgEl('linearGradient', { id: 'heatsinkGrad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
            svgEl('stop', { offset: '0%', 'stop-color': '#334155', 'stop-opacity': '0.94' }),
            svgEl('stop', { offset: '50%', 'stop-color': '#1e293b', 'stop-opacity': '0.95' }),
            svgEl('stop', { offset: '100%', 'stop-color': '#0f172a', 'stop-opacity': '0.96' }),
        ]));
        defs.appendChild(svgEl('linearGradient', { id: 'siliconGrad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
            svgEl('stop', { offset: '0%', 'stop-color': '#0f172a' }),
            svgEl('stop', { offset: '45%', 'stop-color': '#1e293b' }),
            svgEl('stop', { offset: '100%', 'stop-color': '#0c4a6e' }),
        ]));
        svg.appendChild(defs);
        const world = svgEl('g', {
            id: 'pcbWorldGroup',
            transform: `translate(${state.pan.x}, ${state.pan.y}) scale(${state.pan.scale})`,
        });
        const pb = board.pcbBounds;
        world.appendChild(svgEl('rect', {
            x: pb.x, y: pb.y, width: pb.w, height: pb.h, rx: pb.rx || 14,
            fill: theme.boardFill, stroke: theme.boardEdge, 'stroke-width': 3,
        }));
        const gridGroup = svgEl('g', { opacity: 0.7 });
        for (let gx = pb.x + 40; gx < pb.x + pb.w; gx += 40) {
            gridGroup.appendChild(svgEl('line', { x1: gx, y1: pb.y, x2: gx, y2: pb.y + pb.h, stroke: theme.gridStroke, 'stroke-width': 0.8 }));
        }
        for (let gy = pb.y + 40; gy < pb.y + pb.h; gy += 40) {
            gridGroup.appendChild(svgEl('line', { x1: pb.x, y1: gy, x2: pb.x + pb.w, y2: gy, stroke: theme.gridStroke, 'stroke-width': 0.8 }));
        }
        world.appendChild(gridGroup);
        if (board.audioMoat) {
            world.appendChild(svgEl('path', {
                d: board.audioMoat, fill: 'none', stroke: '#f472b6', 'stroke-width': 2.2, 'stroke-dasharray': '7 4', opacity: 0.72,
            }));
        }
        const selectedCompConnectedTraces = state.selectedKind === 'component'
            ? getConnectedTraceIds(board, state.selectedId)
            : null;
        const selectedTrace = state.selectedKind === 'trace'
            ? getTraceById(board, state.selectedId)
            : null;
        const inAssembleMoboView = state.mode === 'assemble' && !state.assemble.inspectPartId;
        const moboSlots = inAssembleMoboView ? getMotherboardSlots(board) : [];
        const slotIdsSet = new Set(moboSlots.map((s) => s.componentId));
        {
            const tracesG = svgEl('g', { id: 'layerTraces' });
            for (const tr of board.traces) {
                const color = getBusColor(tr.busType);
                let isHighlighted = false;
                let isDimmed = false;
                if (state.selectedKind === 'trace') {
                    isHighlighted = tr.id === state.selectedId;
                    isDimmed = !isHighlighted;
                }
                else if (state.selectedKind === 'component' && selectedCompConnectedTraces) {
                    isHighlighted = selectedCompConnectedTraces.has(tr.id);
                    isDimmed = !isHighlighted;
                }
                const tg = svgEl('g', {
                    class: `pcb-trace-group${isHighlighted ? ' is-selected' : ''}${isDimmed ? ' is-dimmed' : ''}`,
                    'data-trace-id': tr.id,
                    style: `color: ${color}`,
                });
                for (const d of tr.paths) {
                    tg.appendChild(svgEl('path', {
                        d, fill: 'none', stroke: 'transparent',
                        'stroke-width': Math.max(10, tr.width + 6), 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
                    }));
                    tg.appendChild(svgEl('path', {
                        d, fill: 'none', stroke: color,
                        'stroke-width': isHighlighted ? tr.width + 1.1 : tr.width,
                        'stroke-linecap': 'round', 'stroke-linejoin': 'round',
                        opacity: isHighlighted ? 1 : 0.86,
                    }));
                    if (state.layers.flow && !isDimmed) {
                        tg.appendChild(svgEl('path', {
                            d, class: 'pcb-trace-pulse', stroke: '#ffffff',
                            'stroke-width': Math.max(1.2, tr.width * 0.62),
                            opacity: isHighlighted ? 0.95 : 0.55,
                        }));
                    }
                }
                if (state.layers.vias && Array.isArray(tr.vias)) {
                    for (const [vx, vy] of tr.vias) {
                        tg.appendChild(svgEl('circle', { cx: vx, cy: vy, r: 3.1, fill: '#eab308', stroke: '#090d16', 'stroke-width': 0.8 }));
                        tg.appendChild(svgEl('circle', { cx: vx, cy: vy, r: 1.3, fill: '#05080e' }));
                    }
                }
                tracesG.appendChild(tg);
            }
            world.appendChild(tracesG);
        }
        {
            const compsG = svgEl('g', { id: 'layerComponents' });
            for (const comp of board.components) {
                const isSlotTarget = inAssembleMoboView && slotIdsSet.has(comp.id);
                const compNode = drawComponentGraphic(comp, theme, isSlotTarget);
                let isHighlighted = false;
                let isDimmed = false;
                if (inAssembleMoboView && state.assemble.activeSlotId) {
                    isHighlighted = comp.id === state.assemble.activeSlotId;
                }
                else if (state.selectedKind === 'component') {
                    isHighlighted = comp.id === state.selectedId;
                    if (!isHighlighted) {
                        const linked = board.traces.some((tr) => (tr.from === state.selectedId && tr.to === comp.id) || (tr.to === state.selectedId && tr.from === comp.id));
                        isDimmed = !linked;
                    }
                }
                else if (state.selectedKind === 'trace' && selectedTrace) {
                    isHighlighted = comp.id === selectedTrace.from || comp.id === selectedTrace.to;
                    isDimmed = !isHighlighted;
                }
                if (isHighlighted)
                    compNode.classList.add('is-selected');
                if (isDimmed)
                    compNode.classList.add('is-dimmed');
                compsG.appendChild(compNode);
            }
            world.appendChild(compsG);
        }
        if (state.layers.silkscreen) {
            world.appendChild(svgText(pb.x + pb.w - 18, pb.y + pb.h - 14, `${board.name} • ${board.layers}`, {
                'text-anchor': 'end', fill: theme.silkscreen, opacity: 0.72,
                'font-size': 11, 'font-weight': 800, 'letter-spacing': '0.1em',
            }));
        }
        if (inAssembleMoboView) {
            const overlayG = svgEl('g', { id: 'assembleOverlayLayer', 'pointer-events': 'none' });
            for (const slot of moboSlots) {
                const targetComp = getComponentById(board, slot.componentId);
                if (!targetComp)
                    continue;
                const accentColor = ROLE_COLORS[slot.role];
                const partId = state.assemble.slots[slot.componentId] || '';
                const partObj = getBoardById(partId);
                const isActive = state.assemble.activeSlotId === slot.componentId;
                if (isActive) {
                    overlayG.appendChild(svgEl('rect', {
                        x: targetComp.x - 5,
                        y: targetComp.y - 5,
                        width: targetComp.w + 10,
                        height: targetComp.h + 10,
                        rx: 8,
                        fill: 'rgba(52, 211, 153, 0.08)',
                        stroke: '#34d399',
                        'stroke-width': 2.5,
                        'stroke-dasharray': '7 4',
                    }));
                }
                const shortTag = slot.role.toUpperCase();
                let badgeName = partObj ? partObj.name.split('(')[0].trim() : `+ ${slot.designator} (${shortTag})`;
                if (partObj) {
                    if (slot.role === 'ram' && partObj.ramCapacityGb) {
                        badgeName = `${partObj.ramCapacityGb}GB ${partObj.name.split('-')[0].trim()}`;
                    }
                    else if (slot.role === 'nvme' && partObj.storageCapacityGb) {
                        const capStr = partObj.storageCapacityGb >= 1000 ? `${partObj.storageCapacityGb / 1000}TB` : `${partObj.storageCapacityGb}GB`;
                        badgeName = `${capStr} ${partObj.name.split(' ')[0]}`;
                    }
                }
                const label = partObj ? `${shortTag}: ${badgeName}` : badgeName;
                const isVerticalNarrow = targetComp.h > targetComp.w * 2.2 && targetComp.w < 46;
                if (isVerticalNarrow) {
                    // Vertical DIMM sticks: compact vertical tag centered along the slot
                    const badgeW = 92;
                    const badgeH = 19;
                    const cx = targetComp.x + targetComp.w / 2;
                    const cy = targetComp.y + targetComp.h / 2;
                    const badgeGroup = svgEl('g', {
                        transform: `translate(${cx}, ${cy}) rotate(-90)`,
                    });
                    badgeGroup.appendChild(svgEl('rect', {
                        x: -badgeW / 2, y: -badgeH / 2, width: badgeW, height: badgeH, rx: 5,
                        fill: partObj ? 'rgba(6, 12, 24, 0.92)' : 'rgba(15, 23, 42, 0.85)',
                        stroke: isActive ? '#34d399' : accentColor,
                        'stroke-width': isActive ? 1.8 : 1.3,
                        'stroke-dasharray': partObj ? 'none' : '4 2',
                    }));
                    const shortName = partObj
                        ? (partObj.ramCapacityGb ? `${partObj.ramCapacityGb}GB ${partObj.name.split('-')[0]}` : partObj.name.split(' ')[0])
                        : `Add ${slot.designator}`;
                    badgeGroup.appendChild(svgText(0, 3.5, `${shortTag}: ${shortName}`, {
                        'text-anchor': 'middle', fill: partObj ? '#f8fafc' : '#94a3b8', 'font-size': 8.2, 'font-weight': 800,
                    }));
                    overlayG.appendChild(badgeGroup);
                }
                else {
                    const bw = Math.min(Math.max(118, label.length * 5.9 + 16), 245);
                    const bh = 21;
                    const bx = Math.max(pb.x + 8, Math.min(pb.x + pb.w - bw - 8, targetComp.x + targetComp.w / 2 - bw / 2));
                    const by = Math.max(pb.y + 8, Math.min(pb.y + pb.h - bh - 8, targetComp.y + targetComp.h / 2 - bh / 2));
                    overlayG.appendChild(svgEl('rect', {
                        x: bx, y: by, width: bw, height: bh, rx: 6,
                        fill: partObj ? 'rgba(6, 12, 24, 0.92)' : 'rgba(15, 23, 42, 0.84)',
                        stroke: isActive ? '#34d399' : accentColor,
                        'stroke-width': isActive ? 2 : 1.4,
                        'stroke-dasharray': partObj ? 'none' : '4 3',
                    }));
                    overlayG.appendChild(svgText(bx + bw / 2, by + 14, label, {
                        'text-anchor': 'middle',
                        fill: partObj ? '#f8fafc' : '#cbd5e1',
                        'font-size': 9.2,
                        'font-weight': 800,
                    }));
                }
            }
            world.appendChild(overlayG);
        }
        svg.appendChild(world);
        bindBoardSvgEvents();
    }
    function applyTransformOnly() {
        const world = document.getElementById('pcbWorldGroup');
        if (world) {
            world.setAttribute('transform', `translate(${state.pan.x}, ${state.pan.y}) scale(${state.pan.scale})`);
        }
        el.zoomReadout.textContent = `${Math.round(state.pan.scale * 100)}%`;
    }
    function fitBoardToView() {
        state.pan = { x: 0, y: 0, scale: 1 };
        applyTransformOnly();
    }
    function zoomAt(factor, clientX, clientY) {
        const board = getActiveBoard();
        if (!board)
            return;
        const rect = el.pcbSvg.getBoundingClientRect();
        if (!rect.width || !rect.height)
            return;
        const scaleFit = Math.min(rect.width / board.width, rect.height / board.height);
        const renderW = board.width * scaleFit;
        const renderH = board.height * scaleFit;
        const offsetX = (rect.width - renderW) / 2;
        const offsetY = (rect.height - renderH) / 2;
        const px = clientX !== undefined ? (clientX - rect.left - offsetX) / scaleFit : board.width / 2;
        const py = clientY !== undefined ? (clientY - rect.top - offsetY) / scaleFit : board.height / 2;
        const nextScale = Math.min(5.5, Math.max(0.55, state.pan.scale * factor));
        const ratio = nextScale / state.pan.scale;
        state.pan.x = px - (px - state.pan.x) * ratio;
        state.pan.y = py - (py - state.pan.y) * ratio;
        state.pan.scale = nextScale;
        applyTransformOnly();
    }
    function focusComponent(comp) {
        const board = getActiveBoard();
        if (!board || !comp)
            return;
        const cx = comp.x + comp.w / 2;
        const cy = comp.y + comp.h / 2;
        const targetScale = Math.max(1.35, state.pan.scale);
        state.pan.scale = targetScale;
        state.pan.x = board.width / 2 - cx * targetScale;
        state.pan.y = board.height / 2 - cy * targetScale;
        applyTransformOnly();
    }
    /* ======================== TOOLTIP & FLOATING SLOT PICKER ======================== */
    function showTooltip(title, sub, clientX, clientY) {
        const tip = el.pcbTooltip;
        const vpRect = el.pcbStage.getBoundingClientRect();
        tip.innerHTML = `<strong>${escapeHtml(title)}</strong><span>${escapeHtml(sub)}</span>`;
        tip.hidden = false;
        const left = Math.min(vpRect.width - 270, Math.max(10, clientX - vpRect.left + 14));
        const top = Math.min(vpRect.height - 64, Math.max(10, clientY - vpRect.top + 14));
        tip.style.left = `${left}px`;
        tip.style.top = `${top}px`;
    }
    function hideTooltip() {
        el.pcbTooltip.hidden = true;
    }
    function hideSlotQuickPicker() {
        el.slotQuickPicker.hidden = true;
    }
    function openSlotQuickPicker(slot, clientX, clientY) {
        const picker = el.slotQuickPicker;
        const vpRect = el.pcbStage.getBoundingClientRect();
        const currentId = state.assemble.slots[slot.componentId] || '';
        const optionBoards = slot.options.map((id) => getBoardById(id)).filter((b) => Boolean(b));
        picker.innerHTML = `
      <div class="sqp-head">
        <div>
          <div class="sqp-role">${escapeHtml(ROLE_TITLES[slot.role])} • ${escapeHtml(slot.designator)}</div>
          <div class="sqp-title">${escapeHtml(slot.label)}</div>
          <div class="sqp-compat">Compatible: ${escapeHtml(slot.compatLabel)}</div>
        </div>
        <button class="sqp-close" data-sqp-close="1" title="Close">✕</button>
      </div>
      <div class="sqp-options">
        ${slot.allowEmpty ? `
          <button class="sqp-opt-btn${currentId === '' ? ' active' : ''}" data-sqp-pick="">
            <div>
              <strong>— Empty / Unpopulated —</strong>
              <span class="sqp-opt-sub">Leave this slot unpopulated</span>
            </div>
            <small>${currentId === '' ? 'Active' : 'Clear'}</small>
          </button>
        ` : ''}
        ${optionBoards.map((part) => {
            const capDetail = part.ramCapacityGb
                ? ` • ${formatRamCapacity(part.ramCapacityGb)}`
                : part.storageCapacityGb
                    ? ` • ${formatStorageCapacity(part.storageCapacityGb)}`
                    : '';
            return `
          <button class="sqp-opt-btn${part.id === currentId ? ' active' : ''}" data-sqp-pick="${escapeHtml(part.id)}">
            <div>
              <strong>${escapeHtml(part.name)}</strong>
              <span class="sqp-opt-sub">${escapeHtml(part.tdpPower)}${escapeHtml(capDetail)} • ${escapeHtml(part.peakBandwidth)}</span>
            </div>
            <small>${part.id === currentId ? 'Mounted' : 'Mount'}</small>
          </button>
        `;
        }).join('')}
        ${currentId ? `
          <button class="sqp-opt-btn" data-sqp-inspect="${escapeHtml(currentId)}">
            <div>
              <strong>Inspect 2D Circuits of Mounted Part</strong>
              <span class="sqp-opt-sub">Open full 2D PCB diagram for this component</span>
            </div>
            <small>2D →</small>
          </button>
        ` : ''}
      </div>
    `;
        picker.hidden = false;
        const left = Math.min(Math.max(12, vpRect.width - 324), Math.max(12, clientX - vpRect.left + 14));
        const top = Math.min(Math.max(12, vpRect.height - 290), Math.max(12, clientY - vpRect.top + 14));
        picker.style.left = `${left}px`;
        picker.style.top = `${top}px`;
        picker.querySelector('[data-sqp-close]')?.addEventListener('click', (ev) => {
            ev.stopPropagation();
            hideSlotQuickPicker();
        });
        picker.querySelectorAll('[data-sqp-pick]').forEach((btn) => {
            btn.addEventListener('click', (ev) => {
                ev.stopPropagation();
                const picked = btn.getAttribute('data-sqp-pick') ?? '';
                state.assemble.slots[slot.componentId] = picked;
                hideSlotQuickPicker();
                syncBoardUI();
            });
        });
        picker.querySelectorAll('[data-sqp-inspect]').forEach((btn) => {
            btn.addEventListener('click', (ev) => {
                ev.stopPropagation();
                const partId = btn.getAttribute('data-sqp-inspect');
                if (partId) {
                    state.assemble.inspectPartId = partId;
                    hideSlotQuickPicker();
                    fitBoardToView();
                    syncBoardUI();
                }
            });
        });
    }
    function bindBoardSvgEvents() {
        const board = getActiveBoard();
        if (!board)
            return;
        const inAssembleMoboView = state.mode === 'assemble' && !state.assemble.inspectPartId;
        el.pcbSvg.querySelectorAll('[data-comp-id]').forEach((node) => {
            const id = node.getAttribute('data-comp-id');
            const comp = getComponentById(board, id);
            if (!comp || !id)
                return;
            const slot = inAssembleMoboView ? findSlotByComponentId(board, id) : null;
            node.addEventListener('click', (ev) => {
                if (state.dragMoved)
                    return;
                const mouseEv = ev;
                mouseEv.stopPropagation();
                if (slot) {
                    state.assemble.activeSlotId = slot.componentId;
                    state.selectedKind = null;
                    state.selectedId = null;
                    el.workspace.classList.remove('hide-right');
                    renderBoardSvg();
                    renderInspector();
                    openSlotQuickPicker(slot, mouseEv.clientX, mouseEv.clientY);
                    return;
                }
                hideSlotQuickPicker();
                selectItem('component', id);
            });
            node.addEventListener('mousemove', (ev) => {
                const mouseEv = ev;
                if (slot) {
                    const mounted = getBoardById(state.assemble.slots[slot.componentId]);
                    const mountedText = mounted ? `Mounted: ${mounted.name}` : 'Empty — Click slot to choose compatible part';
                    showTooltip(`${comp.designator} • ${comp.name}`, `${ROLE_TITLES[slot.role]} • ${mountedText}`, mouseEv.clientX, mouseEv.clientY);
                }
                else {
                    showTooltip(`${comp.designator} • ${comp.name}`, `${comp.voltage} • ${comp.bandwidth}`, mouseEv.clientX, mouseEv.clientY);
                }
            });
            node.addEventListener('mouseleave', hideTooltip);
        });
        el.pcbSvg.querySelectorAll('[data-trace-id]').forEach((node) => {
            const id = node.getAttribute('data-trace-id');
            const tr = getTraceById(board, id);
            if (!tr || !id)
                return;
            node.addEventListener('click', (ev) => {
                if (state.dragMoved)
                    return;
                ev.stopPropagation();
                hideSlotQuickPicker();
                selectItem('trace', id);
            });
            node.addEventListener('mousemove', (ev) => {
                const mouseEv = ev;
                showTooltip(`${tr.name}`, `${tr.signalLabel} • ${tr.bandwidth} • ${tr.impedance}`, mouseEv.clientX, mouseEv.clientY);
            });
            node.addEventListener('mouseleave', hideTooltip);
        });
    }
    /* ======================== SELECTION & INSPECTOR ======================== */
    function selectItem(kind, id, shouldFocus = false) {
        if (!id)
            return;
        state.selectedKind = kind;
        state.selectedId = id;
        if (shouldFocus && kind === 'component') {
            focusComponent(getComponentById(getActiveBoard(), id));
        }
        renderBoardSvg();
        renderInspector();
    }
    function clearSelection() {
        state.selectedKind = null;
        state.selectedId = null;
        state.assemble.activeSlotId = null;
        hideSlotQuickPicker();
        renderBoardSvg();
        renderInspector();
    }
    function renderSlotGroupSection(mobo, slots, role, heading) {
        if (!slots.length)
            return '';
        const compatLabel = slots[0].compatLabel;
        const isAnyActive = slots.some((s) => s.componentId === state.assemble.activeSlotId);
        return `
      <div class="asm-step${isAnyActive ? ' is-active-slot' : ''}">
        <div class="asm-step-head">
          <span class="asm-step-title">${escapeHtml(heading)} (${slots.length})</span>
          <span class="asm-compat-tag">${escapeHtml(compatLabel)}</span>
        </div>
        <div class="asm-slot-list">
          ${slots.map((slot) => {
            const selectedPartId = state.assemble.slots[slot.componentId] || '';
            const optionBoards = slot.options
                .map((id) => getBoardById(id))
                .filter((b) => Boolean(b));
            const isSlotActive = state.assemble.activeSlotId === slot.componentId;
            const hasPhysicalComp = Boolean(getComponentById(mobo, slot.componentId));
            return `
              <div class="asm-slot-row${isSlotActive ? ' is-active-slot' : ''}" data-asm-slot-card="${escapeHtml(slot.componentId)}">
                <div class="asm-slot-label-row">
                  <span><strong>${escapeHtml(slot.designator)}</strong> — ${escapeHtml(slot.label)}</span>
                  ${hasPhysicalComp ? `<button class="asm-focus-btn" data-asm-focus="${escapeHtml(slot.componentId)}" title="Focus slot on 2D board">Slot</button>` : ''}
                </div>
                <div class="asm-select-row">
                  <select class="asm-select" data-asm-slot-select="${escapeHtml(slot.componentId)}" aria-label="${escapeHtml(slot.label)}">
                    ${slot.allowEmpty ? `<option value=""${selectedPartId === '' ? ' selected' : ''}>— Empty / Unpopulated —</option>` : ''}
                    ${optionBoards.map((part) => `
                      <option value="${escapeHtml(part.id)}"${part.id === selectedPartId ? ' selected' : ''}>
                        ${escapeHtml(formatPartChoiceLabel(part))}
                      </option>
                    `).join('')}
                  </select>
                  ${selectedPartId ? `<button class="asm-inspect-btn" data-asm-inspect="${escapeHtml(selectedPartId)}" title="Inspect 2D Circuits">2D</button>` : ''}
                </div>
              </div>
            `;
        }).join('')}
        </div>
      </div>
    `;
    }
    function renderInspector() {
        const board = getActiveBoard();
        if (!board)
            return;
        el.clearSelectionBtn.hidden = !state.selectedId && !state.assemble.activeSlotId;
        if (state.selectedKind === 'component') {
            const comp = getComponentById(board, state.selectedId);
            if (!comp)
                return;
            const connected = board.traces.filter((t) => t.from === comp.id || t.to === comp.id);
            const detailEntries = Object.entries(comp.details || {});
            el.inspectorHost.innerHTML = `
        <div class="inspector-card">
          ${state.mode === 'assemble' ? `<button class="asm-back-btn" data-asm-back="1">← Back to Assemble Builder</button>` : ''}
          <div class="insp-badges">
            <span class="badge accent">${escapeHtml(comp.designator)}</span>
            <span class="badge">${escapeHtml(CATEGORY_LABELS[comp.category] || comp.category)}</span>
          </div>
          <h3 class="insp-title">${escapeHtml(comp.name)}</h3>
          <p class="insp-desc">${escapeHtml(comp.summary)}</p>
          <div class="stat-grid">
            <div class="stat-box"><span class="stat-label">Voltage / Rail</span><strong class="stat-val">${escapeHtml(comp.voltage)}</strong></div>
            <div class="stat-box"><span class="stat-label">Bandwidth / Spec</span><strong class="stat-val">${escapeHtml(comp.bandwidth)}</strong></div>
            <div class="stat-box"><span class="stat-label">Pins / Package</span><strong class="stat-val">${escapeHtml(comp.pins)}</strong></div>
            <div class="stat-box"><span class="stat-label">Coords (X, Y)</span><strong class="stat-val">${Math.round(comp.x)}, ${Math.round(comp.y)}</strong></div>
          </div>
          ${detailEntries.length ? `
            <div class="detail-section">
              <h3>Engineering Specs</h3>
              ${detailEntries.map(([k, v]) => `<div class="detail-row"><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`).join('')}
            </div>` : ''}
          <div class="detail-section">
            <h3>Connected Circuits (${connected.length})</h3>
            <div class="conn-list">
              ${connected.length ? connected.map((tr) => `
                <button class="conn-btn" data-jump-trace="${escapeHtml(tr.id)}">
                  <span>${escapeHtml(tr.name)}</span>
                  <small style="color:${getBusColor(tr.busType)}">${escapeHtml(tr.busType.toUpperCase())}</small>
                </button>`).join('') : '<p class="insp-desc">Mechanical / ground pad.</p>'}
            </div>
          </div>
        </div>
      `;
            el.inspectorHost.querySelector('[data-asm-back]')?.addEventListener('click', () => {
                state.selectedKind = null;
                state.selectedId = null;
                renderBoardSvg();
                renderInspector();
            });
            el.inspectorHost.querySelectorAll('[data-jump-trace]').forEach((btn) => {
                btn.addEventListener('click', () => selectItem('trace', btn.getAttribute('data-jump-trace')));
            });
            return;
        }
        if (state.selectedKind === 'trace') {
            const tr = getTraceById(board, state.selectedId);
            if (!tr)
                return;
            const srcComp = getComponentById(board, tr.from);
            const dstComp = getComponentById(board, tr.to);
            const color = getBusColor(tr.busType);
            el.inspectorHost.innerHTML = `
        <div class="inspector-card">
          ${state.mode === 'assemble' ? `<button class="asm-back-btn" data-asm-back="1">← Back to Assemble Builder</button>` : ''}
          <div class="insp-badges">
            <span class="badge" style="background:${color}22;color:${color};border:1px solid ${color}66">${escapeHtml(tr.busType.toUpperCase())} BUS</span>
            <span class="badge">${escapeHtml(tr.layer.toUpperCase())} LAYER</span>
          </div>
          <h3 class="insp-title">${escapeHtml(tr.name)}</h3>
          <p class="insp-desc">${escapeHtml(tr.description)}</p>
          <div class="stat-grid">
            <div class="stat-box"><span class="stat-label">Net / Signal</span><strong class="stat-val">${escapeHtml(tr.signalLabel)}</strong></div>
            <div class="stat-box"><span class="stat-label">Bandwidth</span><strong class="stat-val">${escapeHtml(tr.bandwidth)}</strong></div>
            <div class="stat-box"><span class="stat-label">Voltage</span><strong class="stat-val">${escapeHtml(tr.voltage)}</strong></div>
            <div class="stat-box"><span class="stat-label">Impedance</span><strong class="stat-val">${escapeHtml(tr.impedance)}</strong></div>
          </div>
          <div class="detail-section">
            <h3>Trace Endpoints (${tr.paths.length} routed lines • ${tr.vias.length} vias)</h3>
            <div class="conn-list">
              ${srcComp ? `<button class="conn-btn" data-jump-comp="${escapeHtml(srcComp.id)}"><span>From: ${escapeHtml(srcComp.designator)} — ${escapeHtml(srcComp.name)}</span><small>Focus →</small></button>` : ''}
              ${dstComp ? `<button class="conn-btn" data-jump-comp="${escapeHtml(dstComp.id)}"><span>To: ${escapeHtml(dstComp.designator)} — ${escapeHtml(dstComp.name)}</span><small>Focus →</small></button>` : ''}
            </div>
          </div>
        </div>
      `;
            el.inspectorHost.querySelector('[data-asm-back]')?.addEventListener('click', () => {
                state.selectedKind = null;
                state.selectedId = null;
                renderBoardSvg();
                renderInspector();
            });
            el.inspectorHost.querySelectorAll('[data-jump-comp]').forEach((btn) => {
                btn.addEventListener('click', () => selectItem('component', btn.getAttribute('data-jump-comp'), true));
            });
            return;
        }
        const tourComps = board.components.filter((c) => c.kind !== 'mounting_hole').slice(0, 6);
        const tourTraces = board.traces.slice(0, 4);
        if (state.mode === 'assemble') {
            const mobos = getMotherboards();
            const mobo = syncAssembleDefaults(state.assemble.moboId);
            if (!mobo)
                return;
            const slots = getMotherboardSlots(mobo);
            const totals = computeAssembleTotals(mobo, slots);
            const cpuSlots = slots.filter((s) => s.role === 'cpu');
            const ramSlots = slots.filter((s) => s.role === 'ram');
            const gpuSlots = slots.filter((s) => s.role === 'gpu');
            const nvmeSlots = slots.filter((s) => s.role === 'nvme');
            const inspectingPart = state.assemble.inspectPartId ? getBoardById(state.assemble.inspectPartId) : null;
            const rigTrend = formatTrendBadge(totals.priceDeltaPct);
            const trendProfile = MARKET_TREND_PROFILES[marketTrendMode];
            el.inspectorHost.innerHTML = `
        <div class="inspector-card">
          ${inspectingPart ? `<button class="asm-back-btn" data-asm-back-part="1">← Back to Assembled Motherboard</button>` : ''}
          <div class="insp-badges">
            <span class="badge accent">ASSEMBLE BUILDER</span>
            <span class="badge">${escapeHtml(board.platform === 'mobile' ? 'MOBILE' : 'PC')}</span>
            <span class="badge">${escapeHtml(board.formFactor)}</span>
          </div>
          <h3 class="insp-title">${escapeHtml(inspectingPart ? inspectingPart.name : mobo.name)}</h3>
          <p class="insp-desc">${escapeHtml(board.essentialSummary || board.subtitle)}</p>

          <div class="asm-totals-card" id="assembleTotalsCard">
            <div class="asm-totals-head">
              <h4>Combined Output &amp; Market Rig Price</h4>
              <span class="asm-psu-badge">${escapeHtml(totals.recommendedPsuLabel)}</span>
            </div>

            <div class="asm-price-hero" id="assemblePriceBox">
              <div class="asm-price-top">
                <span class="asm-price-label">Est. Rig Price (Market Avg)</span>
                <select class="asm-trend-select" data-asm-market-trend="1" aria-label="Market Trend Scenario">
                  ${Object.keys(MARKET_TREND_PROFILES).map((k) => `
                    <option value="${k}"${marketTrendMode === k ? ' selected' : ''}>${escapeHtml(MARKET_TREND_PROFILES[k].label)}</option>
                  `).join('')}
                </select>
              </div>
              <div class="asm-price-main">
                <strong class="asm-price-val">~$${totals.totalMarketUsd.toLocaleString()}</strong>
                <span class="asm-trend-badge ${rigTrend.cls}">${escapeHtml(rigTrend.text)}</span>
              </div>
              <div class="asm-price-breakdown">
                <span class="asm-price-chip">Board $${totals.moboUsd.toLocaleString()}</span>
                <span class="asm-price-chip">CPU $${totals.cpuUsd.toLocaleString()}</span>
                <span class="asm-price-chip">GPU $${totals.gpuUsd.toLocaleString()}</span>
                <span class="asm-price-chip">RAM $${totals.ramUsd.toLocaleString()}</span>
                <span class="asm-price-chip">SSD $${totals.nvmeUsd.toLocaleString()}</span>
              </div>
              <small style="color:var(--text-secondary);font-size:10px;line-height:1.35">${escapeHtml(trendProfile.note)} (MSRP sum: $${totals.totalMsrpUsd.toLocaleString()})</small>
            </div>

            <div class="asm-totals-grid">
              <div class="asm-total-box">
                <span>Total Power Output</span>
                <strong>${totals.totalWatts.toLocaleString()} W</strong>
                <small>Board + ${totals.cpuCount} CPU + ${totals.gpuCount} GPU + I/O</small>
              </div>
              <div class="asm-total-box">
                <span>Total RAM Capacity</span>
                <strong>${escapeHtml(formatRamCapacity(totals.totalRamGb))}</strong>
                <small>${totals.ramSticks}/${totals.ramSlotsTotal} RAM Slots Populated</small>
              </div>
              <div class="asm-total-box">
                <span>Total Storage Capacity</span>
                <strong>${escapeHtml(formatStorageCapacity(totals.totalStorageGb))}</strong>
                <small>${totals.storageDrives}/${totals.storageSlotsTotal} NVMe / Storage Slots</small>
              </div>
              <div class="asm-total-box">
                <span>Compute Configuration</span>
                <strong>${totals.cpuCount}/${totals.cpuTotal} CPU • ${totals.gpuCount}/${totals.gpuTotal} GPU</strong>
                <small>${escapeHtml(mobo.peakBandwidth)}</small>
              </div>
            </div>
          </div>

          ${!inspectingPart ? `
            <div class="asm-hint-banner">
              Click any <strong>CPU socket</strong>, <strong>RAM slot</strong>, <strong>GPU PCIe slot</strong>, or <strong>NVMe slot</strong> directly on the 2D motherboard to pick a compatible module.
            </div>
          ` : ''}

          <div class="assemble-box">
            <div class="asm-step">
              <div class="asm-step-head">
                <span class="asm-step-title">Motherboard</span>
                <span class="asm-compat-tag">${escapeHtml(`${mobo.platform === 'mobile' ? 'Mobile' : 'PC'} • ${mobo.formFactor}`)}</span>
              </div>
              <div class="asm-select-row">
                <select class="asm-select" data-asm-mobo="1" aria-label="Select Motherboard">
                  ${mobos.map((m) => `
                    <option value="${escapeHtml(m.id)}"${m.id === mobo.id ? ' selected' : ''}>
                      [${m.platform === 'mobile' ? 'Mobile' : 'PC'}] ${escapeHtml(m.name)}
                    </option>
                  `).join('')}
                </select>
              </div>
            </div>

            ${renderSlotGroupSection(mobo, cpuSlots, 'cpu', 'CPU Sockets')}
            ${renderSlotGroupSection(mobo, ramSlots, 'ram', 'RAM Slots')}
            ${renderSlotGroupSection(mobo, gpuSlots, 'gpu', 'GPU / PCIe Slots')}
            ${renderSlotGroupSection(mobo, nvmeSlots, 'nvme', 'NVMe / Storage Slots')}
          </div>

          <div class="stat-grid">
            <div class="stat-box"><span class="stat-label">Power / TDP</span><strong class="stat-val">${escapeHtml(board.tdpPower || '—')}</strong></div>
            <div class="stat-box"><span class="stat-label">Peak Bandwidth</span><strong class="stat-val">${escapeHtml(board.peakBandwidth || '—')}</strong></div>
            <div class="stat-box"><span class="stat-label">Voltage Rails</span><strong class="stat-val">${escapeHtml(board.voltageRails || '—')}</strong></div>
            <div class="stat-box"><span class="stat-label">Layout Map</span><strong class="stat-val">${board.components.length} Parts • ${board.traces.length} Buses</strong></div>
          </div>

          <div class="detail-section">
            <h3>Components on Board</h3>
            <div class="quick-tour-grid">
              ${tourComps.map((c) => `
                <button class="conn-btn" data-tour-comp="${escapeHtml(c.id)}">
                  <span>${escapeHtml(c.designator)} — ${escapeHtml(c.name)}</span>
                  <small>Inspect</small>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
            el.inspectorHost.querySelector('[data-asm-back-part]')?.addEventListener('click', () => {
                state.assemble.inspectPartId = null;
                state.selectedKind = null;
                state.selectedId = null;
                fitBoardToView();
                syncBoardUI();
            });
            el.inspectorHost.querySelector('[data-asm-mobo]')?.addEventListener('change', (ev) => {
                const target = ev.target;
                state.assemble.inspectPartId = null;
                state.assemble.activeSlotId = null;
                hideSlotQuickPicker();
                syncAssembleDefaults(target.value, true);
                state.selectedKind = null;
                state.selectedId = null;
                fitBoardToView();
                syncBoardUI();
            });
            el.inspectorHost.querySelector('[data-asm-market-trend]')?.addEventListener('change', (ev) => {
                const target = ev.target;
                marketTrendMode = target.value || 'spot';
                syncBoardUI();
            });
            el.inspectorHost.querySelectorAll('[data-asm-slot-select]').forEach((sel) => {
                sel.addEventListener('change', (ev) => {
                    const slotId = sel.getAttribute('data-asm-slot-select');
                    if (!slotId)
                        return;
                    const target = ev.target;
                    state.assemble.slots[slotId] = target.value;
                    state.assemble.activeSlotId = slotId;
                    hideSlotQuickPicker();
                    syncBoardUI();
                });
            });
            el.inspectorHost.querySelectorAll('[data-asm-focus]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const slotId = btn.getAttribute('data-asm-focus');
                    if (!slotId)
                        return;
                    state.assemble.inspectPartId = null;
                    state.assemble.activeSlotId = slotId;
                    state.selectedKind = null;
                    state.selectedId = null;
                    renderBoardSvg();
                    focusComponent(getComponentById(mobo, slotId));
                    renderInspector();
                });
            });
            el.inspectorHost.querySelectorAll('[data-asm-inspect]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    state.assemble.inspectPartId = btn.getAttribute('data-asm-inspect');
                    state.selectedKind = null;
                    state.selectedId = null;
                    hideSlotQuickPicker();
                    fitBoardToView();
                    syncBoardUI();
                });
            });
            el.inspectorHost.querySelectorAll('[data-tour-comp]').forEach((btn) => {
                btn.addEventListener('click', () => selectItem('component', btn.getAttribute('data-tour-comp'), true));
            });
            return;
        }
        const boardMarketQuote = getPartMarketQuote(board);
        const boardMarketTrend = formatTrendBadge(boardMarketQuote.effectiveTrendPct);
        el.inspectorHost.innerHTML = `
      <div class="inspector-card">
        <div class="insp-badges">
          <span class="badge accent">${escapeHtml(board.platform === 'mobile' ? 'MOBILE DEVICE' : 'PC COMPONENT')}</span>
          <span class="badge">${escapeHtml(board.boardTypeLabel)}</span>
          <span class="badge">${escapeHtml(board.formFactor)}</span>
        </div>
        <h3 class="insp-title">${escapeHtml(board.name)}</h3>
        <p class="insp-desc">${escapeHtml(board.essentialSummary || board.subtitle)}</p>
        <div class="stat-grid">
          <div class="stat-box"><span class="stat-label">Avg Market Price</span><strong class="stat-val">~$${boardMarketQuote.priceUsd.toLocaleString()} <small style="font-weight:700;color:${boardMarketQuote.effectiveTrendPct > 0 ? '#fda4af' : '#6ee7b7'}">(${escapeHtml(boardMarketTrend.text)})</small></strong></div>
          <div class="stat-box"><span class="stat-label">Market Trend Driver</span><strong class="stat-val">${escapeHtml(boardMarketQuote.driver)}</strong></div>
          <div class="stat-box"><span class="stat-label">Power / TDP</span><strong class="stat-val">${escapeHtml(board.tdpPower || '—')}${board.tdpWatts ? ` (${board.tdpWatts}W)` : ''}</strong></div>
          ${board.ramCapacityGb ? `<div class="stat-box"><span class="stat-label">RAM Capacity</span><strong class="stat-val">${escapeHtml(formatRamCapacity(board.ramCapacityGb))}</strong></div>` : ''}
          ${board.storageCapacityGb ? `<div class="stat-box"><span class="stat-label">Storage Capacity</span><strong class="stat-val">${escapeHtml(formatStorageCapacity(board.storageCapacityGb))}</strong></div>` : ''}
          <div class="stat-box"><span class="stat-label">Peak Bandwidth</span><strong class="stat-val">${escapeHtml(board.peakBandwidth || '—')}</strong></div>
          <div class="stat-box"><span class="stat-label">Voltage Rails</span><strong class="stat-val">${escapeHtml(board.voltageRails || '—')}</strong></div>
          <div class="stat-box"><span class="stat-label">Socket / Interface</span><strong class="stat-val">${escapeHtml(board.socket)}</strong></div>
          <div class="stat-box"><span class="stat-label">Architecture</span><strong class="stat-val">${escapeHtml(board.chipset)}</strong></div>
          <div class="stat-box"><span class="stat-label">Layout Map</span><strong class="stat-val">${board.components.length} Parts • ${board.traces.length} Buses</strong></div>
        </div>
        <div class="detail-section">
          <h3>Components on Board</h3>
          <div class="quick-tour-grid">
            ${tourComps.map((c) => `
              <button class="conn-btn" data-tour-comp="${escapeHtml(c.id)}">
                <span>${escapeHtml(c.designator)} — ${escapeHtml(c.name)}</span>
                <small>Inspect</small>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="detail-section">
          <h3>Key Circuit Buses</h3>
          <div class="quick-tour-grid">
            ${tourTraces.map((tr) => `
              <button class="conn-btn" data-tour-trace="${escapeHtml(tr.id)}">
                <span>${escapeHtml(tr.name)}</span>
                <small style="color:${getBusColor(tr.busType)}">${escapeHtml(tr.busType.toUpperCase())}</small>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
        el.inspectorHost.querySelectorAll('[data-tour-comp]').forEach((btn) => {
            btn.addEventListener('click', () => selectItem('component', btn.getAttribute('data-tour-comp'), true));
        });
        el.inspectorHost.querySelectorAll('[data-tour-trace]').forEach((btn) => {
            btn.addEventListener('click', () => selectItem('trace', btn.getAttribute('data-tour-trace')));
        });
    }
    /* ======================== PLATFORM & HARDWARE MENU ======================== */
    function getPlatformBoards(platformKey) {
        return BOARDS.filter((b) => (b.platform || 'pc') === platformKey);
    }
    function updateStartMenuCounts() {
        const pcCount = getPlatformBoards('pc').length;
        const mobCount = getPlatformBoards('mobile').length;
        const moboCount = getMotherboards().length;
        el.pcBoardCount.textContent = `${pcCount} Models`;
        el.mobileBoardCount.textContent = `${mobCount} Models`;
        el.assembleMoboCount.textContent = `${moboCount} Motherboards`;
    }
    function selectPlatform(platformKey) {
        state.mode = 'browse';
        state.assemble.inspectPartId = null;
        state.assemble.activeSlotId = null;
        hideSlotQuickPicker();
        state.platform = platformKey === 'mobile' ? 'mobile' : 'pc';
        const platformBoards = getPlatformBoards(state.platform);
        const sameType = platformBoards.filter((b) => b.boardType === state.boardType);
        const chosen = sameType.length ? sameType[0] : platformBoards[0];
        if (chosen) {
            state.boardType = chosen.boardType;
            state.boardId = chosen.id;
        }
        state.selectedKind = null;
        state.selectedId = null;
        el.startMenuOverlay.hidden = true;
        fitBoardToView();
        syncBoardUI();
    }
    function enterAssembleMode() {
        state.mode = 'assemble';
        state.assemble.inspectPartId = null;
        state.assemble.activeSlotId = null;
        hideSlotQuickPicker();
        syncAssembleDefaults(state.assemble.moboId);
        state.selectedKind = null;
        state.selectedId = null;
        el.startMenuOverlay.hidden = true;
        el.workspace.classList.remove('hide-right');
        fitBoardToView();
        syncBoardUI();
    }
    function renderHardwareMenu() {
        el.platformPillLabel.textContent = state.platform === 'mobile' ? '📱 Mobile Devices' : '🖥 PC Components';
        el.topAssembleBtn.classList.toggle('active', state.mode === 'assemble');
        el.hardwareMenu.hidden = state.mode === 'assemble';
        if (state.mode === 'assemble')
            return;
        const platformBoards = getPlatformBoards(state.platform);
        el.boardTypeTabs.innerHTML = HARDWARE_TYPES.map((ht) => `
      <button class="board-tab-btn${ht.key === state.boardType ? ' active' : ''}" data-board-type="${ht.key}">
        ${escapeHtml(ht.label)}
      </button>
    `).join('');
        el.boardTypeTabs.querySelectorAll('[data-board-type]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const nextType = btn.getAttribute('data-board-type');
                if (!nextType || nextType === state.boardType)
                    return;
                state.boardType = nextType;
                const models = platformBoards.filter((b) => b.boardType === nextType);
                if (models.length) {
                    state.boardId = models[0].id;
                }
                state.selectedKind = null;
                state.selectedId = null;
                fitBoardToView();
                syncBoardUI();
            });
        });
        const modelsForType = platformBoards.filter((b) => b.boardType === state.boardType);
        el.boardModelSelect.innerHTML = modelsForType.map((b) => `
      <option value="${escapeHtml(b.id)}"${b.id === state.boardId ? ' selected' : ''}>
        ${escapeHtml(b.name)}
      </option>
    `).join('');
    }
    function syncBoardUI() {
        const board = getActiveBoard();
        if (!board)
            return;
        state.platform = board.platform || 'pc';
        state.boardType = board.boardType;
        el.overlayType.textContent = state.mode === 'assemble'
            ? `ASSEMBLE • ${board.boardTypeLabel || board.boardType.toUpperCase()}`
            : `${state.platform === 'mobile' ? 'MOBILE' : 'PC'} • ${board.boardTypeLabel || board.boardType.toUpperCase()}`;
        el.overlayFormFactor.textContent = board.formFactor;
        el.overlayLayers.textContent = board.layers;
        el.overlayTitle.textContent = board.name;
        if (state.mode === 'assemble' && !state.assemble.inspectPartId) {
            const slots = getMotherboardSlots(board);
            const totals = computeAssembleTotals(board, slots);
            el.overlaySubtitle.textContent =
                `~$${totals.totalMarketUsd.toLocaleString()} Est. Rig • ${totals.totalWatts}W • ${formatRamCapacity(totals.totalRamGb)} RAM • ${formatStorageCapacity(totals.totalStorageGb)}`;
        }
        else if (board.ramCapacityGb) {
            el.overlaySubtitle.textContent = `${board.subtitle} • ${formatRamCapacity(board.ramCapacityGb)}`;
        }
        else if (board.storageCapacityGb) {
            el.overlaySubtitle.textContent = `${board.subtitle} • ${formatStorageCapacity(board.storageCapacityGb)}`;
        }
        else {
            el.overlaySubtitle.textContent = board.subtitle;
        }
        renderHardwareMenu();
        renderBoardSvg();
        renderInspector();
    }
    /* ======================== SECRET LITHOGRAPHY & WAFER LAB ======================== */
    const LITHO_WAVES = {
        pcb: {
            label: 'PCB UV LDI (365 nm)',
            wavelength: '365 nm (i-Line / UV LED)',
            na: '0.12',
            k1: 0.8,
            lambdaNm: 365,
            naNum: 0.12,
            cdText: '~25–50 µm traces',
            optics: 'Direct-write DMD laser or quartz glass lens in air',
            maskType: 'Direct digital DMD pattern or Mylar/glass photomask',
            beamColor: '#60a5fa',
            uses: 'Motherboards, GPU PCBs, RAM DIMMs, NVMe PCBs',
            summary: 'Motherboards do not need nanometer resolution. UV Laser Direct Imaging (LDI) exposes dry-film photoresist laminated onto copper foil to etch 25–50 µm traces.',
        },
        duv: {
            label: 'ArF DUV Immersion (193 nm)',
            wavelength: '193 nm (Deep UV ArF Excimer)',
            na: '1.35 (Water Immersion)',
            k1: 0.30,
            lambdaNm: 193,
            naNum: 1.35,
            cdText: '~38 nm single / ~10 nm SAQP',
            optics: 'Ultrapure water film (n=1.44) between lens & wafer',
            maskType: 'Transmissive Chrome/MoSi on Fused Quartz Reticle (4×)',
            beamColor: '#38bdf8',
            uses: 'DDR4/DDR5 DRAM, PCIe controllers, I/O dies, 28nm–7nm logic',
            summary: '193 nm ArF lasers shine through fused quartz masks and purified water to boost numerical aperture above 1.0, printing dense DRAM capacitors and I/O logic.',
        },
        euv: {
            label: 'EUV Scanner (13.5 nm)',
            wavelength: '13.5 nm (Extreme UV Plasma)',
            na: '0.33',
            k1: 0.32,
            lambdaNm: 13.5,
            naNum: 0.33,
            cdText: '~13 nm half-pitch (5nm/3nm class)',
            optics: 'All-reflective Mo/Si Bragg multilayer mirrors in vacuum',
            maskType: 'Reflective TaBN absorber on 40-layer Mo/Si Bragg mirror',
            beamColor: '#c084fc',
            uses: 'Ryzen 9950X3D, RTX 5090 Blackwell, Apple M4 Max, HBM logic',
            summary: '50,000 tin droplets/sec are blasted by CO₂ lasers to emit 13.5 nm EUV photons. Because air and glass absorb EUV, the entire scanner operates in vacuum with ultra-flat mirrors.',
        },
        highna: {
            label: 'High-NA EUV (0.55 NA)',
            wavelength: '13.5 nm (Anamorphic High-NA)',
            na: '0.55',
            k1: 0.32,
            lambdaNm: 13.5,
            naNum: 0.55,
            cdText: '~8 nm single-exposure (2nm / 14A)',
            optics: 'Anamorphic 4×/8× Zeiss central-obscuration Bragg mirrors',
            maskType: 'Reflective EUV mask (half-field 26 × 16.5 mm stitching)',
            beamColor: '#e879f9',
            uses: 'Next-gen 2nm & 1.4nm GAA Nanosheet CPUs, AI accelerators',
            summary: 'Raising Numerical Aperture from 0.33 to 0.55 collects steeper diffraction angles, cutting minimum feature size by 1.7× in a single exposure without multi-patterning.',
        },
    };
    const LITHO_STEPS = [
        {
            short: '1. Oxidize',
            title: 'Wafer Prep & Thermal Oxidation',
            badge: 'SUBSTRATE',
            summary: 'A mirror-polished 300 mm monocrystalline <100> silicon wafer enters the furnace. Oxygen or steam at 900–1100 °C grows a thin, uniform silicon dioxide (SiO₂) insulator.',
            detail: 'Cleanroom air is ISO Class 1–3 (<10 particles/m³) because a single 20 nm speck of dust can short-circuit thousands of transistors.',
            scale: 'SiO₂ dielectric: 2–50 nm thick',
            equipment: 'Vertical Diffusion Furnace / Wet Clean Bench',
        },
        {
            short: '2. Spin-Coat',
            title: 'Photoresist Spin-Coating',
            badge: 'CHEMICALLY AMPLIFIED RESIST',
            summary: 'Drops of light-sensitive polymer (photoresist) are dispensed at the center while the wafer spins at 1,500–4,000 RPM, spreading an ultra-uniform film.',
            detail: 'A soft-bake at ~110 °C drives off solvent so the resist adheres tightly and stays uniform within ±1 nm across the entire 300 mm disc.',
            scale: 'Resist thickness: 25–150 nm (EUV) | 25 µm (PCB)',
            equipment: 'Lithography Track (Coater / Baker)',
        },
        {
            short: '3. Align',
            title: 'Photomask Alignment & Focusing',
            badge: 'RETICLE STAGE',
            summary: 'Laser interferometers align the photomask (reticle) with existing alignment marks on the wafer down to sub-nanometer overlay accuracy (±0.8 nm).',
            detail: 'Each reticle contains the blueprint for 1 of 60–100+ layers, magnified 4× larger than the final chip pattern so optics can shrink and sharpen it.',
            scale: 'Overlay accuracy: < 1.1 nm (3σ)',
            equipment: 'Twin-Stage Interferometer & Reticle Handler',
        },
        {
            short: '4. Expose',
            title: 'UV / EUV Photolithography Exposure',
            badge: 'PHOTON PATTERNING',
            summary: 'Collimated UV or 13.5 nm EUV photons pass through (or reflect off) the reticle slits and reduction optics, scanning across each die field in milliseconds.',
            detail: 'In positive photoresist, photons trigger photo-acid generators that break polymer bonds in illuminated regions, making them soluble in developer.',
            scale: 'Scan speed: ~150+ wafers/hour',
            equipment: 'ASML Step-and-Scan Lithography Scanner',
        },
        {
            short: '5. Develop',
            title: 'Chemical Development (3D Stencil)',
            badge: 'PATTERN REVEAL',
            summary: 'Alkaline TMAH developer washes away the UV-exposed photoresist while unexposed resist remains intact, revealing a crisp 3D stencil on the wafer.',
            detail: 'On a motherboard PCB, unexposed dry-film resist washes away instead (negative resist) before etching away unwanted copper foil.',
            scale: 'Line-edge roughness: < 1.5 nm',
            equipment: 'Spin Developer & Post-Exposure Bake',
        },
        {
            short: '6. Etch & Dope',
            title: 'Plasma Etching & Ion Implantation',
            badge: 'TRANSISTOR CREATION',
            summary: 'Reactive-Ion Etching (RIE) blasts fluorine/chlorine plasma to carve nanoscale fins or nanosheets where resist is open. Ion implanters then fire Boron (p+) or Phosphorus (n+) atoms into silicon.',
            detail: 'This creates the p-n junctions, channels, and high-κ metal gates (HfO₂ + TiN/W) of billions of FinFET or Gate-All-Around (GAA) transistors.',
            scale: 'Gate length: ~12–16 nm | Fin pitch: ~21–24 nm',
            equipment: 'ICP/CCP Plasma Etcher & High-Current Ion Implanter',
        },
        {
            short: '7. Metallize',
            title: 'Copper Damascene Wiring & CMP Polish',
            badge: 'M0–M15 INTERCONNECTS',
            summary: 'Dielectric trenches are etched, lined with TaN barrier, filled with electroplated Copper/Cobalt, and polished flat via Chemical-Mechanical Planarization (CMP).',
            detail: 'Modern CPUs & GPUs repeat Steps 1–7 up to 80–100 times to build 12–18 stacked metal wiring highways connecting 100+ billion transistors.',
            scale: 'M0 pitch: 18–24 nm → M15 power grid: > 1 µm',
            equipment: 'ECD Electroplater, PVD/ALD & CMP Polisher',
        },
    ];
    const WAFER_STAGES = [
        {
            short: '1. Quartzite → 11N Si',
            title: 'Quartzite Sand to 99.999999999% (11N) Silicon',
            tempOrPrecision: '11N Purity (1 impurity per 100B atoms)',
            summary: 'Silicon starts as ordinary quartzite rock (SiO₂). Carbon arc furnaces reduce it to 98% metallurgical silicon, then the Siemens process turns it into trichlorosilane gas (HSiCl₃), distills it, and deposits hyper-pure 11N polysilicon rods.',
            bullets: [
                'Reaction: SiO₂ + 2C → Si + 2CO at ~1900 °C',
                'Fractional distillation removes boron, phosphorus, and metals down to parts-per-trillion',
                'Even 1 part-per-million impurity ruins semiconductor carrier mobility',
            ],
        },
        {
            short: '2. Czochralski Ingot',
            title: 'Czochralski (CZ) Single-Crystal Boule Pulling',
            tempOrPrecision: '1425 °C Molten Pool • <100> Lattice',
            summary: '11N polysilicon chunks are melted in an ultrapure quartz crucible at 1425 °C. A tiny single-crystal seed dipped into the melt is slowly rotated and pulled upward over ~48 hours to grow a 300 mm × 2 m monocrystalline ingot (boule).',
            bullets: [
                'Every atom aligns into one continuous diamond-cubic crystal lattice (<100> plane)',
                'A 200 kg boule yields roughly 1,500–2,000 raw 300 mm wafers',
                'A small laser-cut notch marks crystal orientation for robotic wafer handlers',
            ],
        },
        {
            short: '3. Wire Sawing',
            title: 'Diamond Wire Slicing & Edge Profiling',
            tempOrPrecision: '775 µm Thickness • Zero Micro-Cracks',
            summary: 'A multi-wire diamond-coated saw slices the cylindrical silicon ingot into hundreds of thin discs simultaneously. Edges are chamfered into a smooth rounded bevel so wafers do not chip in robotic vacuum tools.',
            bullets: [
                'Standard 300 mm wafer thickness: 775 µm (0.775 mm)',
                'Laser marking engraves a unique tracking ID on each wafer',
                'Thermal donor anneal stabilizes bulk electrical resistivity',
            ],
        },
        {
            short: '4. CMP Mirror Polish',
            title: 'Lapping & Chemical-Mechanical Planarization (CMP)',
            tempOrPrecision: '< 0.1 nm Surface Roughness (Ra)',
            summary: 'Because EUV depth-of-focus is less than ~50 nm, the wafer must be flatter than a mirror scaled up to the size of a continent. Colloidal silica slurry + rotating polyurethane pads polish the surface to atomic smoothness.',
            bullets: [
                'Flatness variation < 15 nm across each 26 × 33 mm scanner field',
                'RCA chemical cleaning strips all organic and metallic residues',
                'Optional epitaxial (epi) silicon layer grown for ultra-low-defect logic',
            ],
        },
        {
            short: '5. Fab, KGD & Dicing',
            title: '3 Months in the Fab → Wafer Probe → Dicing',
            tempOrPrecision: '1,000+ Steps • Known Good Die (KGD)',
            summary: 'After 60–100+ lithography layers, microscopic needle probe cards test every die electrically right on the wafer. Defective dies are mapped, then diamond/laser saws cut along 60 µm scribe streets to release bare dies for packaging.',
            bullets: [
                'Good dies (KGD) are picked and flip-chip bonded onto ABF substrates or CoWoS interposers',
                'Partially defective GPU/CPU dies get fused off and binned as lower-tier SKUs (e.g., RTX 5080 vs 5090)',
                'Backside grinding thins wafers down to 50–150 µm for stacked HBM & mobile PoP packages',
            ],
        },
    ];
    const WAFER_DIE_PRESETS = {
        gpu_flagship: {
            label: 'GPU Flagship (600 mm²)',
            dieW: 24,
            dieH: 25,
            example: 'RTX 5090 GB202 / Flagship GPU class',
            node: '4nm / 3nm EUV + DUV',
            transistors: '~92 Billion',
            packaging: 'Flip-Chip BGA or Dual-Die CoWoS-L',
        },
        cpu_ccd: {
            label: 'CPU Chiplet CCD (71 mm²)',
            dieW: 8.4,
            dieH: 8.5,
            example: 'Ryzen 9 9950X3D Compute Chiplet (CCD)',
            node: '4nm / 3nm EUV',
            transistors: '~8.3 Billion per CCD',
            packaging: '2× CCD + 6nm IOD on AM5 LGA1718 + 3D V-Cache',
        },
        mobile_soc: {
            label: 'Mobile SoC (105 mm²)',
            dieW: 10,
            dieH: 10.5,
            example: 'Snapdragon 8 Elite / Smartphone SoC',
            node: '3nm EUV GAA / FinFET',
            transistors: '~25–30 Billion',
            packaging: 'InFO-PoP with LPDDR5X stacked on top',
        },
        dram_die: {
            label: 'DDR5 DRAM Die (52 mm²)',
            dieW: 6.5,
            dieH: 8.0,
            example: '16Gb DDR5 SDRAM / HBM3e Base Die',
            node: '1β / 1γ DRAM (EUV + DUV)',
            transistors: '~17 Billion 1T1C cells',
            packaging: 'FBGA on DIMM PCB or 12-Hi TSV HBM stack',
        },
        reticle_max: {
            label: 'ASML Reticle Limit (858 mm²)',
            dieW: 26,
            dieH: 33,
            example: 'Max Single-Shot EUV Scanner Field (H100/GB100 tile)',
            node: '4nm / 3nm EUV',
            transistors: '~80–104 Billion',
            packaging: 'CoWoS-S/L Silicon Interposer + HBM3e',
        },
    };
    const LITHO_COMPONENTS = {
        motherboard: {
            label: '🖥 Motherboard (Multi-Layer PCB)',
            subtitle: 'Macro-Scale UV Laser Direct Imaging (LDI) on Copper-Clad FR-4',
            lithoNode: '365 nm / 405 nm UV LDI (No EUV needed)',
            featureScale: '25–50 µm traces • 100 µm laser micro-vias',
            materialStack: '8 to 16+ Copper foil layers + FR-4 fiberglass prepreg + Solder mask',
            keyChallenge: 'Matching 85 Ω / 100 Ω differential impedance across PCIe 5.0 (32 GT/s) and DDR5 traces without crosstalk.',
            howItWorks: 'Unlike silicon chips, motherboards are built from stacked fiberglass sheets clad in 18–35 µm copper foil. UV Laser Direct Imaging exposes dry-film photoresist on each inner copper sheet, acid etches away unwanted copper, and hydraulic presses laminate 8–16 layers together before drilling & plating thousands of vertical vias.',
            steps: [
                'Laminate dry-film photoresist onto copper-clad FR-4 core sheets.',
                'UV LDI (365/405 nm) writes circuit traces directly onto resist; alkaline developer washes unexposed areas.',
                'Ferric/cupric chloride etches exposed copper, leaving precision power planes and differential signal pairs.',
                'Press prepreg + etched cores under heat & vacuum into an 8–16 layer board; laser-drill micro-vias and electroplate copper barrels.',
                'Coat with green/matte epoxy solder mask, expose pad openings with UV, plate ENIG gold on LGA/PCIe fingers, and print silkscreen.',
            ],
            jumpBoards: [
                { id: 'x870e_atx', label: 'Inspect X870E ATX Motherboard' },
                { id: 'epyc_2p_eatx', label: 'Inspect Dual-CPU EPYC 2P E-ATX' },
            ],
        },
        cpu: {
            label: '🧠 CPU (Logic & Chiplets)',
            subtitle: 'Sub-Nanometer EUV Logic + Copper Damascene + Chiplet Packaging',
            lithoNode: '13.5 nm EUV (3nm / 4nm class FinFET & GAA Nanosheets)',
            featureScale: '12–16 nm gate length • 18–24 nm M0 metal pitch',
            materialStack: '300mm Si wafer + HfO₂ high-κ gate + 12–16 Cu/Co metal layers + ABF substrate',
            keyChallenge: 'Packing dense 6T SRAM caches and 5.7 GHz switching logic while routing 170–500W cleanly through nanoscale wires.',
            howItWorks: 'CPUs push EUV photolithography to print 3D FinFET or Gate-All-Around (GAA) nanosheet transistors with ~20 nm pitches. To avoid low yield on massive monolithic dies, modern desktop/server CPUs split compute cores into small 71 mm² CCD chiplets + a 6nm I/O die, bonded onto an ABF package substrate (or copper-to-copper 3D V-Cache!).',
            steps: [
                'Pattern 3D silicon fins / Si-SiGe nanosheet stacks using 13.5 nm EUV + Spacer-Assisted Quadruple Patterning.',
                'Grow atomic-layer HfO₂ high-κ dielectric and tungsten/TiN replacement metal gates.',
                'Deposit 12–16 Copper Dual-Damascene metal layers (M0–M15), thickening upward from 20 nm signal lines to >1 µm power grids.',
                'For X3D CPUs, directly hybrid-bond (Cu-to-Cu, ~9 µm pitch) an extra 64 MB L3 SRAM die atop the compute CCD.',
                'Flip-chip solder micro-bumps connect the dies to a multi-layer ABF organic substrate with 1,718+ LGA gold pads.',
            ],
            jumpBoards: [
                { id: 'ryzen9_9950x3d_cpu', label: 'Inspect Ryzen 9 9950X3D' },
                { id: 'epyc_9755_turin_cpu', label: 'Inspect EPYC 9755 Turin' },
            ],
        },
        gpu: {
            label: '🎮 GPU (Massive Parallel Silicon)',
            subtitle: 'Reticle-Limit EUV/DUV Arrays, CoWoS Interposers & Wide Memory PHYs',
            lithoNode: '13.5 nm EUV + 193 nm DUV (4nm / 3nm class)',
            featureScale: 'Up to 858 mm² single reticle (26 × 33 mm) or dual-die stitched',
            materialStack: 'Massive Si die + Silicon CoWoS Interposer + HBM3e / GDDR7 + 14-layer PCB',
            keyChallenge: 'Feeding 20,000+ CUDA/Shader cores & Tensor units without hitting memory bottlenecks or defect yield collapse.',
            howItWorks: 'GPUs maximize parallel throughput by filling the entire 26 × 33 mm scanner exposure field (reticle limit = 858 mm²) with repetitive Streaming Multiprocessors (SMs), Tensor matrix engines, Ray-Tracing cores, and a huge L2 cache spine. Data-center GPUs even stitch two reticle dies together via a CoWoS-L silicon bridge at 10 TB/s.',
            steps: [
                'Expose massive repetitive SM/GPC compute grids across the full 26 × 33 mm EUV reticle field.',
                'Route ultra-wide 384-bit/512-bit GDDR7 or 8192-bit HBM3e PHYs along the die perimeter.',
                'On AI GPUs, bond compute dies + HBM3e stacks onto a passive 65nm silicon interposer (CoWoS) with micrometer wiring.',
                'Bin defective SMs via laser/e-fuse so partially flawed dies still ship as RTX 5080 / 5070 Ti instead of scrap.',
                'Mount packaged GPU onto a 12–14 layer PCB surrounded by 16–24 GDDR7 chips and 20+ phase DrMOS VRMs.',
            ],
            jumpBoards: [
                { id: 'rtx_5090_pcb', label: 'Inspect RTX 5090 GPU PCB' },
                { id: 'blackwell_gb10_gpu', label: 'Inspect Blackwell GB10 GPU' },
            ],
        },
        ram: {
            label: '⚡ RAM (DRAM & HBM3e)',
            subtitle: 'High-Aspect-Ratio 1T1C Deep-Cylinder Capacitors & 3D TSV Stacking',
            lithoNode: '1β / 1γ DRAM (13.5 nm EUV + 193 nm DUV Immersion)',
            featureScale: '~12 nm cell pitch • >40:1 capacitor trench aspect ratio',
            materialStack: '1T1C buried wordline Si + High-κ ZrO₂/Al₂O₃ capacitor + Cu TSVs + DIMM PCB',
            keyChallenge: 'Etching microscopic vertical capacitors 40× deeper than they are wide so each cell holds enough electrons for 32–64 ms.',
            howItWorks: 'Unlike CPU 6-transistor SRAM, DRAM stores each bit in just 1 Transistor + 1 Capacitor (1T1C). DRAM fabs combine EUV patterning for tight bitline/wordline pitches with extreme deep reactive-ion etching to carve towering microscopic capacitor cylinders coated in Zirconium Oxide dielectric.',
            steps: [
                'Pattern buried wordline access transistors using EUV / DUV multi-patterning at ~12 nm half-pitch.',
                'Etch ultra-deep (>1.5 µm tall, <35 nm wide) cylindrical holes into sacrificial mold oxide.',
                'Deposit Atomic-Layer Deposition (ALD) electrode + high-κ ZrO₂ insulator + top plate to create each bit capacitor.',
                'For DDR5, mount 8–16 FBGA DRAM dies + on-die ECC + local 12V→1.1V PMIC chip onto a 10-layer DIMM PCB.',
                'For HBM3e, thin 12 DRAM wafers to ~30 µm, drill thousands of Through-Silicon Vias (TSVs), and stack them vertically via micro-bumps.',
            ],
            jumpBoards: [
                { id: 'ddr5_6400_dimm', label: 'Inspect DDR5 UDIMM Module' },
                { id: 'lpddr5x_128g_unified', label: 'Inspect LPDDR5X Unified Array' },
            ],
        },
        nvme: {
            label: '💾 NVMe SSD (3D V-NAND)',
            subtitle: '200+ Layer Alternating Oxide/Nitride Deposition & Single Deep Channel Etch',
            lithoNode: '193 nm DUV (NAND array) + EUV/FinFET (PCIe 5.0 Controller)',
            featureScale: '~80 nm vertical memory holes through >8 µm tall 232+ layer stack',
            materialStack: 'Alternating SiO₂/Si₃N₄ 200+ layer deck + Polysilicon channel + Tungsten gates',
            keyChallenge: 'Etching a straight, uniform microscopic hole straight down through 200+ stacked layers without bowing or tilting.',
            howItWorks: 'Modern NVMe SSDs stopped shrinking NAND cells laterally because electrons leaked out. Instead, fabs stack 200+ alternating insulation and control-gate layers like a skyscraper, then use high-energy plasma lithography to drill billions of vertical memory holes straight through all floors in one shot!',
            steps: [
                'Deposit 200+ alternating blanket layers of Silicon Dioxide (SiO₂) and Silicon Nitride (Si₃N₄) via CVD.',
                'Use 193 nm DUV lithography to pattern a dense honeycomb of ~80 nm circular holes.',
                'Blast ultra-high-energy Cryogenic RIE plasma to bore vertical holes straight down through all 200+ layers.',
                'Line the walls with Charge-Trap Nitride (ONO) and fill the center with a vertical polysilicon channel.',
                'Pair 4–8 stacked 16-die NAND packages with a FinFET PCIe 5.0 controller SoC + LPDDR4/DDR4 DRAM cache on an M.2 2280 PCB.',
            ],
            jumpBoards: [
                { id: 'pcie5_nvme_4tb_2280', label: 'Inspect PCIe 5.0 4TB NVMe SSD' },
            ],
        },
    };
    function openLithoModal(tab) {
        if (tab)
            lithoState.tab = tab;
        lithoState.open = true;
        el.lithoModal.hidden = false;
        renderLithoLab();
    }
    function stopLithoAutoPlay() {
        lithoState.autoPlay = false;
        lithoState.pcbAutoPlay = false;
        if (lithoState.timerId !== null) {
            window.clearInterval(lithoState.timerId);
            lithoState.timerId = null;
        }
    }
    function closeLithoModal() {
        stopLithoAutoPlay();
        lithoState.open = false;
        el.lithoModal.hidden = true;
    }
    function buildProcessCrossSectionSvg(stepIdx, waveKey) {
        const wave = LITHO_WAVES[waveKey];
        const hasOxide = stepIdx >= 0;
        const hasResist = stepIdx >= 1;
        const showReticle = stepIdx >= 2 && stepIdx <= 4;
        const isExposing = stepIdx === 3;
        const isExposedResist = stepIdx === 3;
        const isDeveloped = stepIdx >= 4 && stepIdx <= 5;
        const isEtched = stepIdx >= 5;
        const isMetallized = stepIdx >= 6;
        const activeStep = LITHO_STEPS[stepIdx];
        const beamOpacity = isExposing ? '0.82' : '0';
        const resistColor = '#a855f7';
        const exposedColor = '#38bdf8';
        return `
      <svg viewBox="0 0 760 365" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Photolithography cross section diagram">
        <defs>
          <linearGradient id="lithoBeamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${wave.beamColor}" stop-opacity="0.92" />
            <stop offset="100%" stop-color="${wave.beamColor}" stop-opacity="0.18" />
          </linearGradient>
          <linearGradient id="lithoSiGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#1e293b" />
            <stop offset="100%" stop-color="#0f172a" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="760" height="365" fill="#05080f" />
        <text x="18" y="24" fill="${wave.beamColor}" font-size="11" font-weight="800" letter-spacing="0.12em">STEP ${stepIdx + 1}/7 • ${escapeHtml(activeStep.badge)}</text>
        <text x="742" y="24" text-anchor="end" fill="#94a3b8" font-size="10.5" font-weight="700">${escapeHtml(wave.label)}</text>
        <g opacity="${showReticle ? '1' : '0.35'}">
          <rect x="270" y="36" width="220" height="32" rx="8" fill="#1e1b4b" stroke="${wave.beamColor}" stroke-width="1.6" />
          <text x="380" y="56" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800">${waveKey === 'euv' || waveKey === 'highna' ? '13.5nm EUV Sn-Plasma Source' : waveKey === 'duv' ? '193nm ArF Excimer Laser' : '365nm UV LDI Source'}</text>
        </g>
        <g opacity="${showReticle ? '1' : '0.28'}">
          <rect x="135" y="96" width="490" height="22" rx="4" fill="rgba(148, 163, 184, 0.16)" stroke="#94a3b8" stroke-width="1.3" />
          <rect x="145" y="110" width="90" height="8" fill="#475569" />
          <rect x="295" y="110" width="55" height="8" fill="#475569" />
          <rect x="410" y="110" width="55" height="8" fill="#475569" />
          <rect x="525" y="110" width="90" height="8" fill="#475569" />
          <text x="380" y="90" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">PHOTOMASK RETICLE (4× Scale Circuit Pattern)</text>
        </g>
        <g opacity="${showReticle ? '1' : '0.28'}">
          <ellipse cx="380" cy="158" rx="185" ry="16" fill="rgba(56, 189, 248, 0.12)" stroke="#38bdf8" stroke-width="1.5" />
          <text x="580" y="162" fill="#7dd3fc" font-size="9.5" font-weight="700">${waveKey === 'euv' || waveKey === 'highna' ? 'Bragg Mirrors (NA ' + wave.naNum + ')' : 'Reduction Lens (NA ' + wave.naNum + ')'}</text>
        </g>
        <g class="${isExposing ? 'litho-beam-anim' : ''}" opacity="${beamOpacity}">
          <rect x="235" y="68" width="290" height="28" fill="url(#lithoBeamGrad)" />
          <polygon points="235,118 295,118 282,232 248,232" fill="url(#lithoBeamGrad)" />
          <polygon points="350,118 410,118 397,232 363,232" fill="url(#lithoBeamGrad)" />
          <polygon points="465,118 525,118 512,232 478,232" fill="url(#lithoBeamGrad)" />
        </g>
        <rect x="70" y="274" width="620" height="72" rx="4" fill="url(#lithoSiGrad)" stroke="#475569" stroke-width="1.5" />
        <text x="380" y="330" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="800" letter-spacing="0.08em">MONOCRYSTALLINE &lt;100&gt; SILICON WAFER SUBSTRATE</text>
        ${isEtched ? `
          <rect x="244" y="274" width="42" height="22" rx="4" fill="#10b981" opacity="0.45" stroke="#34d399" stroke-width="1" />
          <rect x="359" y="274" width="42" height="22" rx="4" fill="#f59e0b" opacity="0.45" stroke="#fbbf24" stroke-width="1" />
          <rect x="474" y="274" width="42" height="22" rx="4" fill="#10b981" opacity="0.45" stroke="#34d399" stroke-width="1" />
          <text x="265" y="289" text-anchor="middle" fill="#d1fae5" font-size="9" font-weight="800">n+ S</text>
          <text x="380" y="289" text-anchor="middle" fill="#fef3c7" font-size="9" font-weight="800">Gate</text>
          <text x="495" y="289" text-anchor="middle" fill="#d1fae5" font-size="9" font-weight="800">n+ D</text>
        ` : ''}
        ${hasOxide ? (isEtched ? `
          <rect x="70" y="250" width="178" height="24" fill="#0e7490" stroke="#22d3ee" stroke-width="1" />
          <rect x="282" y="250" width="81" height="24" fill="#0e7490" stroke="#22d3ee" stroke-width="1" />
          <rect x="397" y="250" width="81" height="24" fill="#0e7490" stroke="#22d3ee" stroke-width="1" />
          <rect x="512" y="250" width="178" height="24" fill="#0e7490" stroke="#22d3ee" stroke-width="1" />
        ` : `
          <rect x="70" y="250" width="620" height="24" fill="#0e7490" stroke="#22d3ee" stroke-width="1" />
        `) : ''}
        <text x="84" y="266" fill="#cffafe" font-size="9.5" font-weight="700">SiO₂ Dielectric</text>
        ${hasResist && !isMetallized ? (isDeveloped ? `
          <rect x="70" y="226" width="178" height="24" fill="${resistColor}" opacity="0.78" stroke="#e9d5ff" stroke-width="1" />
          <rect x="282" y="226" width="81" height="24" fill="${resistColor}" opacity="0.78" stroke="#e9d5ff" stroke-width="1" />
          <rect x="397" y="226" width="81" height="24" fill="${resistColor}" opacity="0.78" stroke="#e9d5ff" stroke-width="1" />
          <rect x="512" y="226" width="178" height="24" fill="${resistColor}" opacity="0.78" stroke="#e9d5ff" stroke-width="1" />
          <text x="155" y="242" text-anchor="middle" fill="#faf5ff" font-size="9.5" font-weight="700">Developed Resist Stencil</text>
        ` : `
          <rect x="70" y="226" width="620" height="24" fill="${resistColor}" opacity="0.78" stroke="#e9d5ff" stroke-width="1" />
          ${isExposedResist ? `
            <rect x="248" y="226" width="34" height="24" fill="${exposedColor}" opacity="0.92" />
            <rect x="363" y="226" width="34" height="24" fill="${exposedColor}" opacity="0.92" />
            <rect x="478" y="226" width="34" height="24" fill="${exposedColor}" opacity="0.92" />
          ` : ''}
          <text x="155" y="242" text-anchor="middle" fill="#faf5ff" font-size="9.5" font-weight="700">${isExposedResist ? 'Exposed Resist (Acid Triggered)' : 'Photoresist Polymer Film'}</text>
        `) : ''}
        ${isMetallized ? `
          <rect x="248" y="250" width="34" height="24" fill="#d97706" stroke="#fde68a" stroke-width="1.2" />
          <rect x="363" y="250" width="34" height="24" fill="#d97706" stroke="#fde68a" stroke-width="1.2" />
          <rect x="478" y="250" width="34" height="24" fill="#d97706" stroke="#fde68a" stroke-width="1.2" />
          <rect x="70" y="224" width="620" height="26" fill="rgba(14, 116, 144, 0.35)" stroke="#38bdf8" stroke-width="1" />
          <rect x="210" y="224" width="104" height="26" fill="#d97706" stroke="#fef08a" stroke-width="1.2" />
          <rect x="346" y="224" width="68" height="26" fill="#d97706" stroke="#fef08a" stroke-width="1.2" />
          <rect x="448" y="224" width="104" height="26" fill="#d97706" stroke="#fef08a" stroke-width="1.2" />
          <text x="262" y="241" text-anchor="middle" fill="#fffbeb" font-size="9" font-weight="800">Cu M1 Source</text>
          <text x="380" y="241" text-anchor="middle" fill="#fffbeb" font-size="9" font-weight="800">Cu Gate</text>
          <text x="500" y="241" text-anchor="middle" fill="#fffbeb" font-size="9" font-weight="800">Cu M1 Drain</text>
          <line x1="65" y1="224" x2="695" y2="224" stroke="#6ee7b7" stroke-width="1.8" stroke-dasharray="6 4" />
          <text x="692" y="216" text-anchor="end" fill="#6ee7b7" font-size="9.5" font-weight="800">CMP MIRROR-FLAT SURFACE (Ready for Layer ${stepIdx + 2}...)</text>
        ` : ''}
        ${stepIdx === 5 ? `
          <g stroke="#34d399" stroke-width="2" fill="#34d399">
            <line x1="265" y1="186" x2="265" y2="244" />
            <polygon points="265,248 260,238 270,238" />
            <line x1="380" y1="186" x2="380" y2="244" />
            <polygon points="380,248 375,238 385,238" />
            <line x1="495" y1="186" x2="495" y2="244" />
            <polygon points="495,248 490,238 500,238" />
          </g>
          <text x="380" y="180" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="800">PLASMA ETCH + B⁺ / P⁺ ION IMPLANTATION</text>
        ` : ''}
      </svg>
    `;
    }
    function renderLithoProcessTab() {
        const wave = LITHO_WAVES[lithoState.wavelengthKey];
        const step = LITHO_STEPS[lithoState.stepIndex];
        const rayleighCd = ((wave.k1 * wave.lambdaNm) / wave.naNum).toFixed(1);
        return `
      <div class="litho-card">
        <div class="litho-transport">
          <div>
            <h3>1. Choose Light Wavelength &amp; Lithography Era</h3>
            <p>Smaller light wavelengths (λ) and larger optics (NA) print exponentially smaller circuits.</p>
          </div>
          <div class="litho-pill-row">
            ${Object.keys(LITHO_WAVES).map((k) => `
              <button class="litho-pill-btn${k === 'euv' || k === 'highna' ? ' euv' : ''}${lithoState.wavelengthKey === k ? ' active' : ''}" data-litho-wave="${k}" type="button">
                ${escapeHtml(LITHO_WAVES[k].label)}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="litho-formula-box">
          <strong>Rayleigh Resolution Law:</strong>
          <span class="litho-formula-code">CD = k₁ · λ / NA = ${wave.k1} × ${wave.lambdaNm} nm / ${wave.naNum} ≈ ${rayleighCd} nm half-pitch</span>
          &nbsp;•&nbsp; ${escapeHtml(wave.summary)}
        </div>
      </div>

      <div class="litho-grid-2">
        <div class="litho-card">
          <div class="litho-transport">
            <h3>2. Interactive 7-Step Fab Cycle</h3>
            <div class="litho-pill-row">
              <button class="litho-pill-btn" data-litho-prev="1" type="button">◀ Prev</button>
              <button class="litho-pill-btn euv${lithoState.autoPlay ? ' active' : ''}" data-litho-play="1" type="button">${lithoState.autoPlay ? '⏸ Pause Cycle' : '▶ Auto-Play Cycle'}</button>
              <button class="litho-pill-btn" data-litho-next="1" type="button">Next ▶</button>
            </div>
          </div>

          <div class="litho-pill-row">
            ${LITHO_STEPS.map((st, idx) => `
              <button class="litho-pill-btn${lithoState.stepIndex === idx ? ' active' : ''}" data-litho-step="${idx}" type="button">
                ${escapeHtml(st.short)}
              </button>
            `).join('')}
          </div>

          <div class="litho-stage-box">
            ${buildProcessCrossSectionSvg(lithoState.stepIndex, lithoState.wavelengthKey)}
          </div>
        </div>

        <div class="litho-card">
          <span class="litho-secret-pill">${escapeHtml(step.badge)}</span>
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.summary)}</p>
          <p>${escapeHtml(step.detail)}</p>

          <div class="litho-kv-grid">
            <div class="litho-kv"><span>Feature / Thickness</span><strong>${escapeHtml(step.scale)}</strong></div>
            <div class="litho-kv"><span>Fab Tooling</span><strong>${escapeHtml(step.equipment)}</strong></div>
            <div class="litho-kv"><span>Scanner Wavelength</span><strong>${escapeHtml(wave.wavelength)}</strong></div>
            <div class="litho-kv"><span>Printed Resolution</span><strong>${escapeHtml(wave.cdText)}</strong></div>
            <div class="litho-kv"><span>Optics Medium</span><strong>${escapeHtml(wave.optics)}</strong></div>
            <div class="litho-kv"><span>Mask Technology</span><strong>${escapeHtml(wave.maskType)}</strong></div>
          </div>

          <div class="litho-kv">
            <span>Hardware Built With This Node</span>
            <strong>${escapeHtml(wave.uses)}</strong>
          </div>
        </div>
      </div>
    `;
    }
    function simulateWaferDies(dieW, dieH, defectRatePerCm2) {
        const waferRadiusMm = 150;
        const usableRadiusMm = 147;
        const scribeMm = 0.08;
        const stepX = dieW + scribeMm;
        const stepY = dieH + scribeMm;
        const maxCols = Math.ceil((waferRadiusMm * 2) / stepX) + 2;
        const maxRows = Math.ceil((waferRadiusMm * 2) / stepY) + 2;
        const startX = -((maxCols * stepX) / 2);
        const startY = -((maxRows * stepY) / 2);
        const areaCm2 = (dieW * dieH) / 100;
        const probGood = Math.pow((1 - Math.exp(-areaCm2 * defectRatePerCm2)) / Math.max(0.0001, areaCm2 * defectRatePerCm2), 2);
        const murphyYieldPct = Math.max(1, Math.min(99.9, probGood * 100));
        const cells = [];
        let grossFull = 0;
        let goodDies = 0;
        let defectDies = 0;
        let edgePartial = 0;
        let idx = 0;
        for (let r = 0; r < maxRows; r++) {
            for (let c = 0; c < maxCols; c++) {
                const x0 = startX + c * stepX;
                const y0 = startY + r * stepY;
                const corners = [
                    [x0, y0],
                    [x0 + dieW, y0],
                    [x0, y0 + dieH],
                    [x0 + dieW, y0 + dieH],
                ];
                const insideAll = corners.every(([cx, cy]) => Math.hypot(cx, cy) <= usableRadiusMm);
                const insideAny = corners.some(([cx, cy]) => Math.hypot(cx, cy) <= waferRadiusMm - 0.5);
                if (!insideAny)
                    continue;
                if (!insideAll) {
                    edgePartial++;
                    cells.push({ idx: idx++, row: r, col: c, xMm: x0, yMm: y0, status: 'edge' });
                    continue;
                }
                grossFull++;
                const hash = Math.abs(Math.sin((r + 1) * 12.9898 + (c + 1) * 78.233) * 43758.5453) % 1;
                const isDefect = hash > probGood;
                if (isDefect)
                    defectDies++;
                else
                    goodDies++;
                cells.push({
                    idx: idx++,
                    row: r,
                    col: c,
                    xMm: x0,
                    yMm: y0,
                    status: isDefect ? 'defect' : 'good',
                });
            }
        }
        return { cells, grossFull, goodDies, defectDies, edgePartial, murphyYieldPct, waferRadiusMm };
    }
    function buildWaferStageSvg(stageIdx) {
        if (stageIdx === 0) {
            return `
        <svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="190" fill="#060a13" />
          <rect x="24" y="42" width="150" height="106" rx="10" fill="#1e293b" stroke="#94a3b8" stroke-width="1.4" />
          <text x="99" y="88" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">Quartzite (SiO₂)</text>
          <text x="99" y="108" text-anchor="middle" fill="#94a3b8" font-size="10">Arc Furnace 1900°C</text>
          <path d="M 182,95 L 228,95" stroke="#38bdf8" stroke-width="2.4" />
          <polygon points="234,95 224,89 224,101" fill="#38bdf8" />
          <rect x="242" y="42" width="160" height="106" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.4" />
          <text x="322" y="86" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="800">Siemens Distillation</text>
          <text x="322" y="106" text-anchor="middle" fill="#94a3b8" font-size="10">HSiCl₃ Gas → CVD Rods</text>
          <path d="M 410,95 L 456,95" stroke="#c084fc" stroke-width="2.4" />
          <polygon points="462,95 452,89 452,101" fill="#c084fc" />
          <rect x="470" y="42" width="146" height="106" rx="10" fill="#1e1b4b" stroke="#c084fc" stroke-width="1.6" />
          <text x="543" y="86" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="800">11N Poly-Si</text>
          <text x="543" y="106" text-anchor="middle" fill="#c4b5fd" font-size="10">99.999999999% Pure</text>
        </svg>
      `;
        }
        if (stageIdx === 1) {
            return `
        <svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="190" fill="#060a13" />
          <path d="M 180,95 L 180,164 Q 320,180 460,164 L 460,95" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="2" />
          <ellipse cx="320" cy="118" rx="134" ry="20" fill="rgba(249,115,22,0.55)" stroke="#fb923c" stroke-width="1.4" />
          <text x="320" y="156" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="800">1425 °C MOLTEN SILICON CRUCIBLE</text>
          <rect x="266" y="34" width="108" height="84" rx="22" fill="#475569" stroke="#cbd5e1" stroke-width="1.8" />
          <line x1="320" y1="8" x2="320" y2="34" stroke="#94a3b8" stroke-width="3" />
          <text x="320" y="76" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800">300mm &lt;100&gt;</text>
          <text x="320" y="92" text-anchor="middle" fill="#bae6fd" font-size="9.5" font-weight="700">Crystal Boule</text>
          <text x="488" y="64" fill="#cbd5e1" font-size="10.5" font-weight="700">↻ Slow Pull + Rotation</text>
          <text x="488" y="82" fill="#94a3b8" font-size="9.5">1–2 mm/min growth</text>
        </svg>
      `;
        }
        if (stageIdx === 2) {
            return `
        <svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="190" fill="#060a13" />
          <rect x="130" y="48" width="260" height="94" rx="18" fill="#334155" stroke="#94a3b8" stroke-width="1.8" />
          ${[165, 185, 205, 225, 245, 265, 285, 305, 325, 345].map((x) => `
            <line x1="${x}" y1="24" x2="${x}" y2="166" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4 3" />
          `).join('')}
          <text x="415" y="82" fill="#7dd3fc" font-size="11.5" font-weight="800">Multi-Wire Diamond Saw</text>
          <text x="415" y="102" fill="#94a3b8" font-size="10">Slices 775 µm thick wafers</text>
          <text x="415" y="120" fill="#94a3b8" font-size="10">+ Edge bevel chamfering</text>
        </svg>
      `;
        }
        if (stageIdx === 3) {
            return `
        <svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="190" fill="#060a13" />
          <rect x="90" y="114" width="460" height="32" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.4" />
          <rect x="140" y="96" width="360" height="18" rx="4" fill="#0f766e" stroke="#2dd4bf" stroke-width="1.5" />
          <rect x="200" y="42" width="240" height="44" rx="8" fill="#334155" stroke="#c084fc" stroke-width="1.6" />
          <text x="320" y="68" text-anchor="middle" fill="#e9d5ff" font-size="11" font-weight="800">CMP POLISHING HEAD + SILICA SLURRY</text>
          <text x="320" y="135" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-weight="700">MIRROR-FLAT 300mm WAFER (Ra &lt; 0.1 nm)</text>
        </svg>
      `;
        }
        return `
      <svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg">
        <rect width="640" height="190" fill="#060a13" />
        <rect x="60" y="42" width="120" height="106" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="1.5" />
        <text x="120" y="90" text-anchor="middle" fill="#d1fae5" font-size="11" font-weight="800">Wafer Probe</text>
        <text x="120" y="108" text-anchor="middle" fill="#6ee7b7" font-size="9.5">KGD Binning</text>
        <path d="M 188,95 L 236,95" stroke="#38bdf8" stroke-width="2" />
        <rect x="244" y="42" width="144" height="106" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" />
        <text x="316" y="90" text-anchor="middle" fill="#e0f2fe" font-size="11" font-weight="800">Laser Dicing</text>
        <text x="316" y="108" text-anchor="middle" fill="#7dd3fc" font-size="9.5">60 µm Scribe Cuts</text>
        <path d="M 396,95 L 444,95" stroke="#c084fc" stroke-width="2" />
        <rect x="452" y="42" width="136" height="106" rx="10" fill="#1e1b4b" stroke="#c084fc" stroke-width="1.5" />
        <text x="520" y="90" text-anchor="middle" fill="#f3e8ff" font-size="11" font-weight="800">CoWoS / BGA</text>
        <text x="520" y="108" text-anchor="middle" fill="#d8b4fe" font-size="9.5">Flip-Chip Package</text>
      </svg>
    `;
    }
    function renderWaferSimGrid(preset, sim, dieAreaMm2, selectedCell, costPerGoodDie, scale, cx, cy) {
        return `
        <div class="litho-grid-2">
          <div class="litho-stage-box" style="padding:10px">
            <svg viewBox="0 0 420 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive 300mm Silicon Wafer Map">
              <defs>
                <radialGradient id="waferDiscGrad" cx="42%" cy="38%" r="65%">
                  <stop offset="0%" stop-color="#1e3a5f" />
                  <stop offset="48%" stop-color="#0f2544" />
                  <stop offset="85%" stop-color="#091529" />
                  <stop offset="100%" stop-color="#040812" />
                </radialGradient>
              </defs>
              <rect width="420" height="420" fill="#05080f" />
              <circle cx="${cx}" cy="${cy}" r="${150 * scale}" fill="url(#waferDiscGrad)" stroke="#64748b" stroke-width="2" />
              <circle cx="${cx}" cy="${cy}" r="${147 * scale}" fill="none" stroke="rgba(251, 191, 36, 0.35)" stroke-width="1" stroke-dasharray="5 4" />
              <polygon points="${cx - 6},${cy + 150 * scale + 2} ${cx + 6},${cy + 150 * scale + 2} ${cx},${cy + 145 * scale}" fill="#05080f" stroke="#94a3b8" stroke-width="1.2" />
              ${sim.cells.map((cell) => {
            const x = cx + cell.xMm * scale;
            const y = cy + cell.yMm * scale;
            const w = preset.dieW * scale - 0.8;
            const h = preset.dieH * scale - 0.8;
            const isSel = lithoState.selectedWaferDieIdx === cell.idx;
            const fill = cell.status === 'good'
                ? 'rgba(16, 185, 129, 0.42)'
                : cell.status === 'defect'
                    ? 'rgba(244, 63, 94, 0.56)'
                    : 'rgba(245, 158, 11, 0.22)';
            const stroke = isSel
                ? '#ffffff'
                : cell.status === 'good'
                    ? '#34d399'
                    : cell.status === 'defect'
                        ? '#fb7185'
                        : 'rgba(251, 191, 36, 0.48)';
            return `
                  <rect class="litho-wafer-die" data-wafer-die="${cell.idx}" x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${Math.max(2, w).toFixed(2)}" height="${Math.max(2, h).toFixed(2)}" rx="1" fill="${fill}" stroke="${stroke}" stroke-width="${isSel ? '1.8' : '0.75'}" />
                `;
        }).join('')}
              <text x="${cx}" y="18" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-weight="800">300 mm WAFER (Ø 30 cm • 70,686 mm² Area)</text>
              <text x="${cx}" y="412" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="700">▲ &lt;100&gt; CRYSTAL ORIENTATION NOTCH</text>
            </svg>
          </div>

          <div style="display:flex;flex-direction:column;gap:12px">
            <div class="litho-wafer-legend">
              <span><i class="litho-swatch" style="background:#10b981"></i> Good Die (${sim.goodDies})</span>
              <span><i class="litho-swatch" style="background:#f43f5e"></i> Defect Hit (${sim.defectDies})</span>
              <span><i class="litho-swatch" style="background:#f59e0b"></i> Partial Edge Scrap (${sim.edgePartial})</span>
            </div>

            <div class="litho-kv-grid">
              <div class="litho-kv"><span>Example Chip</span><strong>${escapeHtml(preset.example)}</strong></div>
              <div class="litho-kv"><span>Die Dimensions</span><strong>${preset.dieW} × ${preset.dieH} mm (${dieAreaMm2.toFixed(0)} mm²)</strong></div>
              <div class="litho-kv"><span>Gross Full Dies / Wafer</span><strong>${sim.grossFull} Dies</strong></div>
              <div class="litho-kv"><span>Murphy Yield / Good Dies</span><strong>${sim.murphyYieldPct.toFixed(1)}% (${sim.goodDies} Good)</strong></div>
              <div class="litho-kv"><span>Transistor Count</span><strong>${escapeHtml(preset.transistors)}</strong></div>
              <div class="litho-kv"><span>Est. Raw Silicon / Good Die</span><strong>~$${costPerGoodDie.toLocaleString()}</strong></div>
            </div>

            <div class="litho-formula-box">
              ${selectedCell ? `
                <strong>Selected Die #${selectedCell.idx} (Row ${selectedCell.row}, Col ${selectedCell.col}):</strong>
                Status = <strong>${selectedCell.status === 'good' ? 'KNOWN GOOD DIE (Pass Probe)' : selectedCell.status === 'defect' ? 'DEFECTIVE DIE (Binned / Scrapped)' : 'EDGE EXCLUSION SCRAP'}</strong>
                • Area: ${dieAreaMm2.toFixed(0)} mm² • Packaging: ${escapeHtml(preset.packaging)}.
              ` : `
                <strong>Why Chiplets Exist:</strong> A tiny 71 mm² Ryzen CCD gets <strong>~10× more good dies</strong> per wafer than a 600 mm² monolithic GPU and suffers far lower defect scrap! Click any die on the wafer to inspect it.
              `}
            </div>
          </div>
        </div>
    `;
    }
    function renderLithoWafersTab() {
        const stage = WAFER_STAGES[lithoState.waferStageIndex];
        const preset = WAFER_DIE_PRESETS[lithoState.waferDiePreset];
        const sim = simulateWaferDies(preset.dieW, preset.dieH, lithoState.waferDefectRate);
        const dieAreaMm2 = preset.dieW * preset.dieH;
        const selectedCell = lithoState.selectedWaferDieIdx !== null
            ? sim.cells.find((c) => c.idx === lithoState.selectedWaferDieIdx) || null
            : null;
        const estWaferCost = preset.node.includes('DRAM') ? 4500 : 16500;
        const costPerGoodDie = sim.goodDies > 0 ? Math.round(estWaferCost / sim.goodDies) : estWaferCost;
        const scale = 1.24;
        const cx = 210;
        const cy = 210;
        return `
      <div class="litho-card">
        <div class="litho-transport">
          <div>
            <h3>1. How Pure Silicon Wafers Are Made (Sand → 300mm Mirror Disc)</h3>
            <p>Click each stage to see how ordinary quartzite becomes the flattest, purest material on Earth.</p>
          </div>
          <div class="litho-pill-row">
            ${WAFER_STAGES.map((st, idx) => `
              <button class="litho-pill-btn${lithoState.waferStageIndex === idx ? ' active' : ''}" data-wafer-stage="${idx}" type="button">
                ${escapeHtml(st.short)}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="litho-grid-2">
          <div class="litho-stage-box">
            ${buildWaferStageSvg(lithoState.waferStageIndex)}
          </div>
          <div>
            <span class="litho-secret-pill">${escapeHtml(stage.tempOrPrecision)}</span>
            <h3>${escapeHtml(stage.title)}</h3>
            <p style="margin-top:6px">${escapeHtml(stage.summary)}</p>
            <div class="litho-steps-list" style="margin-top:10px">
              ${stage.bullets.map((b, i) => `
                <div class="litho-step-item"><span class="litho-step-num">${i + 1}</span><span>${escapeHtml(b)}</span></div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="litho-card">
        <div class="litho-transport">
          <div>
            <h3>2. Interactive 300mm Wafer Die-Map &amp; Yield Simulator</h3>
            <p>Compare how chip area dramatically changes dies-per-wafer and defect yield — and click any die on the wafer.</p>
          </div>
          <div class="litho-pill-row">
            ${Object.keys(WAFER_DIE_PRESETS).map((k) => `
              <button class="litho-pill-btn${k === 'gpu_flagship' || k === 'reticle_max' ? ' euv' : ''}${lithoState.waferDiePreset === k ? ' active' : ''}" data-wafer-preset="${k}" type="button">
                ${escapeHtml(WAFER_DIE_PRESETS[k].label)}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="litho-slider-row">
          <strong>Defect Density (D₀):</strong>
          <input data-wafer-defect="1" type="range" min="0.01" max="0.25" step="0.01" value="${lithoState.waferDefectRate.toFixed(2)}" />
          <span class="litho-formula-code" data-wafer-defect-val="1">${lithoState.waferDefectRate.toFixed(2)} / cm²</span>
        </div>

        <div data-wafer-sim-host="1">
          ${renderWaferSimGrid(preset, sim, dieAreaMm2, selectedCell, costPerGoodDie, scale, cx, cy)}
        </div>
      </div>
    `;
    }
    function buildComponentLithoSvg(compKey) {
        if (compKey === 'motherboard') {
            return `
        <svg viewBox="0 0 680 260" xmlns="http://www.w3.org/2000/svg">
          <rect width="680" height="260" fill="#05080f" />
          <text x="20" y="24" fill="#6ee7b7" font-size="11" font-weight="800">8-LAYER MOTHERBOARD PCB CROSS-SECTION (UV LDI ~25–50 µm)</text>
          <rect x="40" y="44" width="600" height="14" fill="#059669" opacity="0.8" />
          <text x="52" y="55" fill="#ecfdf5" font-size="8.5" font-weight="800">TOP SOLDER MASK + SILKSCREEN</text>
          <rect x="40" y="58" width="600" height="14" fill="#0f172a" />
          <rect x="80" y="60" width="120" height="10" fill="#eab308" />
          <rect x="240" y="60" width="160" height="10" fill="#eab308" />
          <rect x="440" y="60" width="150" height="10" fill="#eab308" />
          <text x="52" y="68" fill="#fef08a" font-size="8" font-weight="800">L1</text>
          <rect x="40" y="72" width="600" height="22" fill="#1e293b" stroke="#334155" />
          <text x="340" y="87" text-anchor="middle" fill="#94a3b8" font-size="9">FR-4 Fiberglass Prepreg Dielectric</text>
          <rect x="40" y="94" width="600" height="14" fill="#b45309" />
          <text x="52" y="104" fill="#fffbeb" font-size="8.5" font-weight="800">L2 SOLID GROUND (GND) REFERENCE PLANE</text>
          <rect x="40" y="108" width="600" height="24" fill="#1e293b" />
          <rect x="90" y="115" width="210" height="10" fill="#38bdf8" />
          <rect x="360" y="115" width="220" height="10" fill="#a78bfa" />
          <text x="195" y="123" text-anchor="middle" fill="#082f49" font-size="8" font-weight="800">L3 DDR5 STRIPLINE</text>
          <text x="470" y="123" text-anchor="middle" fill="#1e1b4b" font-size="8" font-weight="800">L3 PCIe 5.0 85Ω PAIR</text>
          <rect x="40" y="132" width="600" height="26" fill="#0f172a" stroke="#334155" />
          <text x="340" y="149" text-anchor="middle" fill="#94a3b8" font-size="9">Thick FR-4 Core Laminate</text>
          <rect x="40" y="158" width="600" height="16" fill="#d97706" />
          <text x="52" y="169" fill="#fffbeb" font-size="8.5" font-weight="800">L4–L5 12V / VRM POWER PLANES (2 oz Heavy Copper)</text>
          <rect x="40" y="174" width="600" height="28" fill="#1e293b" />
          <rect x="40" y="202" width="600" height="14" fill="#059669" opacity="0.8" />
          <text x="52" y="213" fill="#ecfdf5" font-size="8.5" font-weight="800">BOTTOM COPPER + SOLDER MASK</text>
          <rect x="132" y="58" width="14" height="50" fill="#eab308" stroke="#fef08a" stroke-width="1" />
          <text x="139" y="238" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="800">Laser Micro-Via</text>
          <rect x="520" y="44" width="18" height="172" fill="#eab308" stroke="#fef08a" stroke-width="1.2" />
          <rect x="525" y="44" width="8" height="172" fill="#05080f" />
          <text x="529" y="238" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="800">Plated Through-Hole (PTH)</text>
        </svg>
      `;
        }
        if (compKey === 'cpu') {
            return `
        <svg viewBox="0 0 680 260" xmlns="http://www.w3.org/2000/svg">
          <rect width="680" height="260" fill="#05080f" />
          <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">CPU CHIPLET PACKAGE + 15-LAYER EUV COPPER INTERCONNECT STACK</text>
          <rect x="40" y="190" width="600" height="36" rx="4" fill="#064e3b" stroke="#34d399" stroke-width="1.4" />
          <text x="340" y="212" text-anchor="middle" fill="#d1fae5" font-size="10.5" font-weight="800">ORGANIC ABF SUBSTRATE (LGA1718 / AM5 Gold Pads Below)</text>
          ${Array.from({ length: 24 }, (_, i) => `<circle cx="${70 + i * 23}" cy="184" r="3.5" fill="#eab308" />`).join('')}
          <rect x="70" y="96" width="160" height="82" rx="6" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.6" />
          <text x="150" y="132" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800">CCD 0 (4nm EUV)</text>
          <text x="150" y="150" text-anchor="middle" fill="#7dd3fc" font-size="9">8 Cores + L1/L2/L3 SRAM</text>
          <rect x="78" y="64" width="144" height="28" rx="4" fill="#4c1d95" stroke="#c084fc" stroke-width="1.4" />
          <text x="150" y="82" text-anchor="middle" fill="#f3e8ff" font-size="9.5" font-weight="800">3D V-Cache (Cu-Cu Bond)</text>
          <rect x="255" y="96" width="150" height="82" rx="6" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.6" />
          <text x="330" y="132" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800">CCD 1 (4nm EUV)</text>
          <text x="330" y="150" text-anchor="middle" fill="#7dd3fc" font-size="9">8 Cores + 32MB L3</text>
          <rect x="430" y="88" width="180" height="90" rx="6" fill="#1e293b" stroke="#10b981" stroke-width="1.6" />
          <text x="520" y="124" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800">I/O Die (6nm DUV)</text>
          <text x="520" y="142" text-anchor="middle" fill="#6ee7b7" font-size="9">DDR5 + PCIe 5.0 + USB4</text>
          <rect x="255" y="54" width="355" height="22" rx="4" fill="rgba(217, 119, 6, 0.2)" stroke="#f59e0b" />
          <text x="432" y="69" text-anchor="middle" fill="#fcd34d" font-size="9.5" font-weight="800">15-Layer Copper Damascene Stack: M0 (20nm) → M15 (Power Grid)</text>
        </svg>
      `;
        }
        if (compKey === 'gpu') {
            return `
        <svg viewBox="0 0 680 260" xmlns="http://www.w3.org/2000/svg">
          <rect width="680" height="260" fill="#05080f" />
          <text x="20" y="24" fill="#e9d5ff" font-size="11" font-weight="800">GPU RETICLE-LIMIT DIE FLOORPLAN (26 × 33 mm = 858 mm²) + MEMORY PHYs</text>
          <rect x="85" y="42" width="510" height="196" rx="8" fill="#0f172a" stroke="#c084fc" stroke-width="2" />
          <rect x="115" y="48" width="450" height="20" rx="3" fill="#0e7490" />
          <text x="340" y="62" text-anchor="middle" fill="#cffafe" font-size="9" font-weight="800">GDDR7 / HBM3e MEMORY CONTROLLERS &amp; PHYs (LEFT/TOP/BOTTOM)</text>
          <rect x="115" y="212" width="450" height="20" rx="3" fill="#0e7490" />
          <text x="340" y="226" text-anchor="middle" fill="#cffafe" font-size="9" font-weight="800">PCIe 5.0 x16 HOST INTERFACE • NVLINK / DISPLAY / NVENC</text>
          ${[0, 1, 2, 3, 4, 5].map((i) => {
                const x = 104 + i * 79;
                return `
              <rect x="${x}" y="76" width="72" height="52" rx="4" fill="#1e1b4b" stroke="#818cf8" stroke-width="1.2" />
              <text x="${x + 36}" y="99" text-anchor="middle" fill="#e0e7ff" font-size="9" font-weight="800">GPC ${i + 1}</text>
              <text x="${x + 36}" y="114" text-anchor="middle" fill="#a5b4fc" font-size="8">SM + Tensor</text>
              <rect x="${x}" y="152" width="72" height="52" rx="4" fill="#1e1b4b" stroke="#818cf8" stroke-width="1.2" />
              <text x="${x + 36}" y="175" text-anchor="middle" fill="#e0e7ff" font-size="9" font-weight="800">GPC ${i + 7}</text>
              <text x="${x + 36}" y="190" text-anchor="middle" fill="#a5b4fc" font-size="8">SM + RT</text>
            `;
            }).join('')}
          <rect x="104" y="132" width="467" height="16" rx="3" fill="#065f46" stroke="#34d399" />
          <text x="340" y="143" text-anchor="middle" fill="#d1fae5" font-size="8.5" font-weight="800">SHARED 96 MB+ L2 CACHE &amp; CROSSBAR COHERENCE SPINE</text>
        </svg>
      `;
        }
        if (compKey === 'ram') {
            return `
        <svg viewBox="0 0 680 260" xmlns="http://www.w3.org/2000/svg">
          <rect width="680" height="260" fill="#05080f" />
          <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">DRAM 1T1C DEEP-CYLINDER CAPACITOR CELL (LEFT) vs HBM3e 12-HI TSV STACK (RIGHT)</text>
          <rect x="30" y="42" width="300" height="196" rx="8" fill="#09111e" stroke="#38bdf8" stroke-width="1.4" />
          <rect x="55" y="186" width="250" height="36" fill="#1e293b" stroke="#475569" />
          <text x="180" y="208" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-weight="800">Si Substrate • Buried Wordline (Access Transistor)</text>
          <rect x="95" y="160" width="170" height="10" fill="#f59e0b" />
          <text x="180" y="154" text-anchor="middle" fill="#fcd34d" font-size="8.5" font-weight="800">Bitline (Read/Write Sense Amp)</text>
          ${[110, 160, 210, 250].map((cx) => `
            <rect x="${cx - 12}" y="72" width="24" height="86" rx="3" fill="#0e7490" stroke="#38bdf8" stroke-width="1.5" />
            <rect x="${cx - 6}" y="78" width="12" height="76" fill="#082f49" />
          `).join('')}
          <text x="180" y="62" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="800">40:1 Aspect-Ratio ZrO₂ Charge Capacitors</text>
          <rect x="352" y="42" width="298" height="196" rx="8" fill="#09111e" stroke="#a855f7" stroke-width="1.4" />
          <rect x="380" y="196" width="242" height="24" rx="3" fill="#065f46" stroke="#34d399" />
          <text x="501" y="212" text-anchor="middle" fill="#d1fae5" font-size="9" font-weight="800">HBM Logic Base Die (1024-bit PHY)</text>
          ${[0, 1, 2, 3, 4, 5].map((layer) => {
                const y = 172 - layer * 19;
                return `<rect x="394" y="${y}" width="214" height="14" rx="2" fill="#1e1b4b" stroke="#818cf8" stroke-width="1" />`;
            }).join('')}
          ${[428, 464, 501, 538, 574].map((vx) => `<line x1="${vx}" y1="74" x2="${vx}" y2="196" stroke="#eab308" stroke-width="2.2" />`).join('')}
          <text x="501" y="64" text-anchor="middle" fill="#e9d5ff" font-size="9.5" font-weight="800">12-Hi Thinned DRAM Dies + Cu TSVs</text>
        </svg>
      `;
        }
        return `
      <svg viewBox="0 0 680 260" xmlns="http://www.w3.org/2000/svg">
        <rect width="680" height="260" fill="#05080f" />
        <text x="20" y="24" fill="#fda4af" font-size="11" font-weight="800">3D V-NAND FLASH: 232+ ALTERNATING OXIDE/GATE LAYERS + VERTICAL CHANNEL HOLES</text>
        <rect x="50" y="44" width="580" height="194" rx="8" fill="#09111e" stroke="#fb7185" stroke-width="1.4" />
        ${Array.from({ length: 10 }, (_, i) => {
            const y = 64 + i * 14;
            return `<rect x="85" y="${y}" width="510" height="6" fill="${i % 2 === 0 ? '#64748b' : '#0e7490'}" />`;
        }).join('')}
        ${[150, 245, 340, 435, 530].map((px) => `
          <rect x="${px - 10}" y="58" width="20" height="156" rx="3" fill="#be123c" stroke="#fda4af" stroke-width="1.4" />
          <rect x="${px - 4}" y="58" width="8" height="156" fill="#fde047" opacity="0.82" />
        `).join('')}
        <text x="340" y="226" text-anchor="middle" fill="#fecdd3" font-size="9.5" font-weight="800">Single Cryogenic Etch bores 200+ floors • Charge-Trap Nitride stores 3–4 bits/cell (TLC/QLC)</text>
      </svg>
    `;
    }
    function renderLithoComponentsTab() {
        const comp = LITHO_COMPONENTS[lithoState.componentKey];
        return `
      <div class="litho-card">
        <div class="litho-transport">
          <div>
            <h3>Component Fabrication Stack: Macro PCB → Atomic Silicon</h3>
            <p>Each hardware component uses a distinct lithography regime, material stack, and packaging technology.</p>
          </div>
          <div class="litho-pill-row">
            ${Object.keys(LITHO_COMPONENTS).map((k) => `
              <button class="litho-pill-btn${k === 'cpu' || k === 'gpu' ? ' euv' : ''}${lithoState.componentKey === k ? ' active' : ''}" data-litho-comp="${k}" type="button">
                ${escapeHtml(LITHO_COMPONENTS[k].label)}
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="litho-grid-2">
        <div class="litho-card">
          <span class="litho-secret-pill">${escapeHtml(comp.lithoNode)}</span>
          <h3>${escapeHtml(comp.label)}</h3>
          <p>${escapeHtml(comp.howItWorks)}</p>
          <div class="litho-stage-box">
            ${buildComponentLithoSvg(lithoState.componentKey)}
          </div>
          <div class="litho-jump-row">
            ${comp.jumpBoards.map((jb) => `
              <button class="litho-jump-btn" data-litho-jump-board="${escapeHtml(jb.id)}" type="button">
                ${escapeHtml(jb.label)} →
              </button>
            `).join('')}
          </div>
        </div>

        <div class="litho-card">
          <h3>Engineering Breakdown</h3>
          <p>${escapeHtml(comp.subtitle)}</p>

          <div class="litho-kv-grid">
            <div class="litho-kv"><span>Feature Scale</span><strong>${escapeHtml(comp.featureScale)}</strong></div>
            <div class="litho-kv"><span>Lithography Light</span><strong>${escapeHtml(comp.lithoNode)}</strong></div>
          </div>
          <div class="litho-kv"><span>Material Stack</span><strong>${escapeHtml(comp.materialStack)}</strong></div>
          <div class="litho-kv"><span>Primary Physics Challenge</span><strong>${escapeHtml(comp.keyChallenge)}</strong></div>

          <h3 style="margin-top:4px">Fabrication Sequence</h3>
          <div class="litho-steps-list">
            ${comp.steps.map((s, idx) => `
              <div class="litho-step-item"><span class="litho-step-num">${idx + 1}</span><span>${escapeHtml(s)}</span></div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    }
    function computeForgeMetrics() {
        const f = lithoState.forge;
        const wave = LITHO_WAVES[f.waveKey];
        const preset = WAFER_DIE_PRESETS[f.diePreset];
        const resistThicknessNm = Math.round(510000 / Math.max(1200, f.spinRpm));
        const rpmDelta = Math.abs(f.spinRpm - 3000);
        const resistUniformityPct = Math.max(82, Math.min(99.6, 99.6 - rpmDelta / 190));
        const isoDefect = {
            iso1: 0.02,
            iso3: 0.06,
            iso5: 0.16,
        };
        const baseDefectRate = isoDefect[f.cleanroomIso];
        const optDose = f.waveKey === 'euv' || f.waveKey === 'highna' ? 35 : f.waveKey === 'duv' ? 32 : 40;
        const doseErr = Math.abs(f.doseMj - optDose);
        const doseStatus = f.doseMj < optDose - 6 ? 'under' : f.doseMj > optDose + 6 ? 'over' : 'optimal';
        const focusAbs = Math.abs(f.focusNm);
        const focusStatus = focusAbs <= 12 ? 'optimal' : 'blurred';
        const dosePenalty = Math.max(0, (doseErr - 3) * 0.012);
        const focusPenalty = Math.max(0, (focusAbs - 8) * 0.009);
        const resistPenalty = Math.max(0, (98 - resistUniformityPct) * 0.008);
        const effectiveDefectRate = Math.min(0.45, baseDefectRate + dosePenalty + focusPenalty + resistPenalty);
        const windowQualityPct = Math.max(28, Math.min(100, Math.round(100 - doseErr * 1.6 - focusAbs * 0.95 - (99 - resistUniformityPct) * 1.4)));
        const rayleighCd = (wave.k1 * wave.lambdaNm) / wave.naNum;
        const effectiveCdNm = Number((rayleighCd * (1 + doseErr * 0.004 + focusAbs * 0.006)).toFixed(1));
        const sim = simulateWaferDies(preset.dieW, preset.dieH, effectiveDefectRate);
        const y = sim.murphyYieldPct;
        const grade = y >= 88 && windowQualityPct >= 90 ? 'S+ Golden Wafer'
            : y >= 74 && windowQualityPct >= 75 ? 'A Production Ready'
                : y >= 55 ? 'B Re-Bin Grade'
                    : y >= 35 ? 'C Marginal Yield'
                        : 'F Fab Scrap';
        const valuePerDie = {
            gpu_flagship: 720,
            cpu_ccd: 95,
            mobile_soc: 145,
            dram_die: 11,
            reticle_max: 1150,
        };
        const waferValueUsd = sim.goodDies * valuePerDie[f.diePreset];
        return {
            resistThicknessNm,
            resistUniformityPct,
            baseDefectRate,
            doseStatus,
            focusStatus,
            windowQualityPct,
            effectiveCdNm,
            sim,
            grade,
            waferValueUsd,
        };
    }
    function buildForgeVisualHtml(metrics) {
        const f = lithoState.forge;
        const wave = LITHO_WAVES[f.waveKey];
        const preset = WAFER_DIE_PRESETS[f.diePreset];
        const scale = 1.24;
        const cx = 210;
        const cy = 210;
        const hasCoated = f.completedMax >= 1 || f.stage >= 1;
        const hasExposed = f.completedMax >= 2 || f.stage >= 2;
        const hasEtched = f.completedMax >= 3 || f.stage >= 3;
        const hasMetal = f.completedMax >= 4 || f.stage >= 4;
        const showProbed = f.probed;
        const resistHue = f.waveKey === 'euv' || f.waveKey === 'highna' ? '#a855f7' : '#38bdf8';
        const resistOpacity = Math.min(0.45, Math.max(0.14, metrics.resistThicknessNm / 650));
        const stageLabels = [
            '1/5 CZ CRYSTAL & 300mm SLICED BLANK',
            '2/5 SPIN-COAT PHOTORESIST + 100°C SOFT BAKE',
            `3/5 SCANNER EXPOSURE (${wave.wavelength})`,
            '4/5 DEVELOP + PLASMA ETCH + ION IMPLANT',
            showProbed ? '5/5 CU DAMASCENE + CMP + PROBE COMPLETE' : '5/5 CU DAMASCENE + CMP MIRROR FINISH',
        ];
        return `
      <div class="litho-stage-box" style="padding:10px">
        <svg viewBox="0 0 420 436" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive Make a Wafer Foundry Canvas">
          <defs>
            <radialGradient id="forgeSiDisc" cx="42%" cy="38%" r="65%">
              <stop offset="0%" stop-color="${hasMetal ? '#78350f' : hasEtched ? '#0f3a4a' : '#334155'}" />
              <stop offset="55%" stop-color="${hasMetal ? '#1e293b' : '#111d33'}" />
              <stop offset="100%" stop-color="#050914" />
            </radialGradient>
            <linearGradient id="forgeLaserSlit" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="${wave.beamColor}" stop-opacity="0" />
              <stop offset="50%" stop-color="${wave.beamColor}" stop-opacity="0.88" />
              <stop offset="100%" stop-color="${wave.beamColor}" stop-opacity="0" />
            </linearGradient>
            <clipPath id="forgeWaferClip">
              <circle cx="${cx}" cy="${cy}" r="${150 * scale}" />
            </clipPath>
          </defs>
          <rect width="420" height="436" fill="#05080f" />
          <text x="${cx}" y="18" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="800" letter-spacing="0.08em">${escapeHtml(stageLabels[f.stage] || stageLabels[0])}</text>

          <circle cx="${cx}" cy="${cy}" r="${150 * scale}" fill="url(#forgeSiDisc)" stroke="${hasMetal ? '#fbbf24' : '#64748b'}" stroke-width="2" />
          <circle cx="${cx}" cy="${cy}" r="${147 * scale}" fill="none" stroke="rgba(251,191,36,0.34)" stroke-width="1" stroke-dasharray="5 4" />
          <polygon points="${cx - 6},${cy + 150 * scale + 2} ${cx + 6},${cy + 150 * scale + 2} ${cx},${cy + 145 * scale}" fill="#05080f" stroke="#94a3b8" stroke-width="1.2" />

          ${hasCoated && !hasEtched ? `
            <g clip-path="url(#forgeWaferClip)">
              <circle cx="${cx}" cy="${cy}" r="${150 * scale}" fill="${resistHue}" opacity="${resistOpacity.toFixed(2)}" />
              <circle cx="${cx}" cy="${cy}" r="142" fill="none" stroke="${resistHue}" stroke-width="1" opacity="0.45" stroke-dasharray="10 8" />
              <circle cx="${cx}" cy="${cy}" r="96" fill="none" stroke="${resistHue}" stroke-width="1" opacity="0.38" stroke-dasharray="6 6" />
              <circle cx="${cx}" cy="${cy}" r="48" fill="none" stroke="${resistHue}" stroke-width="1" opacity="0.32" />
            </g>
          ` : ''}

          ${hasExposed ? metrics.sim.cells.map((cell) => {
            const x = cx + cell.xMm * scale;
            const y = cy + cell.yMm * scale;
            const w = preset.dieW * scale - 0.8;
            const h = preset.dieH * scale - 0.8;
            const isSel = f.selectedDieIdx === cell.idx;
            let fill = 'rgba(56, 189, 248, 0.16)';
            let stroke = 'rgba(125, 211, 252, 0.42)';
            if (showProbed) {
                fill = cell.status === 'good'
                    ? 'rgba(16, 185, 129, 0.45)'
                    : cell.status === 'defect'
                        ? 'rgba(244, 63, 94, 0.58)'
                        : 'rgba(245, 158, 11, 0.22)';
                stroke = isSel ? '#ffffff' : cell.status === 'good' ? '#34d399' : cell.status === 'defect' ? '#fb7185' : 'rgba(251, 191, 36, 0.48)';
            }
            else if (hasMetal) {
                fill = cell.status === 'edge' ? 'rgba(245, 158, 11, 0.18)' : 'rgba(217, 119, 6, 0.34)';
                stroke = isSel ? '#ffffff' : 'rgba(253, 224, 71, 0.65)';
            }
            else if (hasEtched) {
                fill = cell.status === 'edge' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(14, 116, 144, 0.42)';
                stroke = isSel ? '#ffffff' : 'rgba(34, 211, 238, 0.65)';
            }
            return `<rect class="litho-wafer-die" data-forge-die="${cell.idx}" x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${Math.max(2, w).toFixed(2)}" height="${Math.max(2, h).toFixed(2)}" rx="1" fill="${fill}" stroke="${stroke}" stroke-width="${isSel ? '1.8' : '0.75'}" />`;
        }).join('') : `
            <text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="800">&lt;${f.crystalOrientation}&gt; SILICON SUBSTRATE</text>
            <text x="${cx}" y="${cy + 14}" text-anchor="middle" fill="#94a3b8" font-size="9.5">${hasCoated ? `Spin-Coated Resist: ${metrics.resistThicknessNm} nm @ ${f.spinRpm} RPM` : '300 mm CMP Mirror Blank • Ready for Photoresist'}</text>
          `}

          ${f.stage === 2 ? `
            <g clip-path="url(#forgeWaferClip)">
              <g class="wafer-scanner-sweep">
                <rect x="${cx - 18}" y="22" width="36" height="376" fill="url(#forgeLaserSlit)" />
                <line x1="${cx}" y1="22" x2="${cx}" y2="398" stroke="#f8fafc" stroke-width="1.4" opacity="0.82" />
              </g>
            </g>
          ` : ''}

          <rect x="24" y="404" width="372" height="24" rx="5" fill="#0b1220" stroke="#334155" stroke-width="1" />
          <rect x="30" y="418" width="360" height="7" fill="#334155" />
          ${hasCoated && !hasEtched ? `<rect x="30" y="412" width="360" height="6" fill="${resistHue}" opacity="0.82" />` : ''}
          ${hasEtched && !hasMetal ? `<rect x="44" y="412" width="76" height="6" fill="#22d3ee" /><rect x="148" y="412" width="76" height="6" fill="#22d3ee" /><rect x="252" y="412" width="76" height="6" fill="#22d3ee" />` : ''}
          ${hasMetal ? `<rect x="30" y="409" width="360" height="8" fill="#d97706" /><line x1="30" y1="409" x2="390" y2="409" stroke="#6ee7b7" stroke-width="1.6" />` : ''}
          <text x="210" y="415" text-anchor="middle" fill="#e2e8f0" font-size="7.5" font-weight="800">
            ${hasMetal ? 'STACK: Si + Oxide + Nanotransistors + Cu M1–M15 (CMP Flat)' : hasEtched ? 'STACK: Si + Etched Oxide + Doped Source/Drain Wells' : hasCoated ? `STACK: Si + ${metrics.resistThicknessNm}nm Photoresist Film` : 'STACK: Pure 11N Monocrystalline Si'}
          </text>
        </svg>
      </div>
    `;
    }
    function renderLithoForgeTab() {
        const f = lithoState.forge;
        const metrics = computeForgeMetrics();
        const preset = WAFER_DIE_PRESETS[f.diePreset];
        const wave = LITHO_WAVES[f.waveKey];
        const progressPct = Math.round(((f.probed ? 5 : f.stage + 1) / 5) * 100);
        const selectedCell = f.selectedDieIdx !== null
            ? metrics.sim.cells.find((c) => c.idx === f.selectedDieIdx) || null
            : null;
        const stations = [
            { id: 0, title: '1. Crystal', sub: f.completedMax >= 1 ? 'Sliced' : 'Ingot' },
            { id: 1, title: '2. Coat', sub: f.completedMax >= 2 ? 'Baked' : `${metrics.resistThicknessNm}nm` },
            { id: 2, title: '3. Expose', sub: f.completedMax >= 3 ? 'Exposed' : wave.wavelength.split(' ')[0] },
            { id: 3, title: '4. Etch', sub: f.completedMax >= 4 ? 'Doped' : 'Plasma' },
            { id: 4, title: '5. Probe', sub: f.probed ? metrics.grade.split(' ')[0] : 'Cu + Test' },
        ];
        const doseTag = metrics.doseStatus === 'optimal'
            ? 'Sweet Spot (Sharp Walls)'
            : metrics.doseStatus === 'under'
                ? 'Underexposed (Resist Bridges!)'
                : 'Overexposed (Feature Necking!)';
        const focusTag = metrics.focusStatus === 'optimal'
            ? 'Within Depth-of-Focus'
            : 'Defocus Blur (Edges Soft!)';
        return `
      <div class="litho-card">
        <div class="litho-transport">
          <div>
            <h3>Interactive Cleanroom Foundry: Make Your Own 300mm Wafer</h3>
            <p>Configure each cleanroom tool, tune physics parameters, and fabricate working silicon dies from pure crystal to final probe.</p>
          </div>
          <div class="litho-pill-row">
            <button class="litho-pill-btn euv" data-forge-optimize="1" type="button">⚡ Auto-Optimize Recipe</button>
            <button class="litho-pill-btn" data-forge-reset="1" type="button">↺ Redo Wafer Process</button>
          </div>
        </div>

        <div class="wafer-forge-stations">
          ${stations.map((st) => `
            <button class="wafer-forge-station${f.stage === st.id ? ' active' : ''}${f.completedMax > st.id || (st.id === 4 && f.probed) ? ' done' : ''}" data-forge-stage="${st.id}" type="button">
              <span>${st.title}</span>
              <small>${escapeHtml(st.sub)}</small>
            </button>
          `).join('')}
        </div>

        <div class="wafer-forge-progress">
          <div class="wafer-forge-progress-fill" style="width:${progressPct}%"></div>
        </div>
      </div>

      <div class="litho-grid-2">
        <div class="litho-card">
          <div data-forge-visual-host="1">
            ${buildForgeVisualHtml(metrics)}
          </div>
          ${f.probed && selectedCell ? `
            <div class="litho-formula-box">
              <strong>Probed Die #${selectedCell.idx} (Row ${selectedCell.row}, Col ${selectedCell.col}):</strong>
              ${selectedCell.status === 'good'
                ? 'PASSED electrical scan — Known Good Die ready for CoWoS / LGA packaging!'
                : selectedCell.status === 'defect'
                    ? 'FAILED probe — airborne particle or process defect bridged M0 gate lines.'
                    : 'EDGE EXCLUSION SCRAP — incomplete reticle field on 3mm wafer rim.'}
            </div>
          ` : ''}
        </div>

        <div class="litho-card" style="gap:11px">
          ${f.stage === 0 ? `
            <span class="litho-secret-pill">STATION 1 • CZOCHRALSKI INGOT &amp; CLEANROOM</span>
            <h3>Grow &amp; Slice 300mm Silicon Wafer</h3>
            <p>Choose crystal lattice orientation and cleanroom particle class. Higher particle density dramatically increases defect hits later.</p>
            <div>
              <strong style="font-size:11.5px;color:#cbd5e1">Crystal Orientation:</strong>
              <div class="litho-pill-row" style="margin-top:6px">
                <button class="litho-pill-btn${f.crystalOrientation === '100' ? ' active' : ''}" data-forge-crystal="100" type="button">&lt;100&gt; MOSFET Logic</button>
                <button class="litho-pill-btn${f.crystalOrientation === '111' ? ' active' : ''}" data-forge-crystal="111" type="button">&lt;111&gt; Analog / Power</button>
              </div>
            </div>
            <div>
              <strong style="font-size:11.5px;color:#cbd5e1">Cleanroom Class (Particle Control):</strong>
              <div class="litho-pill-row" style="margin-top:6px">
                <button class="litho-pill-btn euv${f.cleanroomIso === 'iso1' ? ' active' : ''}" data-forge-iso="iso1" type="button">ISO 1 Ultraclean (0.02/cm²)</button>
                <button class="litho-pill-btn${f.cleanroomIso === 'iso3' ? ' active' : ''}" data-forge-iso="iso3" type="button">ISO 3 Standard (0.06/cm²)</button>
                <button class="litho-pill-btn${f.cleanroomIso === 'iso5' ? ' active' : ''}" data-forge-iso="iso5" type="button">ISO 5 Dusty (0.16/cm²)</button>
              </div>
            </div>
            <button class="wafer-forge-cta" data-forge-advance="1" type="button">Pull CZ Ingot &amp; Slice 300mm Wafer ▶</button>
          ` : f.stage === 1 ? `
            <span class="litho-secret-pill">STATION 2 • SPIN COATER &amp; SOFT BAKE</span>
            <h3>Coat Uniform Photoresist Film</h3>
            <p>A robotic pipette drops liquid photoresist onto the center while centrifugal force spreads it evenly. ~3000 RPM gives optimal film thickness &amp; uniformity.</p>
            <div class="litho-slider-row">
              <strong>Spin Speed:</strong>
              <input data-forge-rpm="1" type="range" min="1500" max="4500" step="100" value="${f.spinRpm}" />
              <span class="litho-formula-code" data-forge-rpm-val="1">${f.spinRpm} RPM</span>
            </div>
            <div class="litho-kv-grid" data-forge-live-readout="1">
              <div class="litho-kv"><span>Resist Film Thickness</span><strong>${metrics.resistThicknessNm} nm</strong></div>
              <div class="litho-kv"><span>Center-to-Edge Uniformity</span><strong>${metrics.resistUniformityPct.toFixed(1)}%</strong></div>
            </div>
            <button class="wafer-forge-cta" data-forge-advance="2" type="button">Spin-Coat &amp; Soft Bake (100°C) ▶</button>
          ` : f.stage === 2 ? `
            <span class="litho-secret-pill">STATION 3 • PHOTOLITHOGRAPHY SCANNER</span>
            <h3>Project Photomask With UV / EUV Light</h3>
            <p>Select scanner wavelength, target chip die, and tune laser Dose + Focus inside the narrow Process Window.</p>
            <div class="litho-pill-row">
              ${Object.keys(LITHO_WAVES).map((k) => `
                <button class="litho-pill-btn${k === 'euv' || k === 'highna' ? ' euv' : ''}${f.waveKey === k ? ' active' : ''}" data-forge-wave="${k}" type="button">${escapeHtml(LITHO_WAVES[k].label.split(' ')[0])} (${LITHO_WAVES[k].lambdaNm}nm)</button>
              `).join('')}
            </div>
            <div class="litho-pill-row">
              ${Object.keys(WAFER_DIE_PRESETS).map((k) => `
                <button class="litho-pill-btn${f.diePreset === k ? ' active' : ''}" data-forge-preset="${k}" type="button">${escapeHtml(WAFER_DIE_PRESETS[k].label.split(' (')[0])}</button>
              `).join('')}
            </div>
            <div class="litho-slider-row">
              <strong>Laser Dose:</strong>
              <input data-forge-dose="1" type="range" min="15" max="55" step="1" value="${f.doseMj}" />
              <span class="litho-formula-code" data-forge-dose-val="1">${f.doseMj} mJ/cm²</span>
            </div>
            <div class="litho-slider-row">
              <strong>Lens Focus:</strong>
              <input data-forge-focus="1" type="range" min="-40" max="40" step="2" value="${f.focusNm}" />
              <span class="litho-formula-code" data-forge-focus-val="1">${f.focusNm >= 0 ? '+' : ''}${f.focusNm} nm</span>
            </div>
            <div class="litho-kv-grid" data-forge-live-readout="1">
              <div class="litho-kv"><span>Dose Status</span><strong>${escapeHtml(doseTag)}</strong></div>
              <div class="litho-kv"><span>Focus Window (${metrics.windowQualityPct}%)</span><strong>${escapeHtml(focusTag)}</strong></div>
            </div>
            <button class="wafer-forge-cta" data-forge-advance="3" type="button">Fire Step-and-Scan Laser ▶</button>
          ` : f.stage === 3 ? `
            <span class="litho-secret-pill">STATION 4 • DEVELOP, PLASMA ETCH &amp; DOPING</span>
            <h3>Carve Silicon Trenches &amp; Implant Ions</h3>
            <p>Alkaline developer washes away exposed resist, anisotropic RIE plasma etches silicon channels, and Boron/Phosphorus beams dope transistor wells.</p>
            <div class="litho-pill-row">
              <button class="litho-pill-btn${f.etchMode === 'gaa' ? ' euv active' : ''}" data-forge-etch="gaa" type="button">GAA Nanosheet Logic</button>
              <button class="litho-pill-btn${f.etchMode === 'cmos' ? ' active' : ''}" data-forge-etch="cmos" type="button">FinFET / Planar CMOS</button>
              <button class="litho-pill-btn${f.etchMode === 'dram_trench' ? ' active' : ''}" data-forge-etch="dram_trench" type="button">Deep DRAM Capacitor Etch</button>
            </div>
            <div class="litho-kv-grid">
              <div class="litho-kv"><span>Printed Gate Half-Pitch</span><strong>~${metrics.effectiveCdNm} nm</strong></div>
              <div class="litho-kv"><span>Process Window Score</span><strong>${metrics.windowQualityPct}% Cleanliness</strong></div>
            </div>
            <button class="wafer-forge-cta" data-forge-advance="4" type="button">Develop, Plasma Etch &amp; Implant ▶</button>
          ` : `
            <span class="litho-secret-pill">STATION 5 • CU DAMASCENE, CMP &amp; WAFER PROBE</span>
            <h3>Plate Interconnects &amp; Test Every Die</h3>
            <p>Deposit 12–16 copper routing layers, mirror-polish with CMP, and touch every die with gold probe needles to map Known Good Dies.</p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
              <span class="wafer-grade-badge">Grade: ${escapeHtml(f.probed ? metrics.grade : 'Ready to Probe')}</span>
              <span class="litho-formula-code">CD ≈ ${metrics.effectiveCdNm} nm</span>
            </div>
            <div class="litho-kv-grid">
              <div class="litho-kv"><span>Known Good Dies</span><strong>${metrics.sim.goodDies} / ${metrics.sim.grossFull} (${metrics.sim.murphyYieldPct.toFixed(1)}%)</strong></div>
              <div class="litho-kv"><span>Defect / Edge Scrap</span><strong>${metrics.sim.defectDies} Defective • ${metrics.sim.edgePartial} Edge</strong></div>
              <div class="litho-kv"><span>Chip Architecture</span><strong>${escapeHtml(preset.example)}</strong></div>
              <div class="litho-kv"><span>Est. Wafer Silicon Value</span><strong>$${metrics.waferValueUsd.toLocaleString()}</strong></div>
            </div>
            <div class="litho-pill-row" style="gap:8px">
              <button class="wafer-forge-cta" style="flex:1" data-forge-probe="1" type="button">${f.probed ? '↻ Re-Run Probe Test' : '⚡ Plate Copper, CMP &amp; Run Probe'}</button>
              <button class="litho-pill-btn euv" style="padding:10px 14px;font-size:12px" data-forge-reset="1" type="button">↺ Redo Process</button>
            </div>
          `}

          <div class="litho-formula-box" style="margin-top:auto">
            <strong>Live Batch Telemetry:</strong>
            Class <strong>${f.cleanroomIso.toUpperCase()}</strong> •
            Light <strong>${escapeHtml(wave.wavelength.split(' ')[0])}</strong> •
            CD <strong>~${metrics.effectiveCdNm} nm</strong> •
            Window <strong>${metrics.windowQualityPct}%</strong> •
            Projected Yield <strong>${metrics.sim.murphyYieldPct.toFixed(1)}%</strong> (${metrics.sim.goodDies} Good Dies).
          </div>
        </div>
      </div>
    `;
    }
    const PCB_CLASSES = {
        std_4l: {
            label: '4-Layer Standard PCB',
            layers: '4 Copper Layers (Top / GND / PWR / Bottom)',
            tracePitch: '100 µm (4 mil) trace / space',
            dielectric: 'Standard Tg 140°C FR-4 Fiberglass',
            copperWeight: '1 oz (35 µm) outer / 1 oz inner',
            uses: 'Controllers, NVMe M.2 cards, USB hubs, simple DIMMs',
            summary: 'Cost-effective 4-layer stackup with one central prepreg core, ideal for sub-10 Gbps signals and moderate power.',
        },
        mobo_8l: {
            label: '8–12L ATX Motherboard',
            layers: '8–12 Alternating Signal & Solid GND/PWR Planes',
            tracePitch: '45–65 µm traces • 85 Ω PCIe / 40 Ω DDR5',
            dielectric: 'Low-Loss Mid-Tg 170°C FR-4 (Low Dk/Df)',
            copperWeight: '2 oz (70 µm) heavy copper power planes',
            uses: 'X870E, B760M, EPYC 2P & Laptop Logic Boards',
            summary: 'Strict impedance-controlled stripline pairs sandwich PCIe 5.0 (32 GT/s) and DDR5 serpentine buses between quiet ground reference planes.',
        },
        gpu_14l: {
            label: '14+ Layer HDI / GPU Board',
            layers: '14–16+ HDI Micro-Via + Blind/Buried Via Stack',
            tracePitch: '25–35 µm fine pitch • Via-in-Pad (VIPPO)',
            dielectric: 'Ultra-Low-Loss Megtron-6 / PTFE Blend',
            copperWeight: '2–3 oz copper for 600W–1000W VRM rails',
            uses: 'RTX 5090 PCB, H100 SXM, Smartphone SLP Logic Boards',
            summary: 'High-Density Interconnect (HDI) uses UV-laser micro-vias stacked directly beneath 0.4mm BGA GPU/SoC balls to escape 2,000+ pins cleanly.',
        },
    };
    const PCB_STEPS = [
        {
            short: '1. FR-4 Core',
            badge: 'STAGE 1 / 7 • SUBSTRATE PREP',
            title: 'Cut Fiberglass FR-4 Core & Laminate Copper Foil',
            scale: '18–70 µm Copper Foil + 0.1–0.8 mm FR-4',
            equipment: 'Panel Shear + Chemical Scrubber',
            chemistry: 'Woven glass cloth + Brominated epoxy resin + Electrodeposited Cu',
            summary: 'Every motherboard starts as rigid woven fiberglass cloth cured with epoxy resin (FR-4), clad on both sides with ultra-pure copper foil.',
            detail: 'Inner core panels are chemically micro-etched and brushed to remove oxides so photosensitive dry-film resist bonds tightly.',
        },
        {
            short: '2. UV LDI Expose',
            badge: 'STAGE 2 / 7 • PHOTOLITHOGRAPHY (LDI)',
            title: 'Laminate Dry Film & Expose With 365nm UV Laser',
            scale: '25–100 µm traces (1000× larger than CPU silicon)',
            equipment: '365/405 nm UV Laser Direct Imaging (LDI)',
            chemistry: 'Acrylate dry-film negative photoresist',
            summary: 'Hot rollers laminate blue photosensitive dry-film over the copper sheet. Instead of an expensive glass mask, a UV DMD laser draws the CAD Gerber circuit directly.',
            detail: 'Where the 365 nm UV laser strikes, polymers cross-link and harden over the copper traces we want to KEEP (negative resist).',
        },
        {
            short: '3. Etch & AOI',
            badge: 'STAGE 3 / 7 • CHEMICAL ETCHING & AOI',
            title: 'Develop, Acid Etch Unwanted Copper & Inspect',
            scale: '±5 µm trace width tolerance for 85 Ω impedance',
            equipment: 'Conveyor Spray Etcher + AOI Camera Scanner',
            chemistry: 'Na₂CO₃ developer + Cupric/Ferric Chloride etchant',
            summary: 'Alkaline solution washes away unexposed film, then warm acidic spray dissolves bare copper foil, leaving pure DDR5 & PCIe copper traces protected under hardened resist.',
            detail: 'After stripping the resist, Automated Optical Inspection (AOI) laser-scans every inner core for shorts, mouse-bites, or open traces before lamination.',
        },
        {
            short: '4. Vacuum Press',
            badge: 'STAGE 4 / 7 • MULTI-LAYER LAMINATION',
            title: 'Stack Inner Cores + Prepreg Under Heat & Vacuum',
            scale: '4 to 16+ layers aligned to ±15 µm',
            equipment: 'X-Ray Layup + Hydraulic Vacuum Press (180°C)',
            chemistry: 'Uncured B-stage Prepreg epoxy fiberglass sheets',
            summary: 'Multiple etched copper cores are interleaved with uncured sticky prepreg sheets and outer copper foil, then squeezed in a heated vacuum press.',
            detail: 'The prepreg melts and cures into solid insulation, permanently fusing 8–14 separate copper routing planes into a single rigid motherboard.',
        },
        {
            short: '5. Drill & Plate',
            badge: 'STAGE 5 / 7 • CNC DRILLING & VIA PLATING',
            title: 'Drill Micro-Vias & Electroplate Copper Barrels',
            scale: '75 µm laser micro-via • 250 µm CNC through-hole',
            equipment: '160,000 RPM Carbide CNC + CO₂/UV Laser Drill',
            chemistry: 'Desmear permanganate + Electroless & Acid Cu plating',
            summary: 'High-speed carbide bits bore through-holes while UV lasers drill tiny blind micro-vias connecting adjacent layers beneath dense CPU/GPU sockets.',
            detail: 'Electroless copper seeds the insulating fiberglass hole walls, then electroplating deposits 20–25 µm of solid copper inside every barrel to link layers electrically.',
        },
        {
            short: '6. Mask & ENIG',
            badge: 'STAGE 6 / 7 • SOLDER MASK & GOLD FINISH',
            title: 'Apply Solder Mask (UV Cure) & ENIG Gold Pads',
            scale: '15–25 µm epoxy mask • 0.05 µm Immersion Gold',
            equipment: 'Spray Coater + UV Mask Exposure + Immersion Line',
            chemistry: 'Green/Matte LPI Solder Mask + Electroless Nickel/Gold (ENIG)',
            summary: 'Liquid Photoimageable (LPI) epoxy covers the entire PCB to prevent solder bridges and oxidation, with UV exposing openings only on pads & PCIe/RAM fingers.',
            detail: 'Exposed copper pads receive Nickel + pure 24K Immersion Gold (ENIG) so SMD solder joints wet cleanly and contacts never corrode.',
        },
        {
            short: '7. SMT & Test',
            badge: 'STAGE 7 / 7 • SILKSCREEN, E-TEST & REFLOW SMT',
            title: 'Print Silkscreen, E-Test & Solder Components',
            scale: '0201 passives • 245°C Lead-Free Reflow Profile',
            equipment: 'Flying-Probe / TDR Tester + Pick-and-Place + Reflow Oven',
            chemistry: 'SAC305 Lead-Free Solder Paste (Sn-Ag-Cu)',
            summary: 'Silkscreen legends ("CPU1", "PCIEX16_1") are inkjetted on, flying probes verify zero opens/shorts and 85 Ω impedance, and VRM/chipset silicon is placed and oven-reflowed.',
            detail: 'Finally, boards are V-scored/routed from the manufacturing panel, flashed with UEFI firmware, and shipped as completed hardware!',
        },
    ];
    function buildPcbProcessSvg(stepIdx, classKey) {
        const cls = PCB_CLASSES[classKey];
        const hasCore = stepIdx >= 0;
        const hasExpose = stepIdx === 1;
        const hasEtchedInner = stepIdx >= 2;
        const hasStack = stepIdx >= 3;
        const hasVias = stepIdx >= 4;
        const hasMaskEnig = stepIdx >= 5;
        const hasSmt = stepIdx >= 6;
        const maskColor = classKey === 'gpu_14l' ? '#1e293b' : classKey === 'mobo_8l' ? '#059669' : '#15803d';
        return `
      <svg viewBox="0 0 760 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PCB Fabrication Cross Section">
        <defs>
          <linearGradient id="pcbLdiBeam" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.92" />
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.16" />
          </linearGradient>
        </defs>
        <rect width="760" height="360" fill="#05080f" />
        <text x="20" y="24" fill="#6ee7b7" font-size="11" font-weight="800">${escapeHtml(cls.label.toUpperCase())} • ${escapeHtml(PCB_STEPS[stepIdx].title.toUpperCase())}</text>

        ${hasExpose ? `
          <rect x="260" y="34" width="240" height="26" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" />
          <text x="380" y="51" text-anchor="middle" fill="#bae6fd" font-size="9.5" font-weight="800">365 nm UV LDI DMD LASER WRITER</text>
          <g class="litho-beam-anim">
            <polygon points="300,60 326,60 338,142 288,142" fill="url(#pcbLdiBeam)" />
            <polygon points="434,60 460,60 472,142 422,142" fill="url(#pcbLdiBeam)" />
          </g>
        ` : ''}

        ${hasStack ? `
          <rect x="60" y="96" width="640" height="22" fill="#1e293b" stroke="#334155" />
          <text x="380" y="111" text-anchor="middle" fill="#94a3b8" font-size="8.5">Prepreg Fiberglass Bonding Sheet</text>
          <rect x="60" y="84" width="640" height="12" fill="#0f172a" />
          <rect x="96" y="85" width="120" height="10" fill="#eab308" />
          <rect x="260" y="85" width="180" height="10" fill="#eab308" />
          <rect x="490" y="85" width="170" height="10" fill="#eab308" />
          <text x="68" y="94" fill="#fef08a" font-size="8" font-weight="800">L1</text>

          <rect x="60" y="232" width="640" height="22" fill="#1e293b" stroke="#334155" />
          <rect x="60" y="254" width="640" height="12" fill="#0f172a" />
          <rect x="110" y="255" width="220" height="10" fill="#d97706" />
          <rect x="390" y="255" width="250" height="10" fill="#d97706" />
          <text x="68" y="264" fill="#fef08a" font-size="8" font-weight="800">L${classKey === 'std_4l' ? '4' : classKey === 'mobo_8l' ? '8' : '14'}</text>
        ` : ''}

        ${hasMaskEnig ? `
          <rect x="60" y="72" width="640" height="12" fill="${maskColor}" opacity="0.88" />
          <rect x="120" y="72" width="52" height="12" fill="#facc15" stroke="#fef08a" stroke-width="1" />
          <rect x="550" y="72" width="52" height="12" fill="#facc15" stroke="#fef08a" stroke-width="1" />
          <text x="146" y="66" text-anchor="middle" fill="#fde047" font-size="8.5" font-weight="800">ENIG Gold Pad</text>
          <rect x="60" y="266" width="640" height="12" fill="${maskColor}" opacity="0.88" />
          <text x="380" y="81" text-anchor="middle" fill="#ecfdf5" font-size="8" font-weight="800">LPI EPOXY SOLDER MASK + SILKSCREEN</text>
        ` : ''}

        ${hasCore ? `
          <rect x="60" y="156" width="640" height="58" rx="3" fill="#0f172a" stroke="#475569" stroke-width="1.4" />
          <text x="380" y="189" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">${escapeHtml(cls.dielectric)} Core</text>

          ${hasEtchedInner ? `
            <rect x="100" y="144" width="140" height="12" fill="#38bdf8" />
            <rect x="280" y="144" width="110" height="12" fill="#a78bfa" />
            <rect x="424" y="144" width="110" height="12" fill="#a78bfa" />
            <rect x="570" y="144" width="110" height="12" fill="#38bdf8" />
            <text x="380" y="138" text-anchor="middle" fill="#bae6fd" font-size="8.5" font-weight="800">Etched Inner Signal Traces (85 Ω Diff Pairs)</text>
          ` : `
            <rect x="60" y="144" width="640" height="12" fill="#d97706" stroke="#fde68a" stroke-width="0.8" />
            <text x="380" y="153" text-anchor="middle" fill="#fffbeb" font-size="8.5" font-weight="800">Raw Copper Foil Clad Sheet (${escapeHtml(cls.copperWeight)})</text>
            ${hasExpose ? `
              <rect x="60" y="134" width="640" height="10" fill="#2563eb" opacity="0.72" />
              <rect x="288" y="134" width="50" height="10" fill="#60a5fa" />
              <rect x="422" y="134" width="50" height="10" fill="#60a5fa" />
            ` : ''}
          `}

          <rect x="60" y="214" width="640" height="18" fill="${hasEtchedInner ? '#b45309' : '#d97706'}" />
          <text x="380" y="226" text-anchor="middle" fill="#fffbeb" font-size="8.5" font-weight="800">${hasEtchedInner ? 'Solid Reference Ground (GND) Copper Plane' : 'Bottom Core Copper Foil'}</text>
        ` : ''}

        ${hasVias ? `
          <rect x="190" y="84" width="14" height="72" fill="#eab308" stroke="#fef08a" stroke-width="1" />
          <rect x="194" y="84" width="6" height="72" fill="#05080f" />
          <text x="197" y="314" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="800">Laser Micro-Via</text>

          <rect x="610" y="84" width="22" height="182" fill="#eab308" stroke="#fef08a" stroke-width="1.2" />
          <rect x="616" y="84" width="10" height="182" fill="#05080f" />
          <text x="621" y="314" text-anchor="middle" fill="#fbbf24" font-size="9" font-weight="800">Plated Through-Hole (PTH)</text>
        ` : ''}

        ${hasSmt ? `
          <rect x="275" y="42" width="170" height="30" rx="5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.4" />
          <text x="360" y="61" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="800">Reflowed BGA Chipset / VRM</text>
          <circle cx="295" cy="74" r="4" fill="#cbd5e1" />
          <circle cx="325" cy="74" r="4" fill="#cbd5e1" />
          <circle cx="360" cy="74" r="4" fill="#cbd5e1" />
          <circle cx="395" cy="74" r="4" fill="#cbd5e1" />
          <circle cx="425" cy="74" r="4" fill="#cbd5e1" />
          <line x1="146" y1="36" x2="146" y2="72" stroke="#34d399" stroke-width="2" />
          <text x="146" y="30" text-anchor="middle" fill="#6ee7b7" font-size="8.5" font-weight="800">E-Test Probe ✓</text>
        ` : ''}

        <text x="380" y="346" text-anchor="middle" fill="#64748b" font-size="9" font-weight="700">SUBSTRATE: ${escapeHtml(cls.layers)} • PITCH: ${escapeHtml(cls.tracePitch)}</text>
      </svg>
    `;
    }
    function renderLithoPcbTab() {
        const cls = PCB_CLASSES[lithoState.pcbClassKey];
        const step = PCB_STEPS[lithoState.pcbStepIndex];
        return `
      <div class="litho-card">
        <div class="litho-transport">
          <div>
            <h3>1. Choose PCB Architecture &amp; Layer Class</h3>
            <p>See how fiberglass FR-4 cores, 365 nm UV Laser Direct Imaging, vacuum lamination, and copper plating build modern circuit boards.</p>
          </div>
          <div class="litho-pill-row">
            ${Object.keys(PCB_CLASSES).map((k) => `
              <button class="litho-pill-btn${k === 'gpu_14l' ? ' euv' : ''}${lithoState.pcbClassKey === k ? ' active' : ''}" data-pcb-class="${k}" type="button">
                ${escapeHtml(PCB_CLASSES[k].label)}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="litho-formula-box">
          <strong>Stackup Spec:</strong>
          <span class="litho-formula-code">${escapeHtml(cls.layers)} • ${escapeHtml(cls.tracePitch)}</span>
          &nbsp;•&nbsp; ${escapeHtml(cls.summary)}
        </div>
      </div>

      <div class="litho-grid-2">
        <div class="litho-card">
          <div class="litho-transport">
            <h3>2. Interactive 7-Stage PCB Manufacturing Line</h3>
            <div class="litho-pill-row">
              <button class="litho-pill-btn" data-pcb-prev="1" type="button">◀ Prev</button>
              <button class="litho-pill-btn euv${lithoState.pcbAutoPlay ? ' active' : ''}" data-pcb-play="1" type="button">${lithoState.pcbAutoPlay ? '⏸ Pause Cycle' : '▶ Auto-Play Line'}</button>
              <button class="litho-pill-btn" data-pcb-next="1" type="button">Next ▶</button>
            </div>
          </div>

          <div class="litho-pill-row">
            ${PCB_STEPS.map((st, idx) => `
              <button class="litho-pill-btn${lithoState.pcbStepIndex === idx ? ' active' : ''}" data-pcb-step="${idx}" type="button">
                ${escapeHtml(st.short)}
              </button>
            `).join('')}
          </div>

          <div class="litho-stage-box">
            ${buildPcbProcessSvg(lithoState.pcbStepIndex, lithoState.pcbClassKey)}
          </div>

          <div class="litho-jump-row">
            <button class="litho-jump-btn" data-litho-jump-board="x870e_atx" type="button">Inspect Live X870E ATX Motherboard →</button>
            <button class="litho-jump-btn" data-litho-jump-board="rtx_5090_pcb" type="button">Inspect Live RTX 5090 14L PCB →</button>
          </div>
        </div>

        <div class="litho-card">
          <span class="litho-secret-pill">${escapeHtml(step.badge)}</span>
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.summary)}</p>
          <p>${escapeHtml(step.detail)}</p>

          <div class="litho-kv-grid">
            <div class="litho-kv"><span>Feature / Thickness</span><strong>${escapeHtml(step.scale)}</strong></div>
            <div class="litho-kv"><span>Factory Tooling</span><strong>${escapeHtml(step.equipment)}</strong></div>
            <div class="litho-kv"><span>Copper Weight</span><strong>${escapeHtml(cls.copperWeight)}</strong></div>
            <div class="litho-kv"><span>Dielectric</span><strong>${escapeHtml(cls.dielectric)}</strong></div>
          </div>

          <div class="litho-kv">
            <span>Process Chemistry &amp; Materials</span>
            <strong>${escapeHtml(step.chemistry)}</strong>
          </div>
          <div class="litho-kv">
            <span>Target Hardware</span>
            <strong>${escapeHtml(cls.uses)}</strong>
          </div>
        </div>
      </div>
    `;
    }
    function renderLithoLab() {
        el.lithoTabBar.querySelectorAll('[data-litho-tab]').forEach((btn) => {
            const tab = btn.getAttribute('data-litho-tab');
            btn.classList.toggle('active', tab === lithoState.tab);
        });
        if (lithoState.tab === 'process') {
            el.lithoBody.innerHTML = renderLithoProcessTab();
        }
        else if (lithoState.tab === 'wafers') {
            el.lithoBody.innerHTML = renderLithoWafersTab();
        }
        else if (lithoState.tab === 'forge') {
            el.lithoBody.innerHTML = renderLithoForgeTab();
        }
        else if (lithoState.tab === 'pcb') {
            el.lithoBody.innerHTML = renderLithoPcbTab();
        }
        else {
            el.lithoBody.innerHTML = renderLithoComponentsTab();
        }
        el.lithoBody.querySelectorAll('[data-litho-wave]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-litho-wave');
                if (!key)
                    return;
                lithoState.wavelengthKey = key;
                renderLithoLab();
            });
        });
        el.lithoBody.querySelectorAll('[data-litho-step]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.getAttribute('data-litho-step'));
                if (Number.isFinite(idx)) {
                    stopLithoAutoPlay();
                    lithoState.stepIndex = idx;
                    renderLithoLab();
                }
            });
        });
        el.lithoBody.querySelector('[data-litho-prev]')?.addEventListener('click', () => {
            stopLithoAutoPlay();
            lithoState.stepIndex = (lithoState.stepIndex + LITHO_STEPS.length - 1) % LITHO_STEPS.length;
            renderLithoLab();
        });
        el.lithoBody.querySelector('[data-litho-next]')?.addEventListener('click', () => {
            stopLithoAutoPlay();
            lithoState.stepIndex = (lithoState.stepIndex + 1) % LITHO_STEPS.length;
            renderLithoLab();
        });
        el.lithoBody.querySelector('[data-litho-play]')?.addEventListener('click', () => {
            if (lithoState.autoPlay) {
                stopLithoAutoPlay();
                renderLithoLab();
                return;
            }
            lithoState.autoPlay = true;
            lithoState.timerId = window.setInterval(() => {
                if (!lithoState.open || lithoState.tab !== 'process') {
                    stopLithoAutoPlay();
                    return;
                }
                lithoState.stepIndex = (lithoState.stepIndex + 1) % LITHO_STEPS.length;
                renderLithoLab();
            }, 2200);
            renderLithoLab();
        });
        el.lithoBody.querySelectorAll('[data-wafer-stage]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.getAttribute('data-wafer-stage'));
                if (Number.isFinite(idx)) {
                    lithoState.waferStageIndex = idx;
                    renderLithoLab();
                }
            });
        });
        el.lithoBody.querySelectorAll('[data-wafer-preset]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-wafer-preset');
                if (!key)
                    return;
                lithoState.waferDiePreset = key;
                lithoState.selectedWaferDieIdx = null;
                renderLithoLab();
            });
        });
        el.lithoBody.querySelector('[data-wafer-defect]')?.addEventListener('input', (ev) => {
            const target = ev.target;
            const val = Number(target.value);
            if (!Number.isFinite(val))
                return;
            lithoState.waferDefectRate = val;
            const valEl = el.lithoBody.querySelector('[data-wafer-defect-val]');
            if (valEl)
                valEl.textContent = `${val.toFixed(2)} / cm²`;
            const simHost = el.lithoBody.querySelector('[data-wafer-sim-host]');
            if (simHost) {
                const preset = WAFER_DIE_PRESETS[lithoState.waferDiePreset];
                const sim = simulateWaferDies(preset.dieW, preset.dieH, lithoState.waferDefectRate);
                const dieAreaMm2 = preset.dieW * preset.dieH;
                const selectedCell = lithoState.selectedWaferDieIdx !== null
                    ? sim.cells.find((c) => c.idx === lithoState.selectedWaferDieIdx) || null
                    : null;
                const estWaferCost = preset.node.includes('DRAM') ? 4500 : 16500;
                const costPerGoodDie = sim.goodDies > 0 ? Math.round(estWaferCost / sim.goodDies) : estWaferCost;
                simHost.innerHTML = renderWaferSimGrid(preset, sim, dieAreaMm2, selectedCell, costPerGoodDie, 1.24, 210, 210);
                bindWaferDieClicks();
            }
        });
        function bindWaferDieClicks() {
            el.lithoBody.querySelectorAll('[data-wafer-die]').forEach((node) => {
                node.addEventListener('click', () => {
                    const idx = Number(node.getAttribute('data-wafer-die'));
                    if (Number.isFinite(idx)) {
                        lithoState.selectedWaferDieIdx = lithoState.selectedWaferDieIdx === idx ? null : idx;
                        renderLithoLab();
                    }
                });
            });
        }
        bindWaferDieClicks();
        el.lithoBody.querySelectorAll('[data-litho-comp]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-litho-comp');
                if (!key)
                    return;
                lithoState.componentKey = key;
                renderLithoLab();
            });
        });
        function refreshForgeLiveView() {
            const metrics = computeForgeMetrics();
            const visHost = el.lithoBody.querySelector('[data-forge-visual-host]');
            if (visHost) {
                visHost.innerHTML = buildForgeVisualHtml(metrics);
                bindForgeDieClicks();
            }
            const readoutEl = el.lithoBody.querySelector('[data-forge-live-readout]');
            if (readoutEl) {
                if (lithoState.forge.stage === 1) {
                    readoutEl.innerHTML = `
            <div class="litho-kv"><span>Resist Film Thickness</span><strong>${metrics.resistThicknessNm} nm</strong></div>
            <div class="litho-kv"><span>Center-to-Edge Uniformity</span><strong>${metrics.resistUniformityPct.toFixed(1)}%</strong></div>
          `;
                }
                else if (lithoState.forge.stage === 2) {
                    const doseTag = metrics.doseStatus === 'optimal'
                        ? 'Sweet Spot (Sharp Walls)'
                        : metrics.doseStatus === 'under'
                            ? 'Underexposed (Resist Bridges!)'
                            : 'Overexposed (Feature Necking!)';
                    const focusTag = metrics.focusStatus === 'optimal'
                        ? 'Within Depth-of-Focus'
                        : 'Defocus Blur (Edges Soft!)';
                    readoutEl.innerHTML = `
            <div class="litho-kv"><span>Dose Status</span><strong>${escapeHtml(doseTag)}</strong></div>
            <div class="litho-kv"><span>Focus Window (${metrics.windowQualityPct}%)</span><strong>${escapeHtml(focusTag)}</strong></div>
          `;
                }
            }
        }
        function bindForgeDieClicks() {
            el.lithoBody.querySelectorAll('[data-forge-die]').forEach((node) => {
                node.addEventListener('click', () => {
                    const idx = Number(node.getAttribute('data-forge-die'));
                    if (Number.isFinite(idx)) {
                        lithoState.forge.selectedDieIdx = lithoState.forge.selectedDieIdx === idx ? null : idx;
                        renderLithoLab();
                    }
                });
            });
        }
        bindForgeDieClicks();
        el.lithoBody.querySelectorAll('[data-forge-stage]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const st = Number(btn.getAttribute('data-forge-stage'));
                if (Number.isFinite(st)) {
                    lithoState.forge.stage = st;
                    lithoState.forge.completedMax = Math.max(lithoState.forge.completedMax, st);
                    renderLithoLab();
                }
            });
        });
        el.lithoBody.querySelectorAll('[data-forge-advance]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const nextSt = Number(btn.getAttribute('data-forge-advance'));
                if (Number.isFinite(nextSt)) {
                    lithoState.forge.stage = Math.min(4, nextSt);
                    lithoState.forge.completedMax = Math.max(lithoState.forge.completedMax, nextSt);
                    renderLithoLab();
                }
            });
        });
        el.lithoBody.querySelector('[data-forge-probe]')?.addEventListener('click', () => {
            lithoState.forge.completedMax = 4;
            lithoState.forge.probed = true;
            renderLithoLab();
        });
        el.lithoBody.querySelector('[data-forge-optimize]')?.addEventListener('click', () => {
            lithoState.forge.cleanroomIso = 'iso1';
            lithoState.forge.spinRpm = 3000;
            lithoState.forge.waveKey = 'highna';
            lithoState.forge.doseMj = 35;
            lithoState.forge.focusNm = 0;
            lithoState.forge.completedMax = 4;
            lithoState.forge.stage = 4;
            lithoState.forge.probed = true;
            renderLithoLab();
        });
        el.lithoBody.querySelectorAll('[data-forge-reset]').forEach((btn) => {
            btn.addEventListener('click', () => {
                lithoState.forge.stage = 0;
                lithoState.forge.completedMax = 0;
                lithoState.forge.probed = false;
                lithoState.forge.selectedDieIdx = null;
                renderLithoLab();
            });
        });
        el.lithoBody.querySelectorAll('[data-pcb-class]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-pcb-class');
                if (key) {
                    lithoState.pcbClassKey = key;
                    renderLithoLab();
                }
            });
        });
        el.lithoBody.querySelectorAll('[data-pcb-step]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.getAttribute('data-pcb-step'));
                if (Number.isFinite(idx)) {
                    stopLithoAutoPlay();
                    lithoState.pcbStepIndex = idx;
                    renderLithoLab();
                }
            });
        });
        el.lithoBody.querySelector('[data-pcb-prev]')?.addEventListener('click', () => {
            stopLithoAutoPlay();
            lithoState.pcbStepIndex = (lithoState.pcbStepIndex + PCB_STEPS.length - 1) % PCB_STEPS.length;
            renderLithoLab();
        });
        el.lithoBody.querySelector('[data-pcb-next]')?.addEventListener('click', () => {
            stopLithoAutoPlay();
            lithoState.pcbStepIndex = (lithoState.pcbStepIndex + 1) % PCB_STEPS.length;
            renderLithoLab();
        });
        el.lithoBody.querySelector('[data-pcb-play]')?.addEventListener('click', () => {
            if (lithoState.pcbAutoPlay) {
                stopLithoAutoPlay();
                renderLithoLab();
                return;
            }
            stopLithoAutoPlay();
            lithoState.pcbAutoPlay = true;
            lithoState.timerId = window.setInterval(() => {
                if (!lithoState.open || lithoState.tab !== 'pcb') {
                    stopLithoAutoPlay();
                    return;
                }
                lithoState.pcbStepIndex = (lithoState.pcbStepIndex + 1) % PCB_STEPS.length;
                renderLithoLab();
            }, 2200);
            renderLithoLab();
        });
        el.lithoBody.querySelectorAll('[data-forge-crystal]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const v = btn.getAttribute('data-forge-crystal');
                if (v) {
                    lithoState.forge.crystalOrientation = v;
                    renderLithoLab();
                }
            });
        });
        el.lithoBody.querySelectorAll('[data-forge-iso]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const v = btn.getAttribute('data-forge-iso');
                if (v) {
                    lithoState.forge.cleanroomIso = v;
                    renderLithoLab();
                }
            });
        });
        el.lithoBody.querySelectorAll('[data-forge-wave]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const v = btn.getAttribute('data-forge-wave');
                if (v) {
                    lithoState.forge.waveKey = v;
                    renderLithoLab();
                }
            });
        });
        el.lithoBody.querySelectorAll('[data-forge-preset]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const v = btn.getAttribute('data-forge-preset');
                if (v) {
                    lithoState.forge.diePreset = v;
                    lithoState.forge.selectedDieIdx = null;
                    renderLithoLab();
                }
            });
        });
        el.lithoBody.querySelectorAll('[data-forge-etch]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const v = btn.getAttribute('data-forge-etch');
                if (v) {
                    lithoState.forge.etchMode = v;
                    renderLithoLab();
                }
            });
        });
        el.lithoBody.querySelector('[data-forge-rpm]')?.addEventListener('input', (ev) => {
            const val = Number(ev.target.value);
            if (!Number.isFinite(val))
                return;
            lithoState.forge.spinRpm = val;
            const lbl = el.lithoBody.querySelector('[data-forge-rpm-val]');
            if (lbl)
                lbl.textContent = `${val} RPM`;
            refreshForgeLiveView();
        });
        el.lithoBody.querySelector('[data-forge-dose]')?.addEventListener('input', (ev) => {
            const val = Number(ev.target.value);
            if (!Number.isFinite(val))
                return;
            lithoState.forge.doseMj = val;
            const lbl = el.lithoBody.querySelector('[data-forge-dose-val]');
            if (lbl)
                lbl.textContent = `${val} mJ/cm²`;
            refreshForgeLiveView();
        });
        el.lithoBody.querySelector('[data-forge-focus]')?.addEventListener('input', (ev) => {
            const val = Number(ev.target.value);
            if (!Number.isFinite(val))
                return;
            lithoState.forge.focusNm = val;
            const lbl = el.lithoBody.querySelector('[data-forge-focus-val]');
            if (lbl)
                lbl.textContent = `${val >= 0 ? '+' : ''}${val} nm`;
            refreshForgeLiveView();
        });
        el.lithoBody.querySelectorAll('[data-litho-jump-board]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-litho-jump-board');
                const targetBoard = getBoardById(id);
                if (!targetBoard)
                    return;
                closeLithoModal();
                state.mode = 'browse';
                state.platform = targetBoard.platform || 'pc';
                state.boardType = targetBoard.boardType;
                state.boardId = targetBoard.id;
                state.selectedKind = null;
                state.selectedId = null;
                el.startMenuOverlay.hidden = true;
                fitBoardToView();
                syncBoardUI();
            });
        });
    }
    /* ======================== CONTROLS & PAN/ZOOM ======================== */
    function bindControls() {
        updateStartMenuCounts();
        el.choosePcBtn.addEventListener('click', () => selectPlatform('pc'));
        el.chooseMobileBtn.addEventListener('click', () => selectPlatform('mobile'));
        el.openAssembleBtn.addEventListener('click', () => enterAssembleMode());
        el.topAssembleBtn.addEventListener('click', () => {
            if (state.mode === 'assemble') {
                selectPlatform(state.platform);
            }
            else {
                enterAssembleMode();
            }
        });
        el.platformSwitchBtn.addEventListener('click', () => {
            updateStartMenuCounts();
            hideSlotQuickPicker();
            el.startMenuOverlay.hidden = false;
        });
        el.secretLithoBtn.addEventListener('click', () => openLithoModal());
        el.secretLithoMenuBtn.addEventListener('click', () => openLithoModal());
        el.closeLithoModalBtn.addEventListener('click', closeLithoModal);
        el.lithoModal.addEventListener('click', (ev) => {
            if (ev.target === el.lithoModal)
                closeLithoModal();
        });
        el.lithoTabBar.querySelectorAll('[data-litho-tab]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const tab = btn.getAttribute('data-litho-tab');
                if (!tab)
                    return;
                if (tab !== lithoState.tab)
                    stopLithoAutoPlay();
                lithoState.tab = tab;
                renderLithoLab();
            });
        });
        el.toggleSpecsBtn.addEventListener('click', () => el.workspace.classList.toggle('hide-right'));
        el.boardModelSelect.addEventListener('change', (ev) => {
            const target = ev.target;
            state.boardId = target.value;
            state.selectedKind = null;
            state.selectedId = null;
            fitBoardToView();
            syncBoardUI();
        });
        el.zoomInBtn.addEventListener('click', () => zoomAt(1.22));
        el.zoomOutBtn.addEventListener('click', () => zoomAt(1 / 1.22));
        el.zoomFitBtn.addEventListener('click', fitBoardToView);
        el.clearSelectionBtn.addEventListener('click', clearSelection);
        const layerMap = [
            [el.layerXrayBtn, 'xray'],
            [el.layerSilkBtn, 'silkscreen'],
            [el.layerViasBtn, 'vias'],
            [el.layerFlowBtn, 'flow'],
        ];
        for (const [btn, key] of layerMap) {
            btn.addEventListener('click', () => {
                state.layers[key] = !state.layers[key];
                btn.classList.toggle('active', state.layers[key]);
                renderBoardSvg();
            });
        }
        el.pcbThemeSelect.addEventListener('change', (ev) => {
            const target = ev.target;
            state.theme = target.value;
            renderBoardSvg();
        });
        el.pcbStage.addEventListener('wheel', (ev) => {
            ev.preventDefault();
            zoomAt(ev.deltaY < 0 ? 1.14 : 1 / 1.14, ev.clientX, ev.clientY);
        }, { passive: false });
        el.pcbStage.addEventListener('pointerdown', (ev) => {
            if (ev.button !== 0)
                return;
            state.dragging = true;
            state.dragMoved = false;
            state.dragStart = { x: ev.clientX, y: ev.clientY, panX: state.pan.x, panY: state.pan.y };
        });
        window.addEventListener('pointermove', (ev) => {
            if (!state.dragging)
                return;
            const board = getActiveBoard();
            if (!board)
                return;
            const rect = el.pcbSvg.getBoundingClientRect();
            const scaleFit = Math.min(rect.width / board.width, rect.height / board.height) || 1;
            const dx = ev.clientX - state.dragStart.x;
            const dy = ev.clientY - state.dragStart.y;
            if (Math.hypot(dx, dy) > 4)
                state.dragMoved = true;
            state.pan.x = state.dragStart.panX + dx / scaleFit;
            state.pan.y = state.dragStart.panY + dy / scaleFit;
            applyTransformOnly();
        });
        window.addEventListener('pointerup', () => {
            state.dragging = false;
            setTimeout(() => { state.dragMoved = false; }, 10);
        });
        el.pcbSvg.addEventListener('click', () => {
            if (!state.dragMoved) {
                hideSlotQuickPicker();
                if (state.selectedId || state.assemble.activeSlotId) {
                    clearSelection();
                }
            }
        });
        window.addEventListener('keydown', (ev) => {
            if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName))
                return;
            if (ev.key === 'Escape' && lithoState.open) {
                closeLithoModal();
                return;
            }
            if (ev.key.toLowerCase() === 'l') {
                if (lithoState.open)
                    closeLithoModal();
                else
                    openLithoModal();
                return;
            }
            if (lithoState.open)
                return;
            if (ev.key === '+' || ev.key === '=')
                zoomAt(1.2);
            else if (ev.key === '-')
                zoomAt(1 / 1.2);
            else if (ev.key.toLowerCase() === 'f')
                fitBoardToView();
            else if (ev.key.toLowerCase() === 'x')
                el.layerXrayBtn.click();
            else if (ev.key === 'Escape')
                clearSelection();
        });
    }
    bindControls();
    syncBoardUI();
})();

