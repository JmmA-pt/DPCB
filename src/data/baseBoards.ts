import type { HardwareBoard } from '../types';

export const BASE_BOARDS: HardwareBoard[] = [
  {
    "id": "x870e_atx",
    "platform": "pc",
    "boardType": "motherboard",
    "boardTypeLabel": "Motherboard",
    "name": "X870E-PRO ATX",
    "subtitle": "Full ATX Workstation & Gaming Motherboard",
    "essentialSummary": "Full ATX desktop platform featuring an 18-phase VRM for up to 230W CPUs, dual-channel DDR5-8000 serpentine memory traces, 28× PCIe 5.0 lanes, dual Promontory PCHs, and an isolated analog audio zone.",
    "tdpPower": "230W CPU / 600W EPS",
    "peakBandwidth": "128 GB/s PCIe 5 + 128 GB/s DDR5",
    "voltageRails": "+12V / +5V / +3.3V / 1.35V VCore",
    "formFactor": "ATX (305 × 244 mm)",
    "socket": "AM5 / LGA 1718",
    "layers": "8-Layer Low-Loss PCB",
    "chipset": "X870E Dual-Promontory",
    "width": 840,
    "height": 1020,
    "pcbBounds": {
      "x": 10,
      "y": 10,
      "w": 820,
      "h": 1000,
      "rx": 14
    },
    "audioMoat": "M 12,638 L 126,638 L 126,928 L 12,928",
    "compat": {
      "cpus": [
        "zen5_cpu_pkg"
      ],
      "gpus": [
        "rtx_5090_pcb",
        "rx_7900_xtx_pcb",
        "rtx_4070s_pcb"
      ],
      "rams": [
        "ddr5_udimm"
      ],
      "socketLabel": "AM5 LGA1718",
      "gpuSlotLabel": "PCIe 5.0 x16",
      "ramSlotLabel": "288-Pin DDR5 UDIMM"
    },
    "components": [
      {
        "id": "mh_tl",
        "designator": "MH1",
        "name": "Mounting Standoff (Top-Left)",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 24,
        "y": 24,
        "w": 22,
        "h": 22,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Chassis ground standoff pad with 8-via ring around M3 screw hole.",
        "details": {
          "Ring": "Gold ENIG + 8 GND Vias",
          "Net": "Chassis / Board GND"
        },
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_tm",
        "designator": "MH2",
        "name": "Mounting Standoff (Top-Mid)",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 435,
        "y": 24,
        "w": 22,
        "h": 22,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Upper center ATX mounting pad tied to PCB ground.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_tr",
        "designator": "MH3",
        "name": "Mounting Standoff (Top-Right)",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 794,
        "y": 24,
        "w": 22,
        "h": 22,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Top-right ATX standoff near 8-pin EPS and fan headers.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_ml",
        "designator": "MH4",
        "name": "Mounting Standoff (Mid-Left)",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 24,
        "y": 495,
        "w": 22,
        "h": 22,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Mid-left standoff between VRM area and audio isolation moat.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_mm",
        "designator": "MH5",
        "name": "Mounting Standoff (Center)",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 435,
        "y": 495,
        "w": 22,
        "h": 22,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Center ATX anchor point bracing CPU/PCIe flex zone.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_mr",
        "designator": "MH6",
        "name": "Mounting Standoff (Mid-Right)",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 794,
        "y": 495,
        "w": 22,
        "h": 22,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Mid-right standoff next to 24-pin ATX power edge.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_bl",
        "designator": "MH7",
        "name": "Mounting Standoff (Bottom-Left)",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 24,
        "y": 974,
        "w": 22,
        "h": 22,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Bottom-left corner standoff near isolated audio section.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_bm",
        "designator": "MH8",
        "name": "Mounting Standoff (Bottom-Mid)",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 435,
        "y": 974,
        "w": 22,
        "h": 22,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Bottom-center standoff near front panel headers.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_br",
        "designator": "MH9",
        "name": "Mounting Standoff (Bottom-Right)",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 794,
        "y": 974,
        "w": 22,
        "h": 22,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Bottom-right standoff supporting chipset & SATA corner.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rear_io",
        "designator": "J_IO1",
        "name": "Rear I/O Shield & Port Cluster",
        "category": "io",
        "kind": "rear_io",
        "x": 30,
        "y": 56,
        "w": 74,
        "h": 340,
        "rotation": 0.0,
        "voltage": "5V / 3.3V",
        "bandwidth": "USB4 40 Gbps + 2.5GbE",
        "pins": "USB-C ×2, USB 3.2 ×6, HDMI/DP, RJ45, Audio",
        "summary": "Integrated rear I/O shield housing USB4/USB-C retimer outputs, DisplayPort/HDMI, 2.5GbE RJ45 jack, Wi-Fi 7 SMA, and gold-plated audio jacks.",
        "details": {
          "USB4": "2× 40 Gbps Type-C",
          "USB 3.2": "6× 10 Gbps Type-A",
          "Display": "HDMI 2.1 + DP 1.4",
          "Network": "2.5GbE RJ45"
        },
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "eps_8",
        "designator": "ATX_12V_1/2",
        "name": "Dual 8-Pin EPS +12V CPU Power",
        "category": "power",
        "kind": "eps_8",
        "x": 136,
        "y": 36,
        "w": 128,
        "h": 44,
        "rotation": 0.0,
        "voltage": "+12V DC (up to 600W)",
        "bandwidth": "High-Current Power",
        "pins": "16 Pins (2× 8-pin)",
        "summary": "Dedicated +12V power input headers feeding the VRM input filter caps and DrMOS power stages.",
        "details": {
          "Rail": "+12V_EPS",
          "Max Current": "50 A Continuous",
          "Filtering": "Solid Polymer + MLCC Array"
        },
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "atx_24",
        "designator": "ATXPWR1",
        "name": "24-Pin ATX Main Power Header",
        "category": "power",
        "kind": "atx_24",
        "x": 772,
        "y": 232,
        "w": 46,
        "h": 176,
        "rotation": 0.0,
        "voltage": "+12V / +5V / +3.3V / +5VSB",
        "bandwidth": "System Main Power",
        "pins": "24 Pins",
        "summary": "Primary motherboard power distribution header supplying +3.3V, +5V, +12V, standby +5VSB, PS_ON# control, and PWR_OK signal.",
        "details": {
          "Rails": "+12V, +5V, +3.3V, +5VSB",
          "Control": "PS_ON# / PWR_OK"
        },
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "vrm_top",
        "designator": "VRM_TOP",
        "name": "Top VRM Bank (8-Phase VCore + SoC)",
        "category": "power",
        "kind": "vrm_bank",
        "x": 220,
        "y": 102,
        "w": 240,
        "h": 68,
        "rotation": 0.0,
        "voltage": "+12V → 0.75–1.35V",
        "bandwidth": "90A Smart Power Stages",
        "pins": "8× DrMOS + R22 Chokes",
        "summary": "Upper bank of 8× 90A DrMOS power stages, R22 ferrite chokes, and 5K-hour solid capacitors stepping +12V down to CPU VCore.",
        "details": {
          "Topology": "8-Phase Teamed",
          "Chokes": "R22 Ferrite 90A",
          "PWM Controller": "Digital 20-Phase"
        },
        "hasHeatsink": true,
        "heatsinkLabel": "VRM HEATSINK",
        "meta": {
          "orientation": "horizontal",
          "phases": 8
        }
      },
      {
        "id": "vrm_left",
        "designator": "VRM_LEFT",
        "name": "Left VRM Bank (10-Phase VCore)",
        "category": "power",
        "kind": "vrm_bank",
        "x": 136,
        "y": 186,
        "w": 70,
        "h": 236,
        "rotation": 0.0,
        "voltage": "+12V → 0.75–1.35V",
        "bandwidth": "90A Smart Power Stages",
        "pins": "10× DrMOS + R22 Chokes",
        "summary": "Primary left-side VRM bank delivering high-transient current directly into the CPU socket.",
        "details": {
          "Topology": "10-Phase VCore",
          "Switching Freq": "500–800 kHz"
        },
        "hasHeatsink": true,
        "heatsinkLabel": "VRM ARMOR",
        "meta": {
          "orientation": "vertical",
          "phases": 10
        }
      },
      {
        "id": "vrm_pwm",
        "designator": "PU1",
        "name": "Digital Multi-Phase PWM Controller",
        "category": "power",
        "kind": "ic_qfp",
        "x": 142,
        "y": 114,
        "w": 42,
        "h": 42,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "SVID / SVI3 Telemetry",
        "pins": "56-Pin QFN",
        "summary": "Digital PWM controller communicating with the CPU via SVI3/SVID serial bus to dynamically adjust phase count and VCore voltage.",
        "details": {
          "Interface": "SVI3 High-Speed",
          "Phases": "16+2+2 Control"
        },
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cpu_socket",
        "designator": "CPU1",
        "name": "CPU Socket (LGA1718 / AM5)",
        "category": "compute",
        "kind": "cpu_socket",
        "x": 252,
        "y": 198,
        "w": 210,
        "h": 210,
        "rotation": 0.0,
        "voltage": "0.80–1.35V VCore",
        "bandwidth": "PCIe 5.0 + Dual-Ch DDR5",
        "pins": "1718 Gold Pads",
        "summary": "Central processor socket routing 28 PCIe 5.0 lanes, dual-channel DDR5 memory traces, DMI link to PCH, and VCore/SoC power.",
        "details": {
          "Socket": "LGA 1718 / AM5",
          "Memory": "DDR5 Dual-Channel",
          "PCIe": "28× PCIe 5.0 Lanes",
          "TDP Support": "Up to 230W"
        },
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_a1",
        "designator": "DIMM_A1",
        "name": "DDR5 Channel A — Slot 1",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 554,
        "y": 152,
        "w": 28,
        "h": 290,
        "rotation": 0.0,
        "voltage": "1.1V VDD / 1.8V VPP",
        "bandwidth": "DDR5-6400+ (51.2 GB/s)",
        "pins": "288 Pins",
        "summary": "Channel A primary slot connected via length-matched serpentine copper traces directly to the CPU IMC.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_a2",
        "designator": "DIMM_A2",
        "name": "DDR5 Channel A — Slot 2 (Primary)",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 592,
        "y": 152,
        "w": 28,
        "h": 290,
        "rotation": 0.0,
        "voltage": "1.1V VDD / 1.8V VPP",
        "bandwidth": "DDR5-8000 OC (64 GB/s)",
        "pins": "288 Pins",
        "summary": "Recommended primary slot for single-DIMM-per-channel configurations on Channel A.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_b1",
        "designator": "DIMM_B1",
        "name": "DDR5 Channel B — Slot 1",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 630,
        "y": 152,
        "w": 28,
        "h": 290,
        "rotation": 0.0,
        "voltage": "1.1V VDD / 1.8V VPP",
        "bandwidth": "DDR5-6400+ (51.2 GB/s)",
        "pins": "288 Pins",
        "summary": "Channel B secondary slot sharing the Channel B command/address and dual 32-bit data sub-channels.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_b2",
        "designator": "DIMM_B2",
        "name": "DDR5 Channel B — Slot 2 (Primary)",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 668,
        "y": 152,
        "w": 28,
        "h": 290,
        "rotation": 0.0,
        "voltage": "1.1V VDD / 1.8V VPP",
        "bandwidth": "DDR5-8000 OC (64 GB/s)",
        "pins": "288 Pins",
        "summary": "Recommended primary slot for Channel B, paired with DIMM_A2 for optimal dual-channel signal integrity.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "post_led",
        "designator": "DEBUG1",
        "name": "POST Code 7-Segment & Debug LEDs",
        "category": "control",
        "kind": "post_led",
        "x": 726,
        "y": 72,
        "w": 68,
        "h": 86,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "LPC / eSPI",
        "pins": "2-Digit + 4 LEDs",
        "summary": "Hexadecimal POST diagnostic readout and BOOT/VGA/DRAM/CPU fault indicators.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "usb_c_hdr",
        "designator": "U32G2X2",
        "name": "Front USB 3.2 Gen 2x2 Type-C Header",
        "category": "io",
        "kind": "header_pins",
        "x": 724,
        "y": 434,
        "w": 40,
        "h": 56,
        "rotation": 0.0,
        "voltage": "5V VBUS / 3.3V",
        "bandwidth": "20 Gbps",
        "pins": "20-Pin Key-A",
        "summary": "Internal Key-A front-panel Type-C header fed by high-speed differential pairs from the PCH.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "m2_1",
        "designator": "M2_1",
        "name": "M.2 NVMe Slot 1 (CPU Direct PCIe 5.0 x4)",
        "category": "storage",
        "kind": "m2_slot",
        "x": 216,
        "y": 444,
        "w": 240,
        "h": 48,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe 5.0 x4 (14.5 GB/s)",
        "pins": "M-Key 2280/22110",
        "summary": "Ultra-low-latency NVMe slot wired directly to 4× CPU PCIe 5.0 lanes.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "M.2 FROZR",
        "meta": {}
      },
      {
        "id": "pcie_x16_1",
        "designator": "PCIEX16_1",
        "name": "Primary GPU Slot — PCIe 5.0 x16",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 162,
        "y": 524,
        "w": 326,
        "h": 36,
        "rotation": 0.0,
        "voltage": "12V (75W) + 3.3V",
        "bandwidth": "PCIe 5.0 x16 (128 GB/s)",
        "pins": "164 Pins (Steel Armor)",
        "summary": "Reinforced primary graphics slot receiving 16 direct PCIe 5.0 differential TX/RX lane pairs straight from the CPU socket.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": true,
          "reinforced": true
        }
      },
      {
        "id": "cmos_bat",
        "designator": "BAT1",
        "name": "CR2032 3V CMOS / RTC Battery",
        "category": "control",
        "kind": "cmos_battery",
        "x": 242,
        "y": 588,
        "w": 56,
        "h": 56,
        "rotation": 0.0,
        "voltage": "3.0V Li-MnO2",
        "bandwidth": "RTC / NVRAM Backup",
        "pins": "2-Pin Holder",
        "summary": "3V lithium coin cell sustaining the Real-Time Clock crystal and CMOS BIOS configuration NVRAM.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "m2_2",
        "designator": "M2_2",
        "name": "M.2 NVMe Slot 2 (Chipset PCIe 4.0 x4)",
        "category": "storage",
        "kind": "m2_slot",
        "x": 216,
        "y": 666,
        "w": 240,
        "h": 44,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe 4.0 x4 (7.8 GB/s)",
        "pins": "M-Key 2280",
        "summary": "Secondary NVMe SSD slot routed through the X870E PCH chipset over 4× PCIe 4.0 lanes.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "pcie_x4",
        "designator": "PCIEX16_2",
        "name": "Secondary PCIe 4.0 x4 Expansion Slot",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 162,
        "y": 742,
        "w": 326,
        "h": 34,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 4.0 x4 (7.8 GB/s)",
        "pins": "x16 Mechanical / x4 Electrical",
        "summary": "Secondary PCIe slot wired with 4× PCIe 4.0 lanes from the PCH.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": true,
          "reinforced": false
        }
      },
      {
        "id": "m2_3",
        "designator": "M2_3",
        "name": "M.2 NVMe Slot 3 (Chipset PCIe 4.0 x4)",
        "category": "storage",
        "kind": "m2_slot",
        "x": 216,
        "y": 804,
        "w": 240,
        "h": 44,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe 4.0 x4 (7.8 GB/s)",
        "pins": "M-Key 2280",
        "summary": "Third NVMe storage bay served by PCH high-speed HSIO lanes.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "pcie_x1",
        "designator": "PCIEX1_1",
        "name": "PCIe 4.0 x1 Utility Slot",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 162,
        "y": 874,
        "w": 146,
        "h": 30,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 4.0 x1 (2.0 GB/s)",
        "pins": "36 Pins",
        "summary": "Compact single-lane PCIe slot for add-in I/O cards.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": false,
          "reinforced": false
        }
      },
      {
        "id": "pch",
        "designator": "U_PCH",
        "name": "Platform Controller Hub (X870E PCH)",
        "category": "compute",
        "kind": "pch_chip",
        "x": 548,
        "y": 578,
        "w": 128,
        "h": 128,
        "rotation": 0.0,
        "voltage": "1.05V Core / 1.8V / 3.3V",
        "bandwidth": "PCIe 4.0 x4 Uplinks + HSIO",
        "pins": "FCBGA Flip-Chip",
        "summary": "Platform Controller Hub expanding CPU I/O into PCIe 4.0 slots, M.2 bays, SATA 6Gb/s, USB, LAN, and Audio.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "PCH HEATSINK",
        "meta": {}
      },
      {
        "id": "sata_ports",
        "designator": "SATA1-4",
        "name": "4× SATA 6Gb/s Storage Ports",
        "category": "storage",
        "kind": "sata_port",
        "x": 748,
        "y": 610,
        "w": 62,
        "h": 128,
        "rotation": 0.0,
        "voltage": "5V Logic / 12V Drive",
        "bandwidth": "4× 6.0 Gbps (2.4 GB/s)",
        "pins": "4× 7-Pin L-Key",
        "summary": "Right-angle Serial ATA ports driven directly by the PCH AHCI/RAID controller.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "lan_ctrl",
        "designator": "U_LAN",
        "name": "2.5GbE Ethernet Controller (RTL8125BG)",
        "category": "io",
        "kind": "ic_qfp",
        "x": 76,
        "y": 444,
        "w": 48,
        "h": 48,
        "rotation": 0.0,
        "voltage": "3.3V / 1.0V",
        "bandwidth": "2.5 Gbps PCIe x1",
        "pins": "48-Pin QFN",
        "summary": "Dedicated PCIe 2.5G network MAC+PHY driving the rear RJ45 jack.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "clk_gen",
        "designator": "Y1 / U_CLK",
        "name": "100 MHz Precision Clock Generator",
        "category": "control",
        "kind": "ic_qfp",
        "x": 488,
        "y": 444,
        "w": 44,
        "h": 44,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "100.000 MHz HCSL",
        "pins": "32-Pin QFN + 25MHz XTAL",
        "summary": "Low-jitter differential HCSL clock synthesizer generating synchronized 100 MHz BCLK for CPU, PCIe, and PCH.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "bios_ic",
        "designator": "BIOS_SPI",
        "name": "256Mb Dual SPI Flash BIOS / UEFI IC",
        "category": "control",
        "kind": "ic_qfp",
        "x": 502,
        "y": 742,
        "w": 46,
        "h": 40,
        "rotation": 0.0,
        "voltage": "1.8V / 3.3V",
        "bandwidth": "Quad-SPI 104 MHz",
        "pins": "8-Pin WSON",
        "summary": "Non-volatile NOR flash storing UEFI firmware, AGESA microcode, and ACPI tables.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "super_io",
        "designator": "U_SIO",
        "name": "Super I/O & Hardware Monitor IC",
        "category": "control",
        "kind": "ic_qfp",
        "x": 596,
        "y": 756,
        "w": 62,
        "h": 62,
        "rotation": 0.0,
        "voltage": "3.3V / 3VSB",
        "bandwidth": "eSPI / PWM / SMBus",
        "pins": "128-Pin LQFP",
        "summary": "Controls PWM fan curves, reads board thermistors/voltages, and drives POST debug LEDs.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "audio_codec",
        "designator": "U_AUD",
        "name": "HD Audio Codec + Isolated Ground Zone",
        "category": "io",
        "kind": "ic_qfp",
        "x": 44,
        "y": 676,
        "w": 56,
        "h": 56,
        "rotation": 0.0,
        "voltage": "5V Analog / 3.3V Dig",
        "bandwidth": "120dB SNR / 32-bit 384kHz",
        "pins": "48-Pin QFN",
        "summary": "High-definition audio DAC/ADC placed inside an isolated PCB island to block digital switching noise.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "audio_caps",
        "designator": "C_AUD1-6",
        "name": "Nichicon Gold Audio Filter Capacitors",
        "category": "io",
        "kind": "audio_caps",
        "x": 46,
        "y": 760,
        "w": 52,
        "h": 118,
        "rotation": 0.0,
        "voltage": "16V",
        "bandwidth": "Analog Output Filtering",
        "pins": "6× Radial",
        "summary": "Audiophile-grade electrolytic coupling capacitors smoothing analog audio channels.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "usb2_hdr",
        "designator": "JUSB1/2",
        "name": "Internal USB 2.0 & ARGB Headers",
        "category": "io",
        "kind": "header_pins",
        "x": 358,
        "y": 938,
        "w": 128,
        "h": 38,
        "rotation": 0.0,
        "voltage": "5V",
        "bandwidth": "480 Mbps USB 2.0",
        "pins": "2× 9-Pin + 3-Pin ARGB",
        "summary": "Internal 9-pin headers supporting USB 2.0 devices and ARGB lighting.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "front_panel",
        "designator": "JFP1",
        "name": "Front Panel Power / Reset / LED Header",
        "category": "control",
        "kind": "header_pins",
        "x": 630,
        "y": 938,
        "w": 118,
        "h": 38,
        "rotation": 0.0,
        "voltage": "3.3VSB",
        "bandwidth": "GPIO Control",
        "pins": "9-Pin Standard",
        "summary": "Chassis front-panel wiring block for Power Switch, Reset Switch, and status LEDs.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "tr_eps_vrm_top",
        "name": "+12V EPS → Top VRM Input Rail",
        "busType": "power",
        "from": "eps_8",
        "to": "vrm_top",
        "signalLabel": "+12V_EPS_TOP",
        "voltage": "+12.0V DC",
        "bandwidth": "Up to 300W",
        "impedance": "Heavy 2oz Copper",
        "layer": "power",
        "width": 3.4,
        "paths": [
          "M 205.5,80.0 L 204.5,84.9 L 207.2,88.1 L 318.3,88.1 L 324.5,93.7 L 325.5,102.0",
          "M 200.0,80.0 L 200.0,87.2 L 204.8,92.0 L 316.0,92.0 L 320.0,96.0 L 320.0,102.0",
          "M 194.5,80.0 L 195.5,89.5 L 202.5,95.9 L 313.6,95.9 L 315.5,98.3 L 314.5,102.0"
        ],
        "vias": [
          [
            200,
            92
          ],
          [
            320,
            92
          ]
        ],
        "description": "High-current +12V bus carrying raw PSU voltage from 8-pin EPS connectors into the top VRM bank."
      },
      {
        "id": "tr_eps_vrm_left",
        "name": "+12V EPS → Left VRM Input Rail",
        "busType": "power",
        "from": "eps_8",
        "to": "vrm_left",
        "signalLabel": "+12V_EPS_LEFT",
        "voltage": "+12.0V DC",
        "bandwidth": "Up to 350W",
        "impedance": "Heavy 2oz Copper",
        "layer": "power",
        "width": 3.4,
        "paths": [
          "M 171.5,80.0 L 171.5,186.0",
          "M 166.0,80.0 L 166.0,186.0",
          "M 160.5,80.0 L 160.5,186.0"
        ],
        "vias": [
          [
            166,
            130
          ]
        ],
        "description": "Feeds the 10-phase left VRM bank with +12V input power."
      },
      {
        "id": "tr_pwm_vrm",
        "name": "PWM Gate Drive (SVI3 + 18-Phase PWM)",
        "busType": "control",
        "from": "vrm_pwm",
        "to": "vrm_top",
        "signalLabel": "PWM_CTRL_18PH",
        "voltage": "3.3V / 5V",
        "bandwidth": "800 kHz Switching",
        "impedance": "50 Ω SE",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 184.0,128.8 L 220.0,128.8",
          "M 184.0,132.2 L 220.0,132.2",
          "M 184.0,135.8 L 220.0,135.8",
          "M 184.0,139.2 L 220.0,139.2",
          "M 167.2,156.0 L 167.2,186.0",
          "M 163.8,156.0 L 163.8,186.0",
          "M 160.2,156.0 L 160.2,186.0",
          "M 156.8,156.0 L 156.8,186.0"
        ],
        "vias": [
          [
            196,
            134
          ],
          [
            162,
            170
          ]
        ],
        "description": "Precision PWM control lines driving each DrMOS power stage gate."
      },
      {
        "id": "tr_vrm_cpu_top",
        "name": "VRM Top → CPU VCore Delivery",
        "busType": "power",
        "from": "vrm_top",
        "to": "cpu_socket",
        "signalLabel": "VCORE_TOP_100A",
        "voltage": "0.80–1.35V",
        "bandwidth": "100A Transient",
        "impedance": "<0.5 mΩ",
        "layer": "power",
        "width": 4.2,
        "paths": [
          "M 360.0,170.0 L 360.0,198.0",
          "M 352.0,170.0 L 352.0,198.0",
          "M 344.0,170.0 L 344.0,198.0",
          "M 336.0,170.0 L 336.0,198.0",
          "M 328.0,170.0 L 328.0,198.0",
          "M 320.0,170.0 L 320.0,198.0"
        ],
        "vias": [
          [
            320,
            184
          ],
          [
            340,
            184
          ],
          [
            360,
            184
          ]
        ],
        "description": "Filtered VCore output from top ferrite chokes entering the CPU socket cavity."
      },
      {
        "id": "tr_vrm_cpu_left",
        "name": "VRM Left → CPU VCore Delivery",
        "busType": "power",
        "from": "vrm_left",
        "to": "cpu_socket",
        "signalLabel": "VCORE_LEFT_120A",
        "voltage": "0.80–1.35V",
        "bandwidth": "120A Continuous",
        "impedance": "<0.4 mΩ",
        "layer": "power",
        "width": 4.2,
        "paths": [
          "M 206.0,284.0 L 252.0,284.0",
          "M 206.0,292.0 L 252.0,292.0",
          "M 206.0,300.0 L 252.0,300.0",
          "M 206.0,308.0 L 252.0,308.0",
          "M 206.0,316.0 L 252.0,316.0",
          "M 206.0,324.0 L 252.0,324.0"
        ],
        "vias": [
          [
            228,
            284
          ],
          [
            228,
            304
          ],
          [
            228,
            324
          ]
        ],
        "description": "Primary VCore power path delivering smooth DC from left VRM stages directly to CPU pads."
      },
      {
        "id": "tr_cpu_ddr_a",
        "name": "CPU ↔ DDR5 Channel A (Length-Matched)",
        "busType": "memory",
        "from": "cpu_socket",
        "to": "dimm_a2",
        "signalLabel": "DDR5_CH_A (DQ/CA)",
        "voltage": "1.1V VDDQ",
        "bandwidth": "64 GB/s @ 8000 MT/s",
        "impedance": "40 Ω SE / 80 Ω Diff",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 462.0,224.0 L 488.1,224.0 L 492.1,226.0 L 492.8,227.0 L 495.7,227.0 L 496.4,226.0 L 499.3,222.0 L 500.1,221.0 L 503.0,221.0 L 503.7,222.0 L 506.6,226.0 L 507.3,227.0 L 510.3,227.0 L 511.0,226.0 L 513.9,222.0 L 514.6,221.0 L 517.5,221.0 L 518.3,222.0 L 521.2,226.0 L 521.9,227.0 L 524.8,227.0 L 525.5,226.0 L 528.5,222.0 L 529.2,221.0 L 532.1,221.0 L 532.8,222.0 L 535.7,226.0 L 536.5,227.0 L 539.4,227.0 L 540.1,226.0 L 543.0,222.0 L 543.7,221.0 L 546.7,221.0 L 547.4,222.0 L 550.3,226.0 L 551.0,227.0 L 553.9,227.0 L 554.7,226.0 L 557.6,222.0 L 558.3,221.0 L 561.2,221.0 L 561.9,222.0 L 565.9,224.0 L 592.0,224.0",
          "M 462.0,244.0 L 488.1,244.0 L 492.1,246.0 L 492.8,247.0 L 495.7,247.0 L 496.4,246.0 L 499.3,242.0 L 500.1,241.0 L 503.0,241.0 L 503.7,242.0 L 506.6,246.0 L 507.3,247.0 L 510.3,247.0 L 511.0,246.0 L 513.9,242.0 L 514.6,241.0 L 517.5,241.0 L 518.3,242.0 L 521.2,246.0 L 521.9,247.0 L 524.8,247.0 L 525.5,246.0 L 528.5,242.0 L 529.2,241.0 L 532.1,241.0 L 532.8,242.0 L 535.7,246.0 L 536.5,247.0 L 539.4,247.0 L 540.1,246.0 L 543.0,242.0 L 543.7,241.0 L 546.7,241.0 L 547.4,242.0 L 550.3,246.0 L 551.0,247.0 L 553.9,247.0 L 554.7,246.0 L 557.6,242.0 L 558.3,241.0 L 561.2,241.0 L 561.9,242.0 L 565.9,244.0 L 592.0,244.0",
          "M 462.0,264.0 L 479.9,264.0 L 483.5,266.0 L 484.2,267.0 L 486.7,267.0 L 487.4,266.0 L 490.0,262.0 L 490.6,261.0 L 493.2,261.0 L 493.8,262.0 L 496.4,266.0 L 497.1,267.0 L 499.6,267.0 L 500.3,266.0 L 502.8,262.0 L 503.5,261.0 L 506.1,261.0 L 506.7,262.0 L 509.3,266.0 L 509.9,267.0 L 512.5,267.0 L 513.2,266.0 L 515.7,262.0 L 516.4,261.0 L 518.9,261.0 L 519.6,262.0 L 522.2,266.0 L 522.8,267.0 L 525.4,267.0 L 526.0,266.0 L 528.6,262.0 L 529.3,261.0 L 531.8,261.0 L 532.5,262.0 L 536.1,264.0 L 554.0,264.0",
          "M 462.0,284.0 L 479.9,284.0 L 483.5,286.0 L 484.2,287.0 L 486.7,287.0 L 487.4,286.0 L 490.0,282.0 L 490.6,281.0 L 493.2,281.0 L 493.8,282.0 L 496.4,286.0 L 497.1,287.0 L 499.6,287.0 L 500.3,286.0 L 502.8,282.0 L 503.5,281.0 L 506.1,281.0 L 506.7,282.0 L 509.3,286.0 L 509.9,287.0 L 512.5,287.0 L 513.2,286.0 L 515.7,282.0 L 516.4,281.0 L 518.9,281.0 L 519.6,282.0 L 522.2,286.0 L 522.8,287.0 L 525.4,287.0 L 526.0,286.0 L 528.6,282.0 L 529.3,281.0 L 531.8,281.0 L 532.5,282.0 L 536.1,284.0 L 554.0,284.0"
        ],
        "vias": [
          [
            474,
            224
          ],
          [
            474,
            244
          ],
          [
            546,
            264
          ],
          [
            546,
            284
          ]
        ],
        "description": "Serpentine meander traces equalize copper flight time across Channel A data and command/address lines."
      },
      {
        "id": "tr_cpu_ddr_b",
        "name": "CPU ↔ DDR5 Channel B (Length-Matched)",
        "busType": "memory",
        "from": "cpu_socket",
        "to": "dimm_b2",
        "signalLabel": "DDR5_CH_B (DQ/CA)",
        "voltage": "1.1V VDDQ",
        "bandwidth": "64 GB/s @ 8000 MT/s",
        "impedance": "40 Ω SE / 80 Ω Diff",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 462.0,314.0 L 504.8,314.0 L 509.0,315.9 L 510.5,317.6 L 513.8,317.6 L 515.3,315.9 L 518.6,312.1 L 520.1,310.4 L 523.4,310.4 L 524.9,312.1 L 528.2,315.9 L 529.7,317.6 L 533.0,317.6 L 534.5,315.9 L 537.8,312.1 L 539.3,310.4 L 542.6,310.4 L 544.1,312.1 L 547.4,315.9 L 548.9,317.6 L 552.2,317.6 L 553.7,315.9 L 557.0,312.1 L 558.5,310.4 L 561.8,310.4 L 563.4,312.1 L 566.6,315.9 L 568.2,317.6 L 571.5,317.6 L 573.0,315.9 L 576.3,312.1 L 577.8,310.4 L 581.1,310.4 L 582.6,312.1 L 585.9,315.9 L 587.4,317.6 L 590.7,317.6 L 592.2,315.9 L 595.5,312.1 L 597.0,310.4 L 600.3,310.4 L 601.8,312.1 L 605.1,315.9 L 606.6,317.6 L 609.9,317.6 L 611.4,315.9 L 614.7,312.1 L 616.2,310.4 L 619.5,310.4 L 621.0,312.1 L 625.2,314.0 L 668.0,314.0",
          "M 462.0,334.0 L 504.8,334.0 L 509.0,335.9 L 510.5,337.6 L 513.8,337.6 L 515.3,335.9 L 518.6,332.1 L 520.1,330.4 L 523.4,330.4 L 524.9,332.1 L 528.2,335.9 L 529.7,337.6 L 533.0,337.6 L 534.5,335.9 L 537.8,332.1 L 539.3,330.4 L 542.6,330.4 L 544.1,332.1 L 547.4,335.9 L 548.9,337.6 L 552.2,337.6 L 553.7,335.9 L 557.0,332.1 L 558.5,330.4 L 561.8,330.4 L 563.4,332.1 L 566.6,335.9 L 568.2,337.6 L 571.5,337.6 L 573.0,335.9 L 576.3,332.1 L 577.8,330.4 L 581.1,330.4 L 582.6,332.1 L 585.9,335.9 L 587.4,337.6 L 590.7,337.6 L 592.2,335.9 L 595.5,332.1 L 597.0,330.4 L 600.3,330.4 L 601.8,332.1 L 605.1,335.9 L 606.6,337.6 L 609.9,337.6 L 611.4,335.9 L 614.7,332.1 L 616.2,330.4 L 619.5,330.4 L 621.0,332.1 L 625.2,334.0 L 668.0,334.0",
          "M 462.0,354.0 L 496.5,354.0 L 500.6,355.9 L 502.0,357.6 L 505.3,357.6 L 506.7,355.9 L 510.0,352.1 L 511.4,350.4 L 514.7,350.4 L 516.2,352.1 L 519.4,355.9 L 520.9,357.6 L 524.1,357.6 L 525.6,355.9 L 528.8,352.1 L 530.3,350.4 L 533.5,350.4 L 535.0,352.1 L 538.2,355.9 L 539.7,357.6 L 542.9,357.6 L 544.4,355.9 L 547.6,352.1 L 549.1,350.4 L 552.3,350.4 L 553.8,352.1 L 557.0,355.9 L 558.5,357.6 L 561.7,357.6 L 563.2,355.9 L 566.4,352.1 L 567.9,350.4 L 571.1,350.4 L 572.6,352.1 L 575.8,355.9 L 577.3,357.6 L 580.6,357.6 L 582.0,355.9 L 585.3,352.1 L 586.7,350.4 L 590.0,350.4 L 591.4,352.1 L 595.5,354.0 L 630.0,354.0",
          "M 462.0,374.0 L 496.5,374.0 L 500.6,375.9 L 502.0,377.6 L 505.3,377.6 L 506.7,375.9 L 510.0,372.1 L 511.4,370.4 L 514.7,370.4 L 516.2,372.1 L 519.4,375.9 L 520.9,377.6 L 524.1,377.6 L 525.6,375.9 L 528.8,372.1 L 530.3,370.4 L 533.5,370.4 L 535.0,372.1 L 538.2,375.9 L 539.7,377.6 L 542.9,377.6 L 544.4,375.9 L 547.6,372.1 L 549.1,370.4 L 552.3,370.4 L 553.8,372.1 L 557.0,375.9 L 558.5,377.6 L 561.7,377.6 L 563.2,375.9 L 566.4,372.1 L 567.9,370.4 L 571.1,370.4 L 572.6,372.1 L 575.8,375.9 L 577.3,377.6 L 580.6,377.6 L 582.0,375.9 L 585.3,372.1 L 586.7,370.4 L 590.0,370.4 L 591.4,372.1 L 595.5,374.0 L 630.0,374.0"
        ],
        "vias": [
          [
            474,
            314
          ],
          [
            474,
            334
          ],
          [
            620,
            354
          ],
          [
            620,
            374
          ]
        ],
        "description": "Channel B DDR5 differential clock & data lanes routed around Channel A."
      },
      {
        "id": "tr_cpu_m2_1",
        "name": "CPU ↔ M.2_1 Direct PCIe 5.0 x4 Bus",
        "busType": "storage",
        "from": "cpu_socket",
        "to": "m2_1",
        "signalLabel": "PCIE5_NVME_X4",
        "voltage": "0.8V Diff",
        "bandwidth": "14.5 GB/s (32 GT/s)",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 346.3,408.0 L 346.3,444.0",
          "M 342.1,408.0 L 342.1,444.0",
          "M 337.9,408.0 L 337.9,444.0",
          "M 333.7,408.0 L 333.7,444.0"
        ],
        "vias": [
          [
            332,
            426
          ],
          [
            348,
            426
          ]
        ],
        "description": "Direct CPU-attached 4-lane PCIe 5.0 link for Gen5 NVMe SSDs."
      },
      {
        "id": "tr_cpu_gpu_x16",
        "name": "CPU ↔ PCIEX16_1 Primary GPU Bus (PCIe 5.0 x16)",
        "busType": "pcie",
        "from": "cpu_socket",
        "to": "pcie_x16_1",
        "signalLabel": "PCIE5_X16_GPU",
        "voltage": "0.8V CML Diff",
        "bandwidth": "128 GB/s Bidirectional",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 305.5,408.0 L 303.8,424.8 L 292.7,434.7 L 202.7,434.7 L 193.0,444.7 L 195.5,524.0",
          "M 301.7,408.0 L 300.7,422.4 L 290.4,432.0 L 200.0,432.0 L 190.2,442.0 L 191.7,524.0",
          "M 297.9,408.0 L 297.6,420.8 L 288.8,429.3 L 197.3,429.3 L 187.4,439.3 L 187.9,524.0",
          "M 294.1,408.0 L 294.4,419.2 L 287.2,426.7 L 194.7,426.7 L 184.6,436.7 L 184.1,524.0",
          "M 290.3,408.0 L 291.3,417.6 L 285.5,424.0 L 192.0,424.0 L 181.8,434.0 L 180.3,524.0",
          "M 286.5,408.0 L 288.2,416.0 L 283.9,421.3 L 189.3,421.3 L 179.0,431.3 L 176.5,524.0",
          "M 415.7,408.0 L 414.7,421.2 L 422.8,430.0 L 466.0,430.0 L 476.2,440.0 L 477.7,524.0",
          "M 411.9,408.0 L 411.6,422.8 L 421.2,432.7 L 463.3,432.7 L 473.4,442.7 L 473.9,524.0",
          "M 408.1,408.0 L 408.5,425.3 L 418.7,435.3 L 460.7,435.3 L 470.6,445.3 L 470.1,524.0",
          "M 404.3,408.0 L 405.4,428.0 L 416.0,438.0 L 458.0,438.0 L 467.8,448.0 L 466.3,524.0"
        ],
        "vias": [
          [
            186,
            496
          ],
          [
            472,
            496
          ]
        ],
        "description": "16 high-speed differential TX/RX lane pairs routing directly from CPU to primary GPU slot."
      },
      {
        "id": "tr_cpu_pch",
        "name": "CPU ↔ PCH Chipset Uplink (PCIe 4.0 x4 / DMI)",
        "busType": "data",
        "from": "cpu_socket",
        "to": "pch",
        "signalLabel": "CPU_PCH_DMI_X4",
        "voltage": "0.8V Diff",
        "bandwidth": "8.0 GB/s Full Duplex",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 2.2,
        "paths": [
          "M 448.0,408.0 L 446.4,489.8 L 456.2,499.8 L 582.2,499.8 L 592.5,509.8 L 594.0,578.0",
          "M 444.0,408.0 L 443.5,492.6 L 453.4,502.6 L 579.4,502.6 L 589.5,512.6 L 590.0,578.0",
          "M 440.0,408.0 L 440.5,495.4 L 450.6,505.4 L 576.6,505.4 L 586.5,515.4 L 586.0,578.0",
          "M 436.0,408.0 L 437.6,498.2 L 447.8,508.2 L 573.8,508.2 L 583.5,518.2 L 582.0,578.0"
        ],
        "vias": [
          [
            442,
            504
          ],
          [
            588,
            504
          ]
        ],
        "description": "High-speed backbone bridging CPU SoC to the X870E PCH."
      },
      {
        "id": "tr_clk_dist",
        "name": "100 MHz HCSL Reference Clock Distribution",
        "busType": "clock",
        "from": "clk_gen",
        "to": "cpu_socket",
        "signalLabel": "BCLK_100MHz_HCSL",
        "voltage": "0.7V HCSL",
        "bandwidth": "100.000 MHz",
        "impedance": "100 Ω Diff",
        "layer": "top",
        "width": 1.5,
        "paths": [
          "M 488.0,466.0 L 473.6,466.0 L 464.0,456.4 L 464.0,408.0",
          "M 510.0,488.0 L 510.0,550.0 L 517.5,566.7 L 548.0,594.0",
          "M 488.0,476.0 L 466.0,476.0 L 456.0,486.0 L 456.0,524.0"
        ],
        "vias": [
          [
            464,
            444
          ],
          [
            510,
            520
          ]
        ],
        "description": "Precision 100 MHz differential clock lines synchronizing CPU, PCIe slots, and PCH."
      },
      {
        "id": "tr_pch_m2_2",
        "name": "PCH → M.2_2 NVMe (PCIe 4.0 x4)",
        "busType": "storage",
        "from": "pch",
        "to": "m2_2",
        "signalLabel": "PCH_M2_2_X4",
        "voltage": "0.8V Diff",
        "bandwidth": "7.8 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 548.0,641.2 L 509.7,640.0 L 499.7,649.7 L 499.7,681.7 L 489.7,692.1 L 456.0,693.2",
          "M 548.0,637.8 L 507.2,637.3 L 497.2,647.2 L 497.2,679.2 L 487.2,689.4 L 456.0,689.8",
          "M 548.0,634.2 L 504.8,634.7 L 494.8,644.8 L 494.8,676.8 L 484.8,686.6 L 456.0,686.2",
          "M 548.0,630.8 L 502.3,632.0 L 492.3,642.3 L 492.3,674.3 L 482.3,683.9 L 456.0,682.8"
        ],
        "vias": [
          [
            496,
            636
          ]
        ],
        "description": "Four PCIe 4.0 HSIO lanes routed from the chipset to M2_2."
      },
      {
        "id": "tr_pch_pcie_x4",
        "name": "PCH → PCIEX16_2 (PCIe 4.0 x4)",
        "busType": "pcie",
        "from": "pch",
        "to": "pcie_x4",
        "signalLabel": "PCH_PCIE_X4",
        "voltage": "0.8V Diff",
        "bandwidth": "7.8 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 548.0,671.2 L 525.7,670.2 L 515.7,679.7 L 515.7,751.7 L 505.7,762.3 L 488.0,763.2",
          "M 548.0,667.8 L 523.2,667.4 L 513.2,677.2 L 513.2,749.2 L 503.2,759.4 L 488.0,759.8",
          "M 548.0,664.2 L 520.8,664.6 L 510.8,674.8 L 510.8,747.7 L 501.7,756.6 L 488.0,756.2",
          "M 548.0,660.8 L 518.3,661.9 L 508.3,672.3 L 508.3,746.1 L 500.2,753.7 L 488.0,752.8"
        ],
        "vias": [
          [
            512,
            710
          ]
        ],
        "description": "Routes 4× PCIe 4.0 lanes from PCH into the secondary slot."
      },
      {
        "id": "tr_pch_m2_3",
        "name": "PCH → M.2_3 NVMe (PCIe 4.0 x4)",
        "busType": "storage",
        "from": "pch",
        "to": "m2_3",
        "signalLabel": "PCH_M2_3_X4",
        "voltage": "0.8V Diff",
        "bandwidth": "7.8 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 561.2,706.0 L 559.8,819.7 L 549.7,829.9 L 456.0,831.2",
          "M 557.8,706.0 L 557.3,817.2 L 547.2,827.3 L 456.0,827.8",
          "M 554.2,706.0 L 554.7,814.8 L 544.8,824.7 L 456.0,824.2",
          "M 550.8,706.0 L 552.2,812.3 L 542.3,822.1 L 456.0,820.8"
        ],
        "vias": [
          [
            556,
            780
          ]
        ],
        "description": "Dedicated chipset PCIe 4.0 x4 NVMe link to M2_3."
      },
      {
        "id": "tr_pch_pcie_x1",
        "name": "PCH → PCIEX1_1 (PCIe 4.0 x1)",
        "busType": "pcie",
        "from": "pch",
        "to": "pcie_x1",
        "signalLabel": "PCH_PCIE_X1",
        "voltage": "0.8V Diff",
        "bandwidth": "2.0 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 548.0,693.6 L 536.7,693.3 L 529.1,700.7 L 529.1,879.1 L 519.1,889.2 L 308.0,889.6",
          "M 548.0,690.4 L 535.3,690.7 L 526.9,699.3 L 526.9,876.9 L 516.9,886.8 L 308.0,886.4"
        ],
        "vias": [
          [
            528,
            888
          ]
        ],
        "description": "Single-lane PCIe 4.0 differential pair serving the bottom x1 slot."
      },
      {
        "id": "tr_pch_sata",
        "name": "PCH → SATA 1–4 (6Gb/s Differential Pairs)",
        "busType": "storage",
        "from": "pch",
        "to": "sata_ports",
        "signalLabel": "SATA_6G_BUS",
        "voltage": "0.5V Diff",
        "bandwidth": "4× 6.0 Gbps",
        "impedance": "100 Ω Diff",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 676.0,642.5 L 707.7,644.2 L 717.3,654.3 L 717.3,659.1 L 726.9,668.0 L 748.0,666.5",
          "M 676.0,647.5 L 704.2,648.0 L 713.8,657.8 L 713.8,662.6 L 723.4,672.0 L 748.0,671.5",
          "M 676.0,652.5 L 700.6,652.0 L 710.2,661.4 L 710.2,666.2 L 719.8,676.0 L 748.0,676.5",
          "M 676.0,657.5 L 697.1,656.0 L 706.7,664.9 L 706.7,669.7 L 716.3,679.8 L 748.0,681.5"
        ],
        "vias": [
          [
            712,
            658
          ]
        ],
        "description": "Four AC-coupled differential SATA 3.0 TX/RX channel pairs."
      },
      {
        "id": "tr_atx24_dist",
        "name": "24-Pin ATX → Board Power Rails (+12V / +5V / +3.3V)",
        "busType": "power",
        "from": "atx_24",
        "to": "pch",
        "signalLabel": "ATX_MAIN_RAILS",
        "voltage": "+12V / +5V / +3.3V",
        "bandwidth": "250W System Rails",
        "impedance": "Power Traces",
        "layer": "power",
        "width": 3.0,
        "paths": [
          "M 772.0,270.0 L 734.0,270.0 L 724.0,280.0 L 724.0,520.0 L 714.0,530.0 L 666.0,530.0 L 656.0,540.0 L 656.0,578.0",
          "M 772.0,320.0 L 720.0,320.0 L 710.0,310.0 L 710.0,225.6 L 704.4,220.0 L 696.0,220.0",
          "M 772.0,370.0 L 746.0,370.0 L 736.0,380.0 L 736.0,550.0 L 726.0,560.0 L 504.0,560.0 L 496.0,552.0 L 496.0,540.0"
        ],
        "vias": [
          [
            724,
            420
          ],
          [
            736,
            560
          ]
        ],
        "description": "Distributes +5V to DIMM PMICs and USB, +3.3V to PCIe/M.2/PCH, and +12V to expansion slots."
      },
      {
        "id": "tr_pch_usbc_front",
        "name": "PCH → Front USB 3.2 Gen 2x2 (20 Gbps)",
        "busType": "io",
        "from": "pch",
        "to": "usb_c_hdr",
        "signalLabel": "USB32_20G_FRONT",
        "voltage": "0.9V Diff",
        "bandwidth": "20 Gbps",
        "impedance": "90 Ω Diff",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 676.0,602.5 L 690.1,603.1 L 699.5,594.1 L 699.5,469.3 L 709.3,459.1 L 724.0,458.5",
          "M 676.0,606.0 L 692.0,606.0 L 702.0,596.0 L 702.0,470.8 L 710.8,462.0 L 724.0,462.0",
          "M 676.0,609.5 L 694.5,608.8 L 704.5,598.5 L 704.5,472.3 L 712.3,464.9 L 724.0,465.5"
        ],
        "vias": [
          [
            702,
            540
          ]
        ],
        "description": "Dual-lane SuperSpeed+ USB 3.2 Gen 2x2 differential bus to front Type-C header."
      },
      {
        "id": "tr_pch_bios",
        "name": "PCH ↔ SPI BIOS Flash (Quad-SPI)",
        "busType": "control",
        "from": "pch",
        "to": "bios_ic",
        "signalLabel": "BIOS_QSPI",
        "voltage": "1.8V",
        "bandwidth": "104 MHz Quad-SPI",
        "impedance": "50 Ω SE",
        "layer": "top",
        "width": 1.5,
        "paths": [
          "M 571.2,706.0 L 570.4,755.4 L 561.4,764.6 L 548.0,765.2",
          "M 568.0,706.0 L 568.0,754.0 L 560.0,762.0 L 548.0,762.0",
          "M 564.8,706.0 L 565.6,752.6 L 558.6,759.4 L 548.0,758.8"
        ],
        "vias": [
          [
            568,
            740
          ]
        ],
        "description": "Quad-SPI bus loading UEFI firmware from the 256Mb flash chip during POST."
      },
      {
        "id": "tr_pch_sio",
        "name": "PCH ↔ Super I/O (eSPI Control Bus)",
        "busType": "control",
        "from": "pch",
        "to": "super_io",
        "signalLabel": "ESPI_LPC_BUS",
        "voltage": "1.8V / 3.3V",
        "bandwidth": "66 MHz eSPI",
        "impedance": "50 Ω SE",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 631.1,706.0 L 631.1,756.0",
          "M 627.7,706.0 L 627.7,756.0",
          "M 624.3,706.0 L 624.3,756.0",
          "M 620.9,706.0 L 620.9,756.0"
        ],
        "vias": [
          [
            626,
            732
          ]
        ],
        "description": "Enhanced SPI bus passing power sequencing, thermal telemetry, and POST codes."
      },
      {
        "id": "tr_sio_post",
        "name": "Super I/O → POST 7-Segment & Front Panel",
        "busType": "control",
        "from": "super_io",
        "to": "post_led",
        "signalLabel": "POST_AND_JFP1",
        "voltage": "3.3V",
        "bandwidth": "GPIO / I2C",
        "impedance": "50 Ω SE",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 658.0,786.0 L 686.0,786.0 L 696.0,776.0 L 696.0,124.0 L 706.0,114.0 L 726.0,114.0",
          "M 642.0,818.0 L 642.0,906.0 L 652.0,916.0 L 679.2,916.0 L 688.0,924.8 L 688.0,938.0"
        ],
        "vias": [
          [
            696,
            480
          ],
          [
            688,
            916
          ]
        ],
        "description": "Connects Super I/O to Front Panel power/reset pins and drives hex POST display."
      },
      {
        "id": "tr_cmos_pch",
        "name": "CR2032 Battery → PCH RTC Keep-Alive",
        "busType": "control",
        "from": "cmos_bat",
        "to": "pch",
        "signalLabel": "VBAT_3V_RTC",
        "voltage": "3.0V DC",
        "bandwidth": "µA Backup",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 298.0,616.0 L 511.6,616.0 L 518.0,609.6 L 518.0,606.4 L 524.4,600.0 L 548.0,600.0"
        ],
        "vias": [
          [
            400,
            616
          ]
        ],
        "description": "Supplies uninterrupted 3V standby power to the RTC oscillator and CMOS NVRAM."
      },
      {
        "id": "tr_pch_usb2",
        "name": "PCH → Internal USB 2.0 Headers",
        "busType": "io",
        "from": "pch",
        "to": "usb2_hdr",
        "signalLabel": "USB2_D+_D-",
        "voltage": "3.3V Diff",
        "bandwidth": "480 Mbps",
        "impedance": "90 Ω Diff",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 583.6,706.0 L 582.6,904.5 L 572.5,914.5 L 433.9,914.5 L 425.0,923.9 L 425.6,938.0",
          "M 580.0,706.0 L 580.0,902.0 L 570.0,912.0 L 432.0,912.0 L 422.0,922.0 L 422.0,938.0",
          "M 576.4,706.0 L 577.4,899.5 L 567.5,909.5 L 429.5,909.5 L 419.1,919.4 L 418.4,938.0"
        ],
        "vias": [
          [
            580,
            912
          ]
        ],
        "description": "90-ohm differential USB 2.0 pairs routed from PCH to internal headers."
      },
      {
        "id": "tr_cpu_reario",
        "name": "CPU/PCH → Rear I/O USB4 & DisplayPort",
        "busType": "io",
        "from": "cpu_socket",
        "to": "rear_io",
        "signalLabel": "USB4_DP_REAR_IO",
        "voltage": "0.8V Diff",
        "bandwidth": "40 Gbps + DP 1.4",
        "impedance": "85–90 Ω Diff",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 252.0,245.7 L 130.0,244.2 L 120.0,234.0 L 120.0,190.5 L 113.6,184.7 L 104.0,185.7",
          "M 252.0,241.9 L 132.7,241.4 L 122.7,231.3 L 122.7,188.8 L 115.2,181.6 L 104.0,181.9",
          "M 252.0,238.1 L 135.3,238.6 L 125.3,228.7 L 125.3,187.2 L 116.8,178.4 L 104.0,178.1",
          "M 252.0,234.3 L 138.0,235.8 L 128.0,226.0 L 128.0,185.6 L 118.4,175.3 L 104.0,174.3",
          "M 548.0,617.8 L 125.3,616.7 L 115.3,606.7 L 115.3,337.2 L 110.8,333.1 L 104.0,333.8",
          "M 548.0,614.0 L 128.0,614.0 L 118.0,604.0 L 118.0,335.6 L 112.4,330.0 L 104.0,330.0",
          "M 548.0,610.2 L 130.7,611.3 L 120.7,601.3 L 120.7,334.0 L 114.0,326.9 L 104.0,326.2"
        ],
        "vias": [
          [
            124,
            210
          ],
          [
            118,
            490
          ]
        ],
        "description": "High-speed USB4 and DisplayPort lanes connecting CPU/PCH directly to rear I/O."
      },
      {
        "id": "tr_pch_lan",
        "name": "PCH → 2.5GbE LAN → Rear RJ45",
        "busType": "io",
        "from": "pch",
        "to": "lan_ctrl",
        "signalLabel": "LAN_PCIE_MDI",
        "voltage": "1.8V / 2.5V",
        "bandwidth": "2.5 Gbps",
        "impedance": "100 Ω Diff",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 548.0,605.6 L 136.9,605.1 L 126.9,595.1 L 126.9,470.3 L 125.7,469.3 L 124.0,469.6",
          "M 548.0,602.4 L 139.1,602.9 L 129.1,592.9 L 129.1,468.9 L 127.1,466.7 L 124.0,466.4",
          "M 76.0,469.6 L 68.1,469.3 L 62.8,463.9 L 62.4,396.0",
          "M 76.0,466.4 L 69.5,466.7 L 65.2,462.5 L 65.6,396.0"
        ],
        "vias": [
          [
            128,
            520
          ]
        ],
        "description": "PCIe x1 link from PCH to 2.5GbE controller and 100 Ω MDI lines to RJ45."
      },
      {
        "id": "tr_pch_audio",
        "name": "PCH → HD Audio Codec → Gold Caps → Rear Jacks",
        "busType": "audio",
        "from": "pch",
        "to": "audio_codec",
        "signalLabel": "HD_AUDIO_AZALIA",
        "voltage": "3.3V Dig / ±2V Analog",
        "bandwidth": "384 kHz / 32-bit",
        "impedance": "Isolated AGND",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 548.0,681.7 L 144.8,681.2 L 135.2,690.8 L 135.2,695.6 L 125.6,705.3 L 100.0,705.7",
          "M 548.0,678.3 L 142.4,678.8 L 132.8,688.4 L 132.8,693.2 L 123.2,702.7 L 100.0,702.3",
          "M 72.0,732.0 L 72.0,760.0",
          "M 56.0,676.0 L 56.0,396.0"
        ],
        "vias": [
          [
            134,
            690
          ]
        ],
        "description": "Digital Azalia HDA link crossing the PCB isolation bridge into the Audio Codec and filter caps."
      }
    ]
  },
  {
    "id": "b760m_matx",
    "platform": "pc",
    "boardType": "motherboard",
    "boardTypeLabel": "Motherboard",
    "name": "B760M-MORTAR Micro-ATX",
    "subtitle": "Compact 4-DIMM Micro-ATX Desktop Motherboard",
    "essentialSummary": "Square 244×244 mm Micro-ATX platform balancing 4× DDR5 DIMMs, a 14-phase 75A VRM, PCIe 5.0 x16 graphics, dual M.2 NVMe bays, and B760 chipset DMI 4.0 x4 I/O.",
    "tdpPower": "250W Peak CPU / 400W EPS",
    "peakBandwidth": "128 GB/s PCIe 5 + 100+ GB/s DDR5",
    "voltageRails": "+12V / +5V / +3.3V / 1.15V VCore",
    "formFactor": "Micro-ATX (244 × 244 mm)",
    "socket": "LGA 1700 / 1851",
    "layers": "6-Layer 2oz Copper PCB",
    "chipset": "B760 Express",
    "width": 780,
    "height": 780,
    "pcbBounds": {
      "x": 10,
      "y": 10,
      "w": 760,
      "h": 760,
      "rx": 14
    },
    "audioMoat": "M 12,488 L 116,488 L 116,640 L 12,640",
    "compat": {
      "cpus": [
        "arl_cpu_pkg"
      ],
      "gpus": [
        "rtx_5090_pcb",
        "rx_7900_xtx_pcb",
        "rtx_4070s_pcb"
      ],
      "rams": [
        "ddr5_udimm"
      ],
      "socketLabel": "LGA 1851",
      "gpuSlotLabel": "PCIe 5.0 x16",
      "ramSlotLabel": "288-Pin DDR5 UDIMM"
    },
    "components": [
      {
        "id": "mh_1",
        "designator": "MH1",
        "name": "Standoff TL",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 24,
        "y": 24,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Micro-ATX corner standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_2",
        "designator": "MH2",
        "name": "Standoff TR",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 736,
        "y": 24,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Micro-ATX top-right standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_3",
        "designator": "MH3",
        "name": "Standoff BL",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 24,
        "y": 736,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Micro-ATX bottom-left standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_4",
        "designator": "MH4",
        "name": "Standoff BR",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 736,
        "y": 736,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Micro-ATX bottom-right standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rear_io",
        "designator": "J_IO1",
        "name": "Micro-ATX Rear I/O (USB-C 20G, 2.5GbE, DP/HDMI)",
        "category": "io",
        "kind": "rear_io",
        "x": 28,
        "y": 56,
        "w": 68,
        "h": 290,
        "rotation": 0.0,
        "voltage": "5V / 3.3V",
        "bandwidth": "USB 3.2 Gen 2x2 + 2.5GbE",
        "pins": "USB-C, 7× USB-A, HDMI, DP, RJ45",
        "summary": "Rear I/O tower for compact Micro-ATX tower builds.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "eps_8",
        "designator": "CPU_PWR1/2",
        "name": "Dual 8-Pin +12V EPS Power",
        "category": "power",
        "kind": "eps_8",
        "x": 130,
        "y": 34,
        "w": 120,
        "h": 42,
        "rotation": 0.0,
        "voltage": "+12V DC",
        "bandwidth": "400W CPU Rail",
        "pins": "16 Pins",
        "summary": "Dual 8-pin +12V CPU VRM feed.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "vrm_top",
        "designator": "VRM_TOP",
        "name": "Top 6-Phase VRM Array",
        "category": "power",
        "kind": "vrm_bank",
        "x": 268,
        "y": 88,
        "w": 170,
        "h": 62,
        "rotation": 0.0,
        "voltage": "12V → 1.15V",
        "bandwidth": "6× 75A DrMOS",
        "pins": "6 Phases",
        "summary": "Upper VRM stages feeding CPU VCCGT and VCore.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "MORTAR VRM",
        "meta": {
          "orientation": "horizontal",
          "phases": 6
        }
      },
      {
        "id": "vrm_left",
        "designator": "VRM_LEFT",
        "name": "Left 8-Phase VCore VRM Array",
        "category": "power",
        "kind": "vrm_bank",
        "x": 132,
        "y": 168,
        "w": 66,
        "h": 210,
        "rotation": 0.0,
        "voltage": "12V → 1.15V",
        "bandwidth": "8× 75A DrMOS",
        "pins": "8 Phases",
        "summary": "Left VRM bank delivering primary VCore power.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "VRM BLOCK",
        "meta": {
          "orientation": "vertical",
          "phases": 8
        }
      },
      {
        "id": "cpu_socket",
        "designator": "CPU1",
        "name": "LGA1700 / LGA1851 CPU Socket",
        "category": "compute",
        "kind": "cpu_socket",
        "x": 224,
        "y": 174,
        "w": 204,
        "h": 204,
        "rotation": 0.0,
        "voltage": "0.80–1.35V",
        "bandwidth": "PCIe 5.0 + Dual DDR5",
        "pins": "1700 / 1851 Pads",
        "summary": "Square-format LGA socket feeding 4× DIMM slots, primary PCIe 5.0 x16, M.2_1, and DMI.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_a1",
        "designator": "DIMMA1",
        "name": "DDR5 Channel A1",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 486,
        "y": 134,
        "w": 26,
        "h": 266,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "DDR5-7200",
        "pins": "288 Pins",
        "summary": "Channel A Slot 1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_a2",
        "designator": "DIMMA2",
        "name": "DDR5 Channel A2",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 522,
        "y": 134,
        "w": 26,
        "h": 266,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "DDR5-7600",
        "pins": "288 Pins",
        "summary": "Channel A Primary Slot.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_b1",
        "designator": "DIMMB1",
        "name": "DDR5 Channel B1",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 558,
        "y": 134,
        "w": 26,
        "h": 266,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "DDR5-7200",
        "pins": "288 Pins",
        "summary": "Channel B Slot 1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_b2",
        "designator": "DIMMB2",
        "name": "DDR5 Channel B2",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 594,
        "y": 134,
        "w": 26,
        "h": 266,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "DDR5-7600",
        "pins": "288 Pins",
        "summary": "Channel B Primary Slot.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "atx_24",
        "designator": "ATXPWR1",
        "name": "24-Pin ATX Main Power",
        "category": "power",
        "kind": "atx_24",
        "x": 714,
        "y": 178,
        "w": 44,
        "h": 170,
        "rotation": 0.0,
        "voltage": "+12V/+5V/+3.3V",
        "bandwidth": "Main Power",
        "pins": "24 Pins",
        "summary": "Main motherboard ATX power header.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "m2_1",
        "designator": "M2_1",
        "name": "M.2 NVMe Slot 1 (CPU PCIe 4.0/5.0 x4)",
        "category": "storage",
        "kind": "m2_slot",
        "x": 196,
        "y": 412,
        "w": 232,
        "h": 46,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe 5.0 x4",
        "pins": "M-Key 2280",
        "summary": "Primary CPU-attached NVMe bay.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "M.2 SHIELD",
        "meta": {}
      },
      {
        "id": "pcie_x16",
        "designator": "PCI_E1",
        "name": "Primary GPU Slot — PCIe 5.0 x16",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 148,
        "y": 492,
        "w": 326,
        "h": 36,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 5.0 x16",
        "pins": "164 Pins (Steel)",
        "summary": "Primary reinforced GPU expansion slot.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": true,
          "reinforced": true
        }
      },
      {
        "id": "pcie_x4",
        "designator": "PCI_E2",
        "name": "Secondary PCIe 4.0 x4 Slot",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 148,
        "y": 636,
        "w": 326,
        "h": 34,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 4.0 x4",
        "pins": "x16 Mech / x4 Elec",
        "summary": "Bottom Micro-ATX expansion slot routed from B760 PCH.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": true,
          "reinforced": false
        }
      },
      {
        "id": "m2_2",
        "designator": "M2_2",
        "name": "M.2 NVMe Slot 2 (PCH PCIe 4.0 x4)",
        "category": "storage",
        "kind": "m2_slot",
        "x": 196,
        "y": 562,
        "w": 232,
        "h": 44,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe 4.0 x4",
        "pins": "M-Key 2280",
        "summary": "Chipset-routed secondary NVMe bay.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "pch",
        "designator": "U_PCH",
        "name": "B760 Chipset (PCH)",
        "category": "compute",
        "kind": "pch_chip",
        "x": 518,
        "y": 496,
        "w": 118,
        "h": 118,
        "rotation": 0.0,
        "voltage": "1.05V / 3.3V",
        "bandwidth": "DMI 4.0 x4 Uplink",
        "pins": "FCBGA",
        "summary": "Micro-ATX southbridge managing SATA, M.2_2, USB, and LAN.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "B760 PCH",
        "meta": {}
      },
      {
        "id": "sata_ports",
        "designator": "SATA1-4",
        "name": "4× SATA 6Gb/s Ports",
        "category": "storage",
        "kind": "sata_port",
        "x": 694,
        "y": 514,
        "w": 58,
        "h": 116,
        "rotation": 0.0,
        "voltage": "5V / 12V",
        "bandwidth": "4× 6.0 Gbps",
        "pins": "4× 7-Pin",
        "summary": "SATA storage ports.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "audio_codec",
        "designator": "U_AUD",
        "name": "Isolated HD Audio Codec",
        "category": "io",
        "kind": "ic_qfp",
        "x": 44,
        "y": 516,
        "w": 54,
        "h": 54,
        "rotation": 0.0,
        "voltage": "5V / 3.3V",
        "bandwidth": "7.1 HD Audio",
        "pins": "48-Pin QFN",
        "summary": "Isolated analog audio DAC.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cmos_bat",
        "designator": "BAT1",
        "name": "CR2032 CMOS Battery",
        "category": "control",
        "kind": "cmos_battery",
        "x": 436,
        "y": 560,
        "w": 52,
        "h": 52,
        "rotation": 0.0,
        "voltage": "3.0V",
        "bandwidth": "RTC Backup",
        "pins": "2-Pin",
        "summary": "CMOS NVRAM battery.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "bios_ic",
        "designator": "U_BIOS",
        "name": "256Mb SPI UEFI Flash",
        "category": "control",
        "kind": "ic_qfp",
        "x": 530,
        "y": 646,
        "w": 46,
        "h": 40,
        "rotation": 0.0,
        "voltage": "1.8V",
        "bandwidth": "Quad-SPI",
        "pins": "8-Pin SOIC",
        "summary": "UEFI BIOS flash memory.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "matx_pwr_vrm",
        "name": "EPS +12V → VRM Banks → CPU VCore",
        "busType": "power",
        "from": "eps_8",
        "to": "cpu_socket",
        "signalLabel": "VCORE_14PH",
        "voltage": "12V → 1.15V",
        "bandwidth": "250W",
        "impedance": "2oz Copper",
        "layer": "power",
        "width": 3.5,
        "paths": [
          "M 185.0,76.0 L 183.9,104.5 L 193.5,114.3 L 268.0,113.0",
          "M 180.0,76.0 L 180.0,108.0 L 190.0,118.0 L 268.0,118.0",
          "M 175.0,76.0 L 176.1,111.5 L 186.5,121.7 L 268.0,123.0",
          "M 362.0,150.0 L 362.0,174.0",
          "M 355.0,150.0 L 355.0,174.0",
          "M 348.0,150.0 L 348.0,174.0",
          "M 341.0,150.0 L 341.0,174.0",
          "M 334.0,150.0 L 334.0,174.0",
          "M 198.0,260.0 L 224.0,260.0",
          "M 198.0,267.0 L 224.0,267.0",
          "M 198.0,274.0 L 224.0,274.0",
          "M 198.0,281.0 L 224.0,281.0",
          "M 198.0,288.0 L 224.0,288.0"
        ],
        "vias": [
          [
            348,
            162
          ],
          [
            210,
            274
          ]
        ],
        "description": "Delivers +12V from dual EPS connectors through 14 VRM phases into CPU socket."
      },
      {
        "id": "matx_ddr_a",
        "name": "CPU ↔ DDR5 Channel A/B (Length-Matched)",
        "busType": "memory",
        "from": "cpu_socket",
        "to": "dimm_b2",
        "signalLabel": "DDR5_DUAL_CH",
        "voltage": "1.1V",
        "bandwidth": "100+ GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 428.0,210.0 L 446.5,210.0 L 450.0,211.8 L 450.7,212.7 L 453.3,212.7 L 453.9,211.8 L 456.6,208.2 L 457.2,207.3 L 459.9,207.3 L 460.5,208.2 L 463.2,211.8 L 463.8,212.7 L 466.4,212.7 L 467.1,211.8 L 469.7,208.2 L 470.4,207.3 L 473.0,207.3 L 473.7,208.2 L 476.3,211.8 L 477.0,212.7 L 479.6,212.7 L 480.3,211.8 L 482.9,208.2 L 483.6,207.3 L 486.2,207.3 L 486.8,208.2 L 489.5,211.8 L 490.1,212.7 L 492.8,212.7 L 493.4,211.8 L 496.1,208.2 L 496.7,207.3 L 499.3,207.3 L 500.0,208.2 L 503.5,210.0 L 522.0,210.0",
          "M 428.0,250.0 L 446.5,250.0 L 450.0,251.8 L 450.7,252.7 L 453.3,252.7 L 453.9,251.8 L 456.6,248.2 L 457.2,247.3 L 459.9,247.3 L 460.5,248.2 L 463.2,251.8 L 463.8,252.7 L 466.4,252.7 L 467.1,251.8 L 469.7,248.2 L 470.4,247.3 L 473.0,247.3 L 473.7,248.2 L 476.3,251.8 L 477.0,252.7 L 479.6,252.7 L 480.3,251.8 L 482.9,248.2 L 483.6,247.3 L 486.2,247.3 L 486.8,248.2 L 489.5,251.8 L 490.1,252.7 L 492.8,252.7 L 493.4,251.8 L 496.1,248.2 L 496.7,247.3 L 499.3,247.3 L 500.0,248.2 L 503.5,250.0 L 522.0,250.0",
          "M 428.0,290.0 L 462.0,290.0 L 466.3,291.7 L 467.4,292.8 L 471.0,292.8 L 472.0,291.7 L 475.6,288.3 L 476.7,287.2 L 480.3,287.2 L 481.3,288.3 L 484.9,291.7 L 486.0,292.8 L 489.6,292.8 L 490.6,291.7 L 494.2,288.3 L 495.3,287.2 L 498.9,287.2 L 499.9,288.3 L 503.5,291.7 L 504.6,292.8 L 508.1,292.8 L 509.2,291.7 L 512.8,288.3 L 513.9,287.2 L 517.4,287.2 L 518.5,288.3 L 522.1,291.7 L 523.1,292.8 L 526.7,292.8 L 527.8,291.7 L 531.4,288.3 L 532.4,287.2 L 536.0,287.2 L 537.1,288.3 L 540.7,291.7 L 541.7,292.8 L 545.3,292.8 L 546.4,291.7 L 550.0,288.3 L 551.0,287.2 L 554.6,287.2 L 555.7,288.3 L 560.0,290.0 L 594.0,290.0",
          "M 428.0,330.0 L 462.0,330.0 L 466.3,331.7 L 467.4,332.8 L 471.0,332.8 L 472.0,331.7 L 475.6,328.3 L 476.7,327.2 L 480.3,327.2 L 481.3,328.3 L 484.9,331.7 L 486.0,332.8 L 489.6,332.8 L 490.6,331.7 L 494.2,328.3 L 495.3,327.2 L 498.9,327.2 L 499.9,328.3 L 503.5,331.7 L 504.6,332.8 L 508.1,332.8 L 509.2,331.7 L 512.8,328.3 L 513.9,327.2 L 517.4,327.2 L 518.5,328.3 L 522.1,331.7 L 523.1,332.8 L 526.7,332.8 L 527.8,331.7 L 531.4,328.3 L 532.4,327.2 L 536.0,327.2 L 537.1,328.3 L 540.7,331.7 L 541.7,332.8 L 545.3,332.8 L 546.4,331.7 L 550.0,328.3 L 551.0,327.2 L 554.6,327.2 L 555.7,328.3 L 560.0,330.0 L 594.0,330.0"
        ],
        "vias": [
          [
            450,
            210
          ],
          [
            450,
            330
          ]
        ],
        "description": "Dual-channel serpentine DDR5 routing to 4 DIMM slots."
      },
      {
        "id": "matx_cpu_m2_gpu",
        "name": "CPU → M.2_1 & Primary PCIe 5.0 x16",
        "busType": "pcie",
        "from": "cpu_socket",
        "to": "pcie_x16",
        "signalLabel": "PCIE5_X16_NVME",
        "voltage": "0.8V Diff",
        "bandwidth": "128 GB/s + 14.5 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 316.0,378.0 L 316.0,412.0",
          "M 312.0,378.0 L 312.0,412.0",
          "M 308.0,378.0 L 308.0,412.0",
          "M 304.0,378.0 L 304.0,412.0",
          "M 265.5,378.0 L 263.0,462.7 L 252.7,472.7 L 194.5,472.7 L 187.8,480.4 L 189.5,492.0",
          "M 261.7,378.0 L 260.2,460.0 L 250.0,470.0 L 192.8,470.0 L 184.7,478.8 L 185.7,492.0",
          "M 257.9,378.0 L 257.4,457.3 L 247.3,467.3 L 191.2,467.3 L 181.6,477.2 L 181.9,492.0",
          "M 254.1,378.0 L 254.6,454.7 L 244.7,464.7 L 188.7,464.7 L 178.5,474.7 L 178.1,492.0",
          "M 250.3,378.0 L 251.8,452.0 L 242.0,462.0 L 186.0,462.0 L 175.4,472.0 L 174.3,492.0",
          "M 246.5,378.0 L 248.9,449.3 L 239.3,459.3 L 183.3,459.3 L 172.4,469.2 L 170.5,492.0"
        ],
        "vias": [
          [
            180,
            466
          ]
        ],
        "description": "Direct CPU PCIe 5.0 lanes serving GPU and primary NVMe."
      },
      {
        "id": "matx_cpu_pch",
        "name": "CPU ↔ B760 PCH (DMI 4.0 x4)",
        "busType": "data",
        "from": "cpu_socket",
        "to": "pch",
        "signalLabel": "DMI4_X4",
        "voltage": "0.8V Diff",
        "bandwidth": "8.0 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 410.0,378.0 L 408.5,451.8 L 418.2,461.8 L 542.2,461.8 L 552.8,471.7 L 554.0,496.0",
          "M 406.0,378.0 L 405.5,454.6 L 415.4,464.6 L 539.4,464.6 L 549.6,474.6 L 550.0,496.0",
          "M 402.0,378.0 L 402.5,457.4 L 412.6,467.4 L 536.6,467.4 L 546.4,477.4 L 546.0,496.0",
          "M 398.0,378.0 L 399.6,460.2 L 409.8,470.2 L 533.8,470.2 L 543.1,480.2 L 542.0,496.0"
        ],
        "vias": [
          [
            548,
            466
          ]
        ],
        "description": "DMI 4.0 link connecting CPU to B760 chipset."
      },
      {
        "id": "matx_pch_down",
        "name": "PCH → M.2_2, PCIe x4, SATA, BIOS & Audio",
        "busType": "storage",
        "from": "pch",
        "to": "sata_ports",
        "signalLabel": "PCH_HSIO_BUS",
        "voltage": "3.3V / 0.8V",
        "bandwidth": "PCIe 4.0 + SATA 6G + HDA",
        "impedance": "85–100 Ω Diff",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 636.0,552.8 L 694.0,552.8",
          "M 636.0,557.6 L 694.0,557.6",
          "M 636.0,562.4 L 694.0,562.4",
          "M 636.0,567.2 L 694.0,567.2",
          "M 518.0,581.8 L 428.0,581.8",
          "M 518.0,578.0 L 428.0,578.0",
          "M 518.0,574.2 L 428.0,574.2",
          "M 518.0,609.6 L 506.3,609.0 L 498.5,616.3 L 498.5,644.7 L 488.7,655.0 L 474.0,655.6",
          "M 518.0,606.0 L 504.8,606.0 L 496.0,614.8 L 496.0,643.2 L 487.2,652.0 L 474.0,652.0",
          "M 518.0,602.4 L 503.3,603.0 L 493.5,613.3 L 493.5,641.7 L 485.7,649.0 L 474.0,648.4",
          "M 554.0,614.0 L 554.0,646.0",
          "M 518.0,540.0 L 98.0,540.0"
        ],
        "vias": [
          [
            496,
            606
          ],
          [
            554,
            630
          ]
        ],
        "description": "Chipset downstream buses to SATA, M.2_2, secondary PCIe, BIOS SPI, and Audio."
      },
      {
        "id": "matx_atx_rails",
        "name": "24-Pin ATX → System Power Distribution",
        "busType": "power",
        "from": "atx_24",
        "to": "pch",
        "signalLabel": "ATX_RAILS",
        "voltage": "+12V/+5V/+3.3V",
        "bandwidth": "System Rails",
        "impedance": "Power Traces",
        "layer": "power",
        "width": 2.8,
        "paths": [
          "M 714.0,240.0 L 684.0,240.0 L 674.0,250.0 L 674.0,504.0 L 664.0,514.0 L 636.0,514.0",
          "M 714.0,290.0 L 666.0,290.0 L 656.0,280.0 L 656.0,230.0 L 646.0,220.0 L 620.0,220.0"
        ],
        "vias": [
          [
            674,
            380
          ]
        ],
        "description": "Distributes 12V, 5V, and 3.3V across the Micro-ATX PCB."
      }
    ]
  },
  {
    "id": "b650i_itx",
    "platform": "pc",
    "boardType": "motherboard",
    "boardTypeLabel": "Motherboard",
    "name": "B650I-EDGE ITX",
    "subtitle": "Ultra-Dense 10-Layer Mini-ITX Motherboard",
    "essentialSummary": "170×170 mm compact Mini-ITX board utilizing 1-DIMM-per-channel routing for DDR5-8200+ signal integrity, a 10-phase 105A stacked VRM, and direct CPU PCIe 5.0 x16 + Gen5 NVMe lanes.",
    "tdpPower": "170W CPU / 300W EPS",
    "peakBandwidth": "128 GB/s PCIe 5 + 131 GB/s DDR5",
    "voltageRails": "+12V / +5V / +3.3V / 1.35V VCore",
    "formFactor": "Mini-ITX (170 × 170 mm)",
    "socket": "AM5 (1DPC Memory)",
    "layers": "10-Layer High-Density PCB",
    "chipset": "B650 Single-Chip",
    "width": 680,
    "height": 680,
    "pcbBounds": {
      "x": 10,
      "y": 10,
      "w": 660,
      "h": 660,
      "rx": 14
    },
    "audioMoat": "M 12,418 L 106,418 L 106,574 L 12,574",
    "compat": {
      "cpus": [
        "zen5_cpu_pkg"
      ],
      "gpus": [
        "rtx_5090_pcb",
        "rx_7900_xtx_pcb",
        "rtx_4070s_pcb"
      ],
      "rams": [
        "ddr5_udimm"
      ],
      "socketLabel": "AM5 LGA1718",
      "gpuSlotLabel": "PCIe 5.0 x16",
      "ramSlotLabel": "288-Pin DDR5 UDIMM (1DPC)"
    },
    "components": [
      {
        "id": "mh_1",
        "designator": "MH1",
        "name": "Standoff Top-Left",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 24,
        "y": 24,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Mini-ITX corner grounding standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_2",
        "designator": "MH2",
        "name": "Standoff Top-Right",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 636,
        "y": 24,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Mini-ITX top-right grounding standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_3",
        "designator": "MH3",
        "name": "Standoff Bottom-Left",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 24,
        "y": 636,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Mini-ITX bottom-left grounding standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_4",
        "designator": "MH4",
        "name": "Standoff Bottom-Right",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 636,
        "y": 636,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Mini-ITX bottom-right grounding standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rear_io",
        "designator": "J_IO1",
        "name": "Compact Rear I/O Cluster",
        "category": "io",
        "kind": "rear_io",
        "x": 28,
        "y": 60,
        "w": 68,
        "h": 300,
        "rotation": 0.0,
        "voltage": "5V / 3.3V",
        "bandwidth": "USB-C 20G + 2.5GbE + DP",
        "pins": "USB-C, 5× USB-A, HDMI, RJ45, Audio",
        "summary": "High-density Mini-ITX rear I/O tower.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "eps_8",
        "designator": "ATX_12V",
        "name": "8-Pin EPS +12V CPU Power",
        "category": "power",
        "kind": "eps_8",
        "x": 132,
        "y": 34,
        "w": 72,
        "h": 42,
        "rotation": 0.0,
        "voltage": "+12V DC (300W)",
        "bandwidth": "CPU Power Input",
        "pins": "8 Pins",
        "summary": "Single 8-pin EPS +12V input feeding the compact 10-phase VRM.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "vrm_top",
        "designator": "VRM_10PH",
        "name": "10-Phase Stacked VRM Array",
        "category": "power",
        "kind": "vrm_bank",
        "x": 218,
        "y": 64,
        "w": 224,
        "h": 64,
        "rotation": 0.0,
        "voltage": "+12V → 0.8–1.35V",
        "bandwidth": "105A Power Stages",
        "pins": "10× DrMOS + Chokes",
        "summary": "High-density 10-phase 105A VRM crammed above the CPU socket.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "ITX VRM BLOCK",
        "meta": {
          "orientation": "horizontal",
          "phases": 10
        }
      },
      {
        "id": "vrm_pwm",
        "designator": "PU1",
        "name": "Digital PWM Controller",
        "category": "power",
        "kind": "ic_qfp",
        "x": 132,
        "y": 92,
        "w": 40,
        "h": 40,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "SVI3 Telemetry",
        "pins": "48-Pin QFN",
        "summary": "Compact PWM regulator managing all 10 VRM phases.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cpu_socket",
        "designator": "CPU1",
        "name": "CPU Socket (AM5 / LGA)",
        "category": "compute",
        "kind": "cpu_socket",
        "x": 196,
        "y": 168,
        "w": 204,
        "h": 204,
        "rotation": 0.0,
        "voltage": "0.80–1.35V VCore",
        "bandwidth": "PCIe 5.0 + DDR5",
        "pins": "1718 Pads",
        "summary": "Central processor socket tightly surrounded by 10-layer high-density routing.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_a2",
        "designator": "DIMM_A1",
        "name": "DDR5 Channel A (1DPC)",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 464,
        "y": 130,
        "w": 28,
        "h": 276,
        "rotation": 0.0,
        "voltage": "1.1V VDD",
        "bandwidth": "DDR5-8200+ OC",
        "pins": "288 Pins",
        "summary": "1-DIMM-per-channel layout enables ultra-short trace stubs for extreme DDR5 frequencies.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_b2",
        "designator": "DIMM_B1",
        "name": "DDR5 Channel B (1DPC)",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 506,
        "y": 130,
        "w": 28,
        "h": 276,
        "rotation": 0.0,
        "voltage": "1.1V VDD",
        "bandwidth": "DDR5-8200+ OC",
        "pins": "288 Pins",
        "summary": "Channel B single-slot layout paired with DIMM_A1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "atx_24",
        "designator": "ATXPWR1",
        "name": "24-Pin ATX Power Header",
        "category": "power",
        "kind": "atx_24",
        "x": 596,
        "y": 160,
        "w": 46,
        "h": 170,
        "rotation": 0.0,
        "voltage": "+12V / +5V / +3.3V",
        "bandwidth": "System Main Power",
        "pins": "24 Pins",
        "summary": "Main board power input along the right edge.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "sata_ports",
        "designator": "SATA1-2",
        "name": "2× SATA 6Gb/s Ports",
        "category": "storage",
        "kind": "sata_port",
        "x": 592,
        "y": 356,
        "w": 52,
        "h": 86,
        "rotation": 0.0,
        "voltage": "5V / 12V",
        "bandwidth": "2× 6.0 Gbps",
        "pins": "2× 7-Pin",
        "summary": "Compact dual SATA ports driven by B650 chipset.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "m2_1",
        "designator": "M2_1",
        "name": "M.2 NVMe Stacked Bay (PCIe 5.0 x4)",
        "category": "storage",
        "kind": "m2_slot",
        "x": 196,
        "y": 404,
        "w": 228,
        "h": 46,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe 5.0 x4 (14.5 GB/s)",
        "pins": "M-Key 2280",
        "summary": "Elevated M.2 heatsink bay between CPU and primary PCIe x16 slot.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "M.2 ARMOR",
        "meta": {}
      },
      {
        "id": "pch",
        "designator": "U_PCH",
        "name": "B650 Compact Chipset (PCH)",
        "category": "compute",
        "kind": "pch_chip",
        "x": 464,
        "y": 446,
        "w": 108,
        "h": 108,
        "rotation": 0.0,
        "voltage": "1.05V / 3.3V",
        "bandwidth": "PCIe 4.0 x4 Uplink",
        "pins": "FCBGA",
        "summary": "Single-chip B650 southbridge managing USB, SATA, LAN, and Audio.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "PCH FIN",
        "meta": {}
      },
      {
        "id": "pcie_x16_1",
        "designator": "PCIEX16_1",
        "name": "Primary GPU Slot — PCIe 5.0 x16",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 122,
        "y": 578,
        "w": 326,
        "h": 36,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 5.0 x16 (128 GB/s)",
        "pins": "164 Pins",
        "summary": "Sole expansion slot on Mini-ITX, wired straight to CPU PCIe 5.0 lanes.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": true,
          "reinforced": true
        }
      },
      {
        "id": "audio_codec",
        "designator": "U_AUD",
        "name": "Audio Codec (Isolated Zone)",
        "category": "io",
        "kind": "ic_qfp",
        "x": 38,
        "y": 444,
        "w": 52,
        "h": 52,
        "rotation": 0.0,
        "voltage": "5V / 3.3V",
        "bandwidth": "120dB SNR",
        "pins": "48-Pin QFN",
        "summary": "Analog audio DAC isolated from high-speed digital circuits.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "lan_ctrl",
        "designator": "U_LAN",
        "name": "2.5GbE LAN Controller",
        "category": "io",
        "kind": "ic_qfp",
        "x": 114,
        "y": 400,
        "w": 44,
        "h": 44,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "2.5 Gbps",
        "pins": "48-Pin QFN",
        "summary": "2.5GbE network controller feeding the rear RJ45 port.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "bios_ic",
        "designator": "BIOS_SPI",
        "name": "256Mb SPI BIOS Flash",
        "category": "control",
        "kind": "ic_qfp",
        "x": 466,
        "y": 586,
        "w": 44,
        "h": 38,
        "rotation": 0.0,
        "voltage": "1.8V",
        "bandwidth": "Quad-SPI",
        "pins": "8-Pin WSON",
        "summary": "Stores UEFI firmware and BIOS Flashback recovery.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cmos_bat",
        "designator": "BAT1",
        "name": "CR2032 CMOS Battery",
        "category": "control",
        "kind": "cmos_battery",
        "x": 538,
        "y": 574,
        "w": 50,
        "h": 50,
        "rotation": 0.0,
        "voltage": "3.0V",
        "bandwidth": "RTC Backup",
        "pins": "2-Pin",
        "summary": "3V RTC backup coin cell.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "itx_eps_vrm",
        "name": "+12V EPS → 10-Phase VRM",
        "busType": "power",
        "from": "eps_8",
        "to": "vrm_top",
        "signalLabel": "+12V_EPS",
        "voltage": "+12V",
        "bandwidth": "300W",
        "impedance": "2oz Copper",
        "layer": "power",
        "width": 3.2,
        "paths": [
          "M 173.0,76.0 L 172.1,85.9 L 178.1,92.3 L 218.0,91.0",
          "M 168.0,76.0 L 168.0,88.0 L 176.0,96.0 L 218.0,96.0",
          "M 163.0,76.0 L 163.9,90.1 L 173.9,99.8 L 218.0,101.0"
        ],
        "vias": [
          [
            186,
            96
          ]
        ],
        "description": "Delivers +12V power into the compact VRM bank."
      },
      {
        "id": "itx_vrm_cpu",
        "name": "10-Phase VRM → CPU VCore",
        "busType": "power",
        "from": "vrm_top",
        "to": "cpu_socket",
        "signalLabel": "VCORE_180A",
        "voltage": "0.8–1.35V",
        "bandwidth": "180A",
        "impedance": "<0.5 mΩ",
        "layer": "power",
        "width": 4.0,
        "paths": [
          "M 320.5,128.0 L 320.5,168.0",
          "M 311.5,128.0 L 311.5,168.0",
          "M 302.5,128.0 L 302.5,168.0",
          "M 293.5,128.0 L 293.5,168.0",
          "M 284.5,128.0 L 284.5,168.0",
          "M 275.5,128.0 L 275.5,168.0"
        ],
        "vias": [
          [
            280,
            148
          ],
          [
            316,
            148
          ]
        ],
        "description": "High-current VCore copper bridge from chokes straight into CPU socket."
      },
      {
        "id": "itx_pwm_vrm",
        "name": "PWM Controller → VRM Gates",
        "busType": "control",
        "from": "vrm_pwm",
        "to": "vrm_top",
        "signalLabel": "PWM_10PH",
        "voltage": "3.3V",
        "bandwidth": "800 kHz",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 172.0,108.5 L 218.0,108.5",
          "M 172.0,112.0 L 218.0,112.0",
          "M 172.0,115.5 L 218.0,115.5"
        ],
        "vias": [
          [
            194,
            112
          ]
        ],
        "description": "Gate drive and phase current-sense links."
      },
      {
        "id": "itx_cpu_ddr_a",
        "name": "CPU ↔ DDR5 Channel A (1DPC Short Trace)",
        "busType": "memory",
        "from": "cpu_socket",
        "to": "dimm_a2",
        "signalLabel": "DDR5_CH_A_1DPC",
        "voltage": "1.1V",
        "bandwidth": "65+ GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 400.0,200.0 L 412.1,200.0 L 415.3,201.6 L 415.9,202.4 L 418.3,202.4 L 418.9,201.6 L 421.2,198.4 L 421.8,197.6 L 424.2,197.6 L 424.8,198.4 L 427.2,201.6 L 427.8,202.4 L 430.2,202.4 L 430.8,201.6 L 433.2,198.4 L 433.8,197.6 L 436.2,197.6 L 436.8,198.4 L 439.2,201.6 L 439.8,202.4 L 442.2,202.4 L 442.8,201.6 L 445.1,198.4 L 445.7,197.6 L 448.1,197.6 L 448.7,198.4 L 451.9,200.0 L 464.0,200.0",
          "M 400.0,230.0 L 412.1,230.0 L 415.3,231.6 L 415.9,232.4 L 418.3,232.4 L 418.9,231.6 L 421.2,228.4 L 421.8,227.6 L 424.2,227.6 L 424.8,228.4 L 427.2,231.6 L 427.8,232.4 L 430.2,232.4 L 430.8,231.6 L 433.2,228.4 L 433.8,227.6 L 436.2,227.6 L 436.8,228.4 L 439.2,231.6 L 439.8,232.4 L 442.2,232.4 L 442.8,231.6 L 445.1,228.4 L 445.7,227.6 L 448.1,227.6 L 448.7,228.4 L 451.9,230.0 L 464.0,230.0"
        ],
        "vias": [
          [
            412,
            200
          ],
          [
            412,
            230
          ]
        ],
        "description": "Short, clean 1-DIMM-per-channel traces enabling 8200+ MT/s DDR5 speeds."
      },
      {
        "id": "itx_cpu_ddr_b",
        "name": "CPU ↔ DDR5 Channel B (1DPC)",
        "busType": "memory",
        "from": "cpu_socket",
        "to": "dimm_b2",
        "signalLabel": "DDR5_CH_B_1DPC",
        "voltage": "1.1V",
        "bandwidth": "65+ GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 400.0,274.0 L 421.0,274.0 L 424.8,275.8 L 425.5,276.7 L 428.5,276.7 L 429.3,275.8 L 432.2,272.2 L 433.0,271.3 L 435.9,271.3 L 436.7,272.2 L 439.6,275.8 L 440.4,276.7 L 443.4,276.7 L 444.1,275.8 L 447.1,272.2 L 447.8,271.3 L 450.8,271.3 L 451.5,272.2 L 454.5,275.8 L 455.2,276.7 L 458.2,276.7 L 458.9,275.8 L 461.9,272.2 L 462.6,271.3 L 465.6,271.3 L 466.4,272.2 L 469.3,275.8 L 470.1,276.7 L 473.0,276.7 L 473.8,275.8 L 476.7,272.2 L 477.5,271.3 L 480.5,271.3 L 481.2,272.2 L 485.0,274.0 L 506.0,274.0",
          "M 400.0,304.0 L 421.0,304.0 L 424.8,305.8 L 425.5,306.7 L 428.5,306.7 L 429.3,305.8 L 432.2,302.2 L 433.0,301.3 L 435.9,301.3 L 436.7,302.2 L 439.6,305.8 L 440.4,306.7 L 443.4,306.7 L 444.1,305.8 L 447.1,302.2 L 447.8,301.3 L 450.8,301.3 L 451.5,302.2 L 454.5,305.8 L 455.2,306.7 L 458.2,306.7 L 458.9,305.8 L 461.9,302.2 L 462.6,301.3 L 465.6,301.3 L 466.4,302.2 L 469.3,305.8 L 470.1,306.7 L 473.0,306.7 L 473.8,305.8 L 476.7,302.2 L 477.5,301.3 L 480.5,301.3 L 481.2,302.2 L 485.0,304.0 L 506.0,304.0"
        ],
        "vias": [
          [
            412,
            274
          ],
          [
            412,
            304
          ]
        ],
        "description": "Channel B traces routed directly to the second DIMM slot."
      },
      {
        "id": "itx_cpu_m2",
        "name": "CPU ↔ M.2_1 (PCIe 5.0 x4)",
        "busType": "storage",
        "from": "cpu_socket",
        "to": "m2_1",
        "signalLabel": "PCIE5_NVME_X4",
        "voltage": "0.8V",
        "bandwidth": "14.5 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 304.0,372.0 L 304.0,404.0",
          "M 300.0,372.0 L 300.0,404.0",
          "M 296.0,372.0 L 296.0,404.0",
          "M 292.0,372.0 L 292.0,404.0"
        ],
        "vias": [
          [
            292,
            388
          ],
          [
            304,
            388
          ]
        ],
        "description": "Direct Gen5 NVMe lanes."
      },
      {
        "id": "itx_cpu_gpu",
        "name": "CPU ↔ PCIEX16_1 (PCIe 5.0 x16)",
        "busType": "pcie",
        "from": "cpu_socket",
        "to": "pcie_x16_1",
        "signalLabel": "PCIE5_X16_GPU",
        "voltage": "0.8V",
        "bandwidth": "128 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 245.5,372.0 L 243.0,476.7 L 232.7,486.7 L 184.7,486.7 L 175.0,496.7 L 177.5,578.0",
          "M 241.7,372.0 L 240.2,474.0 L 230.0,484.0 L 182.0,484.0 L 172.2,494.0 L 173.7,578.0",
          "M 237.9,372.0 L 237.4,471.3 L 227.3,481.3 L 179.3,481.3 L 169.4,491.3 L 169.9,578.0",
          "M 234.1,372.0 L 234.6,468.7 L 224.7,478.7 L 176.7,478.7 L 166.6,488.7 L 166.1,578.0",
          "M 230.3,372.0 L 231.8,466.0 L 222.0,476.0 L 174.0,476.0 L 163.8,486.0 L 162.3,578.0",
          "M 226.5,372.0 L 229.0,463.3 L 219.3,473.3 L 171.3,473.3 L 161.0,483.3 L 158.5,578.0"
        ],
        "vias": [
          [
            168,
            520
          ]
        ],
        "description": "16 direct CPU PCIe 5.0 differential lanes bypassing M.2_1 into the GPU slot."
      },
      {
        "id": "itx_cpu_pch",
        "name": "CPU ↔ B650 Chipset Uplink",
        "busType": "data",
        "from": "cpu_socket",
        "to": "pch",
        "signalLabel": "PCIE4_X4_UPLINK",
        "voltage": "0.8V",
        "bandwidth": "8.0 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 389.7,372.0 L 388.7,384.0 L 396.0,392.0 L 478.0,392.0 L 488.3,402.0 L 489.7,446.0",
          "M 385.9,372.0 L 385.6,385.6 L 394.4,394.7 L 475.3,394.7 L 485.5,404.7 L 485.9,446.0",
          "M 382.1,372.0 L 382.4,387.3 L 392.7,397.3 L 472.7,397.3 L 482.5,407.3 L 482.1,446.0",
          "M 378.3,372.0 L 379.4,390.0 L 390.0,400.0 L 470.0,400.0 L 479.6,410.0 L 478.3,446.0"
        ],
        "vias": [
          [
            484,
            412
          ]
        ],
        "description": "High-speed uplink from CPU to B650 PCH."
      },
      {
        "id": "itx_atx_dist",
        "name": "24-Pin ATX → Board Power Distribution",
        "busType": "power",
        "from": "atx_24",
        "to": "pch",
        "signalLabel": "ATX_RAILS",
        "voltage": "+12V/+5V/+3.3V",
        "bandwidth": "System Rails",
        "impedance": "Power Traces",
        "layer": "power",
        "width": 2.8,
        "paths": [
          "M 596.0,240.0 L 570.0,240.0 L 560.0,250.0 L 560.0,470.0",
          "M 596.0,290.0 L 584.0,290.0 L 576.0,298.0 L 576.0,550.0 L 566.0,560.0 L 455.2,560.0 L 448.0,567.2 L 448.0,578.0"
        ],
        "vias": [
          [
            560,
            340
          ]
        ],
        "description": "Distributes 12V, 5V, and 3.3V across the compact 10-layer ITX PCB."
      },
      {
        "id": "itx_pch_sata",
        "name": "PCH → SATA 1–2",
        "busType": "storage",
        "from": "pch",
        "to": "sata_ports",
        "signalLabel": "SATA_6G",
        "voltage": "0.5V",
        "bandwidth": "2× 6 Gbps",
        "impedance": "100 Ω Diff",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 572.0,473.8 L 577.0,474.1 L 580.4,471.0 L 580.4,403.1 L 585.0,398.1 L 592.0,397.8",
          "M 572.0,478.2 L 579.0,477.9 L 583.6,472.9 L 583.6,405.0 L 587.0,401.9 L 592.0,402.2"
        ],
        "vias": [
          [
            582,
            430
          ]
        ],
        "description": "Differential SATA 6Gb/s storage pairs."
      },
      {
        "id": "itx_pch_bios",
        "name": "PCH ↔ BIOS SPI + CMOS",
        "busType": "control",
        "from": "pch",
        "to": "bios_ic",
        "signalLabel": "QSPI_RTC",
        "voltage": "1.8V / 3.0V",
        "bandwidth": "104 MHz / RTC",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 488.0,554.0 L 488.0,586.0",
          "M 560.0,554.0 L 560.0,574.0"
        ],
        "vias": [
          [
            488,
            570
          ]
        ],
        "description": "Connects UEFI flash and CR2032 RTC backup to the chipset."
      },
      {
        "id": "itx_pch_io",
        "name": "PCH → LAN / Audio / Rear I/O",
        "busType": "io",
        "from": "pch",
        "to": "rear_io",
        "signalLabel": "LAN_HDA_USB",
        "voltage": "3.3V / 1.8V",
        "bandwidth": "2.5GbE + Audio + USB",
        "impedance": "90–100 Ω Diff",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 464.0,514.0 L 146.0,514.0 L 136.0,504.0 L 136.0,444.0",
          "M 464.0,534.0 L 74.0,534.0 L 64.0,524.0 L 64.0,496.0",
          "M 114.0,422.0 L 103.2,422.0 L 96.0,414.8 L 96.0,320.0",
          "M 64.0,444.0 L 64.0,360.0"
        ],
        "vias": [
          [
            136,
            514
          ],
          [
            64,
            534
          ]
        ],
        "description": "Routes network, audio, and rear USB lines across the lower edge to the I/O tower."
      }
    ]
  },
  {
    "id": "b550_ddr4_atx",
    "platform": "pc",
    "boardType": "motherboard",
    "boardTypeLabel": "Motherboard",
    "name": "B550-PRO DDR4 ATX",
    "subtitle": "AM4 PCIe 4.0 + Dual-Channel DDR4 ATX Motherboard",
    "essentialSummary": "Mainstream AM4 ATX platform featuring Socket PGA 1331, 10+2 phase VRM, 4× DDR4-3600+ DIMM slots (1.2V VDD regulated on-board), PCIe 4.0 x16 GPU slot, and B550 Promontory PCH.",
    "tdpPower": "105W–142W CPU / 300W EPS",
    "peakBandwidth": "64 GB/s PCIe 4 + 57.6 GB/s DDR4",
    "voltageRails": "+12V / 1.2V DDR4 / 2.5V VPP / 1.25V VCore",
    "formFactor": "ATX (305 × 244 mm)",
    "socket": "AM4 (PGA 1331)",
    "layers": "6-Layer 2oz Copper PCB",
    "chipset": "AMD B550",
    "width": 840,
    "height": 980,
    "pcbBounds": {
      "x": 10,
      "y": 10,
      "w": 820,
      "h": 960,
      "rx": 14
    },
    "audioMoat": "M 12,638 L 126,638 L 126,890 L 12,890",
    "compat": {
      "cpus": [
        "r7_5800x3d_cpu"
      ],
      "gpus": [
        "rx_7900_xtx_pcb",
        "rtx_4070s_pcb",
        "rtx_5090_pcb"
      ],
      "rams": [
        "ddr4_udimm"
      ],
      "socketLabel": "AM4 PGA1331",
      "gpuSlotLabel": "PCIe 4.0 x16",
      "ramSlotLabel": "288-Pin DDR4 UDIMM"
    },
    "components": [
      {
        "id": "mh_1",
        "designator": "MH1",
        "name": "Standoff TL",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 24,
        "y": 24,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "ATX standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_2",
        "designator": "MH2",
        "name": "Standoff TR",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 794,
        "y": 24,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "ATX standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_3",
        "designator": "MH3",
        "name": "Standoff BL",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 24,
        "y": 936,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "ATX standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_4",
        "designator": "MH4",
        "name": "Standoff BR",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 794,
        "y": 936,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "ATX standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rear_io",
        "designator": "J_IO1",
        "name": "AM4 Rear I/O (USB 3.2, 2.5GbE, HDMI, Audio)",
        "category": "io",
        "kind": "rear_io",
        "x": 30,
        "y": 56,
        "w": 72,
        "h": 310,
        "rotation": 0.0,
        "voltage": "5V / 3.3V",
        "bandwidth": "USB 3.2 Gen2 + 2.5GbE",
        "pins": "USB-C, 6× USB-A, RJ45, Audio",
        "summary": "AM4 rear I/O cluster.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "eps_8",
        "designator": "CPU_PWR1",
        "name": "8-Pin +12V EPS Power",
        "category": "power",
        "kind": "eps_8",
        "x": 140,
        "y": 36,
        "w": 80,
        "h": 42,
        "rotation": 0.0,
        "voltage": "+12V DC (300W)",
        "bandwidth": "CPU Rail",
        "pins": "8 Pins",
        "summary": "8-pin +12V CPU VRM input.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "vrm_top",
        "designator": "VRM_TOP",
        "name": "10+2 Phase VCore VRM Bank",
        "category": "power",
        "kind": "vrm_bank",
        "x": 240,
        "y": 96,
        "w": 210,
        "h": 64,
        "rotation": 0.0,
        "voltage": "12V → 1.1–1.35V",
        "bandwidth": "10× 60A DrMOS",
        "pins": "10 Phases",
        "summary": "10-phase AM4 VCore VRM.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "B550 VRM",
        "meta": {
          "orientation": "horizontal",
          "phases": 10
        }
      },
      {
        "id": "cpu_socket",
        "designator": "CPU1",
        "name": "Socket AM4 (PGA 1331)",
        "category": "compute",
        "kind": "cpu_socket",
        "x": 246,
        "y": 194,
        "w": 204,
        "h": 204,
        "rotation": 0.0,
        "voltage": "1.05–1.35V",
        "bandwidth": "PCIe 4.0 + Dual DDR4",
        "pins": "1331 PGA Pins",
        "summary": "Classic AM4 PGA socket supporting Ryzen 5000 CPUs, DDR4 dual-channel memory, and 24× PCIe 4.0 lanes.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_a1",
        "designator": "DIMMA1",
        "name": "DDR4 Channel A1",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 542,
        "y": 146,
        "w": 26,
        "h": 282,
        "rotation": 0.0,
        "voltage": "1.2V VDD / 2.5V VPP",
        "bandwidth": "DDR4-3600+",
        "pins": "288 Pins",
        "summary": "DDR4 Channel A1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_a2",
        "designator": "DIMMA2",
        "name": "DDR4 Channel A2 (Primary)",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 580,
        "y": 146,
        "w": 26,
        "h": 282,
        "rotation": 0.0,
        "voltage": "1.2V VDD",
        "bandwidth": "DDR4-4400 OC",
        "pins": "288 Pins",
        "summary": "DDR4 Channel A2.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_b1",
        "designator": "DIMMB1",
        "name": "DDR4 Channel B1",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 618,
        "y": 146,
        "w": 26,
        "h": 282,
        "rotation": 0.0,
        "voltage": "1.2V VDD",
        "bandwidth": "DDR4-3600+",
        "pins": "288 Pins",
        "summary": "DDR4 Channel B1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_b2",
        "designator": "DIMMB2",
        "name": "DDR4 Channel B2 (Primary)",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 656,
        "y": 146,
        "w": 26,
        "h": 282,
        "rotation": 0.0,
        "voltage": "1.2V VDD",
        "bandwidth": "DDR4-4400 OC",
        "pins": "288 Pins",
        "summary": "DDR4 Channel B2.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "atx_24",
        "designator": "ATXPWR1",
        "name": "24-Pin ATX Main Power",
        "category": "power",
        "kind": "atx_24",
        "x": 764,
        "y": 210,
        "w": 46,
        "h": 174,
        "rotation": 0.0,
        "voltage": "+12V/+5V/+3.3V",
        "bandwidth": "Main Power",
        "pins": "24 Pins",
        "summary": "Supplies motherboard rails + 1.2V DDR4 VRM feed.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "m2_1",
        "designator": "M2_1",
        "name": "M.2 NVMe Slot 1 (CPU PCIe 4.0 x4)",
        "category": "storage",
        "kind": "m2_slot",
        "x": 214,
        "y": 434,
        "w": 236,
        "h": 46,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe 4.0 x4 (7.8 GB/s)",
        "pins": "M-Key 2280",
        "summary": "Direct CPU Gen4 NVMe slot.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "M.2 FROZR",
        "meta": {}
      },
      {
        "id": "pcie_x16_1",
        "designator": "PCI_E1",
        "name": "Primary GPU Slot — PCIe 4.0 x16",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 162,
        "y": 514,
        "w": 326,
        "h": 36,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 4.0 x16 (64 GB/s)",
        "pins": "164 Pins (Steel)",
        "summary": "Primary reinforced PCIe 4.0 x16 slot.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": true,
          "reinforced": true
        }
      },
      {
        "id": "pcie_x4",
        "designator": "PCI_E2",
        "name": "Secondary PCIe 3.0 x4 Slot",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 162,
        "y": 690,
        "w": 326,
        "h": 34,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 3.0 x4",
        "pins": "x16 Mech / x4 Elec",
        "summary": "Chipset PCIe 3.0 x4 slot.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": true,
          "reinforced": false
        }
      },
      {
        "id": "pch",
        "designator": "U_PCH",
        "name": "AMD B550 Promontory Chipset",
        "category": "compute",
        "kind": "pch_chip",
        "x": 548,
        "y": 560,
        "w": 122,
        "h": 122,
        "rotation": 0.0,
        "voltage": "1.05V / 3.3V",
        "bandwidth": "PCIe 3.0 x4 Uplink",
        "pins": "FCBGA",
        "summary": "B550 southbridge managing SATA 6Gb/s, USB 3.2, LAN, and secondary PCIe.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "B550 PCH",
        "meta": {}
      },
      {
        "id": "sata_ports",
        "designator": "SATA1-6",
        "name": "6× SATA 6Gb/s Ports",
        "category": "storage",
        "kind": "sata_port",
        "x": 740,
        "y": 580,
        "w": 62,
        "h": 140,
        "rotation": 0.0,
        "voltage": "5V / 12V",
        "bandwidth": "6× 6.0 Gbps",
        "pins": "6× 7-Pin",
        "summary": "SATA III ports.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "bios_ic",
        "designator": "U_BIOS",
        "name": "256Mb SPI BIOS Flash",
        "category": "control",
        "kind": "ic_qfp",
        "x": 522,
        "y": 730,
        "w": 46,
        "h": 40,
        "rotation": 0.0,
        "voltage": "1.8V",
        "bandwidth": "Quad-SPI",
        "pins": "8-Pin",
        "summary": "UEFI BIOS flash.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cmos_bat",
        "designator": "BAT1",
        "name": "CR2032 CMOS Battery",
        "category": "control",
        "kind": "cmos_battery",
        "x": 248,
        "y": 588,
        "w": 54,
        "h": 54,
        "rotation": 0.0,
        "voltage": "3.0V",
        "bandwidth": "RTC",
        "pins": "2-Pin",
        "summary": "CMOS battery.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "audio_codec",
        "designator": "U_AUD",
        "name": "HD Audio Codec (Isolated)",
        "category": "io",
        "kind": "ic_qfp",
        "x": 46,
        "y": 670,
        "w": 54,
        "h": 54,
        "rotation": 0.0,
        "voltage": "5V / 3.3V",
        "bandwidth": "HD Audio",
        "pins": "48-Pin QFN",
        "summary": "Isolated analog audio DAC.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "b550_vrm",
        "name": "8-Pin EPS → 10-Phase VRM → AM4 CPU VCore",
        "busType": "power",
        "from": "eps_8",
        "to": "cpu_socket",
        "signalLabel": "AM4_VCORE_140A",
        "voltage": "12V → 1.25V",
        "bandwidth": "142W PPT",
        "impedance": "2oz Copper",
        "layer": "power",
        "width": 3.5,
        "paths": [
          "M 185.0,78.0 L 183.9,114.5 L 193.5,124.2 L 240.0,123.0",
          "M 180.0,78.0 L 180.0,118.0 L 190.0,128.0 L 240.0,128.0",
          "M 175.0,78.0 L 176.2,121.5 L 186.5,131.8 L 240.0,133.0",
          "M 363.0,160.0 L 363.0,194.0",
          "M 355.5,160.0 L 355.5,194.0",
          "M 348.0,160.0 L 348.0,194.0",
          "M 340.5,160.0 L 340.5,194.0",
          "M 333.0,160.0 L 333.0,194.0"
        ],
        "vias": [
          [
            348,
            176
          ]
        ],
        "description": "Delivers VCore from 10 VRM phases to the AM4 PGA socket."
      },
      {
        "id": "b550_ddr4",
        "name": "AM4 CPU ↔ DDR4 Channel A & B (Serpentine)",
        "busType": "memory",
        "from": "cpu_socket",
        "to": "dimm_b2",
        "signalLabel": "DDR4_DUAL_CH_3600",
        "voltage": "1.2V VDD / 2.5V VPP",
        "bandwidth": "57.6 GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 450.0,230.0 L 476.1,230.0 L 480.4,231.8 L 481.4,232.7 L 484.9,232.7 L 485.9,231.8 L 489.5,228.2 L 490.5,227.3 L 494.0,227.3 L 495.0,228.2 L 498.6,231.8 L 499.6,232.7 L 503.1,232.7 L 504.1,231.8 L 507.7,228.2 L 508.7,227.3 L 512.2,227.3 L 513.2,228.2 L 516.8,231.8 L 517.8,232.7 L 521.3,232.7 L 522.3,231.8 L 525.9,228.2 L 526.9,227.3 L 530.4,227.3 L 531.4,228.2 L 535.0,231.8 L 536.0,232.7 L 539.5,232.7 L 540.5,231.8 L 544.1,228.2 L 545.1,227.3 L 548.6,227.3 L 549.6,228.2 L 553.9,230.0 L 580.0,230.0",
          "M 450.0,270.0 L 476.1,270.0 L 480.4,271.8 L 481.4,272.7 L 484.9,272.7 L 485.9,271.8 L 489.5,268.2 L 490.5,267.3 L 494.0,267.3 L 495.0,268.2 L 498.6,271.8 L 499.6,272.7 L 503.1,272.7 L 504.1,271.8 L 507.7,268.2 L 508.7,267.3 L 512.2,267.3 L 513.2,268.2 L 516.8,271.8 L 517.8,272.7 L 521.3,272.7 L 522.3,271.8 L 525.9,268.2 L 526.9,267.3 L 530.4,267.3 L 531.4,268.2 L 535.0,271.8 L 536.0,272.7 L 539.5,272.7 L 540.5,271.8 L 544.1,268.2 L 545.1,267.3 L 548.6,267.3 L 549.6,268.2 L 553.9,270.0 L 580.0,270.0",
          "M 450.0,314.0 L 492.8,314.0 L 497.3,315.5 L 499.1,317.0 L 503.1,317.0 L 504.9,315.5 L 508.8,312.5 L 510.7,311.0 L 514.6,311.0 L 516.4,312.5 L 520.4,315.5 L 522.2,317.0 L 526.1,317.0 L 528.0,315.5 L 531.9,312.5 L 533.7,311.0 L 537.7,311.0 L 539.5,312.5 L 543.4,315.5 L 545.3,317.0 L 549.2,317.0 L 551.0,315.5 L 555.0,312.5 L 556.8,311.0 L 560.7,311.0 L 562.6,312.5 L 566.5,315.5 L 568.3,317.0 L 572.3,317.0 L 574.1,315.5 L 578.0,312.5 L 579.9,311.0 L 583.8,311.0 L 585.6,312.5 L 589.6,315.5 L 591.4,317.0 L 595.3,317.0 L 597.2,315.5 L 601.1,312.5 L 602.9,311.0 L 606.9,311.0 L 608.7,312.5 L 613.2,314.0 L 656.0,314.0",
          "M 450.0,354.0 L 492.8,354.0 L 497.3,355.5 L 499.1,357.0 L 503.1,357.0 L 504.9,355.5 L 508.8,352.5 L 510.7,351.0 L 514.6,351.0 L 516.4,352.5 L 520.4,355.5 L 522.2,357.0 L 526.1,357.0 L 528.0,355.5 L 531.9,352.5 L 533.7,351.0 L 537.7,351.0 L 539.5,352.5 L 543.4,355.5 L 545.3,357.0 L 549.2,357.0 L 551.0,355.5 L 555.0,352.5 L 556.8,351.0 L 560.7,351.0 L 562.6,352.5 L 566.5,355.5 L 568.3,357.0 L 572.3,357.0 L 574.1,355.5 L 578.0,352.5 L 579.9,351.0 L 583.8,351.0 L 585.6,352.5 L 589.6,355.5 L 591.4,357.0 L 595.3,357.0 L 597.2,355.5 L 601.1,352.5 L 602.9,351.0 L 606.9,351.0 L 608.7,352.5 L 613.2,354.0 L 656.0,354.0"
        ],
        "vias": [
          [
            474,
            230
          ],
          [
            474,
            354
          ]
        ],
        "description": "Dual-channel DDR4 fly-by and DQ serpentine traces."
      },
      {
        "id": "b550_pcie",
        "name": "AM4 CPU → M.2_1 & Primary PCIe 4.0 x16",
        "busType": "pcie",
        "from": "cpu_socket",
        "to": "pcie_x16_1",
        "signalLabel": "PCIE4_X16_NVME",
        "voltage": "0.8V Diff",
        "bandwidth": "64 GB/s + 7.8 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 338.0,398.0 L 338.0,434.0",
          "M 334.0,398.0 L 334.0,434.0",
          "M 330.0,398.0 L 330.0,434.0",
          "M 326.0,398.0 L 326.0,434.0",
          "M 281.5,398.0 L 279.0,484.7 L 268.7,494.7 L 204.5,494.7 L 197.8,502.4 L 199.5,514.0",
          "M 277.7,398.0 L 276.2,482.0 L 266.0,492.0 L 202.8,492.0 L 194.7,500.8 L 195.7,514.0",
          "M 273.9,398.0 L 273.4,479.3 L 263.3,489.3 L 201.2,489.3 L 191.6,499.2 L 191.9,514.0",
          "M 270.1,398.0 L 270.6,476.7 L 260.7,486.7 L 198.7,486.7 L 188.5,496.7 L 188.1,514.0",
          "M 266.3,398.0 L 267.8,474.0 L 258.0,484.0 L 196.0,484.0 L 185.4,494.0 L 184.3,514.0",
          "M 262.5,398.0 L 264.9,471.3 L 255.3,481.3 L 193.3,481.3 L 182.4,491.2 L 180.5,514.0"
        ],
        "vias": [
          [
            190,
            488
          ]
        ],
        "description": "Direct CPU PCIe 4.0 x16 GPU and x4 NVMe lanes."
      },
      {
        "id": "b550_pch",
        "name": "AM4 CPU ↔ B550 PCH → SATA, PCIe x4, BIOS & Audio",
        "busType": "data",
        "from": "cpu_socket",
        "to": "pch",
        "signalLabel": "B550_CHIPSET_BUS",
        "voltage": "0.8V / 3.3V",
        "bandwidth": "PCIe 3.0 + SATA 6G",
        "impedance": "85–100 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 432.0,398.0 L 430.4,481.8 L 440.2,491.8 L 582.2,491.8 L 592.5,501.8 L 594.0,560.0",
          "M 428.0,398.0 L 427.5,484.6 L 437.4,494.6 L 579.4,494.6 L 589.5,504.6 L 590.0,560.0",
          "M 424.0,398.0 L 424.5,487.4 L 434.6,497.4 L 576.6,497.4 L 586.5,507.4 L 586.0,560.0",
          "M 420.0,398.0 L 421.6,490.2 L 431.8,500.2 L 573.8,500.2 L 583.5,510.2 L 582.0,560.0",
          "M 670.0,628.8 L 740.0,628.8",
          "M 670.0,633.6 L 740.0,633.6",
          "M 670.0,638.4 L 740.0,638.4",
          "M 670.0,643.2 L 740.0,643.2",
          "M 548.0,620.0 L 518.0,620.0 L 508.0,630.0 L 508.0,698.0 L 500.0,706.0 L 488.0,706.0",
          "M 548.0,660.0 L 548.0,730.0",
          "M 548.0,646.0 L 110.0,646.0 L 100.0,656.0 L 100.0,696.0"
        ],
        "vias": [
          [
            588,
            496
          ],
          [
            508,
            670
          ]
        ],
        "description": "Bridges CPU to B550 PCH, SATA 1–6, BIOS, and isolated audio."
      }
    ]
  },
  {
    "id": "z97_ddr3_atx",
    "platform": "pc",
    "boardType": "motherboard",
    "boardTypeLabel": "Motherboard",
    "name": "Z97-EXTREME DDR3 ATX",
    "subtitle": "LGA 1150 PCIe 3.0 + 240-Pin DDR3 ATX Motherboard",
    "essentialSummary": "Classic LGA1150 ATX platform pairing an 8-phase VCCIN VRM with 4× 240-pin DDR3-1866+ DIMM slots (1.5V VDD), PCIe 3.0 x16 graphics, and Intel Z97 DMI 2.0 chipset.",
    "tdpPower": "88W–120W CPU / 250W EPS",
    "peakBandwidth": "32 GB/s PCIe 3 + 29.8 GB/s DDR3",
    "voltageRails": "+12V / 1.5V DDR3 / 1.8V VCCIN",
    "formFactor": "ATX (305 × 244 mm)",
    "socket": "LGA 1150",
    "layers": "6-Layer PCB",
    "chipset": "Intel Z97 Express",
    "width": 840,
    "height": 960,
    "pcbBounds": {
      "x": 10,
      "y": 10,
      "w": 820,
      "h": 940,
      "rx": 14
    },
    "audioMoat": "",
    "compat": {
      "cpus": [
        "i7_4790k_cpu"
      ],
      "gpus": [
        "rtx_4070s_pcb",
        "rx_7900_xtx_pcb"
      ],
      "rams": [
        "ddr3_udimm"
      ],
      "socketLabel": "LGA 1150",
      "gpuSlotLabel": "PCIe 3.0 x16",
      "ramSlotLabel": "240-Pin DDR3 UDIMM"
    },
    "components": [
      {
        "id": "mh_1",
        "designator": "MH1",
        "name": "Standoff TL",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 24,
        "y": 24,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "ATX standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_2",
        "designator": "MH2",
        "name": "Standoff TR",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 794,
        "y": 24,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "ATX standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_3",
        "designator": "MH3",
        "name": "Standoff BL",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 24,
        "y": 916,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "ATX standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_4",
        "designator": "MH4",
        "name": "Standoff BR",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 794,
        "y": 916,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "ATX standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rear_io",
        "designator": "J_IO1",
        "name": "Classic Rear I/O (USB 3.0, 1GbE, HDMI/DVI, Audio)",
        "category": "io",
        "kind": "rear_io",
        "x": 30,
        "y": 56,
        "w": 72,
        "h": 290,
        "rotation": 0.0,
        "voltage": "5V / 3.3V",
        "bandwidth": "USB 3.0 5 Gbps + 1GbE",
        "pins": "USB 3.0 ×6, RJ45, HDMI, Audio",
        "summary": "LGA1150 rear I/O cluster.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "eps_8",
        "designator": "EATX12V",
        "name": "8-Pin +12V EPS Power",
        "category": "power",
        "kind": "eps_8",
        "x": 140,
        "y": 36,
        "w": 80,
        "h": 42,
        "rotation": 0.0,
        "voltage": "+12V DC",
        "bandwidth": "250W CPU Rail",
        "pins": "8 Pins",
        "summary": "8-pin +12V VRM input.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "vrm_top",
        "designator": "VRM_8PH",
        "name": "8-Phase Digital VRM (VCCIN 1.8V Input)",
        "category": "power",
        "kind": "vrm_bank",
        "x": 240,
        "y": 96,
        "w": 198,
        "h": 62,
        "rotation": 0.0,
        "voltage": "12V → 1.8V VCCIN",
        "bandwidth": "8× 50A Chokes",
        "pins": "8 Phases",
        "summary": "Supplies 1.8V VCCIN to the Haswell FIVR on-die regulator.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "Z97 VRM",
        "meta": {
          "orientation": "horizontal",
          "phases": 8
        }
      },
      {
        "id": "cpu_socket",
        "designator": "CPU1",
        "name": "Socket LGA 1150 (Haswell)",
        "category": "compute",
        "kind": "cpu_socket",
        "x": 246,
        "y": 194,
        "w": 204,
        "h": 204,
        "rotation": 0.0,
        "voltage": "1.8V VCCIN",
        "bandwidth": "PCIe 3.0 x16 + Dual DDR3",
        "pins": "1150 LGA Pads",
        "summary": "LGA1150 socket feeding 16 PCIe 3.0 lanes, dual-channel DDR3-1866+, and DMI 2.0 to Z97 PCH.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_a1",
        "designator": "DIMM_A1",
        "name": "DDR3 Channel A1 (240-Pin)",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 542,
        "y": 146,
        "w": 26,
        "h": 278,
        "rotation": 0.0,
        "voltage": "1.5V VDD",
        "bandwidth": "DDR3-1866",
        "pins": "240 Pins",
        "summary": "240-pin DDR3 slot A1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_a2",
        "designator": "DIMM_A2",
        "name": "DDR3 Channel A2 (240-Pin)",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 580,
        "y": 146,
        "w": 26,
        "h": 278,
        "rotation": 0.0,
        "voltage": "1.5V VDD",
        "bandwidth": "DDR3-2400 OC",
        "pins": "240 Pins",
        "summary": "240-pin DDR3 slot A2.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_b1",
        "designator": "DIMM_B1",
        "name": "DDR3 Channel B1 (240-Pin)",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 618,
        "y": 146,
        "w": 26,
        "h": 278,
        "rotation": 0.0,
        "voltage": "1.5V VDD",
        "bandwidth": "DDR3-1866",
        "pins": "240 Pins",
        "summary": "240-pin DDR3 slot B1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_b2",
        "designator": "DIMM_B2",
        "name": "DDR3 Channel B2 (240-Pin)",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 656,
        "y": 146,
        "w": 26,
        "h": 278,
        "rotation": 0.0,
        "voltage": "1.5V VDD",
        "bandwidth": "DDR3-2400 OC",
        "pins": "240 Pins",
        "summary": "240-pin DDR3 slot B2.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "atx_24",
        "designator": "ATXPWR1",
        "name": "24-Pin ATX Main Power",
        "category": "power",
        "kind": "atx_24",
        "x": 764,
        "y": 210,
        "w": 46,
        "h": 174,
        "rotation": 0.0,
        "voltage": "+12V/+5V/+3.3V",
        "bandwidth": "Main Power",
        "pins": "24 Pins",
        "summary": "Supplies motherboard rails + 1.5V DDR3 VRM.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "pcie_x16_1",
        "designator": "PCIEX16_1",
        "name": "Primary GPU Slot — PCIe 3.0 x16",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 162,
        "y": 480,
        "w": 326,
        "h": 36,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 3.0 x16 (32 GB/s)",
        "pins": "164 Pins",
        "summary": "Primary PCIe 3.0 x16 graphics slot.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": true,
          "reinforced": true
        }
      },
      {
        "id": "m2_1",
        "designator": "M2_1",
        "name": "M.2 Slot (PCH PCIe 2.0 x2)",
        "category": "storage",
        "kind": "m2_slot",
        "x": 214,
        "y": 558,
        "w": 236,
        "h": 44,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe 2.0 x2 (10 Gbps)",
        "pins": "M-Key 2280",
        "summary": "Early M.2 storage bay fed by Z97 PCH.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "pcie_x4",
        "designator": "PCIEX16_2",
        "name": "Secondary PCIe 3.0 x8 / 2.0 x4 Slot",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 162,
        "y": 650,
        "w": 326,
        "h": 34,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 3.0 x8",
        "pins": "164 Pins",
        "summary": "Secondary GPU/expansion slot.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": true,
          "reinforced": false
        }
      },
      {
        "id": "pch",
        "designator": "U_Z97",
        "name": "Intel Z97 Express PCH",
        "category": "compute",
        "kind": "pch_chip",
        "x": 548,
        "y": 540,
        "w": 118,
        "h": 118,
        "rotation": 0.0,
        "voltage": "1.05V / 3.3V",
        "bandwidth": "DMI 2.0 (2 GB/s)",
        "pins": "FCBGA",
        "summary": "Z97 chipset managing 6× SATA 6Gb/s, USB 3.0, and Gigabit LAN.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "Z97 PCH",
        "meta": {}
      },
      {
        "id": "sata_ports",
        "designator": "SATA1-6",
        "name": "6× SATA 6Gb/s Ports",
        "category": "storage",
        "kind": "sata_port",
        "x": 740,
        "y": 560,
        "w": 62,
        "h": 140,
        "rotation": 0.0,
        "voltage": "5V / 12V",
        "bandwidth": "6× 6.0 Gbps",
        "pins": "6× 7-Pin",
        "summary": "SATA III ports.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "bios_ic",
        "designator": "U_BIOS",
        "name": "64Mb Dual SPI BIOS",
        "category": "control",
        "kind": "ic_qfp",
        "x": 522,
        "y": 706,
        "w": 46,
        "h": 40,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "SPI",
        "pins": "8-Pin DIP/SOIC",
        "summary": "Dual UEFI BIOS.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cmos_bat",
        "designator": "BAT1",
        "name": "CR2032 CMOS Battery",
        "category": "control",
        "kind": "cmos_battery",
        "x": 248,
        "y": 720,
        "w": 54,
        "h": 54,
        "rotation": 0.0,
        "voltage": "3.0V",
        "bandwidth": "RTC",
        "pins": "2-Pin",
        "summary": "CMOS battery.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "z97_vrm",
        "name": "8-Pin EPS → 8-Phase VRM → LGA1150 VCCIN",
        "busType": "power",
        "from": "eps_8",
        "to": "cpu_socket",
        "signalLabel": "VCCIN_1.8V_130A",
        "voltage": "12V → 1.8V",
        "bandwidth": "150W",
        "impedance": "2oz Copper",
        "layer": "power",
        "width": 3.4,
        "paths": [
          "M 185.0,78.0 L 183.9,112.5 L 193.5,122.2 L 240.0,121.0",
          "M 180.0,78.0 L 180.0,116.0 L 190.0,126.0 L 240.0,126.0",
          "M 175.0,78.0 L 176.2,119.5 L 186.5,129.8 L 240.0,131.0",
          "M 355.0,158.0 L 355.0,194.0",
          "M 347.5,158.0 L 347.5,194.0",
          "M 340.0,158.0 L 340.0,194.0",
          "M 332.5,158.0 L 332.5,194.0",
          "M 325.0,158.0 L 325.0,194.0"
        ],
        "vias": [
          [
            340,
            176
          ]
        ],
        "description": "Feeds 1.8V VCCIN to Haswell's integrated voltage regulator."
      },
      {
        "id": "z97_ddr3",
        "name": "LGA1150 CPU ↔ 240-Pin DDR3 Channel A & B",
        "busType": "memory",
        "from": "cpu_socket",
        "to": "dimm_b2",
        "signalLabel": "DDR3_1.5V_DUAL_CH",
        "voltage": "1.5V VDD / 0.75V VTT",
        "bandwidth": "29.8 GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 450.0,230.0 L 476.1,230.0 L 480.4,231.8 L 481.4,232.7 L 484.9,232.7 L 485.9,231.8 L 489.5,228.2 L 490.5,227.3 L 494.0,227.3 L 495.0,228.2 L 498.6,231.8 L 499.6,232.7 L 503.1,232.7 L 504.1,231.8 L 507.7,228.2 L 508.7,227.3 L 512.2,227.3 L 513.2,228.2 L 516.8,231.8 L 517.8,232.7 L 521.3,232.7 L 522.3,231.8 L 525.9,228.2 L 526.9,227.3 L 530.4,227.3 L 531.4,228.2 L 535.0,231.8 L 536.0,232.7 L 539.5,232.7 L 540.5,231.8 L 544.1,228.2 L 545.1,227.3 L 548.6,227.3 L 549.6,228.2 L 553.9,230.0 L 580.0,230.0",
          "M 450.0,270.0 L 476.1,270.0 L 480.4,271.8 L 481.4,272.7 L 484.9,272.7 L 485.9,271.8 L 489.5,268.2 L 490.5,267.3 L 494.0,267.3 L 495.0,268.2 L 498.6,271.8 L 499.6,272.7 L 503.1,272.7 L 504.1,271.8 L 507.7,268.2 L 508.7,267.3 L 512.2,267.3 L 513.2,268.2 L 516.8,271.8 L 517.8,272.7 L 521.3,272.7 L 522.3,271.8 L 525.9,268.2 L 526.9,267.3 L 530.4,267.3 L 531.4,268.2 L 535.0,271.8 L 536.0,272.7 L 539.5,272.7 L 540.5,271.8 L 544.1,268.2 L 545.1,267.3 L 548.6,267.3 L 549.6,268.2 L 553.9,270.0 L 580.0,270.0",
          "M 450.0,314.0 L 492.8,314.0 L 497.3,315.5 L 499.1,317.0 L 503.1,317.0 L 504.9,315.5 L 508.8,312.5 L 510.7,311.0 L 514.6,311.0 L 516.4,312.5 L 520.4,315.5 L 522.2,317.0 L 526.1,317.0 L 528.0,315.5 L 531.9,312.5 L 533.7,311.0 L 537.7,311.0 L 539.5,312.5 L 543.4,315.5 L 545.3,317.0 L 549.2,317.0 L 551.0,315.5 L 555.0,312.5 L 556.8,311.0 L 560.7,311.0 L 562.6,312.5 L 566.5,315.5 L 568.3,317.0 L 572.3,317.0 L 574.1,315.5 L 578.0,312.5 L 579.9,311.0 L 583.8,311.0 L 585.6,312.5 L 589.6,315.5 L 591.4,317.0 L 595.3,317.0 L 597.2,315.5 L 601.1,312.5 L 602.9,311.0 L 606.9,311.0 L 608.7,312.5 L 613.2,314.0 L 656.0,314.0",
          "M 450.0,354.0 L 492.8,354.0 L 497.3,355.5 L 499.1,357.0 L 503.1,357.0 L 504.9,355.5 L 508.8,352.5 L 510.7,351.0 L 514.6,351.0 L 516.4,352.5 L 520.4,355.5 L 522.2,357.0 L 526.1,357.0 L 528.0,355.5 L 531.9,352.5 L 533.7,351.0 L 537.7,351.0 L 539.5,352.5 L 543.4,355.5 L 545.3,357.0 L 549.2,357.0 L 551.0,355.5 L 555.0,352.5 L 556.8,351.0 L 560.7,351.0 L 562.6,352.5 L 566.5,355.5 L 568.3,357.0 L 572.3,357.0 L 574.1,355.5 L 578.0,352.5 L 579.9,351.0 L 583.8,351.0 L 585.6,352.5 L 589.6,355.5 L 591.4,357.0 L 595.3,357.0 L 597.2,355.5 L 601.1,352.5 L 602.9,351.0 L 606.9,351.0 L 608.7,352.5 L 613.2,354.0 L 656.0,354.0"
        ],
        "vias": [
          [
            474,
            230
          ],
          [
            474,
            354
          ]
        ],
        "description": "Dual-channel 1.5V DDR3 traces to four 240-pin slots."
      },
      {
        "id": "z97_pcie",
        "name": "CPU → Primary PCIe 3.0 x16 GPU Slot",
        "busType": "pcie",
        "from": "cpu_socket",
        "to": "pcie_x16_1",
        "signalLabel": "PCIE3_X16_GPU",
        "voltage": "0.8V Diff",
        "bandwidth": "32 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 310.5,398.0 L 310.5,480.0",
          "M 306.3,398.0 L 306.3,480.0",
          "M 302.1,398.0 L 302.1,480.0",
          "M 297.9,398.0 L 297.9,480.0",
          "M 293.7,398.0 L 293.7,480.0",
          "M 289.5,398.0 L 289.5,480.0"
        ],
        "vias": [
          [
            300,
            440
          ]
        ],
        "description": "16 direct PCIe 3.0 lanes from LGA1150 CPU to GPU slot."
      },
      {
        "id": "z97_pch",
        "name": "CPU ↔ Z97 PCH (DMI 2.0) → SATA, M.2 & BIOS",
        "busType": "data",
        "from": "cpu_socket",
        "to": "pch",
        "signalLabel": "DMI2_Z97_BUS",
        "voltage": "1.05V / 3.3V",
        "bandwidth": "2.0 GB/s + SATA 6G",
        "impedance": "85–100 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 432.0,398.0 L 430.5,451.8 L 440.2,461.8 L 582.2,461.8 L 592.5,471.8 L 594.0,540.0",
          "M 428.0,398.0 L 427.5,454.6 L 437.4,464.6 L 579.4,464.6 L 589.5,474.6 L 590.0,540.0",
          "M 424.0,398.0 L 424.5,457.4 L 434.6,467.4 L 576.6,467.4 L 586.5,477.4 L 586.0,540.0",
          "M 420.0,398.0 L 421.5,460.2 L 431.8,470.2 L 573.8,470.2 L 583.5,480.2 L 582.0,540.0",
          "M 666.0,602.8 L 740.0,602.8",
          "M 666.0,607.6 L 740.0,607.6",
          "M 666.0,612.4 L 740.0,612.4",
          "M 666.0,617.2 L 740.0,617.2",
          "M 548.0,580.0 L 450.0,580.0",
          "M 548.0,646.0 L 548.0,706.0"
        ],
        "vias": [
          [
            588,
            466
          ]
        ],
        "description": "DMI 2.0 chipset bus feeding SATA 6Gb/s, early M.2, and BIOS."
      }
    ]
  },
  {
    "id": "epyc_2p_eatx",
    "platform": "pc",
    "boardType": "motherboard",
    "boardTypeLabel": "Motherboard",
    "name": "EPYC-2P E-ATX",
    "subtitle": "Dual-Socket Compute & AI Server Motherboard",
    "essentialSummary": "Dual-socket enterprise server board linking CPU0 and CPU1 via 256 GB/s coherent xGMI/UPI fabric traces, 4× PCIe 5.0 x16 AI accelerator slots, AST2600 BMC, and dual 10GbE.",
    "tdpPower": "2× 350W CPU / 1200W Total",
    "peakBandwidth": "512 GB/s PCIe 5 + 600 GB/s ECC RAM",
    "voltageRails": "+12V Dual EPS / 1.1V ECC / 3.3V BMC",
    "formFactor": "E-ATX / SSI-EEB (305 × 330 mm)",
    "socket": "Dual Socket SP5 / LGA4677",
    "layers": "14-Layer Low-Loss Megtron-6 PCB",
    "chipset": "SoC Integrated + AST2600 BMC",
    "width": 1080,
    "height": 960,
    "pcbBounds": {
      "x": 10,
      "y": 10,
      "w": 1060,
      "h": 940,
      "rx": 14
    },
    "audioMoat": "",
    "compat": {
      "cpus": [
        "tr_7995wx_cpu"
      ],
      "gpus": [
        "h100_sxm_gpu",
        "rtx_5090_pcb",
        "rx_7900_xtx_pcb"
      ],
      "rams": [
        "ddr5_rdimm",
        "ddr4_rdimm"
      ],
      "socketLabel": "Server SP5 / sTR5",
      "gpuSlotLabel": "PCIe 5.0 x16 / SXM5",
      "ramSlotLabel": "288-Pin ECC RDIMM"
    },
    "components": [
      {
        "id": "mh_1",
        "designator": "MH1",
        "name": "Standoff TL",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 24,
        "y": 24,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Server chassis standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_2",
        "designator": "MH2",
        "name": "Standoff TR",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 1036,
        "y": 24,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Server chassis standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_3",
        "designator": "MH3",
        "name": "Standoff BL",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 24,
        "y": 916,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Server chassis standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mh_4",
        "designator": "MH4",
        "name": "Standoff BR",
        "category": "chassis",
        "kind": "mounting_hole",
        "x": 1036,
        "y": 916,
        "w": 20,
        "h": 20,
        "rotation": 0.0,
        "voltage": "GND",
        "bandwidth": "—",
        "pins": "—",
        "summary": "Server chassis standoff.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rear_io",
        "designator": "J_IO_SRV",
        "name": "Server Rear I/O (Dual 10GbE + IPMI + VGA)",
        "category": "io",
        "kind": "rear_io",
        "x": 28,
        "y": 58,
        "w": 66,
        "h": 250,
        "rotation": 0.0,
        "voltage": "5V / 3.3V",
        "bandwidth": "2× 10GbE + 1G IPMI + USB",
        "pins": "2× RJ45 10G, IPMI, VGA, 4× USB",
        "summary": "Enterprise server I/O cluster with dedicated IPMI out-of-band management port and dual 10GbE.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "eps_cpu0",
        "designator": "CPU0_PWR",
        "name": "Dual 8-Pin EPS +12V (CPU0)",
        "category": "power",
        "kind": "eps_8",
        "x": 220,
        "y": 30,
        "w": 128,
        "h": 40,
        "rotation": 0.0,
        "voltage": "+12V DC (600W)",
        "bandwidth": "CPU0 Power",
        "pins": "16 Pins",
        "summary": "Dedicated dual 8-pin +12V input feeding CPU0's 12-phase VRM.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "eps_cpu1",
        "designator": "CPU1_PWR",
        "name": "Dual 8-Pin EPS +12V (CPU1)",
        "category": "power",
        "kind": "eps_8",
        "x": 680,
        "y": 30,
        "w": 128,
        "h": 40,
        "rotation": 0.0,
        "voltage": "+12V DC (600W)",
        "bandwidth": "CPU1 Power",
        "pins": "16 Pins",
        "summary": "Dedicated dual 8-pin +12V input feeding CPU1's 12-phase VRM.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "atx_24",
        "designator": "ATXPWR1",
        "name": "24-Pin ATX + Aux Server Power",
        "category": "power",
        "kind": "atx_24",
        "x": 1004,
        "y": 180,
        "w": 44,
        "h": 176,
        "rotation": 0.0,
        "voltage": "+12V / +5V / +3.3V",
        "bandwidth": "Main & Aux Power",
        "pins": "24 Pins",
        "summary": "Primary system power connector for BMC, memory rails, and PCIe slot power.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "vrm_0",
        "designator": "VRM_CPU0",
        "name": "CPU0 12-Phase Server VRM",
        "category": "power",
        "kind": "vrm_bank",
        "x": 220,
        "y": 92,
        "w": 200,
        "h": 60,
        "rotation": 0.0,
        "voltage": "+12V → 0.85–1.25V",
        "bandwidth": "350W Continuous",
        "pins": "12× 90A Stages",
        "summary": "Enterprise 12-phase VRM bank powering Socket CPU0.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "VRM0 HEATSINK",
        "meta": {
          "orientation": "horizontal",
          "phases": 12
        }
      },
      {
        "id": "vrm_1",
        "designator": "VRM_CPU1",
        "name": "CPU1 12-Phase Server VRM",
        "category": "power",
        "kind": "vrm_bank",
        "x": 660,
        "y": 92,
        "w": 200,
        "h": 60,
        "rotation": 0.0,
        "voltage": "+12V → 0.85–1.25V",
        "bandwidth": "350W Continuous",
        "pins": "12× 90A Stages",
        "summary": "Enterprise 12-phase VRM bank powering Socket CPU1.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "VRM1 HEATSINK",
        "meta": {
          "orientation": "horizontal",
          "phases": 12
        }
      },
      {
        "id": "cpu_0",
        "designator": "CPU0",
        "name": "Socket 0 — Primary Compute Processor",
        "category": "compute",
        "kind": "cpu_socket",
        "x": 222,
        "y": 186,
        "w": 196,
        "h": 224,
        "rotation": 0.0,
        "voltage": "0.85–1.25V",
        "bandwidth": "64× PCIe 5.0 + 4× XGMI Links",
        "pins": "4677 / 6096 Pads",
        "summary": "Primary server processor hosting half the DDR5 RDIMM channels and coherent inter-socket Infinity Fabric links.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cpu_1",
        "designator": "CPU1",
        "name": "Socket 1 — Secondary Compute Processor",
        "category": "compute",
        "kind": "cpu_socket",
        "x": 662,
        "y": 186,
        "w": 196,
        "h": 224,
        "rotation": 0.0,
        "voltage": "0.85–1.25V",
        "bandwidth": "64× PCIe 5.0 + 4× XGMI Links",
        "pins": "4677 / 6096 Pads",
        "summary": "Secondary NUMA-node processor linked coherently to CPU0 across the board center.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_0a",
        "designator": "DIMM_0A1/2",
        "name": "CPU0 DDR5 ECC RDIMM Bank Left",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 142,
        "y": 176,
        "w": 50,
        "h": 244,
        "rotation": 0.0,
        "voltage": "1.1V ECC",
        "bandwidth": "150+ GB/s",
        "pins": "2× 288-Pin",
        "summary": "Dual DDR5 ECC Registered DIMM slots attached to CPU0 left channels.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_0b",
        "designator": "DIMM_0B1/2",
        "name": "CPU0 DDR5 ECC RDIMM Bank Right",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 442,
        "y": 176,
        "w": 50,
        "h": 244,
        "rotation": 0.0,
        "voltage": "1.1V ECC",
        "bandwidth": "150+ GB/s",
        "pins": "2× 288-Pin",
        "summary": "Dual DDR5 ECC Registered DIMM slots attached to CPU0 right channels.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_1a",
        "designator": "DIMM_1A1/2",
        "name": "CPU1 DDR5 ECC RDIMM Bank Left",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 588,
        "y": 176,
        "w": 50,
        "h": 244,
        "rotation": 0.0,
        "voltage": "1.1V ECC",
        "bandwidth": "150+ GB/s",
        "pins": "2× 288-Pin",
        "summary": "Dual DDR5 ECC Registered DIMM slots attached to CPU1 left channels.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dimm_1b",
        "designator": "DIMM_1B1/2",
        "name": "CPU1 DDR5 ECC RDIMM Bank Right",
        "category": "memory",
        "kind": "dimm_slot",
        "x": 884,
        "y": 176,
        "w": 50,
        "h": 244,
        "rotation": 0.0,
        "voltage": "1.1V ECC",
        "bandwidth": "150+ GB/s",
        "pins": "2× 288-Pin",
        "summary": "Dual DDR5 ECC Registered DIMM slots attached to CPU1 right channels.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "pcie_s1",
        "designator": "SLOT1_CPU0",
        "name": "PCIe 5.0 x16 AI / GPU Slot 1",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 120,
        "y": 508,
        "w": 360,
        "h": 36,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 5.0 x16 (128 GB/s)",
        "pins": "164 Pins",
        "summary": "Direct CPU0-attached PCIe 5.0 x16 compute accelerator slot.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": true,
          "reinforced": true
        }
      },
      {
        "id": "pcie_s2",
        "designator": "SLOT2_CPU0",
        "name": "PCIe 5.0 x16 AI / GPU Slot 2",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 120,
        "y": 588,
        "w": 360,
        "h": 36,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 5.0 x16 (128 GB/s)",
        "pins": "164 Pins",
        "summary": "Second CPU0-attached PCIe 5.0 x16 slot.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": true,
          "reinforced": true
        }
      },
      {
        "id": "pcie_s3",
        "designator": "SLOT3_CPU1",
        "name": "PCIe 5.0 x16 AI / GPU Slot 3",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 580,
        "y": 508,
        "w": 360,
        "h": 36,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 5.0 x16 (128 GB/s)",
        "pins": "164 Pins",
        "summary": "Direct CPU1-attached PCIe 5.0 x16 slot.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": true,
          "reinforced": true
        }
      },
      {
        "id": "pcie_s4",
        "designator": "SLOT4_CPU1",
        "name": "PCIe 5.0 x16 AI / GPU Slot 4",
        "category": "expansion",
        "kind": "pcie_slot",
        "x": 580,
        "y": 588,
        "w": 360,
        "h": 36,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 5.0 x16 (128 GB/s)",
        "pins": "164 Pins",
        "summary": "Fourth PCIe 5.0 x16 slot connected to CPU1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "x16": true,
          "reinforced": true
        }
      },
      {
        "id": "m2_1",
        "designator": "M2_BOOT1",
        "name": "M.2 NVMe Boot Mirror 1",
        "category": "storage",
        "kind": "m2_slot",
        "x": 180,
        "y": 700,
        "w": 236,
        "h": 44,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe 4.0 x4",
        "pins": "M-Key 2280",
        "summary": "OS boot NVMe slot wired to CPU0.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "m2_2",
        "designator": "M2_BOOT2",
        "name": "M.2 NVMe Boot Mirror 2",
        "category": "storage",
        "kind": "m2_slot",
        "x": 620,
        "y": 700,
        "w": 236,
        "h": 44,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe 4.0 x4",
        "pins": "M-Key 2280",
        "summary": "Redundant OS mirror NVMe slot wired to CPU1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "bmc_ic",
        "designator": "U_BMC",
        "name": "ASPEED AST2600 BMC + IPMI SoC",
        "category": "control",
        "kind": "pch_chip",
        "x": 494,
        "y": 704,
        "w": 96,
        "h": 96,
        "rotation": 0.0,
        "voltage": "3.3V / 1.2V",
        "bandwidth": "Dual-Core ARM + KVM/VGA",
        "pins": "FCBGA-496",
        "summary": "Baseboard Management Controller providing remote KVM-over-IP and telemetry.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "nic_10g",
        "designator": "U_10GBE",
        "name": "Intel X710 Dual 10GbE Controller",
        "category": "io",
        "kind": "ic_qfp",
        "x": 46,
        "y": 396,
        "w": 56,
        "h": 56,
        "rotation": 0.0,
        "voltage": "3.3V / 0.9V",
        "bandwidth": "2× 10 Gbps (PCIe x8)",
        "pins": "FCBGA",
        "summary": "Enterprise dual-port 10 Gigabit Ethernet controller.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "slimsas",
        "designator": "SLIMSAS1-2",
        "name": "2× SlimSAS 8i (16× NVMe / SATA Lanes)",
        "category": "storage",
        "kind": "sata_port",
        "x": 968,
        "y": 634,
        "w": 70,
        "h": 140,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe 4.0 x16 / 16× SATA",
        "pins": "2× 74-Pin SlimSAS",
        "summary": "High-density server storage connectors supporting hot-swap NVMe backplanes.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "bios_ic",
        "designator": "SPI_BMC_BIOS",
        "name": "Dual 512Mb Redundant BIOS + BMC Flash",
        "category": "control",
        "kind": "ic_qfp",
        "x": 518,
        "y": 838,
        "w": 48,
        "h": 42,
        "rotation": 0.0,
        "voltage": "1.8V",
        "bandwidth": "Quad-SPI",
        "pins": "16-Pin SOIC",
        "summary": "Dual-bank failover SPI flash holding server BIOS and OpenBMC firmware.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cmos_bat",
        "designator": "BAT1",
        "name": "CR2032 Server RTC Battery",
        "category": "control",
        "kind": "cmos_battery",
        "x": 412,
        "y": 832,
        "w": 54,
        "h": 54,
        "rotation": 0.0,
        "voltage": "3.0V",
        "bandwidth": "RTC",
        "pins": "2-Pin",
        "summary": "Maintains server BMC/system hardware clock.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "srv_fabric",
        "name": "CPU0 ↔ CPU1 Coherent Interconnect (xGMI / UPI Fabric)",
        "busType": "data",
        "from": "cpu_0",
        "to": "cpu_1",
        "signalLabel": "XGMI_COHERENT_FABRIC",
        "voltage": "0.8V Diff",
        "bandwidth": "256 GB/s Inter-Socket",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 423.9,425.3 L 444.9,440.2 L 463.1,446.0 L 616.9,446.0 L 635.1,440.2 L 656.1,425.3",
          "M 421.6,428.8 L 443.7,444.3 L 461.9,450.0 L 618.1,450.0 L 636.3,444.3 L 658.4,428.8",
          "M 419.2,432.3 L 442.4,448.3 L 460.6,454.0 L 619.4,454.0 L 637.6,448.3 L 660.8,432.3",
          "M 416.8,435.7 L 441.1,452.4 L 459.4,458.0 L 620.6,458.0 L 638.9,452.4 L 663.2,435.7",
          "M 414.4,439.2 L 439.9,456.4 L 458.1,462.0 L 621.9,462.0 L 640.1,456.4 L 665.6,439.2",
          "M 412.1,442.7 L 438.6,460.5 L 456.9,466.0 L 623.1,466.0 L 641.4,460.5 L 667.9,442.7",
          "M 415.0,163.2 L 439.9,147.8 L 458.4,142.5 L 621.6,142.5 L 640.1,147.8 L 665.0,163.2",
          "M 417.0,166.4 L 441.0,151.5 L 459.5,146.2 L 620.5,146.2 L 639.0,151.5 L 663.0,166.4",
          "M 419.0,169.6 L 442.1,155.1 L 460.5,149.8 L 619.5,149.8 L 637.9,155.1 L 661.0,169.6",
          "M 421.0,172.8 L 443.1,158.8 L 461.6,153.5 L 618.4,153.5 L 636.9,158.8 L 659.0,172.8"
        ],
        "vias": [
          [
            450,
            456
          ],
          [
            630,
            456
          ],
          [
            450,
            148
          ],
          [
            630,
            148
          ]
        ],
        "description": "High-speed coherent processor-to-processor interconnect bridging NUMA domains."
      },
      {
        "id": "srv_eps0",
        "name": "EPS0 → VRM0 → CPU0",
        "busType": "power",
        "from": "eps_cpu0",
        "to": "cpu_0",
        "signalLabel": "CPU0_VCORE_350W",
        "voltage": "12V → 1.0V",
        "bandwidth": "350W",
        "impedance": "2oz Copper",
        "layer": "power",
        "width": 3.8,
        "paths": [
          "M 290.0,70.0 L 290.0,92.0",
          "M 284.0,70.0 L 284.0,92.0",
          "M 278.0,70.0 L 278.0,92.0",
          "M 336.0,152.0 L 336.0,186.0",
          "M 328.0,152.0 L 328.0,186.0",
          "M 320.0,152.0 L 320.0,186.0",
          "M 312.0,152.0 L 312.0,186.0",
          "M 304.0,152.0 L 304.0,186.0"
        ],
        "vias": [
          [
            300,
            168
          ],
          [
            340,
            168
          ]
        ],
        "description": "Primary power path for Socket 0."
      },
      {
        "id": "srv_eps1",
        "name": "EPS1 → VRM1 → CPU1",
        "busType": "power",
        "from": "eps_cpu1",
        "to": "cpu_1",
        "signalLabel": "CPU1_VCORE_350W",
        "voltage": "12V → 1.0V",
        "bandwidth": "350W",
        "impedance": "2oz Copper",
        "layer": "power",
        "width": 3.8,
        "paths": [
          "M 750.0,70.0 L 750.0,92.0",
          "M 744.0,70.0 L 744.0,92.0",
          "M 738.0,70.0 L 738.0,92.0",
          "M 776.0,152.0 L 776.0,186.0",
          "M 768.0,152.0 L 768.0,186.0",
          "M 760.0,152.0 L 760.0,186.0",
          "M 752.0,152.0 L 752.0,186.0",
          "M 744.0,152.0 L 744.0,186.0"
        ],
        "vias": [
          [
            740,
            168
          ],
          [
            780,
            168
          ]
        ],
        "description": "Primary power path for Socket 1."
      },
      {
        "id": "srv_mem_0",
        "name": "CPU0 ↔ ECC RDIMM Banks",
        "busType": "memory",
        "from": "cpu_0",
        "to": "dimm_0a",
        "signalLabel": "CPU0_DDR5_ECC",
        "voltage": "1.1V",
        "bandwidth": "300+ GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 222.0,240.0 L 217.2,240.0 L 214.6,241.6 L 214.1,242.4 L 212.5,242.4 L 212.0,241.6 L 210.4,238.4 L 209.9,237.6 L 208.3,237.6 L 207.8,238.4 L 206.2,241.6 L 205.7,242.4 L 204.1,242.4 L 203.6,241.6 L 202.0,238.4 L 201.5,237.6 L 199.9,237.6 L 199.4,238.4 L 196.8,240.0 L 192.0,240.0",
          "M 222.0,320.0 L 217.2,320.0 L 214.6,321.6 L 214.1,322.4 L 212.5,322.4 L 212.0,321.6 L 210.4,318.4 L 209.9,317.6 L 208.3,317.6 L 207.8,318.4 L 206.2,321.6 L 205.7,322.4 L 204.1,322.4 L 203.6,321.6 L 202.0,318.4 L 201.5,317.6 L 199.9,317.6 L 199.4,318.4 L 196.8,320.0 L 192.0,320.0",
          "M 418.0,240.0 L 421.5,240.0 L 424.0,241.6 L 424.3,242.4 L 425.6,242.4 L 426.0,241.6 L 427.3,238.4 L 427.6,237.6 L 429.0,237.6 L 429.3,238.4 L 430.7,241.6 L 431.0,242.4 L 432.4,242.4 L 432.7,241.6 L 434.0,238.4 L 434.4,237.6 L 435.7,237.6 L 436.0,238.4 L 438.5,240.0 L 442.0,240.0",
          "M 418.0,320.0 L 421.5,320.0 L 424.0,321.6 L 424.3,322.4 L 425.6,322.4 L 426.0,321.6 L 427.3,318.4 L 427.6,317.6 L 429.0,317.6 L 429.3,318.4 L 430.7,321.6 L 431.0,322.4 L 432.4,322.4 L 432.7,321.6 L 434.0,318.4 L 434.4,317.6 L 435.7,317.6 L 436.0,318.4 L 438.5,320.0 L 442.0,320.0"
        ],
        "vias": [
          [
            208,
            240
          ],
          [
            430,
            240
          ]
        ],
        "description": "Matched-length DDR5 ECC Registered channels flanking CPU0."
      },
      {
        "id": "srv_mem_1",
        "name": "CPU1 ↔ ECC RDIMM Banks",
        "busType": "memory",
        "from": "cpu_1",
        "to": "dimm_1b",
        "signalLabel": "CPU1_DDR5_ECC",
        "voltage": "1.1V",
        "bandwidth": "300+ GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 662.0,240.0 L 658.5,240.0 L 656.0,241.6 L 655.7,242.4 L 654.4,242.4 L 654.0,241.6 L 652.7,238.4 L 652.4,237.6 L 651.0,237.6 L 650.7,238.4 L 649.3,241.6 L 649.0,242.4 L 647.6,242.4 L 647.3,241.6 L 646.0,238.4 L 645.6,237.6 L 644.3,237.6 L 644.0,238.4 L 641.5,240.0 L 638.0,240.0",
          "M 662.0,320.0 L 658.5,320.0 L 656.0,321.6 L 655.7,322.4 L 654.4,322.4 L 654.0,321.6 L 652.7,318.4 L 652.4,317.6 L 651.0,317.6 L 650.7,318.4 L 649.3,321.6 L 649.0,322.4 L 647.6,322.4 L 647.3,321.6 L 646.0,318.4 L 645.6,317.6 L 644.3,317.6 L 644.0,318.4 L 641.5,320.0 L 638.0,320.0",
          "M 858.0,240.0 L 862.0,240.0 L 864.4,241.6 L 864.8,242.4 L 866.3,242.4 L 866.6,241.6 L 868.1,238.4 L 868.5,237.6 L 869.9,237.6 L 870.3,238.4 L 871.7,241.6 L 872.1,242.4 L 873.5,242.4 L 873.9,241.6 L 875.4,238.4 L 875.7,237.6 L 877.2,237.6 L 877.6,238.4 L 880.0,240.0 L 884.0,240.0",
          "M 858.0,320.0 L 862.0,320.0 L 864.4,321.6 L 864.8,322.4 L 866.3,322.4 L 866.6,321.6 L 868.1,318.4 L 868.5,317.6 L 869.9,317.6 L 870.3,318.4 L 871.7,321.6 L 872.1,322.4 L 873.5,322.4 L 873.9,321.6 L 875.4,318.4 L 875.7,317.6 L 877.2,317.6 L 877.6,318.4 L 880.0,320.0 L 884.0,320.0"
        ],
        "vias": [
          [
            650,
            240
          ],
          [
            870,
            240
          ]
        ],
        "description": "Matched-length DDR5 ECC Registered channels flanking CPU1."
      },
      {
        "id": "srv_cpu0_pcie",
        "name": "CPU0 → PCIe 5.0 x16 Slots 1 & 2",
        "busType": "pcie",
        "from": "cpu_0",
        "to": "pcie_s1",
        "signalLabel": "CPU0_PCIE5_X32",
        "voltage": "0.8V",
        "bandwidth": "256 GB/s Total",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 268.4,410.0 L 268.4,508.0",
          "M 264.2,410.0 L 264.2,508.0",
          "M 260.0,410.0 L 260.0,508.0",
          "M 255.8,410.0 L 255.8,508.0",
          "M 251.6,410.0 L 251.6,508.0",
          "M 346.0,410.0 L 344.5,471.8 L 354.2,481.8 L 414.2,481.8 L 424.4,491.8 L 426.0,588.0",
          "M 342.0,410.0 L 341.5,474.6 L 351.4,484.6 L 411.4,484.6 L 421.5,494.6 L 422.0,588.0",
          "M 338.0,410.0 L 338.5,477.4 L 348.6,487.4 L 408.6,487.4 L 418.5,497.4 L 418.0,588.0",
          "M 334.0,410.0 L 335.5,480.2 L 345.8,490.2 L 405.8,490.2 L 415.6,500.2 L 414.0,588.0"
        ],
        "vias": [
          [
            260,
            468
          ],
          [
            420,
            550
          ]
        ],
        "description": "32 direct PCIe 5.0 lanes from CPU0 serving dual AI/GPU slots."
      },
      {
        "id": "srv_cpu1_pcie",
        "name": "CPU1 → PCIe 5.0 x16 Slots 3 & 4",
        "busType": "pcie",
        "from": "cpu_1",
        "to": "pcie_s3",
        "signalLabel": "CPU1_PCIE5_X32",
        "voltage": "0.8V",
        "bandwidth": "256 GB/s Total",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 728.4,410.0 L 728.4,508.0",
          "M 724.2,410.0 L 724.2,508.0",
          "M 720.0,410.0 L 720.0,508.0",
          "M 715.8,410.0 L 715.8,508.0",
          "M 711.6,410.0 L 711.6,508.0",
          "M 806.0,410.0 L 804.5,471.8 L 814.2,481.8 L 874.2,481.8 L 884.4,491.8 L 886.0,588.0",
          "M 802.0,410.0 L 801.5,474.6 L 811.4,484.6 L 871.4,484.6 L 881.5,494.6 L 882.0,588.0",
          "M 798.0,410.0 L 798.5,477.4 L 808.6,487.4 L 868.6,487.4 L 878.5,497.4 L 878.0,588.0",
          "M 794.0,410.0 L 795.5,480.2 L 805.8,490.2 L 865.8,490.2 L 875.6,500.2 L 874.0,588.0"
        ],
        "vias": [
          [
            720,
            468
          ],
          [
            880,
            550
          ]
        ],
        "description": "32 direct PCIe 5.0 lanes from CPU1 serving GPU slots 3 and 4."
      },
      {
        "id": "srv_cpu_m2_bmc",
        "name": "CPUs ↔ AST2600 BMC & Boot NVMe",
        "busType": "control",
        "from": "cpu_0",
        "to": "bmc_ic",
        "signalLabel": "BMC_ESPI_NVME",
        "voltage": "3.3V / 0.8V",
        "bandwidth": "PCIe 4.0 + IPMI",
        "impedance": "85 Ω / 50 Ω",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 303.8,410.0 L 303.8,700.0",
          "M 300.0,410.0 L 300.0,700.0",
          "M 296.2,410.0 L 296.2,700.0",
          "M 743.8,410.0 L 743.8,700.0",
          "M 740.0,410.0 L 740.0,700.0",
          "M 736.2,410.0 L 736.2,700.0",
          "M 494.0,744.0 L 479.6,744.0 L 470.0,734.4 L 470.0,504.0 L 480.0,494.0 L 532.0,494.0 L 542.0,504.0 L 542.0,704.0",
          "M 542.0,800.0 L 542.0,838.0"
        ],
        "vias": [
          [
            542,
            580
          ],
          [
            542,
            820
          ]
        ],
        "description": "Connects both processors to NVMe boot bays and AST2600 BMC."
      },
      {
        "id": "srv_10g_lan",
        "name": "CPU0 ↔ Dual 10GbE Controller → Rear I/O",
        "busType": "io",
        "from": "cpu_0",
        "to": "nic_10g",
        "signalLabel": "10GBE_PCIE_X8",
        "voltage": "0.9V / 1.8V",
        "bandwidth": "2× 10 Gbps",
        "impedance": "85–100 Ω Diff",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 222.0,399.6 L 114.5,398.6 L 105.0,408.5 L 105.6,424.0",
          "M 222.0,396.0 L 112.0,396.0 L 102.0,406.0 L 102.0,424.0",
          "M 222.0,392.4 L 109.5,393.4 L 99.1,403.4 L 98.4,424.0",
          "M 72.0,396.0 L 72.0,308.0",
          "M 76.0,396.0 L 76.0,308.0"
        ],
        "vias": [
          [
            130,
            396
          ]
        ],
        "description": "High-speed 10GbE PCIe uplink and MDI network pairs to rear RJ45 ports."
      },
      {
        "id": "srv_slimsas",
        "name": "CPU1 / ATX → SlimSAS Backplane & Power",
        "busType": "storage",
        "from": "cpu_1",
        "to": "slimsas",
        "signalLabel": "SLIMSAS_NVME_16X",
        "voltage": "0.8V / 12V",
        "bandwidth": "32 GB/s Storage",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 858.0,390.0 L 946.2,391.6 L 956.2,401.8 L 956.2,671.0 L 960.9,675.1 L 968.0,674.0",
          "M 858.0,394.0 L 943.4,394.5 L 953.4,404.6 L 953.4,672.7 L 959.2,678.4 L 968.0,678.0",
          "M 858.0,398.0 L 940.6,397.5 L 950.6,407.4 L 950.6,674.4 L 957.6,681.6 L 968.0,682.0",
          "M 858.0,402.0 L 937.8,400.4 L 947.8,410.2 L 947.8,676.1 L 955.9,684.9 L 968.0,686.0",
          "M 1004.0,270.0 L 968.0,270.0 L 958.0,280.0 L 958.0,634.0"
        ],
        "vias": [
          [
            952,
            520
          ]
        ],
        "description": "16× high-speed SlimSAS storage lanes driving hot-swap NVMe bays."
      }
    ]
  },
  {
    "id": "zenbook_mobile_pcb",
    "platform": "mobile",
    "boardType": "motherboard",
    "boardTypeLabel": "Motherboard",
    "name": "UltraBook Mobile Logic Board",
    "subtitle": "High-Density Laptop PCB (Soldered APU + LPDDR5X + dGPU)",
    "essentialSummary": "12-layer HDI laptop mainboard with soldered BGA APU, dual on-board LPDDR5X-7500 packages (120 GB/s), mobile dGPU over PCIe 4.0 x8, 100W USB-C PD charging, and Embedded Controller.",
    "tdpPower": "45W–110W Combined (100W USB-PD)",
    "peakBandwidth": "120 GB/s LPDDR5X + 40 Gbps TB4",
    "voltageRails": "20V PD / 15.4V Batt / 0.5V LPDDR5X",
    "formFactor": "Custom Mobile Logic Board (270 × 150 mm)",
    "socket": "Soldered BGA APU + dGPU",
    "layers": "12-Layer HDI Any-Layer Via PCB",
    "chipset": "SoC Integrated + EC",
    "width": 840,
    "height": 470,
    "pcbBounds": {
      "x": 10,
      "y": 10,
      "w": 820,
      "h": 450,
      "rx": 12
    },
    "audioMoat": "",
    "compat": {
      "cpus": [
        "m4_max_cpu"
      ],
      "gpus": [
        "mobile_mxm_gpu",
        "mobile_tbdr_gpu"
      ],
      "rams": [
        "ddr5_camm2_mobile",
        "ddr3l_sodimm"
      ],
      "socketLabel": "Mobile BGA SiP",
      "gpuSlotLabel": "Mobile MXM / dGPU",
      "ramSlotLabel": "LPCAMM2 / SO-DIMM"
    },
    "components": [
      {
        "id": "lap_usbc",
        "designator": "J_TB4_L",
        "name": "Dual Thunderbolt 4 / USB-C PD Ports",
        "category": "io",
        "kind": "rear_io",
        "x": 26,
        "y": 66,
        "w": 54,
        "h": 178,
        "rotation": 0.0,
        "voltage": "5V–20V USB-PD (100W)",
        "bandwidth": "2× 40 Gbps TB4 + DP 2.1",
        "pins": "2× 24-Pin Type-C",
        "summary": "Side USB-C ports handling both 100W USB-PD charging input and 40 Gbps Thunderbolt 4 display/data.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "lap_pd",
        "designator": "U_PD_CTRL",
        "name": "USB-PD 3.1 Controller & Retimer IC",
        "category": "power",
        "kind": "ic_qfp",
        "x": 104,
        "y": 118,
        "w": 48,
        "h": 48,
        "rotation": 0.0,
        "voltage": "5V–20V",
        "bandwidth": "USB-PD 3.1 + 40G Retimer",
        "pins": "QFN-64",
        "summary": "Negotiates 20V charging profile with AC adapter and re-drives Thunderbolt 4 signals.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "lap_chg",
        "designator": "PU_CHG",
        "name": "Buck-Boost Battery Charger & Power Path IC",
        "category": "power",
        "kind": "ic_qfp",
        "x": 104,
        "y": 206,
        "w": 50,
        "h": 44,
        "rotation": 0.0,
        "voltage": "20V → 15.4V / 11.5V",
        "bandwidth": "100W Power Path",
        "pins": "QFN-40",
        "summary": "Routes adapter power to both system DC rails and the 4-cell Li-Po battery pack.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "lap_vrm",
        "designator": "VRM_SO_PWR",
        "name": "7-Phase Low-Profile Laptop VRM",
        "category": "power",
        "kind": "vrm_bank",
        "x": 204,
        "y": 72,
        "w": 186,
        "h": 56,
        "rotation": 0.0,
        "voltage": "15V → 0.75–1.15V",
        "bandwidth": "7× 50A Ultra-Thin DrMOS",
        "pins": "7 Phases",
        "summary": "Low-profile alloy chokes and DrMOS stages sized to fit under a slim vapor chamber.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "VAPOR CHAMBER",
        "meta": {}
      },
      {
        "id": "lap_soc",
        "designator": "U_APU_BGA",
        "name": "Soldered Mobile APU / SoC (BGA-2100)",
        "category": "compute",
        "kind": "gpu_die",
        "x": 232,
        "y": 160,
        "w": 176,
        "h": 176,
        "rotation": 0.0,
        "voltage": "0.75–1.15V",
        "bandwidth": "PCIe 4.0 + LPDDR5X + RDNA3.5",
        "pins": "Soldered BGA",
        "summary": "Mobile processor soldered directly onto the motherboard without a socket to minimize Z-height.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "lap_lpddr_a",
        "designator": "U_LPDDR5_A",
        "name": "On-Board LPDDR5X Channel A (16GB)",
        "category": "memory",
        "kind": "dram_ic",
        "x": 448,
        "y": 128,
        "w": 72,
        "h": 108,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ / 1.05V",
        "bandwidth": "LPDDR5X-7500",
        "pins": "315-Ball FBGA",
        "summary": "Soldered quad-channel low-power LPDDR5X package positioned millimeters from the SoC.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "lap_lpddr_b",
        "designator": "U_LPDDR5_B",
        "name": "On-Board LPDDR5X Channel B (16GB)",
        "category": "memory",
        "kind": "dram_ic",
        "x": 448,
        "y": 250,
        "w": 72,
        "h": 108,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ / 1.05V",
        "bandwidth": "LPDDR5X-7500",
        "pins": "315-Ball FBGA",
        "summary": "Second soldered LPDDR5X package completing 128-bit memory bus.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "lap_dgpu",
        "designator": "U_DGPU",
        "name": "Mobile dGPU (BGA + 4× GDDR6)",
        "category": "compute",
        "kind": "pch_chip",
        "x": 600,
        "y": 146,
        "w": 144,
        "h": 144,
        "rotation": 0.0,
        "voltage": "0.80–1.05V",
        "bandwidth": "PCIe 4.0 x8 + 128-Bit GDDR6",
        "pins": "FCBGA",
        "summary": "Optional discrete mobile GPU linked via 8× PCIe 4.0 lanes over the logic board.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "GPU HEATPIPE",
        "meta": {}
      },
      {
        "id": "lap_m2_ssd",
        "designator": "M2_SSD1",
        "name": "M.2 2280 NVMe SSD Bay (PCIe 4.0 x4)",
        "category": "storage",
        "kind": "m2_slot",
        "x": 558,
        "y": 360,
        "w": 224,
        "h": 44,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe 4.0 x4 (7.4 GB/s)",
        "pins": "M-Key 2280",
        "summary": "Primary NVMe storage bay wired directly to the mobile SoC.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "lap_wifi",
        "designator": "M2_WIFI",
        "name": "M.2 2230 Wi-Fi 7 + Bluetooth Module",
        "category": "io",
        "kind": "m2_slot",
        "x": 104,
        "y": 344,
        "w": 132,
        "h": 42,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe x1 + USB + CNVio",
        "pins": "E-Key 2230",
        "summary": "Compact E-Key wireless card with dual IPEX antenna connectors.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "lap_ec",
        "designator": "U_EC_BIOS",
        "name": "Embedded Controller (EC) + SPI Flash",
        "category": "control",
        "kind": "ic_qfp",
        "x": 296,
        "y": 368,
        "w": 56,
        "h": 50,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "eSPI + Keyboard + Fan PWM",
        "pins": "128-Pin LQFP",
        "summary": "Always-on laptop Embedded Controller managing battery charging, keyboard matrix, lid sensor, and dual cooling fans.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "lap_bat",
        "designator": "J_BATT",
        "name": "Li-Po Battery Pack Header (15.4V)",
        "category": "power",
        "kind": "header_pins",
        "x": 386,
        "y": 404,
        "w": 128,
        "h": 38,
        "rotation": 0.0,
        "voltage": "11.5V–17.6V",
        "bandwidth": "SMBus + 8A/ch",
        "pins": "10-Pin High-Current",
        "summary": "Main battery connector supplying portable DC power and SMBus state-of-charge telemetry.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "lap_pd_chg",
        "name": "USB-C PD 20V → Charger → Battery & VRM",
        "busType": "power",
        "from": "lap_usbc",
        "to": "lap_vrm",
        "signalLabel": "USBPD_20V_VBAT",
        "voltage": "20V / 15.4V",
        "bandwidth": "100W",
        "impedance": "Heavy Copper",
        "layer": "power",
        "width": 3.0,
        "paths": [
          "M 80.0,140.0 L 104.0,140.0",
          "M 80.0,144.0 L 104.0,144.0",
          "M 128.0,166.0 L 128.0,206.0",
          "M 154.0,228.0 L 174.0,228.0 L 184.0,218.0 L 184.0,108.0 L 192.0,100.0 L 204.0,100.0",
          "M 128.0,250.0 L 128.0,412.0 L 138.0,422.0 L 386.0,422.0"
        ],
        "vias": [
          [
            184,
            160
          ],
          [
            128,
            320
          ]
        ],
        "description": "Routes 20V USB-PD power into the buck-boost charger, battery pack, and SoC VRM."
      },
      {
        "id": "lap_vrm_soc",
        "name": "7-Phase VRM → Mobile APU BGA",
        "busType": "power",
        "from": "lap_vrm",
        "to": "lap_soc",
        "signalLabel": "APU_VCORE",
        "voltage": "0.75–1.15V",
        "bandwidth": "110W Peak",
        "impedance": "<0.5 mΩ",
        "layer": "power",
        "width": 3.6,
        "paths": [
          "M 320.0,128.0 L 320.0,160.0",
          "M 313.0,128.0 L 313.0,160.0",
          "M 306.0,128.0 L 306.0,160.0",
          "M 299.0,128.0 L 299.0,160.0",
          "M 292.0,128.0 L 292.0,160.0"
        ],
        "vias": [
          [
            284,
            144
          ],
          [
            328,
            144
          ]
        ],
        "description": "Low-impedance VCore delivery straight to soldered APU."
      },
      {
        "id": "lap_lpddr",
        "name": "APU ↔ Soldered LPDDR5X-7500 (Short Match)",
        "busType": "memory",
        "from": "lap_soc",
        "to": "lap_lpddr_a",
        "signalLabel": "LPDDR5X_128B",
        "voltage": "0.5V VDDQ",
        "bandwidth": "120 GB/s",
        "impedance": "40 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 408.0,186.0 L 415.0,186.0 L 417.9,187.4 L 418.5,188.1 L 420.7,188.1 L 421.3,187.4 L 423.5,184.6 L 424.1,183.9 L 426.3,183.9 L 426.9,184.6 L 429.1,187.4 L 429.7,188.1 L 431.9,188.1 L 432.5,187.4 L 434.7,184.6 L 435.3,183.9 L 437.5,183.9 L 438.1,184.6 L 441.0,186.0 L 448.0,186.0",
          "M 408.0,214.0 L 415.0,214.0 L 417.9,215.4 L 418.5,216.1 L 420.7,216.1 L 421.3,215.4 L 423.5,212.6 L 424.1,211.9 L 426.3,211.9 L 426.9,212.6 L 429.1,215.4 L 429.7,216.1 L 431.9,216.1 L 432.5,215.4 L 434.7,212.6 L 435.3,211.9 L 437.5,211.9 L 438.1,212.6 L 441.0,214.0 L 448.0,214.0",
          "M 408.0,276.0 L 415.0,276.0 L 417.9,277.4 L 418.5,278.1 L 420.7,278.1 L 421.3,277.4 L 423.5,274.6 L 424.1,273.9 L 426.3,273.9 L 426.9,274.6 L 429.1,277.4 L 429.7,278.1 L 431.9,278.1 L 432.5,277.4 L 434.7,274.6 L 435.3,273.9 L 437.5,273.9 L 438.1,274.6 L 441.0,276.0 L 448.0,276.0",
          "M 408.0,304.0 L 415.0,304.0 L 417.9,305.4 L 418.5,306.1 L 420.7,306.1 L 421.3,305.4 L 423.5,302.6 L 424.1,301.9 L 426.3,301.9 L 426.9,302.6 L 429.1,305.4 L 429.7,306.1 L 431.9,306.1 L 432.5,305.4 L 434.7,302.6 L 435.3,301.9 L 437.5,301.9 L 438.1,302.6 L 441.0,304.0 L 448.0,304.0"
        ],
        "vias": [
          [
            428,
            186
          ],
          [
            428,
            304
          ]
        ],
        "description": "Ultra-short soldered LPDDR5X traces enabling high clock speeds at half the power."
      },
      {
        "id": "lap_dgpu",
        "name": "APU ↔ Mobile dGPU (PCIe 4.0 x8)",
        "busType": "pcie",
        "from": "lap_soc",
        "to": "lap_dgpu",
        "signalLabel": "PCIE4_X8_DGPU",
        "voltage": "0.8V Diff",
        "bandwidth": "32 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 408.0,234.3 L 420.0,235.3 L 428.0,228.0 L 428.0,108.0 L 438.0,98.0 L 546.0,98.0 L 556.0,108.0 L 556.0,204.0 L 566.0,213.6 L 600.0,212.3",
          "M 408.0,238.1 L 421.6,238.4 L 430.7,229.6 L 430.7,110.7 L 440.7,100.7 L 543.3,100.7 L 553.3,110.7 L 553.3,206.7 L 563.3,216.5 L 600.0,216.1",
          "M 408.0,241.9 L 423.3,241.6 L 433.3,231.3 L 433.3,113.3 L 443.3,103.3 L 540.7,103.3 L 550.7,113.3 L 550.7,209.3 L 560.7,219.5 L 600.0,219.9",
          "M 408.0,245.7 L 426.0,244.6 L 436.0,234.0 L 436.0,116.0 L 446.0,106.0 L 538.0,106.0 L 548.0,116.0 L 548.0,212.0 L 558.0,222.4 L 600.0,223.7"
        ],
        "vias": [
          [
            552,
            150
          ]
        ],
        "description": "Routes 8 PCIe 4.0 lanes around LPDDR5X chips into the discrete mobile GPU."
      },
      {
        "id": "lap_ssd_wifi",
        "name": "APU → M.2 NVMe SSD & Wi-Fi 7 Module",
        "busType": "storage",
        "from": "lap_soc",
        "to": "lap_m2_ssd",
        "signalLabel": "NVME_WIFI_PCIE",
        "voltage": "0.8V / 3.3V",
        "bandwidth": "7.4 GB/s + Wi-Fi 7",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 389.4,336.0 L 388.2,368.2 L 397.8,378.1 L 558.0,376.6",
          "M 385.8,336.0 L 385.4,370.7 L 395.3,380.7 L 558.0,380.2",
          "M 382.2,336.0 L 382.6,373.3 L 392.7,383.3 L 558.0,383.8",
          "M 378.6,336.0 L 379.9,375.8 L 390.2,385.9 L 558.0,387.4",
          "M 257.7,336.0 L 257.3,356.7 L 248.7,365.4 L 236.0,365.7",
          "M 254.3,336.0 L 254.7,355.3 L 247.3,362.6 L 236.0,362.3"
        ],
        "vias": [
          [
            384,
            382
          ]
        ],
        "description": "PCIe 4.0 x4 lanes to NVMe SSD and PCIe x1 + USB to M.2 Wi-Fi module."
      },
      {
        "id": "lap_ec_tb4",
        "name": "APU ↔ Embedded Controller & Thunderbolt 4",
        "busType": "io",
        "from": "lap_soc",
        "to": "lap_usbc",
        "signalLabel": "TB4_EC_SMBUS",
        "voltage": "0.8V / 3.3V",
        "bandwidth": "40 Gbps + eSPI",
        "impedance": "90 Ω Diff",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 232.0,217.6 L 183.5,216.7 L 173.5,206.5 L 173.5,106.5 L 163.5,96.7 L 80.0,97.6",
          "M 232.0,214.0 L 186.0,214.0 L 176.0,204.0 L 176.0,104.0 L 166.0,94.0 L 80.0,94.0",
          "M 232.0,210.4 L 188.5,211.3 L 178.5,201.5 L 178.5,101.5 L 168.5,91.3 L 80.0,90.4",
          "M 324.0,336.0 L 324.0,368.0",
          "M 352.0,392.0 L 386.0,422.0"
        ],
        "vias": [
          [
            176,
            150
          ]
        ],
        "description": "Thunderbolt 4 tunneling to USB-C and eSPI/SMBus battery telemetry via Embedded Controller."
      }
    ]
  },
  {
    "id": "smartphone_mainboard",
    "platform": "mobile",
    "boardType": "motherboard",
    "boardTypeLabel": "Motherboard",
    "name": "Flagship 5G Smartphone Logic Board",
    "subtitle": "Stacked SLP Smartphone PCB (3nm PoP SoC + UFS 4.0 + 5G RF)",
    "essentialSummary": "Ultra-compact Substrate-Like PCB (SLP) integrating a 3nm SoC with stacked LPDDR5X PoP memory, UFS 4.0 flash over MIPI M-PHY, 18-rail PMIC, 5G RF front-end, and MIPI CSI/DSI connectors.",
    "tdpPower": "5W–12W Sustained / 80W Charge",
    "peakBandwidth": "76.8 GB/s PoP RAM + 4.2 GB/s UFS 4.0",
    "voltageRails": "3.87V Li-Ion / 0.5V–2.8V PMIC Rails",
    "formFactor": "Stacked SLP Smartphone PCB (78 × 46 mm)",
    "socket": "PoP Soldered BGA",
    "layers": "14-Layer mSAP Substrate-Like PCB",
    "chipset": "3nm Mobile SoC + UFS 4.0 + 5G FEM",
    "width": 640,
    "height": 420,
    "pcbBounds": {
      "x": 12,
      "y": 12,
      "w": 616,
      "h": 396,
      "rx": 12
    },
    "audioMoat": "",
    "compat": {
      "cpus": [
        "snapdragon_8_soc"
      ],
      "gpus": [
        "mobile_tbdr_gpu"
      ],
      "rams": [
        "lpddr5x_pop_ram"
      ],
      "socketLabel": "Mobile PoP BGA",
      "gpuSlotLabel": "Integrated TBDR GPU",
      "ramSlotLabel": "LPDDR5X PoP Stack"
    },
    "components": [
      {
        "id": "ph_soc",
        "designator": "U_SOC_POP",
        "name": "Mobile Flagship SoC + Stacked LPDDR5X PoP",
        "category": "compute",
        "kind": "gpu_die",
        "x": 256,
        "y": 118,
        "w": 168,
        "h": 168,
        "rotation": 0.0,
        "voltage": "0.55–0.95V",
        "bandwidth": "76.8 GB/s LPDDR5X + 5G + ISP",
        "pins": "PoP BGA-1500+",
        "summary": "3nm smartphone SoC with LPDDR5X DRAM stacked directly on top via Package-on-Package solder balls.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "ph_ufs",
        "designator": "U_UFS4",
        "name": "UFS 4.0 512GB NVMe-Class NAND Flash",
        "category": "storage",
        "kind": "dram_ic",
        "x": 470,
        "y": 128,
        "w": 106,
        "h": 136,
        "rotation": 0.0,
        "voltage": "2.5V / 1.2V",
        "bandwidth": "4.2 GB/s Read (MIPI M-PHY)",
        "pins": "153-Ball FBGA",
        "summary": "High-speed mobile flash storage using MIPI M-PHY Gear 5 + UniPro protocol.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "ph_pmic",
        "designator": "U_PMIC_MAIN",
        "name": "Multi-Rail Smartphone PMIC + Buck Converters",
        "category": "power",
        "kind": "ic_qfp",
        "x": 124,
        "y": 122,
        "w": 86,
        "h": 110,
        "rotation": 0.0,
        "voltage": "3.85V Batt → 0.5–3.3V",
        "bandwidth": "18× LDO & Buck Rails",
        "pins": "WLCSP / BGA",
        "summary": "Generates 18+ regulated micro-rails for CPU, GPU, LPDDR5X, camera sensors, and OLED display.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "ph_rf",
        "designator": "U_RF_FEM",
        "name": "5G Sub-6 / mmWave RF Transceiver + PA Front-End",
        "category": "io",
        "kind": "pch_chip",
        "x": 66,
        "y": 306,
        "w": 152,
        "h": 92,
        "rotation": 0.0,
        "voltage": "3.8V / 1.8V",
        "bandwidth": "5G NR 7.5 Gbps + Wi-Fi 7",
        "pins": "Shielded RF Module",
        "summary": "Shielded RF front-end housing power amplifiers, duplexers, and 5G antenna switches.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "RF EMI SHIELD",
        "meta": {}
      },
      {
        "id": "ph_disp",
        "designator": "J_OLED_MIPI",
        "name": "LTPO OLED Display FPC Connector (MIPI DSI)",
        "category": "io",
        "kind": "header_pins",
        "x": 268,
        "y": 326,
        "w": 136,
        "h": 42,
        "rotation": 0.0,
        "voltage": "1.8V / 4.6V ELVDD",
        "bandwidth": "120Hz QHD+ MIPI DSI",
        "pins": "40-Pin Fine-Pitch FPC",
        "summary": "4-lane MIPI C-PHY/D-PHY connector driving the 120Hz OLED panel and touch controller.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "ph_cam",
        "designator": "J_CAM_CSI",
        "name": "Triple Camera Array FPC Headers (MIPI CSI-2)",
        "category": "io",
        "kind": "header_pins",
        "x": 232,
        "y": 34,
        "w": 216,
        "h": 44,
        "rotation": 0.0,
        "voltage": "2.8V / 1.2V",
        "bandwidth": "3× MIPI CSI-2 4-Lane",
        "pins": "3× B2B FPC",
        "summary": "High-bandwidth camera sensor serial interfaces feeding raw 200MP frames to the SoC ISP.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "ph_usbc",
        "designator": "J_USBC_10G",
        "name": "USB-C 3.2 Gen2 (10 Gbps) + Fast-Charge OVP",
        "category": "io",
        "kind": "rear_io",
        "x": 458,
        "y": 336,
        "w": 112,
        "h": 48,
        "rotation": 0.0,
        "voltage": "5V–20V PPS (80W)",
        "bandwidth": "10 Gbps + DP Alt",
        "pins": "24-Pin Type-C",
        "summary": "Bottom USB-C port with over-voltage protection and 80W PPS fast charging.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "ph_batt",
        "designator": "J_BATT_FPC",
        "name": "5000mAh Li-Ion Battery & Wireless Coil FPC",
        "category": "power",
        "kind": "header_pins",
        "x": 68,
        "y": 42,
        "w": 108,
        "h": 44,
        "rotation": 0.0,
        "voltage": "3.87V–4.48V",
        "bandwidth": "20A Peak + Fuel Gauge",
        "pins": "High-Current FPC",
        "summary": "Connects dual-cell/single-cell battery and Qi2 wireless charging receiver coil.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "ph_pwr_bus",
        "name": "Battery / USB-C PD → PMIC → SoC & UFS Rails",
        "busType": "power",
        "from": "ph_batt",
        "to": "ph_pmic",
        "signalLabel": "VBAT_3V8_TO_SOC",
        "voltage": "3.87V → 0.75V",
        "bandwidth": "15W–80W Charge",
        "impedance": "HDI Copper",
        "layer": "power",
        "width": 2.8,
        "paths": [
          "M 127.0,86.0 L 127.0,122.0",
          "M 122.0,86.0 L 122.0,122.0",
          "M 117.0,86.0 L 117.0,122.0",
          "M 210.0,169.0 L 256.0,169.0",
          "M 210.0,175.0 L 256.0,175.0",
          "M 210.0,181.0 L 256.0,181.0",
          "M 210.0,187.0 L 256.0,187.0",
          "M 458.0,360.0 L 176.0,360.0 L 166.0,350.0 L 166.0,232.0",
          "M 210.0,152.0 L 470.0,152.0"
        ],
        "vias": [
          [
            166,
            260
          ]
        ],
        "description": "Routes battery & fast-charge input through the main PMIC to SoC, UFS 4.0, and RF."
      },
      {
        "id": "ph_ufs_bus",
        "name": "SoC ↔ UFS 4.0 Storage (MIPI M-PHY Gear 5)",
        "busType": "storage",
        "from": "ph_soc",
        "to": "ph_ufs",
        "signalLabel": "UFS4_MPHY_X2",
        "voltage": "1.2V Diff",
        "bandwidth": "4.2 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 424.0,189.2 L 470.0,189.2",
          "M 424.0,193.8 L 470.0,193.8",
          "M 424.0,198.2 L 470.0,198.2",
          "M 424.0,202.8 L 470.0,202.8"
        ],
        "vias": [
          [
            446,
            196
          ]
        ],
        "description": "Dual-lane MIPI M-PHY serial storage link to 512GB NAND."
      },
      {
        "id": "ph_cam_bus",
        "name": "Triple Camera Sensors → SoC ISP (MIPI CSI-2)",
        "busType": "data",
        "from": "ph_cam",
        "to": "ph_soc",
        "signalLabel": "MIPI_CSI2_12L",
        "voltage": "0.4V D-PHY",
        "bandwidth": "40+ Gbps Raw Video",
        "impedance": "100 Ω Diff",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 352.5,78.0 L 352.5,118.0",
          "M 347.5,78.0 L 347.5,118.0",
          "M 342.5,78.0 L 342.5,118.0",
          "M 337.5,78.0 L 337.5,118.0",
          "M 332.5,78.0 L 332.5,118.0",
          "M 327.5,78.0 L 327.5,118.0"
        ],
        "vias": [
          [
            340,
            98
          ]
        ],
        "description": "12 high-speed MIPI CSI-2 differential lanes streaming raw sensor frames into the SoC ISP."
      },
      {
        "id": "ph_disp_bus",
        "name": "SoC Display Engine → OLED Panel (MIPI DSI)",
        "busType": "io",
        "from": "ph_soc",
        "to": "ph_disp",
        "signalLabel": "MIPI_DSI_OLED",
        "voltage": "0.4V Diff",
        "bandwidth": "24 Gbps 120Hz",
        "impedance": "100 Ω Diff",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 346.8,286.0 L 346.8,326.0",
          "M 342.2,286.0 L 342.2,326.0",
          "M 337.8,286.0 L 337.8,326.0",
          "M 333.2,286.0 L 333.2,326.0"
        ],
        "vias": [
          [
            340,
            306
          ]
        ],
        "description": "High-speed differential display lanes driving the 120Hz LTPO OLED."
      },
      {
        "id": "ph_rf_bus",
        "name": "SoC Modem ↔ 5G RF Front-End & USB-C",
        "busType": "io",
        "from": "ph_soc",
        "to": "ph_rf",
        "signalLabel": "5G_IQ_USB32",
        "voltage": "1.2V / 0.8V",
        "bandwidth": "7.5 Gbps 5G + 10G USB",
        "impedance": "50 Ω RF / 90 Ω USB",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 256.0,252.2 L 203.0,251.2 L 193.2,261.0 L 194.2,306.0",
          "M 256.0,248.0 L 200.0,248.0 L 190.0,258.0 L 190.0,306.0",
          "M 256.0,243.8 L 197.0,244.9 L 186.8,255.0 L 185.8,306.0",
          "M 404.1,286.0 L 403.6,348.5 L 413.5,358.4 L 458.0,357.9",
          "M 399.9,286.0 L 400.4,351.5 L 410.5,361.6 L 458.0,362.1"
        ],
        "vias": [
          [
            190,
            276
          ],
          [
            402,
            330
          ]
        ],
        "description": "Routes baseband IQ signals to the 5G RF transceiver and USB 3.2 Gen2 to the bottom port."
      }
    ]
  },
  {
    "id": "handheld_tablet_pcb",
    "platform": "mobile",
    "boardType": "motherboard",
    "boardTypeLabel": "Motherboard",
    "name": "Handheld / Pro Tablet Logic Board",
    "subtitle": "15W–30W Gaming APU + 16GB LPDDR5X + M.2 2230 NVMe",
    "essentialSummary": "Portable 10-layer logic board pairing a 4nm integrated CPU+GPU APU with 128-bit LPDDR5X-7500 (102 GB/s), replaceable M.2 2230 SSD, 120Hz eDP display link, and 65W USB4 charging.",
    "tdpPower": "15W–30W APU / 65W USB-PD",
    "peakBandwidth": "102 GB/s LPDDR5X + 40 Gbps USB4",
    "voltageRails": "15.4V Batt / 0.9V APU / 0.5V RAM",
    "formFactor": "Compact Handheld PCB (155 × 88 mm)",
    "socket": "Soldered BGA APU",
    "layers": "10-Layer HDI PCB",
    "chipset": "Integrated APU + M.2 2230",
    "width": 720,
    "height": 420,
    "pcbBounds": {
      "x": 12,
      "y": 12,
      "w": 696,
      "h": 396,
      "rx": 12
    },
    "audioMoat": "",
    "compat": {
      "cpus": [
        "snapdragon_8_soc",
        "m4_max_cpu"
      ],
      "gpus": [
        "mobile_tbdr_gpu",
        "mobile_mxm_gpu"
      ],
      "rams": [
        "ddr5_camm2_mobile",
        "lpddr5x_pop_ram"
      ],
      "socketLabel": "Mobile APU BGA",
      "gpuSlotLabel": "Integrated / MXM Mobile",
      "ramSlotLabel": "LPCAMM2 / LPDDR5X"
    },
    "components": [
      {
        "id": "hh_usbc",
        "designator": "J_USB4",
        "name": "Dual USB4 (40 Gbps) + 65W PD Ports",
        "category": "io",
        "kind": "rear_io",
        "x": 26,
        "y": 54,
        "w": 52,
        "h": 160,
        "rotation": 0.0,
        "voltage": "5V–20V PD",
        "bandwidth": "40 Gbps USB4",
        "pins": "2× Type-C",
        "summary": "Top USB4 ports for charging, dock output, and data.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "hh_vrm",
        "designator": "VRM_6PH",
        "name": "6-Phase High-Efficiency Mobile VRM",
        "category": "power",
        "kind": "vrm_bank",
        "x": 190,
        "y": 56,
        "w": 176,
        "h": 56,
        "rotation": 0.0,
        "voltage": "15V → 0.70–1.10V",
        "bandwidth": "6× 45A DrMOS",
        "pins": "6 Phases",
        "summary": "Compact 6-phase VRM tuned for high efficiency across 15W–30W handheld TDP.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "COPPER HEATPIPE",
        "meta": {}
      },
      {
        "id": "hh_apu",
        "designator": "U_HANDHELD_APU",
        "name": "Handheld 4nm Gaming APU (8C Zen4 + 12CU RDNA3)",
        "category": "compute",
        "kind": "gpu_die",
        "x": 192,
        "y": 146,
        "w": 172,
        "h": 172,
        "rotation": 0.0,
        "voltage": "0.70–1.10V",
        "bandwidth": "102 GB/s LPDDR5X + PCIe 4.0",
        "pins": "BGA-1800",
        "summary": "Integrated CPU+GPU APU combining desktop-class RDNA3 compute units with low-power mobile cores.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "hh_ram1",
        "designator": "U_LPDDR5X_1",
        "name": "Soldered LPDDR5X-7500 8GB (Ch A/B)",
        "category": "memory",
        "kind": "dram_ic",
        "x": 398,
        "y": 126,
        "w": 68,
        "h": 102,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ",
        "bandwidth": "51 GB/s",
        "pins": "FBGA",
        "summary": "Dual-channel LPDDR5X package 1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "hh_ram2",
        "designator": "U_LPDDR5X_2",
        "name": "Soldered LPDDR5X-7500 8GB (Ch C/D)",
        "category": "memory",
        "kind": "dram_ic",
        "x": 398,
        "y": 240,
        "w": 68,
        "h": 102,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ",
        "bandwidth": "51 GB/s",
        "pins": "FBGA",
        "summary": "Dual-channel LPDDR5X package 2 (16GB total).",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "hh_ssd",
        "designator": "M2_2230",
        "name": "M.2 2230 NVMe SSD Slot (PCIe 4.0 x4)",
        "category": "storage",
        "kind": "m2_slot",
        "x": 514,
        "y": 152,
        "w": 168,
        "h": 46,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "PCIe 4.0 x4 (7.0 GB/s)",
        "pins": "M-Key 2230",
        "summary": "Compact 30mm replaceable NVMe storage bay.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "hh_wifi",
        "designator": "U_WIFI6E",
        "name": "Wi-Fi 6E + BT 5.3 Module",
        "category": "io",
        "kind": "ic_qfp",
        "x": 514,
        "y": 244,
        "w": 62,
        "h": 54,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "2.4 Gbps Wireless",
        "pins": "BGA",
        "summary": "Soldered tri-band Wi-Fi + Bluetooth IC.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "hh_disp",
        "designator": "J_EDP_120",
        "name": "120Hz VRR Display eDP Connector",
        "category": "io",
        "kind": "header_pins",
        "x": 198,
        "y": 356,
        "w": 156,
        "h": 36,
        "rotation": 0.0,
        "voltage": "3.3V / 12V BL",
        "bandwidth": "eDP 1.4b (25.9 Gbps)",
        "pins": "40-Pin eDP",
        "summary": "Embedded DisplayPort connector driving the 120Hz VRR IPS/OLED screen.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "hh_batt",
        "designator": "J_BATT_50WH",
        "name": "50Wh Battery & Controller FPC",
        "category": "power",
        "kind": "header_pins",
        "x": 514,
        "y": 340,
        "w": 148,
        "h": 44,
        "rotation": 0.0,
        "voltage": "7.7V–15.4V",
        "bandwidth": "65W Discharge / Charge",
        "pins": "8-Pin High-Current",
        "summary": "Main battery pack connector and hall-effect gamepad/touch controller bus.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "hh_pwr",
        "name": "USB4 PD / Battery → VRM → Handheld APU",
        "busType": "power",
        "from": "hh_usbc",
        "to": "hh_apu",
        "signalLabel": "15W_30W_APU_PWR",
        "voltage": "15V → 0.9V",
        "bandwidth": "30W APU TDP",
        "impedance": "Copper Rail",
        "layer": "power",
        "width": 3.0,
        "paths": [
          "M 78.0,92.0 L 190.0,92.0",
          "M 514.0,362.0 L 146.0,362.0 L 136.0,352.0 L 136.0,110.0 L 146.0,100.0 L 190.0,100.0",
          "M 288.5,112.0 L 288.5,146.0",
          "M 281.5,112.0 L 281.5,146.0",
          "M 274.5,112.0 L 274.5,146.0",
          "M 267.5,112.0 L 267.5,146.0"
        ],
        "vias": [
          [
            136,
            220
          ]
        ],
        "description": "Feeds 65W USB-PD / battery power through the 6-phase VRM into the APU."
      },
      {
        "id": "hh_mem",
        "name": "APU ↔ Dual LPDDR5X-7500 (128-Bit)",
        "busType": "memory",
        "from": "hh_apu",
        "to": "hh_ram1",
        "signalLabel": "LPDDR5X_128B",
        "voltage": "0.5V VDDQ",
        "bandwidth": "102 GB/s",
        "impedance": "40 Ω",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 364.0,176.0 L 369.8,176.0 L 372.4,177.4 L 372.9,178.1 L 374.8,178.1 L 375.3,177.4 L 377.2,174.6 L 377.7,173.9 L 379.6,173.9 L 380.0,174.6 L 382.0,177.4 L 382.4,178.1 L 384.3,178.1 L 384.8,177.4 L 386.7,174.6 L 387.2,173.9 L 389.1,173.9 L 389.6,174.6 L 392.2,176.0 L 398.0,176.0",
          "M 364.0,280.0 L 369.8,280.0 L 372.4,281.4 L 372.9,282.1 L 374.8,282.1 L 375.3,281.4 L 377.2,278.6 L 377.7,277.9 L 379.6,277.9 L 380.0,278.6 L 382.0,281.4 L 382.4,282.1 L 384.3,282.1 L 384.8,281.4 L 386.7,278.6 L 387.2,277.9 L 389.1,277.9 L 389.6,278.6 L 392.2,280.0 L 398.0,280.0"
        ],
        "vias": [
          [
            380,
            176
          ],
          [
            380,
            280
          ]
        ],
        "description": "Short matched LPDDR5X traces feeding shared CPU+GPU graphics memory."
      },
      {
        "id": "hh_ssd_wifi",
        "name": "APU → M.2 2230 NVMe & Wi-Fi 6E",
        "busType": "storage",
        "from": "hh_apu",
        "to": "hh_ssd",
        "signalLabel": "PCIE4_NVME_WIFI",
        "voltage": "0.8V / 3.3V",
        "bandwidth": "7.0 GB/s + Wi-Fi",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 364.0,208.6 L 470.2,210.0 L 480.2,200.2 L 480.2,181.2 L 490.2,170.7 L 514.0,169.6",
          "M 364.0,212.2 L 472.7,212.7 L 482.7,202.7 L 482.7,183.7 L 492.7,173.6 L 514.0,173.2",
          "M 364.0,215.8 L 475.3,215.3 L 485.3,205.3 L 485.3,186.3 L 495.3,176.5 L 514.0,176.8",
          "M 364.0,219.4 L 477.8,217.9 L 487.8,207.8 L 487.8,188.8 L 497.8,179.4 L 514.0,180.4",
          "M 364.0,236.2 L 475.3,236.7 L 485.3,246.7 L 485.3,258.7 L 495.3,268.5 L 514.0,268.2",
          "M 364.0,239.8 L 472.7,239.3 L 482.7,249.3 L 482.7,261.3 L 492.7,271.4 L 514.0,271.8"
        ],
        "vias": [
          [
            484,
            214
          ]
        ],
        "description": "PCIe 4.0 x4 to M.2 2230 SSD and PCIe x1 to Wi-Fi 6E."
      },
      {
        "id": "hh_disp_io",
        "name": "APU → eDP 120Hz Display & USB4 Ports",
        "busType": "io",
        "from": "hh_apu",
        "to": "hh_disp",
        "signalLabel": "EDP14_USB4",
        "voltage": "0.8V Diff",
        "bandwidth": "25.9 Gbps + 40G USB4",
        "impedance": "90–100 Ω Diff",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 282.8,318.0 L 282.8,356.0",
          "M 278.2,318.0 L 278.2,356.0",
          "M 273.8,318.0 L 273.8,356.0",
          "M 269.2,318.0 L 269.2,356.0",
          "M 192.0,184.0 L 78.0,184.0",
          "M 192.0,180.0 L 78.0,180.0",
          "M 192.0,176.0 L 78.0,176.0"
        ],
        "vias": [
          [
            130,
            180
          ]
        ],
        "description": "Drives the built-in 120Hz VRR panel via eDP and external displays via USB4."
      }
    ]
  },
  {
    "id": "rtx_5090_pcb",
    "platform": "pc",
    "boardType": "gpu",
    "boardTypeLabel": "GPU",
    "name": "RTX 5090 Reference PCB",
    "subtitle": "512-Bit GDDR7 Flagship Graphics Card PCB",
    "essentialSummary": "575W desktop GPU board built around a 24-phase DrMOS VRM, 12V-2x6 600W power input, 16× GDDR7 PAM3 VRAM packages (1.79 TB/s), PCIe 5.0 x16 edge connector, and 80 Gbps DisplayPort 2.1 outputs.",
    "tdpPower": "575W TBP (600W 12V-2x6)",
    "peakBandwidth": "1.79 TB/s GDDR7 + 128 GB/s PCIe 5",
    "voltageRails": "+12V_IN / 0.9V NVVDD / 1.2V GDDR7",
    "formFactor": "Dual-Slot Full-Height GPU PCB (267 × 135 mm)",
    "socket": "GB202 BGA Package",
    "layers": "14-Layer High-Speed 3oz Copper PCB",
    "chipset": "16× GDDR7 + 24-Phase VRM",
    "width": 980,
    "height": 500,
    "pcbBounds": {
      "x": 10,
      "y": 10,
      "w": 960,
      "h": 470,
      "rx": 12
    },
    "audioMoat": "",
    "components": [
      {
        "id": "gpu_io",
        "designator": "J_DISP",
        "name": "Display Output Bracket (3× DP 2.1 + HDMI 2.1b)",
        "category": "io",
        "kind": "display_io",
        "x": 24,
        "y": 54,
        "w": 52,
        "h": 326,
        "rotation": 0.0,
        "voltage": "3.3V / 5V",
        "bandwidth": "UHBR20 80 Gbps + 48 Gbps HDMI",
        "pins": "3× DisplayPort, 1× HDMI",
        "summary": "AC-coupled high-speed TMDS/FRL and UHBR20 differential display output ports with ESD protection diodes.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "gpu_pcie_edge",
        "designator": "J_PCIE",
        "name": "PCIe 5.0 x16 Gold Edge Finger Connector",
        "category": "expansion",
        "kind": "pcie_fingers",
        "x": 120,
        "y": 444,
        "w": 344,
        "h": 36,
        "rotation": 0.0,
        "voltage": "12V (66W) + 3.3V",
        "bandwidth": "PCIe 5.0 x16 (128 GB/s)",
        "pins": "164 Gold Fingers",
        "summary": "Bottom PCB edge connector plugging into the motherboard primary x16 slot for host DMA and 12V/3.3V auxiliary rails.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "gpu_16pin",
        "designator": "J_12V2X6",
        "name": "12V-2x6 (16-Pin) 600W GPU Power Input",
        "category": "power",
        "kind": "eps_8",
        "x": 740,
        "y": 32,
        "w": 118,
        "h": 44,
        "rotation": 0.0,
        "voltage": "+12V DC (600W)",
        "bandwidth": "High-Current + Sense0/Sense1",
        "pins": "12 Power + 4 Sense Pins",
        "summary": "High-density 16-pin PCIe Gen5 power connector supplying up to 50A at +12V directly to the GPU VRM input rails.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "gpu_vrm_l",
        "designator": "VRM_NVVDD_L",
        "name": "Left VRM Bank (12-Phase GPU Core NVVDD)",
        "category": "power",
        "kind": "vrm_bank",
        "x": 136,
        "y": 94,
        "w": 72,
        "h": 260,
        "rotation": 0.0,
        "voltage": "12V → 0.70–1.05V",
        "bandwidth": "12× 70A DrMOS",
        "pins": "12 Phases",
        "summary": "Left power stage array converting +12V into ultra-clean, high-current NVVDD for the shader cores.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "VRM COLDPLATE",
        "meta": {
          "orientation": "vertical",
          "phases": 12
        }
      },
      {
        "id": "gpu_vrm_r",
        "designator": "VRM_NVVDD_R",
        "name": "Right VRM Bank (12-Phase Core + MSVDD)",
        "category": "power",
        "kind": "vrm_bank",
        "x": 772,
        "y": 94,
        "w": 72,
        "h": 260,
        "rotation": 0.0,
        "voltage": "12V → 0.70–1.35V",
        "bandwidth": "12× 70A DrMOS",
        "pins": "12 Phases",
        "summary": "Right VRM array powering GPU core phases and GDDR7 memory rail (FBVDDQ).",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "VRM COLDPLATE",
        "meta": {
          "orientation": "vertical",
          "phases": 12
        }
      },
      {
        "id": "gpu_die",
        "designator": "U_GPU1",
        "name": "GB202 Monolithic GPU Die + Organic Substrate",
        "category": "compute",
        "kind": "gpu_die",
        "x": 386,
        "y": 134,
        "w": 210,
        "h": 210,
        "rotation": 0.0,
        "voltage": "0.75–1.05V NVVDD",
        "bandwidth": "1.79 TB/s Memory + 128 GB/s PCIe 5",
        "pins": "BGA-3600+ + MLCC Ring",
        "summary": "Flagship graphics processor silicon die surrounded by high-frequency ceramic decoupling capacitors and 512-bit GDDR7 memory controllers.",
        "details": {
          "Bus Width": "512-Bit GDDR7",
          "PCIe": "Gen 5.0 x16",
          "Shaders": "21,760 Cores",
          "TBP": "575W"
        },
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "vram_top",
        "designator": "FB_TOP",
        "name": "GDDR7 VRAM Bank Top (4× 2GB 32-bit ICs)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 362,
        "y": 54,
        "w": 258,
        "h": 50,
        "rotation": 0.0,
        "voltage": "1.2V VDDQ",
        "bandwidth": "PAM3 28 Gbps / pin",
        "pins": "4× FBGA-266",
        "summary": "Top 128-bit slice of the 512-bit GDDR7 frame buffer using PAM3 signaling.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "horizontal",
          "chips": 4
        }
      },
      {
        "id": "vram_left",
        "designator": "FB_LEFT",
        "name": "GDDR7 VRAM Bank Left (4× 2GB ICs)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 282,
        "y": 114,
        "w": 54,
        "h": 250,
        "rotation": 0.0,
        "voltage": "1.2V VDDQ",
        "bandwidth": "PAM3 28 Gbps / pin",
        "pins": "4× FBGA-266",
        "summary": "Left 128-bit GDDR7 memory bank matched tightly to GPU memory PHYs.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "vertical",
          "chips": 4
        }
      },
      {
        "id": "vram_right",
        "designator": "FB_RIGHT",
        "name": "GDDR7 VRAM Bank Right (4× 2GB ICs)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 646,
        "y": 114,
        "w": 54,
        "h": 250,
        "rotation": 0.0,
        "voltage": "1.2V VDDQ",
        "bandwidth": "PAM3 28 Gbps / pin",
        "pins": "4× FBGA-266",
        "summary": "Right 128-bit GDDR7 memory bank.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "vertical",
          "chips": 4
        }
      },
      {
        "id": "vram_bot",
        "designator": "FB_BOT",
        "name": "GDDR7 VRAM Bank Bottom (4× 2GB ICs)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 362,
        "y": 372,
        "w": 258,
        "h": 50,
        "rotation": 0.0,
        "voltage": "1.2V VDDQ",
        "bandwidth": "PAM3 28 Gbps / pin",
        "pins": "4× FBGA-266",
        "summary": "Bottom 128-bit GDDR7 memory bank completing the 32GB 512-bit pool.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "horizontal",
          "chips": 4
        }
      },
      {
        "id": "gpu_pwm",
        "designator": "U_PWM",
        "name": "Dual Digital VRM PWM + Power Monitor",
        "category": "power",
        "kind": "ic_qfp",
        "x": 886,
        "y": 146,
        "w": 52,
        "h": 52,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "OpenVReg / I2C",
        "pins": "56-Pin QFN",
        "summary": "Manages dynamic phase shedding, current balancing, and INA3221 shunt power telemetry.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "gpu_vbios",
        "designator": "U_VBIOS",
        "name": "16Mb SPI VBIOS Firmware Flash",
        "category": "control",
        "kind": "ic_qfp",
        "x": 888,
        "y": 250,
        "w": 44,
        "h": 40,
        "rotation": 0.0,
        "voltage": "1.8V",
        "bandwidth": "Quad-SPI",
        "pins": "8-Pin SOIC",
        "summary": "Stores GPU GOP/UEFI boot firmware, boost voltage-frequency tables, and fan curves.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "gpu_fan",
        "designator": "J_FAN_RGB",
        "name": "Dual PWM Fan & ARGB Headers",
        "category": "control",
        "kind": "header_pins",
        "x": 868,
        "y": 398,
        "w": 76,
        "h": 46,
        "rotation": 0.0,
        "voltage": "12V / 5V",
        "bandwidth": "4-Pin PWM + Tach",
        "pins": "2× 4-Pin + ARGB",
        "summary": "Drives axial cooler fans with closed-loop tachometer feedback.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "gpu_16pin_vrm",
        "name": "12V-2x6 → Left & Right VRM +12V Rails",
        "busType": "power",
        "from": "gpu_16pin",
        "to": "gpu_vrm_r",
        "signalLabel": "+12V_600W_BUS",
        "voltage": "+12.0V DC",
        "bandwidth": "Up to 600W",
        "impedance": "3oz Heavy Copper",
        "layer": "power",
        "width": 3.6,
        "paths": [
          "M 807.0,76.0 L 807.0,94.0",
          "M 801.0,76.0 L 801.0,94.0",
          "M 795.0,76.0 L 795.0,94.0",
          "M 789.0,76.0 L 789.0,94.0",
          "M 740.0,59.0 L 185.5,57.6 L 175.9,67.5 L 177.0,94.0",
          "M 740.0,54.0 L 182.0,54.0 L 172.0,64.0 L 172.0,94.0",
          "M 740.0,49.0 L 178.5,50.4 L 168.1,60.5 L 167.0,94.0"
        ],
        "vias": [
          [
            798,
            86
          ],
          [
            172,
            74
          ]
        ],
        "description": "Distributes raw +12V input power from the 16-pin connector to both VRM banks."
      },
      {
        "id": "gpu_vrm_core",
        "name": "VRM Banks → GPU Die NVVDD Power",
        "busType": "power",
        "from": "gpu_vrm_l",
        "to": "gpu_die",
        "signalLabel": "NVVDD_0.9V_450A",
        "voltage": "0.75–1.05V",
        "bandwidth": "450A Peak",
        "impedance": "<0.3 mΩ",
        "layer": "power",
        "width": 4.0,
        "paths": [
          "M 208.0,210.0 L 268.3,213.8 L 273.9,219.7 L 273.9,222.5 L 279.5,227.9 L 386.0,224.0",
          "M 208.0,217.0 L 263.4,218.9 L 268.9,224.7 L 268.9,227.5 L 274.5,233.0 L 386.0,231.0",
          "M 208.0,224.0 L 258.4,224.0 L 264.0,229.6 L 264.0,232.4 L 269.6,238.0 L 386.0,238.0",
          "M 208.0,231.0 L 253.5,229.2 L 259.1,234.5 L 259.1,237.3 L 264.6,243.0 L 386.0,245.0",
          "M 208.0,238.0 L 248.5,234.4 L 254.1,239.5 L 254.1,242.3 L 259.7,248.1 L 386.0,252.0",
          "M 772.0,252.0 L 596.0,252.0",
          "M 772.0,245.0 L 596.0,245.0",
          "M 772.0,238.0 L 596.0,238.0",
          "M 772.0,231.0 L 596.0,231.0",
          "M 772.0,224.0 L 596.0,224.0"
        ],
        "vias": [
          [
            240,
            224
          ],
          [
            720,
            238
          ]
        ],
        "description": "Massive low-impedance core power feed from 24 DrMOS stages into the GB202 package."
      },
      {
        "id": "gpu_vram_t",
        "name": "GPU ↔ Top GDDR7 Bank (128-bit PAM3)",
        "busType": "memory",
        "from": "gpu_die",
        "to": "vram_top",
        "signalLabel": "GDDR7_CH_0_3",
        "voltage": "1.2V PAM3",
        "bandwidth": "448 GB/s",
        "impedance": "40 Ω SE / 80 Ω Diff",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 420.0,134.0 L 420.0,129.0 L 421.4,126.6 L 422.1,126.1 L 422.1,124.5 L 421.4,124.0 L 418.6,122.4 L 417.9,121.9 L 417.9,120.3 L 418.6,119.8 L 421.4,118.2 L 422.1,117.7 L 422.1,116.1 L 421.4,115.6 L 418.6,114.0 L 417.9,113.5 L 417.9,111.9 L 418.6,111.4 L 420.0,109.0 L 420.0,104.0",
          "M 465.0,134.0 L 465.0,129.0 L 466.4,126.6 L 467.1,126.1 L 467.1,124.5 L 466.4,124.0 L 463.6,122.4 L 462.9,121.9 L 462.9,120.3 L 463.6,119.8 L 466.4,118.2 L 467.1,117.7 L 467.1,116.1 L 466.4,115.6 L 463.6,114.0 L 462.9,113.5 L 462.9,111.9 L 463.6,111.4 L 465.0,109.0 L 465.0,104.0",
          "M 515.0,134.0 L 515.0,129.0 L 516.4,126.6 L 517.1,126.1 L 517.1,124.5 L 516.4,124.0 L 513.6,122.4 L 512.9,121.9 L 512.9,120.3 L 513.6,119.8 L 516.4,118.2 L 517.1,117.7 L 517.1,116.1 L 516.4,115.6 L 513.6,114.0 L 512.9,113.5 L 512.9,111.9 L 513.6,111.4 L 515.0,109.0 L 515.0,104.0",
          "M 560.0,134.0 L 560.0,129.0 L 561.4,126.6 L 562.1,126.1 L 562.1,124.5 L 561.4,124.0 L 558.6,122.4 L 557.9,121.9 L 557.9,120.3 L 558.6,119.8 L 561.4,118.2 L 562.1,117.7 L 562.1,116.1 L 561.4,115.6 L 558.6,114.0 L 557.9,113.5 L 557.9,111.9 L 558.6,111.4 L 560.0,109.0 L 560.0,104.0"
        ],
        "vias": [
          [
            440,
            120
          ],
          [
            540,
            120
          ]
        ],
        "description": "Ultra-short matched PAM3 traces linking GPU PHYs to the top 4 GDDR7 chips."
      },
      {
        "id": "gpu_vram_l",
        "name": "GPU ↔ Left GDDR7 Bank (128-bit PAM3)",
        "busType": "memory",
        "from": "gpu_die",
        "to": "vram_left",
        "signalLabel": "GDDR7_CH_4_7",
        "voltage": "1.2V PAM3",
        "bandwidth": "448 GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 386.0,168.0 L 377.0,168.0 L 373.6,169.4 L 372.9,170.1 L 370.1,170.1 L 369.4,169.4 L 366.6,166.6 L 365.9,165.9 L 363.1,165.9 L 362.4,166.6 L 359.6,169.4 L 358.9,170.1 L 356.1,170.1 L 355.4,169.4 L 352.6,166.6 L 351.9,165.9 L 349.1,165.9 L 348.4,166.6 L 345.0,168.0 L 336.0,168.0",
          "M 386.0,212.0 L 377.0,212.0 L 373.6,213.4 L 372.9,214.1 L 370.1,214.1 L 369.4,213.4 L 366.6,210.6 L 365.9,209.9 L 363.1,209.9 L 362.4,210.6 L 359.6,213.4 L 358.9,214.1 L 356.1,214.1 L 355.4,213.4 L 352.6,210.6 L 351.9,209.9 L 349.1,209.9 L 348.4,210.6 L 345.0,212.0 L 336.0,212.0",
          "M 386.0,268.0 L 377.0,268.0 L 373.6,269.4 L 372.9,270.1 L 370.1,270.1 L 369.4,269.4 L 366.6,266.6 L 365.9,265.9 L 363.1,265.9 L 362.4,266.6 L 359.6,269.4 L 358.9,270.1 L 356.1,270.1 L 355.4,269.4 L 352.6,266.6 L 351.9,265.9 L 349.1,265.9 L 348.4,266.6 L 345.0,268.0 L 336.0,268.0",
          "M 386.0,312.0 L 377.0,312.0 L 373.6,313.4 L 372.9,314.1 L 370.1,314.1 L 369.4,313.4 L 366.6,310.6 L 365.9,309.9 L 363.1,309.9 L 362.4,310.6 L 359.6,313.4 L 358.9,314.1 L 356.1,314.1 L 355.4,313.4 L 352.6,310.6 L 351.9,309.9 L 349.1,309.9 L 348.4,310.6 L 345.0,312.0 L 336.0,312.0"
        ],
        "vias": [
          [
            360,
            190
          ],
          [
            360,
            290
          ]
        ],
        "description": "Left 128-bit GDDR7 memory channel routing."
      },
      {
        "id": "gpu_vram_r",
        "name": "GPU ↔ Right GDDR7 Bank (128-bit PAM3)",
        "busType": "memory",
        "from": "gpu_die",
        "to": "vram_right",
        "signalLabel": "GDDR7_CH_8_11",
        "voltage": "1.2V PAM3",
        "bandwidth": "448 GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 596.0,168.0 L 605.0,168.0 L 608.4,169.4 L 609.1,170.1 L 611.9,170.1 L 612.6,169.4 L 615.4,166.6 L 616.1,165.9 L 618.9,165.9 L 619.6,166.6 L 622.4,169.4 L 623.1,170.1 L 625.9,170.1 L 626.6,169.4 L 629.4,166.6 L 630.1,165.9 L 632.9,165.9 L 633.6,166.6 L 637.0,168.0 L 646.0,168.0",
          "M 596.0,212.0 L 605.0,212.0 L 608.4,213.4 L 609.1,214.1 L 611.9,214.1 L 612.6,213.4 L 615.4,210.6 L 616.1,209.9 L 618.9,209.9 L 619.6,210.6 L 622.4,213.4 L 623.1,214.1 L 625.9,214.1 L 626.6,213.4 L 629.4,210.6 L 630.1,209.9 L 632.9,209.9 L 633.6,210.6 L 637.0,212.0 L 646.0,212.0",
          "M 596.0,268.0 L 605.0,268.0 L 608.4,269.4 L 609.1,270.1 L 611.9,270.1 L 612.6,269.4 L 615.4,266.6 L 616.1,265.9 L 618.9,265.9 L 619.6,266.6 L 622.4,269.4 L 623.1,270.1 L 625.9,270.1 L 626.6,269.4 L 629.4,266.6 L 630.1,265.9 L 632.9,265.9 L 633.6,266.6 L 637.0,268.0 L 646.0,268.0",
          "M 596.0,312.0 L 605.0,312.0 L 608.4,313.4 L 609.1,314.1 L 611.9,314.1 L 612.6,313.4 L 615.4,310.6 L 616.1,309.9 L 618.9,309.9 L 619.6,310.6 L 622.4,313.4 L 623.1,314.1 L 625.9,314.1 L 626.6,313.4 L 629.4,310.6 L 630.1,309.9 L 632.9,309.9 L 633.6,310.6 L 637.0,312.0 L 646.0,312.0"
        ],
        "vias": [
          [
            622,
            190
          ],
          [
            622,
            290
          ]
        ],
        "description": "Right 128-bit GDDR7 memory channel routing."
      },
      {
        "id": "gpu_vram_b",
        "name": "GPU ↔ Bottom GDDR7 Bank (128-bit PAM3)",
        "busType": "memory",
        "from": "gpu_die",
        "to": "vram_bot",
        "signalLabel": "GDDR7_CH_12_15",
        "voltage": "1.2V PAM3",
        "bandwidth": "448 GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 420.0,344.0 L 420.0,348.6 L 421.4,350.9 L 422.1,351.3 L 422.1,352.9 L 421.4,353.3 L 418.6,354.9 L 417.9,355.3 L 417.9,356.8 L 418.6,357.2 L 421.4,358.8 L 422.1,359.2 L 422.1,360.7 L 421.4,361.1 L 418.6,362.7 L 417.9,363.1 L 417.9,364.7 L 418.6,365.1 L 420.0,367.4 L 420.0,372.0",
          "M 465.0,344.0 L 465.0,348.6 L 466.4,350.9 L 467.1,351.3 L 467.1,352.9 L 466.4,353.3 L 463.6,354.9 L 462.9,355.3 L 462.9,356.8 L 463.6,357.2 L 466.4,358.8 L 467.1,359.2 L 467.1,360.7 L 466.4,361.1 L 463.6,362.7 L 462.9,363.1 L 462.9,364.7 L 463.6,365.1 L 465.0,367.4 L 465.0,372.0",
          "M 515.0,344.0 L 515.0,348.6 L 516.4,350.9 L 517.1,351.3 L 517.1,352.9 L 516.4,353.3 L 513.6,354.9 L 512.9,355.3 L 512.9,356.8 L 513.6,357.2 L 516.4,358.8 L 517.1,359.2 L 517.1,360.7 L 516.4,361.1 L 513.6,362.7 L 512.9,363.1 L 512.9,364.7 L 513.6,365.1 L 515.0,367.4 L 515.0,372.0",
          "M 560.0,344.0 L 560.0,348.6 L 561.4,350.9 L 562.1,351.3 L 562.1,352.9 L 561.4,353.3 L 558.6,354.9 L 557.9,355.3 L 557.9,356.8 L 558.6,357.2 L 561.4,358.8 L 562.1,359.2 L 562.1,360.7 L 561.4,361.1 L 558.6,362.7 L 557.9,363.1 L 557.9,364.7 L 558.6,365.1 L 560.0,367.4 L 560.0,372.0"
        ],
        "vias": [
          [
            440,
            358
          ],
          [
            540,
            358
          ]
        ],
        "description": "Bottom 128-bit GDDR7 memory channel routing."
      },
      {
        "id": "gpu_pcie_bus",
        "name": "PCIe 5.0 x16 Edge Fingers ↔ GPU Die",
        "busType": "pcie",
        "from": "gpu_pcie_edge",
        "to": "gpu_die",
        "signalLabel": "PCIE5_X16_GEN5",
        "voltage": "0.8V CML Diff",
        "bandwidth": "128 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 276.5,444.0 L 278.2,427.2 L 289.3,417.3 L 333.3,417.3 L 343.3,407.3 L 343.3,333.3 L 353.3,322.6 L 386.0,320.5",
          "M 280.3,444.0 L 281.3,429.6 L 291.6,420.0 L 336.0,420.0 L 346.0,410.0 L 346.0,336.0 L 356.0,325.6 L 386.0,324.3",
          "M 284.1,444.0 L 284.4,431.2 L 293.2,422.7 L 338.7,422.7 L 348.7,412.7 L 348.7,338.7 L 358.7,328.5 L 386.0,328.1",
          "M 287.9,444.0 L 287.6,432.8 L 294.8,425.3 L 341.3,425.3 L 351.3,415.3 L 351.3,341.3 L 361.3,331.5 L 386.0,331.9",
          "M 291.7,444.0 L 290.7,434.4 L 296.5,428.0 L 344.0,428.0 L 354.0,418.0 L 354.0,344.0 L 364.0,334.6 L 386.0,335.7",
          "M 295.5,444.0 L 293.8,436.0 L 298.1,430.7 L 346.7,430.7 L 356.7,420.7 L 356.7,346.7 L 366.7,337.7 L 386.0,339.5"
        ],
        "vias": [
          [
            350,
            386
          ]
        ],
        "description": "16 differential PCIe 5.0 lanes entering from the motherboard slot into GPU SerDes."
      },
      {
        "id": "gpu_disp_out",
        "name": "GPU Display Engine → DP 2.1 & HDMI 2.1b",
        "busType": "io",
        "from": "gpu_die",
        "to": "gpu_io",
        "signalLabel": "DP21_HDMI21_TMDS",
        "voltage": "0.8V Diff",
        "bandwidth": "80 Gbps UHBR20",
        "impedance": "100 Ω Diff",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 386.0,208.2 L 113.8,205.9 L 109.8,209.8 L 109.8,211.8 L 105.8,216.1 L 76.0,218.2",
          "M 386.0,202.8 L 109.9,202.0 L 105.9,205.9 L 105.9,207.9 L 101.9,212.1 L 76.0,212.8",
          "M 386.0,197.2 L 106.1,198.0 L 102.1,202.1 L 102.1,204.1 L 98.1,207.9 L 76.0,207.2",
          "M 386.0,191.8 L 102.2,194.1 L 98.2,198.2 L 98.2,200.2 L 94.2,203.7 L 76.0,201.8"
        ],
        "vias": [
          [
            104,
            204
          ]
        ],
        "description": "High-speed AC-coupled display lanes driving 3× DisplayPort 2.1 and 1× HDMI 2.1b outputs."
      },
      {
        "id": "gpu_ctrl_bus",
        "name": "GPU ↔ VBIOS SPI, PWM & Cooler Fans",
        "busType": "control",
        "from": "gpu_pwm",
        "to": "gpu_vbios",
        "signalLabel": "VBIOS_PWM_TACH",
        "voltage": "1.8V / 3.3V",
        "bandwidth": "SPI + I2C + PWM",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 886.0,172.0 L 844.0,172.0",
          "M 912.0,198.0 L 912.0,250.0",
          "M 888.0,270.0 L 730.0,270.0 L 720.0,280.0 L 720.0,408.0 L 730.0,418.0 L 868.0,418.0"
        ],
        "vias": [
          [
            720,
            360
          ]
        ],
        "description": "Control and telemetry links between GPU, VBIOS SPI flash, PWM regulator, and cooler fans."
      }
    ]
  },
  {
    "id": "rx_7900_xtx_pcb",
    "platform": "pc",
    "boardType": "gpu",
    "boardTypeLabel": "GPU",
    "name": "RX 7900 XTX PCB",
    "subtitle": "Chiplet GCD + 6× MCD 384-Bit GDDR6 Graphics Card",
    "essentialSummary": "Chiplet graphics card combining a 5nm Graphics Compute Die and six 6nm Memory Cache Dies, paired with 24GB 384-bit GDDR6 (960 GB/s), a 20-phase VRM, and dual 8-pin +12V inputs.",
    "tdpPower": "355W TBP (Dual 8-Pin + Slot)",
    "peakBandwidth": "960 GB/s GDDR6 + 5.3 TB/s Infinity Link",
    "voltageRails": "+12V_IN / 1.15V GFX / 1.35V GDDR6",
    "formFactor": "Full-Height Chiplet GPU PCB (267 × 135 mm)",
    "socket": "Navi 31 FCBGA Chiplet",
    "layers": "14-Layer Low-Loss PCB",
    "chipset": "12× GDDR6 + 20-Phase VRM",
    "width": 980,
    "height": 500,
    "pcbBounds": {
      "x": 10,
      "y": 10,
      "w": 960,
      "h": 470,
      "rx": 12
    },
    "audioMoat": "",
    "components": [
      {
        "id": "amd_io",
        "designator": "J_DISP",
        "name": "Display Bracket (2× DP 2.1 + HDMI 2.1 + USB-C)",
        "category": "io",
        "kind": "display_io",
        "x": 24,
        "y": 54,
        "w": 52,
        "h": 326,
        "rotation": 0.0,
        "voltage": "3.3V / 5V",
        "bandwidth": "DP 2.1 UHBR13.5 + USB-C DP",
        "pins": "2× DP, HDMI, USB-C",
        "summary": "Display output cluster featuring native DisplayPort 2.1 and USB Type-C DisplayPort Alt-Mode.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "amd_pcie",
        "designator": "J_PCIE",
        "name": "PCIe 4.0 x16 Gold Edge Connector",
        "category": "expansion",
        "kind": "pcie_fingers",
        "x": 120,
        "y": 444,
        "w": 344,
        "h": 36,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 4.0 x16 (64 GB/s)",
        "pins": "164 Gold Fingers",
        "summary": "PCIe 4.0 x16 host bus interface.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "amd_pwr",
        "designator": "J_8PIN_X2",
        "name": "Dual 8-Pin PCIe +12V Power Inputs",
        "category": "power",
        "kind": "eps_8",
        "x": 740,
        "y": 32,
        "w": 134,
        "h": 44,
        "rotation": 0.0,
        "voltage": "+12V DC (375W)",
        "bandwidth": "2× 150W + Slot 75W",
        "pins": "16 Pins",
        "summary": "Dual 8-pin auxiliary +12V connectors supplying the GPU VRM.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "amd_vrm_l",
        "designator": "VRM_GFX_L",
        "name": "Left 10-Phase GFX/SoC VRM",
        "category": "power",
        "kind": "vrm_bank",
        "x": 136,
        "y": 94,
        "w": 70,
        "h": 260,
        "rotation": 0.0,
        "voltage": "12V → 0.8–1.15V",
        "bandwidth": "10× 70A Stages",
        "pins": "10 Phases",
        "summary": "Left VRM bank regulating core voltage for the Graphics Compute Die.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "VRM HEATSINK",
        "meta": {
          "orientation": "vertical",
          "phases": 10
        }
      },
      {
        "id": "amd_vrm_r",
        "designator": "VRM_MEM_R",
        "name": "Right 10-Phase Core + Memory VRM",
        "category": "power",
        "kind": "vrm_bank",
        "x": 774,
        "y": 94,
        "w": 70,
        "h": 260,
        "rotation": 0.0,
        "voltage": "12V → 0.8–1.35V",
        "bandwidth": "10× 70A Stages",
        "pins": "10 Phases",
        "summary": "Right VRM bank supplying GFX core and GDDR6 memory rails.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "VRM HEATSINK",
        "meta": {
          "orientation": "vertical",
          "phases": 10
        }
      },
      {
        "id": "amd_die",
        "designator": "U_NAVI31",
        "name": "Navi 31 Chiplet GPU (1× GCD + 6× MCD)",
        "category": "compute",
        "kind": "gpu_die",
        "x": 386,
        "y": 134,
        "w": 210,
        "h": 210,
        "rotation": 0.0,
        "voltage": "0.80–1.15V",
        "bandwidth": "5.3 TB/s Infinity Link + 96MB Infinity Cache",
        "pins": "FCBGA Chiplet Package",
        "summary": "World's first chiplet gaming GPU combining a 5nm Graphics Compute Die with six 6nm Memory Cache Dies on one substrate.",
        "details": {
          "GCD": "5nm 6144 Shaders",
          "MCD": "6× 6nm Infinity Cache",
          "Bus": "384-Bit GDDR6"
        },
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "amd_vram_t",
        "designator": "VRAM_TOP",
        "name": "GDDR6 Bank Top (4× 2GB ICs)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 362,
        "y": 54,
        "w": 258,
        "h": 50,
        "rotation": 0.0,
        "voltage": "1.35V",
        "bandwidth": "20 Gbps / pin",
        "pins": "4× FBGA",
        "summary": "Upper 128-bit GDDR6 slice.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "horizontal",
          "chips": 4
        }
      },
      {
        "id": "amd_vram_l",
        "designator": "VRAM_LEFT",
        "name": "GDDR6 Bank Left (4× 2GB ICs)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 282,
        "y": 114,
        "w": 54,
        "h": 250,
        "rotation": 0.0,
        "voltage": "1.35V",
        "bandwidth": "20 Gbps / pin",
        "pins": "4× FBGA",
        "summary": "Left 128-bit GDDR6 slice.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "vertical",
          "chips": 4
        }
      },
      {
        "id": "amd_vram_r",
        "designator": "VRAM_RIGHT",
        "name": "GDDR6 Bank Right (4× 2GB ICs)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 646,
        "y": 114,
        "w": 54,
        "h": 250,
        "rotation": 0.0,
        "voltage": "1.35V",
        "bandwidth": "20 Gbps / pin",
        "pins": "4× FBGA",
        "summary": "Right 128-bit GDDR6 slice completing 24GB 384-bit memory.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "vertical",
          "chips": 4
        }
      },
      {
        "id": "amd_pwm",
        "designator": "U_PWM",
        "name": "IR35217 Digital PWM Controller",
        "category": "power",
        "kind": "ic_qfp",
        "x": 886,
        "y": 146,
        "w": 52,
        "h": 52,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "SVID / I2C",
        "pins": "56-Pin QFN",
        "summary": "Regulates 20-phase VRM telemetry and thermal limits.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "amd_vbios",
        "designator": "U_VBIOS",
        "name": "Dual VBIOS Switch + SPI Flash",
        "category": "control",
        "kind": "ic_qfp",
        "x": 888,
        "y": 250,
        "w": 44,
        "h": 40,
        "rotation": 0.0,
        "voltage": "1.8V",
        "bandwidth": "Quad-SPI",
        "pins": "8-Pin SOIC",
        "summary": "Dual UEFI VBIOS storage (Performance / Silent profiles).",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "amd_pwr_vrm",
        "name": "Dual 8-Pin +12V → VRM Banks",
        "busType": "power",
        "from": "amd_pwr",
        "to": "amd_vrm_r",
        "signalLabel": "+12V_375W",
        "voltage": "+12V",
        "bandwidth": "375W",
        "impedance": "2oz Copper",
        "layer": "power",
        "width": 3.4,
        "paths": [
          "M 817.0,76.0 L 817.0,94.0",
          "M 811.0,76.0 L 811.0,94.0",
          "M 805.0,76.0 L 805.0,94.0",
          "M 799.0,76.0 L 799.0,94.0",
          "M 740.0,59.0 L 185.5,57.6 L 175.9,67.5 L 177.0,94.0",
          "M 740.0,54.0 L 182.0,54.0 L 172.0,64.0 L 172.0,94.0",
          "M 740.0,49.0 L 178.5,50.4 L 168.1,60.5 L 167.0,94.0"
        ],
        "vias": [
          [
            808,
            86
          ]
        ],
        "description": "Feeds +12V into both VRM banks."
      },
      {
        "id": "amd_vrm_die",
        "name": "VRM → Navi 31 Chiplet Power",
        "busType": "power",
        "from": "amd_vrm_l",
        "to": "amd_die",
        "signalLabel": "VDD_GFX_300A",
        "voltage": "0.8–1.15V",
        "bandwidth": "300A",
        "impedance": "<0.4 mΩ",
        "layer": "power",
        "width": 3.8,
        "paths": [
          "M 206.0,210.0 L 386.0,210.0",
          "M 206.0,217.0 L 386.0,217.0",
          "M 206.0,224.0 L 386.0,224.0",
          "M 206.0,231.0 L 386.0,231.0",
          "M 206.0,238.0 L 386.0,238.0",
          "M 774.0,238.0 L 596.0,238.0",
          "M 774.0,231.0 L 596.0,231.0",
          "M 774.0,224.0 L 596.0,224.0",
          "M 774.0,217.0 L 596.0,217.0",
          "M 774.0,210.0 L 596.0,210.0"
        ],
        "vias": [
          [
            240,
            224
          ],
          [
            720,
            224
          ]
        ],
        "description": "Delivers high-current GFX and SoC rails to the chiplet package."
      },
      {
        "id": "amd_mem_t",
        "name": "MCDs ↔ Top GDDR6 Bank (128-bit)",
        "busType": "memory",
        "from": "amd_die",
        "to": "amd_vram_t",
        "signalLabel": "GDDR6_CH_A",
        "voltage": "1.35V",
        "bandwidth": "320 GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 425.0,134.0 L 425.0,129.0 L 426.4,126.6 L 427.1,126.1 L 427.1,124.5 L 426.4,124.0 L 423.6,122.4 L 422.9,121.9 L 422.9,120.3 L 423.6,119.8 L 426.4,118.2 L 427.1,117.7 L 427.1,116.1 L 426.4,115.6 L 423.6,114.0 L 422.9,113.5 L 422.9,111.9 L 423.6,111.4 L 425.0,109.0 L 425.0,104.0",
          "M 500.0,134.0 L 500.0,129.0 L 501.4,126.6 L 502.1,126.1 L 502.1,124.5 L 501.4,124.0 L 498.6,122.4 L 497.9,121.9 L 497.9,120.3 L 498.6,119.8 L 501.4,118.2 L 502.1,117.7 L 502.1,116.1 L 501.4,115.6 L 498.6,114.0 L 497.9,113.5 L 497.9,111.9 L 498.6,111.4 L 500.0,109.0 L 500.0,104.0",
          "M 555.0,134.0 L 555.0,129.0 L 556.4,126.6 L 557.1,126.1 L 557.1,124.5 L 556.4,124.0 L 553.6,122.4 L 552.9,121.9 L 552.9,120.3 L 553.6,119.8 L 556.4,118.2 L 557.1,117.7 L 557.1,116.1 L 556.4,115.6 L 553.6,114.0 L 552.9,113.5 L 552.9,111.9 L 553.6,111.4 L 555.0,109.0 L 555.0,104.0"
        ],
        "vias": [
          [
            445,
            120
          ]
        ],
        "description": "32-bit GDDR6 channels routed directly from upper MCD memory controllers."
      },
      {
        "id": "amd_mem_l",
        "name": "MCDs ↔ Left GDDR6 Bank (128-bit)",
        "busType": "memory",
        "from": "amd_die",
        "to": "amd_vram_l",
        "signalLabel": "GDDR6_CH_B",
        "voltage": "1.35V",
        "bandwidth": "320 GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 386.0,175.0 L 377.0,175.0 L 373.6,176.4 L 372.9,177.1 L 370.1,177.1 L 369.4,176.4 L 366.6,173.6 L 365.9,172.9 L 363.1,172.9 L 362.4,173.6 L 359.6,176.4 L 358.9,177.1 L 356.1,177.1 L 355.4,176.4 L 352.6,173.6 L 351.9,172.9 L 349.1,172.9 L 348.4,173.6 L 345.0,175.0 L 336.0,175.0",
          "M 386.0,240.0 L 377.0,240.0 L 373.6,241.4 L 372.9,242.1 L 370.1,242.1 L 369.4,241.4 L 366.6,238.6 L 365.9,237.9 L 363.1,237.9 L 362.4,238.6 L 359.6,241.4 L 358.9,242.1 L 356.1,242.1 L 355.4,241.4 L 352.6,238.6 L 351.9,237.9 L 349.1,237.9 L 348.4,238.6 L 345.0,240.0 L 336.0,240.0",
          "M 386.0,305.0 L 377.0,305.0 L 373.6,306.4 L 372.9,307.1 L 370.1,307.1 L 369.4,306.4 L 366.6,303.6 L 365.9,302.9 L 363.1,302.9 L 362.4,303.6 L 359.6,306.4 L 358.9,307.1 L 356.1,307.1 L 355.4,306.4 L 352.6,303.6 L 351.9,302.9 L 349.1,302.9 L 348.4,303.6 L 345.0,305.0 L 336.0,305.0"
        ],
        "vias": [
          [
            360,
            210
          ]
        ],
        "description": "Left 128-bit GDDR6 channel traces."
      },
      {
        "id": "amd_mem_r",
        "name": "MCDs ↔ Right GDDR6 Bank (128-bit)",
        "busType": "memory",
        "from": "amd_die",
        "to": "amd_vram_r",
        "signalLabel": "GDDR6_CH_C",
        "voltage": "1.35V",
        "bandwidth": "320 GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 596.0,175.0 L 605.0,175.0 L 608.4,176.4 L 609.1,177.1 L 611.9,177.1 L 612.6,176.4 L 615.4,173.6 L 616.1,172.9 L 618.9,172.9 L 619.6,173.6 L 622.4,176.4 L 623.1,177.1 L 625.9,177.1 L 626.6,176.4 L 629.4,173.6 L 630.1,172.9 L 632.9,172.9 L 633.6,173.6 L 637.0,175.0 L 646.0,175.0",
          "M 596.0,240.0 L 605.0,240.0 L 608.4,241.4 L 609.1,242.1 L 611.9,242.1 L 612.6,241.4 L 615.4,238.6 L 616.1,237.9 L 618.9,237.9 L 619.6,238.6 L 622.4,241.4 L 623.1,242.1 L 625.9,242.1 L 626.6,241.4 L 629.4,238.6 L 630.1,237.9 L 632.9,237.9 L 633.6,238.6 L 637.0,240.0 L 646.0,240.0",
          "M 596.0,305.0 L 605.0,305.0 L 608.4,306.4 L 609.1,307.1 L 611.9,307.1 L 612.6,306.4 L 615.4,303.6 L 616.1,302.9 L 618.9,302.9 L 619.6,303.6 L 622.4,306.4 L 623.1,307.1 L 625.9,307.1 L 626.6,306.4 L 629.4,303.6 L 630.1,302.9 L 632.9,302.9 L 633.6,303.6 L 637.0,305.0 L 646.0,305.0"
        ],
        "vias": [
          [
            620,
            210
          ]
        ],
        "description": "Right 128-bit GDDR6 channel traces."
      },
      {
        "id": "amd_pcie_bus",
        "name": "PCIe 4.0 x16 Fingers ↔ Navi 31",
        "busType": "pcie",
        "from": "amd_pcie",
        "to": "amd_die",
        "signalLabel": "PCIE4_X16",
        "voltage": "0.8V Diff",
        "bandwidth": "64 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 276.5,444.0 L 278.8,399.3 L 289.3,389.3 L 433.3,389.3 L 442.7,379.3 L 440.5,344.0",
          "M 280.3,444.0 L 281.6,402.0 L 292.0,392.0 L 436.0,392.0 L 445.6,382.0 L 444.3,344.0",
          "M 284.1,444.0 L 284.5,404.7 L 294.7,394.7 L 438.7,394.7 L 448.5,384.7 L 448.1,344.0",
          "M 287.9,444.0 L 287.5,407.3 L 297.3,397.3 L 441.3,397.3 L 451.4,387.3 L 451.9,344.0",
          "M 291.7,444.0 L 290.4,410.0 L 300.0,400.0 L 444.0,400.0 L 454.3,390.0 L 455.7,344.0",
          "M 295.5,444.0 L 293.4,412.7 L 302.7,402.7 L 446.7,402.7 L 457.2,392.7 L 459.5,344.0"
        ],
        "vias": [
          [
            450,
            396
          ]
        ],
        "description": "16 PCIe 4.0 differential lane pairs."
      },
      {
        "id": "amd_disp_bus",
        "name": "GCD Display Engine → DP 2.1 / USB-C",
        "busType": "io",
        "from": "amd_die",
        "to": "amd_io",
        "signalLabel": "DP21_USBC_OUT",
        "voltage": "0.8V Diff",
        "bandwidth": "54 Gbps",
        "impedance": "100 Ω Diff",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 386.0,208.2 L 114.0,208.2 L 94.0,208.2 L 76.0,208.2",
          "M 386.0,202.8 L 114.0,202.8 L 94.0,202.8 L 76.0,202.8",
          "M 386.0,197.2 L 114.0,197.2 L 94.0,197.2 L 76.0,197.2",
          "M 386.0,191.8 L 114.0,191.8 L 94.0,191.8 L 76.0,191.8"
        ],
        "vias": [
          [
            104,
            200
          ]
        ],
        "description": "DisplayPort 2.1 and USB-C DP Alt-Mode differential lanes."
      },
      {
        "id": "amd_ctrl",
        "name": "PWM ↔ VBIOS ↔ VRM Telemetry",
        "busType": "control",
        "from": "amd_pwm",
        "to": "amd_vbios",
        "signalLabel": "SVID_SPI",
        "voltage": "1.8V / 3.3V",
        "bandwidth": "I2C + SPI",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 886.0,172.0 L 844.0,172.0",
          "M 910.0,198.0 L 910.0,250.0"
        ],
        "vias": [
          [
            868,
            172
          ]
        ],
        "description": "Controls VRM boost states and VBIOS firmware lookup."
      }
    ]
  },
  {
    "id": "rtx_4070s_pcb",
    "platform": "pc",
    "boardType": "gpu",
    "boardTypeLabel": "GPU",
    "name": "RTX 4070 Super Short PCB",
    "subtitle": "Compact 192-Bit GDDR6X Short-Length GPU Board",
    "essentialSummary": "Short-length 220W desktop GPU PCB routing 192-bit GDDR6X PAM4 (504 GB/s) across 6 VRAM ICs, powered by a 10-phase VRM and single 16-pin 12VHPWR connector.",
    "tdpPower": "220W TGP (12VHPWR)",
    "peakBandwidth": "504 GB/s GDDR6X + 64 GB/s PCIe 4",
    "voltageRails": "+12V_IN / 1.05V NVVDD / 1.35V GDDR6X",
    "formFactor": "Short-Length Dual-Fan PCB (195 × 112 mm)",
    "socket": "AD104 FCBGA Package",
    "layers": "10-Layer High-Density PCB",
    "chipset": "6× GDDR6X + 10-Phase VRM",
    "width": 720,
    "height": 450,
    "pcbBounds": {
      "x": 10,
      "y": 10,
      "w": 700,
      "h": 420,
      "rx": 12
    },
    "audioMoat": "",
    "components": [
      {
        "id": "g4070_io",
        "designator": "J_DISP",
        "name": "Display Outputs (3× DP 1.4a + HDMI 2.1a)",
        "category": "io",
        "kind": "display_io",
        "x": 24,
        "y": 54,
        "w": 50,
        "h": 290,
        "rotation": 0.0,
        "voltage": "3.3V / 5V",
        "bandwidth": "HBR3 + HDMI 48G",
        "pins": "3× DP + 1× HDMI",
        "summary": "Display output bracket with ESD diode arrays.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "g4070_pcie",
        "designator": "J_PCIE",
        "name": "PCIe 4.0 x16 Gold Edge Fingers",
        "category": "expansion",
        "kind": "pcie_fingers",
        "x": 112,
        "y": 394,
        "w": 332,
        "h": 34,
        "rotation": 0.0,
        "voltage": "12V + 3.3V",
        "bandwidth": "PCIe 4.0 x16 (64 GB/s)",
        "pins": "164 Fingers",
        "summary": "Primary PCIe x16 edge connector.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "g4070_16pin",
        "designator": "J_12VHPWR",
        "name": "12VHPWR 16-Pin Power Input (220W)",
        "category": "power",
        "kind": "eps_8",
        "x": 554,
        "y": 32,
        "w": 92,
        "h": 40,
        "rotation": 0.0,
        "voltage": "+12V DC (220W)",
        "bandwidth": "600W Rated Header",
        "pins": "16 Pins",
        "summary": "Compact single 16-pin +12V power header.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "g4070_vrm",
        "designator": "VRM_10PH",
        "name": "10-Phase Core + Memory VRM Bank",
        "category": "power",
        "kind": "vrm_bank",
        "x": 122,
        "y": 86,
        "w": 68,
        "h": 250,
        "rotation": 0.0,
        "voltage": "12V → 0.75–1.10V",
        "bandwidth": "10× 50A DrMOS",
        "pins": "10 Phases",
        "summary": "Compact 10-phase VRM supplying AD104 core and GDDR6X memory.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "VRM PLATE",
        "meta": {
          "orientation": "vertical",
          "phases": 10
        }
      },
      {
        "id": "g4070_die",
        "designator": "U_AD104",
        "name": "AD104 Monolithic GPU Die",
        "category": "compute",
        "kind": "gpu_die",
        "x": 316,
        "y": 128,
        "w": 178,
        "h": 178,
        "rotation": 0.0,
        "voltage": "0.80–1.10V",
        "bandwidth": "504 GB/s GDDR6X + PCIe 4 x16",
        "pins": "FCBGA-2228",
        "summary": "4nm Ada Lovelace GPU die with 7,168 CUDA cores and 192-bit memory interface.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "g4070_vram_t",
        "designator": "VRAM_TOP",
        "name": "GDDR6X Top Pair (2× 2GB 32-bit ICs)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 316,
        "y": 54,
        "w": 178,
        "h": 48,
        "rotation": 0.0,
        "voltage": "1.35V PAM4",
        "bandwidth": "21 Gbps / pin",
        "pins": "2× FBGA",
        "summary": "Top 64-bit slice of the 192-bit GDDR6X frame buffer.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "horizontal",
          "chips": 2
        }
      },
      {
        "id": "g4070_vram_r",
        "designator": "VRAM_RIGHT",
        "name": "GDDR6X Right Bank (4× 2GB ICs)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 522,
        "y": 92,
        "w": 52,
        "h": 240,
        "rotation": 0.0,
        "voltage": "1.35V PAM4",
        "bandwidth": "21 Gbps / pin",
        "pins": "4× FBGA",
        "summary": "Right 128-bit GDDR6X bank completing 12GB 192-bit pool.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "vertical",
          "chips": 4
        }
      },
      {
        "id": "g4070_pwm",
        "designator": "U_PWM",
        "name": "uP9512R PWM Controller",
        "category": "power",
        "kind": "ic_qfp",
        "x": 614,
        "y": 134,
        "w": 46,
        "h": 46,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "SMBus / I2C",
        "pins": "48-Pin QFN",
        "summary": "Regulates 10-phase GPU VRM power states.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "g4070_vbios",
        "designator": "U_VBIOS",
        "name": "8Mb SPI VBIOS Flash",
        "category": "control",
        "kind": "ic_qfp",
        "x": 616,
        "y": 226,
        "w": 42,
        "h": 38,
        "rotation": 0.0,
        "voltage": "1.8V",
        "bandwidth": "Quad-SPI",
        "pins": "8-Pin SOIC",
        "summary": "Stores GPU firmware and boost tables.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "g4070_pwr",
        "name": "12VHPWR → VRM → AD104 GPU Core",
        "busType": "power",
        "from": "g4070_16pin",
        "to": "g4070_die",
        "signalLabel": "+12V_TO_NVVDD",
        "voltage": "12V → 1.0V",
        "bandwidth": "220W",
        "impedance": "2oz Copper",
        "layer": "power",
        "width": 3.4,
        "paths": [
          "M 554.0,57.0 L 169.5,55.6 L 160.0,65.5 L 161.0,86.0",
          "M 554.0,52.0 L 166.0,52.0 L 156.0,62.0 L 156.0,86.0",
          "M 554.0,47.0 L 162.5,48.4 L 152.1,58.5 L 151.0,86.0",
          "M 190.0,202.0 L 316.0,202.0",
          "M 190.0,209.0 L 316.0,209.0",
          "M 190.0,216.0 L 316.0,216.0",
          "M 190.0,223.0 L 316.0,223.0",
          "M 190.0,230.0 L 316.0,230.0"
        ],
        "vias": [
          [
            156,
            70
          ],
          [
            248,
            216
          ]
        ],
        "description": "High-current +12V feed through the 10-phase VRM to the AD104 die."
      },
      {
        "id": "g4070_mem_t",
        "name": "AD104 ↔ Top GDDR6X (64-bit PAM4)",
        "busType": "memory",
        "from": "g4070_die",
        "to": "g4070_vram_t",
        "signalLabel": "GDDR6X_64B",
        "voltage": "1.35V PAM4",
        "bandwidth": "168 GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 364.0,128.0 L 364.0,123.9 L 365.4,121.6 L 366.1,121.2 L 366.1,119.7 L 365.4,119.4 L 362.6,117.9 L 361.9,117.5 L 361.9,116.1 L 362.6,115.7 L 365.4,114.3 L 366.1,113.9 L 366.1,112.5 L 365.4,112.1 L 362.6,110.6 L 361.9,110.3 L 361.9,108.8 L 362.6,108.4 L 364.0,106.1 L 364.0,102.0",
          "M 446.0,128.0 L 446.0,123.9 L 447.4,121.6 L 448.1,121.2 L 448.1,119.7 L 447.4,119.4 L 444.6,117.9 L 443.9,117.5 L 443.9,116.1 L 444.6,115.7 L 447.4,114.3 L 448.1,113.9 L 448.1,112.5 L 447.4,112.1 L 444.6,110.6 L 443.9,110.3 L 443.9,108.8 L 444.6,108.4 L 446.0,106.1 L 446.0,102.0"
        ],
        "vias": [
          [
            405,
            115
          ]
        ],
        "description": "Matched PAM4 traces to the upper 2 GDDR6X chips."
      },
      {
        "id": "g4070_mem_r",
        "name": "AD104 ↔ Right GDDR6X (128-bit PAM4)",
        "busType": "memory",
        "from": "g4070_die",
        "to": "g4070_vram_r",
        "signalLabel": "GDDR6X_128B",
        "voltage": "1.35V PAM4",
        "bandwidth": "336 GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 494.0,152.0 L 498.7,152.0 L 500.9,153.3 L 501.3,153.9 L 502.9,153.9 L 503.3,153.3 L 504.9,150.7 L 505.3,150.1 L 506.8,150.1 L 507.2,150.7 L 508.8,153.3 L 509.2,153.9 L 510.7,153.9 L 511.1,153.3 L 512.7,150.7 L 513.1,150.1 L 514.7,150.1 L 515.1,150.7 L 517.3,152.0 L 522.0,152.0",
          "M 494.0,198.0 L 498.7,198.0 L 500.9,199.3 L 501.3,199.9 L 502.9,199.9 L 503.3,199.3 L 504.9,196.7 L 505.3,196.1 L 506.8,196.1 L 507.2,196.7 L 508.8,199.3 L 509.2,199.9 L 510.7,199.9 L 511.1,199.3 L 512.7,196.7 L 513.1,196.1 L 514.7,196.1 L 515.1,196.7 L 517.3,198.0 L 522.0,198.0",
          "M 494.0,244.0 L 498.7,244.0 L 500.9,245.3 L 501.3,245.9 L 502.9,245.9 L 503.3,245.3 L 504.9,242.7 L 505.3,242.1 L 506.8,242.1 L 507.2,242.7 L 508.8,245.3 L 509.2,245.9 L 510.7,245.9 L 511.1,245.3 L 512.7,242.7 L 513.1,242.1 L 514.7,242.1 L 515.1,242.7 L 517.3,244.0 L 522.0,244.0",
          "M 494.0,286.0 L 498.7,286.0 L 500.9,287.3 L 501.3,287.9 L 502.9,287.9 L 503.3,287.3 L 504.9,284.7 L 505.3,284.1 L 506.8,284.1 L 507.2,284.7 L 508.8,287.3 L 509.2,287.9 L 510.7,287.9 L 511.1,287.3 L 512.7,284.7 L 513.1,284.1 L 514.7,284.1 L 515.1,284.7 L 517.3,286.0 L 522.0,286.0"
        ],
        "vias": [
          [
            508,
            216
          ]
        ],
        "description": "Matched PAM4 traces to the right 4 GDDR6X chips."
      },
      {
        "id": "g4070_pcie_bus",
        "name": "PCIe 4.0 x16 Fingers ↔ AD104",
        "busType": "pcie",
        "from": "g4070_pcie",
        "to": "g4070_die",
        "signalLabel": "PCIE4_X16",
        "voltage": "0.8V Diff",
        "bandwidth": "64 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 270.4,394.0 L 272.2,348.6 L 282.6,338.6 L 358.6,338.6 L 367.9,328.6 L 366.4,306.0",
          "M 274.2,394.0 L 275.1,351.3 L 285.3,341.3 L 361.3,341.3 L 371.0,331.3 L 370.2,306.0",
          "M 278.0,394.0 L 278.0,354.0 L 288.0,344.0 L 364.0,344.0 L 374.0,334.0 L 374.0,306.0",
          "M 281.8,394.0 L 280.9,356.7 L 290.7,346.7 L 366.7,346.7 L 377.0,336.7 L 377.8,306.0",
          "M 285.6,394.0 L 283.9,359.4 L 293.4,349.4 L 369.4,349.4 L 379.9,339.4 L 381.6,306.0"
        ],
        "vias": [
          [
            374,
            344
          ]
        ],
        "description": "16 differential PCIe 4.0 lanes."
      },
      {
        "id": "g4070_disp_bus",
        "name": "AD104 Display Engine → DP / HDMI",
        "busType": "io",
        "from": "g4070_die",
        "to": "g4070_io",
        "signalLabel": "DP14_HDMI21",
        "voltage": "0.8V Diff",
        "bandwidth": "48 Gbps",
        "impedance": "100 Ω Diff",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 316.0,186.2 L 102.0,186.2 L 86.0,186.2 L 74.0,186.2",
          "M 316.0,180.8 L 102.0,180.8 L 86.0,180.8 L 74.0,180.8",
          "M 316.0,175.2 L 102.0,175.2 L 86.0,175.2 L 74.0,175.2",
          "M 316.0,169.8 L 102.0,169.8 L 86.0,169.8 L 74.0,169.8"
        ],
        "vias": [
          [
            94,
            178
          ]
        ],
        "description": "Differential display links to rear ports."
      },
      {
        "id": "g4070_ctrl_bus",
        "name": "PWM ↔ VBIOS ↔ VRM Control",
        "busType": "control",
        "from": "g4070_pwm",
        "to": "g4070_vbios",
        "signalLabel": "I2C_SPI_PWM",
        "voltage": "1.8V / 3.3V",
        "bandwidth": "Telemetry",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 637.0,180.0 L 637.0,226.0",
          "M 614.0,156.0 L 599.6,156.0 L 590.0,146.4 L 590.0,72.0 L 580.0,62.0 L 199.6,62.0 L 190.0,71.6 L 190.0,86.0"
        ],
        "vias": [
          [
            590,
            100
          ]
        ],
        "description": "Connects PWM telemetry and VBIOS SPI."
      }
    ]
  },
  {
    "id": "h100_sxm_gpu",
    "platform": "pc",
    "boardType": "gpu",
    "boardTypeLabel": "GPU",
    "name": "H100 SXM5 AI Accelerator",
    "subtitle": "700W CoWoS Interposer GPU with 6× HBM3 & 900 GB/s NVLink 4",
    "essentialSummary": "700W data-center AI accelerator powered by 48V busbars, 32 VRM phases, CoWoS silicon interposer linking GH100 to 80GB HBM3 (3.35 TB/s), and 900 GB/s NVLink 4 mezzanine.",
    "tdpPower": "700W TDP (48V Rack Busbar)",
    "peakBandwidth": "3.35 TB/s HBM3 + 900 GB/s NVLink 4",
    "voltageRails": "48V DC → 0.85V Core / 1.1V HBM3",
    "formFactor": "OAM / SXM5 Server Mezzanine (165 × 102 mm)",
    "socket": "SXM5 High-Speed Mezzanine",
    "layers": "18-Layer Megtron-7 + CoWoS Interposer",
    "chipset": "GH100 + 80GB HBM3 + 32-Ph VRM",
    "width": 860,
    "height": 490,
    "pcbBounds": {
      "x": 10,
      "y": 10,
      "w": 840,
      "h": 468,
      "rx": 12
    },
    "audioMoat": "",
    "components": [
      {
        "id": "h100_pwr",
        "designator": "J_48V_BUS",
        "name": "48V Busbar & Hot-Swap Input Pads (700W)",
        "category": "power",
        "kind": "gold_pads",
        "x": 56,
        "y": 30,
        "w": 748,
        "h": 44,
        "rotation": 0.0,
        "voltage": "48V–54V DC (700W)",
        "bandwidth": "Server Rack Busbar",
        "pins": "Heavy Copper Lugs",
        "summary": "48V data-center input busbar feeding high-efficiency 48V→12V→0.85V intermediate bus converters.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "h100_vrm_l",
        "designator": "VRM_48V_L",
        "name": "Left 16-Phase 48V→Core Buck VRM",
        "category": "power",
        "kind": "vrm_bank",
        "x": 44,
        "y": 104,
        "w": 72,
        "h": 290,
        "rotation": 0.0,
        "voltage": "48V → 0.85V",
        "bandwidth": "16× 60A Vertical Power",
        "pins": "16 Phases",
        "summary": "High-density 48V step-down VRM array supplying hundreds of amps to Tensor Cores.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "LIQUID COLDPLATE",
        "meta": {
          "orientation": "vertical",
          "phases": 16
        }
      },
      {
        "id": "h100_vrm_r",
        "designator": "VRM_48V_R",
        "name": "Right 16-Phase Core + HBM VRM",
        "category": "power",
        "kind": "vrm_bank",
        "x": 744,
        "y": 104,
        "w": 72,
        "h": 290,
        "rotation": 0.0,
        "voltage": "48V → 0.85V / 1.1V",
        "bandwidth": "16× 60A Vertical Power",
        "pins": "16 Phases",
        "summary": "Right VRM bank supplying GH100 core and 6× HBM3 memory stacks.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "LIQUID COLDPLATE",
        "meta": {
          "orientation": "vertical",
          "phases": 16
        }
      },
      {
        "id": "h100_die",
        "designator": "U_GH100",
        "name": "GH100 Hopper Compute Die (CoWoS Silicon Interposer)",
        "category": "compute",
        "kind": "gpu_die",
        "x": 316,
        "y": 136,
        "w": 228,
        "h": 228,
        "rotation": 0.0,
        "voltage": "0.85V Core",
        "bandwidth": "3.35 TB/s HBM3 + 900 GB/s NVLink 4",
        "pins": "CoWoS Interposer",
        "summary": "80-billion-transistor Hopper AI GPU die bonded to a silicon interposer alongside six HBM3 stacks.",
        "details": {
          "Transistors": "80 Billion (4N)",
          "HBM3": "80GB / 3.35 TB/s",
          "NVLink 4": "18 Links (900 GB/s)",
          "TDP": "700W"
        },
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "h100_hbm_l",
        "designator": "HBM3_0_2",
        "name": "3× HBM3 8-Hi Stacks (Left Interposer)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 216,
        "y": 130,
        "w": 62,
        "h": 240,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "1.67 TB/s (3× 1024-bit)",
        "pins": "3× CoWoS Stacks",
        "summary": "Three vertically stacked HBM3 modules connected via microscopic silicon interposer wires.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "vertical",
          "chips": 3
        }
      },
      {
        "id": "h100_hbm_r",
        "designator": "HBM3_3_5",
        "name": "3× HBM3 8-Hi Stacks (Right Interposer)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 582,
        "y": 130,
        "w": 62,
        "h": 240,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "1.67 TB/s (3× 1024-bit)",
        "pins": "3× CoWoS Stacks",
        "summary": "Right three HBM3 stacks completing 80GB 5120-bit aggregate memory.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "vertical",
          "chips": 3
        }
      },
      {
        "id": "h100_sxm_nv",
        "designator": "J_SXM5_NVL",
        "name": "SXM5 Mezzanine Connector (18× NVLink 4 + PCIe 5 x16)",
        "category": "expansion",
        "kind": "pcie_fingers",
        "x": 120,
        "y": 424,
        "w": 620,
        "h": 44,
        "rotation": 0.0,
        "voltage": "0.8V PAM4",
        "bandwidth": "900 GB/s NVLink + 128 GB/s PCIe 5",
        "pins": "High-Speed Mezzanine",
        "summary": "Bottom mezzanine connector array linking directly to NVSwitch fabric and host PCIe 5.0 root complex.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "h100_bmc",
        "designator": "U_ROT_BMC",
        "name": "Hardware Root-of-Trust & Telemetry MCU",
        "category": "control",
        "kind": "ic_qfp",
        "x": 148,
        "y": 120,
        "w": 44,
        "h": 44,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "I2C / SPI / SMBus",
        "pins": "QFN-48",
        "summary": "Performs secure firmware attestation, thermal telemetry, and power capping.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "h100_48v_bus",
        "name": "48V Busbar → Left & Right VRM → GH100 Core",
        "busType": "power",
        "from": "h100_pwr",
        "to": "h100_die",
        "signalLabel": "48V_TO_0.85V_700W",
        "voltage": "48V → 0.85V",
        "bandwidth": "700W Continuous",
        "impedance": "3oz Heavy Copper",
        "layer": "power",
        "width": 3.8,
        "paths": [
          "M 89.0,74.0 L 89.0,104.0",
          "M 83.0,74.0 L 83.0,104.0",
          "M 77.0,74.0 L 77.0,104.0",
          "M 71.0,74.0 L 71.0,104.0",
          "M 789.0,74.0 L 789.0,104.0",
          "M 783.0,74.0 L 783.0,104.0",
          "M 777.0,74.0 L 777.0,104.0",
          "M 771.0,74.0 L 771.0,104.0",
          "M 116.0,236.0 L 189.9,239.6 L 199.9,250.1 L 199.9,270.1 L 209.9,279.7 L 316.0,276.0",
          "M 116.0,243.0 L 185.0,244.8 L 194.9,255.1 L 194.9,275.1 L 204.9,284.9 L 316.0,283.0",
          "M 116.0,250.0 L 180.0,250.0 L 190.0,260.0 L 190.0,280.0 L 200.0,290.0 L 316.0,290.0",
          "M 116.0,257.0 L 175.1,255.2 L 185.1,264.9 L 185.1,284.9 L 195.0,295.1 L 316.0,297.0",
          "M 116.0,264.0 L 170.1,260.5 L 180.1,269.9 L 180.1,289.9 L 190.1,300.2 L 316.0,304.0",
          "M 744.0,264.0 L 689.9,260.5 L 679.9,269.9 L 679.9,289.9 L 669.9,300.2 L 544.0,304.0",
          "M 744.0,257.0 L 684.9,255.2 L 674.9,264.9 L 674.9,284.9 L 665.0,295.1 L 544.0,297.0",
          "M 744.0,250.0 L 680.0,250.0 L 670.0,260.0 L 670.0,280.0 L 660.0,290.0 L 544.0,290.0",
          "M 744.0,243.0 L 675.0,244.8 L 665.1,255.1 L 665.1,275.1 L 655.1,284.9 L 544.0,283.0",
          "M 744.0,236.0 L 670.1,239.6 L 660.1,250.1 L 660.1,270.1 L 650.1,279.7 L 544.0,276.0"
        ],
        "vias": [
          [
            80,
            88
          ],
          [
            780,
            88
          ]
        ],
        "description": "Steps 48V rack power down through 32 phases to deliver ~800A into the GH100 package."
      },
      {
        "id": "h100_hbm_l_bus",
        "name": "GH100 ↔ Left 3× HBM3 (3072-bit CoWoS)",
        "busType": "memory",
        "from": "h100_die",
        "to": "h100_hbm_l",
        "signalLabel": "COWOS_HBM3_L",
        "voltage": "0.4V–1.1V",
        "bandwidth": "1.67 TB/s",
        "impedance": "Silicon Interposer",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 316.0,180.8 L 278.0,180.8",
          "M 316.0,176.2 L 278.0,176.2",
          "M 316.0,171.8 L 278.0,171.8",
          "M 316.0,167.2 L 278.0,167.2",
          "M 316.0,256.8 L 278.0,256.8",
          "M 316.0,252.2 L 278.0,252.2",
          "M 316.0,247.8 L 278.0,247.8",
          "M 316.0,243.2 L 278.0,243.2",
          "M 316.0,332.8 L 278.0,332.8",
          "M 316.0,328.2 L 278.0,328.2",
          "M 316.0,323.8 L 278.0,323.8",
          "M 316.0,319.2 L 278.0,319.2"
        ],
        "vias": [],
        "description": "3072 parallel micro-traces etched in silicon interposer to left HBM3 stacks."
      },
      {
        "id": "h100_hbm_r_bus",
        "name": "GH100 ↔ Right 3× HBM3 (3072-bit CoWoS)",
        "busType": "memory",
        "from": "h100_die",
        "to": "h100_hbm_r",
        "signalLabel": "COWOS_HBM3_R",
        "voltage": "0.4V–1.1V",
        "bandwidth": "1.67 TB/s",
        "impedance": "Silicon Interposer",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 544.0,167.2 L 582.0,167.2",
          "M 544.0,171.8 L 582.0,171.8",
          "M 544.0,176.2 L 582.0,176.2",
          "M 544.0,180.8 L 582.0,180.8",
          "M 544.0,243.2 L 582.0,243.2",
          "M 544.0,247.8 L 582.0,247.8",
          "M 544.0,252.2 L 582.0,252.2",
          "M 544.0,256.8 L 582.0,256.8",
          "M 544.0,319.2 L 582.0,319.2",
          "M 544.0,323.8 L 582.0,323.8",
          "M 544.0,328.2 L 582.0,328.2",
          "M 544.0,332.8 L 582.0,332.8"
        ],
        "vias": [],
        "description": "3072 parallel micro-traces etched in silicon interposer to right HBM3 stacks."
      },
      {
        "id": "h100_nvlink",
        "name": "GH100 ↔ SXM5 Mezzanine (900 GB/s NVLink 4 + PCIe 5)",
        "busType": "pcie",
        "from": "h100_die",
        "to": "h100_sxm_nv",
        "signalLabel": "NVLINK4_PAM4_900G",
        "voltage": "0.8V PAM4",
        "bandwidth": "900 GB/s + 128 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 373.8,364.0 L 373.8,424.0",
          "M 368.2,364.0 L 368.2,424.0",
          "M 362.8,364.0 L 362.8,424.0",
          "M 357.2,364.0 L 357.2,424.0",
          "M 351.8,364.0 L 351.8,424.0",
          "M 346.2,364.0 L 346.2,424.0",
          "M 513.8,364.0 L 513.8,424.0",
          "M 508.2,364.0 L 508.2,424.0",
          "M 502.8,364.0 L 502.8,424.0",
          "M 497.2,364.0 L 497.2,424.0",
          "M 491.8,364.0 L 491.8,424.0",
          "M 486.2,364.0 L 486.2,424.0"
        ],
        "vias": [
          [
            360,
            396
          ],
          [
            500,
            396
          ]
        ],
        "description": "18× 100G PAM4 NVLink 4 links + PCIe 5.0 x16 routing to the SXM5 baseboard."
      },
      {
        "id": "h100_rot_ctrl",
        "name": "Root-of-Trust MCU ↔ GH100 & VRMs",
        "busType": "control",
        "from": "h100_bmc",
        "to": "h100_die",
        "signalLabel": "ROT_SPI_SMBUS",
        "voltage": "1.8V / 3.3V",
        "bandwidth": "Attestation",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 192.0,142.0 L 316.0,142.0",
          "M 148.0,142.0 L 116.0,142.0"
        ],
        "vias": [
          [
            204,
            142
          ]
        ],
        "description": "Cryptographic attestation and power telemetry bus."
      }
    ]
  },
  {
    "id": "mobile_mxm_gpu",
    "platform": "mobile",
    "boardType": "gpu",
    "boardTypeLabel": "GPU",
    "name": "RTX 4090 Mobile MXM Module",
    "subtitle": "175W Laptop Discrete GPU Card (256-Bit GDDR6 + 19V VRM)",
    "essentialSummary": "Compact 82×105 mm laptop discrete GPU module stepping 19V battery/adapter rail through an 8-phase thin VRM to power AD103M and 16GB 256-bit GDDR6 (576 GB/s) over PCIe 4.0 x8.",
    "tdpPower": "80W–175W TGP (Dynamic Boost)",
    "peakBandwidth": "576 GB/s GDDR6 + 32 GB/s PCIe 4 x8",
    "voltageRails": "19V_IN / 0.9V NVVDD / 1.25V GDDR6",
    "formFactor": "MXM 3.1 Type-B (82 × 105 mm)",
    "socket": "314-Pin MXM Edge Slot",
    "layers": "12-Layer High-Density Mobile PCB",
    "chipset": "AD103M + 8× GDDR6 + 8-Ph VRM",
    "width": 660,
    "height": 420,
    "pcbBounds": {
      "x": 12,
      "y": 12,
      "w": 636,
      "h": 396,
      "rx": 10
    },
    "audioMoat": "",
    "components": [
      {
        "id": "mxm_edge",
        "designator": "J_MXM31",
        "name": "MXM 3.1 Gold Edge Connector (PCIe 4.0 x8 + eDP)",
        "category": "expansion",
        "kind": "pcie_fingers",
        "x": 76,
        "y": 360,
        "w": 520,
        "h": 36,
        "rotation": 0.0,
        "voltage": "19V_IN / 3.3V",
        "bandwidth": "PCIe 4.0 x8 + 4× Display",
        "pins": "314 Gold Fingers",
        "summary": "Modular laptop graphics card edge connector carrying 19V laptop DC rail, PCIe x8 host link, and eDP/HDMI display outputs.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mxm_vrm",
        "designator": "VRM_8PH",
        "name": "8-Phase Low-Profile 19V→Core Buck VRM",
        "category": "power",
        "kind": "vrm_bank",
        "x": 46,
        "y": 62,
        "w": 68,
        "h": 250,
        "rotation": 0.0,
        "voltage": "19V → 0.75–1.02V",
        "bandwidth": "8× 50A Thin DrMOS",
        "pins": "8 Phases",
        "summary": "Ultra-thin 8-phase VRM stepping 19V laptop battery/AC rail directly down to GPU core voltage.",
        "details": {},
        "hasHeatsink": true,
        "heatsinkLabel": "VAPOR PLATE",
        "meta": {}
      },
      {
        "id": "mxm_die",
        "designator": "U_AD103M",
        "name": "AD103 Mobile GPU Die (9,728 Cores)",
        "category": "compute",
        "kind": "gpu_die",
        "x": 232,
        "y": 108,
        "w": 178,
        "h": 178,
        "rotation": 0.0,
        "voltage": "0.75–1.02V",
        "bandwidth": "576 GB/s GDDR6 + PCIe 4 x8",
        "pins": "FCBGA",
        "summary": "Binned high-efficiency mobile GPU die tuned for 150W–175W laptop thermal envelopes.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "mxm_vram_t",
        "designator": "VRAM_TOP",
        "name": "GDDR6 Top Bank (4× 2GB Low-Power)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 214,
        "y": 34,
        "w": 214,
        "h": 48,
        "rotation": 0.0,
        "voltage": "1.25V",
        "bandwidth": "18 Gbps / pin",
        "pins": "4× FBGA",
        "summary": "Top 128-bit GDDR6 bank.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "horizontal",
          "chips": 4
        }
      },
      {
        "id": "mxm_vram_r",
        "designator": "VRAM_RIGHT",
        "name": "GDDR6 Right Bank (4× 2GB Low-Power)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 448,
        "y": 86,
        "w": 52,
        "h": 224,
        "rotation": 0.0,
        "voltage": "1.25V",
        "bandwidth": "18 Gbps / pin",
        "pins": "4× FBGA",
        "summary": "Right 128-bit GDDR6 bank completing 16GB 256-bit VRAM.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "vertical",
          "chips": 4
        }
      },
      {
        "id": "mxm_ctrl",
        "designator": "U_PWM_ROM",
        "name": "PWM + 8Mb VBIOS + Dynamic Boost MCU",
        "category": "control",
        "kind": "ic_qfp",
        "x": 542,
        "y": 134,
        "w": 54,
        "h": 72,
        "rotation": 0.0,
        "voltage": "3.3V / 1.8V",
        "bandwidth": "SMBus Dynamic Boost",
        "pins": "QFN + SOIC",
        "summary": "Coordinates Dynamic Boost power sharing between laptop CPU and GPU.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "mxm_pwr",
        "name": "19V MXM Input → 8-Phase VRM → AD103M Core",
        "busType": "power",
        "from": "mxm_edge",
        "to": "mxm_die",
        "signalLabel": "19V_TO_NVVDD_175W",
        "voltage": "19V → 0.9V",
        "bandwidth": "175W TGP",
        "impedance": "2oz Copper",
        "layer": "power",
        "width": 3.4,
        "paths": [
          "M 110.0,360.0 L 110.0,336.0 L 100.0,326.0 L 85.6,326.0 L 80.0,320.4 L 80.0,312.0",
          "M 114.0,182.0 L 232.0,182.0",
          "M 114.0,189.0 L 232.0,189.0",
          "M 114.0,196.0 L 232.0,196.0",
          "M 114.0,203.0 L 232.0,203.0",
          "M 114.0,210.0 L 232.0,210.0"
        ],
        "vias": [
          [
            172,
            196
          ]
        ],
        "description": "Converts 19V laptop bus voltage into low-voltage high-current GPU core power."
      },
      {
        "id": "mxm_mem_t",
        "name": "AD103M ↔ Top 128-Bit GDDR6",
        "busType": "memory",
        "from": "mxm_die",
        "to": "mxm_vram_t",
        "signalLabel": "GDDR6_128B_T",
        "voltage": "1.25V",
        "bandwidth": "288 GB/s",
        "impedance": "40 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 270.0,108.0 L 270.0,103.7 L 271.2,101.6 L 271.8,101.2 L 271.8,99.7 L 271.2,99.4 L 268.8,97.9 L 268.2,97.5 L 268.2,96.1 L 268.8,95.7 L 271.2,94.3 L 271.8,93.9 L 271.8,92.5 L 271.2,92.1 L 268.8,90.6 L 268.2,90.3 L 268.2,88.8 L 268.8,88.4 L 270.0,86.3 L 270.0,82.0",
          "M 370.0,108.0 L 370.0,103.7 L 371.2,101.6 L 371.8,101.2 L 371.8,99.7 L 371.2,99.4 L 368.8,97.9 L 368.2,97.5 L 368.2,96.1 L 368.8,95.7 L 371.2,94.3 L 371.8,93.9 L 371.8,92.5 L 371.2,92.1 L 368.8,90.6 L 368.2,90.3 L 368.2,88.8 L 368.8,88.4 L 370.0,86.3 L 370.0,82.0"
        ],
        "vias": [
          [
            320,
            95
          ]
        ],
        "description": "Matched memory traces to top 4 GDDR6 chips."
      },
      {
        "id": "mxm_mem_r",
        "name": "AD103M ↔ Right 128-Bit GDDR6",
        "busType": "memory",
        "from": "mxm_die",
        "to": "mxm_vram_r",
        "signalLabel": "GDDR6_128B_R",
        "voltage": "1.25V",
        "bandwidth": "288 GB/s",
        "impedance": "40 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 410.0,150.0 L 416.8,150.0 L 419.4,151.2 L 420.0,151.8 L 422.1,151.8 L 422.6,151.2 L 424.7,148.8 L 425.3,148.2 L 427.4,148.2 L 427.9,148.8 L 430.1,151.2 L 430.6,151.8 L 432.7,151.8 L 433.3,151.2 L 435.4,148.8 L 435.9,148.2 L 438.0,148.2 L 438.6,148.8 L 441.2,150.0 L 448.0,150.0",
          "M 410.0,240.0 L 416.8,240.0 L 419.4,241.2 L 420.0,241.8 L 422.1,241.8 L 422.6,241.2 L 424.7,238.8 L 425.3,238.2 L 427.4,238.2 L 427.9,238.8 L 430.1,241.2 L 430.6,241.8 L 432.7,241.8 L 433.3,241.2 L 435.4,238.8 L 435.9,238.2 L 438.0,238.2 L 438.6,238.8 L 441.2,240.0 L 448.0,240.0"
        ],
        "vias": [
          [
            428,
            196
          ]
        ],
        "description": "Matched memory traces to right 4 GDDR6 chips."
      },
      {
        "id": "mxm_pcie",
        "name": "MXM Edge ↔ AD103M (PCIe 4.0 x8 + eDP)",
        "busType": "pcie",
        "from": "mxm_edge",
        "to": "mxm_die",
        "signalLabel": "PCIE4_X8_EDP",
        "voltage": "0.8V Diff",
        "bandwidth": "32 GB/s + eDP",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 311.0,360.0 L 311.0,286.0",
          "M 315.5,360.0 L 315.5,286.0",
          "M 320.0,360.0 L 320.0,286.0",
          "M 324.5,360.0 L 324.5,286.0",
          "M 329.0,360.0 L 329.0,286.0"
        ],
        "vias": [
          [
            320,
            324
          ]
        ],
        "description": "Host PCIe 4.0 x8 bus and eDP display output lines."
      },
      {
        "id": "mxm_ctrl_bus",
        "name": "Dynamic Boost MCU ↔ VRM & AD103M",
        "busType": "control",
        "from": "mxm_ctrl",
        "to": "mxm_die",
        "signalLabel": "DYNAMIC_BOOST_I2C",
        "voltage": "3.3V / 1.8V",
        "bandwidth": "SMBus",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 542.0,170.0 L 528.8,170.0 L 520.0,161.2 L 520.0,72.0 L 510.0,62.0 L 114.0,62.0",
          "M 542.0,190.0 L 522.0,190.0 L 512.0,200.0 L 512.0,314.0 L 502.0,324.0 L 420.0,324.0 L 410.0,314.0 L 410.0,286.0"
        ],
        "vias": [
          [
            512,
            260
          ]
        ],
        "description": "Dynamic Boost power telemetry link."
      }
    ]
  },
  {
    "id": "mobile_tbdr_gpu",
    "platform": "mobile",
    "boardType": "gpu",
    "boardTypeLabel": "GPU",
    "name": "Mobile TBDR GPU Architecture",
    "subtitle": "3nm Tile-Based Deferred Rendering Smartphone GPU Block",
    "essentialSummary": "Ultra-low-power 5–8W mobile GPU architecture using an 18MB on-chip Tile GMEM SRAM buffer (>2 TB/s) to blend pixels on-die before flushing finished frames to LPDDR5X.",
    "tdpPower": "5W–8W Peak Mobile GPU",
    "peakBandwidth": ">2.0 TB/s On-Chip GMEM + 76.8 GB/s RAM",
    "voltageRails": "0.55V–0.85V Dynamic DVFS",
    "formFactor": "Integrated 3nm SoC IP Block (~18 mm²)",
    "socket": "On-Die SoC NoC Fabric",
    "layers": "15-Metal 3nm FinFET/GAA",
    "chipset": "2× Shader Clusters + 18MB GMEM + RTU",
    "width": 660,
    "height": 560,
    "pcbBounds": {
      "x": 14,
      "y": 14,
      "w": 632,
      "h": 532,
      "rx": 12
    },
    "audioMoat": "",
    "components": [
      {
        "id": "m_gpu_sched",
        "designator": "GPU_CMD_FE",
        "name": "Command Processor & Hardware Ray-Tracing Unit",
        "category": "compute",
        "kind": "silicon_block",
        "x": 54,
        "y": 48,
        "w": 552,
        "h": 76,
        "rotation": 0.0,
        "voltage": "0.55–0.85V",
        "bandwidth": "Vulkan 1.3 / Metal 3",
        "pins": "3nm Logic Block",
        "summary": "Schedules draw calls, tessellation, and BVH ray-intersection traversal across mobile shader cores.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "m_gpu_sh0",
        "designator": "SHADER_CLUS_0",
        "name": "Shader Cluster 0 (Unified ALU + Texture Units)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 54,
        "y": 158,
        "w": 256,
        "h": 166,
        "rotation": 0.0,
        "voltage": "0.55–0.85V",
        "bandwidth": "2.5+ TFLOPS FP32",
        "pins": "3nm Cores",
        "summary": "Half of the mobile GPU shader cores executing vertex, fragment, and ML compute kernels.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "m_gpu_sh1",
        "designator": "SHADER_CLUS_1",
        "name": "Shader Cluster 1 (Unified ALU + Texture Units)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 350,
        "y": 158,
        "w": 256,
        "h": 166,
        "rotation": 0.0,
        "voltage": "0.55–0.85V",
        "bandwidth": "2.5+ TFLOPS FP32",
        "pins": "3nm Cores",
        "summary": "Second shader cluster sharing the low-power on-chip tile buffer.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "m_gpu_gmem",
        "designator": "TILE_GMEM",
        "name": "On-Chip Tile Memory / System Cache (GMEM 18MB)",
        "category": "memory",
        "kind": "dram_bank",
        "x": 120,
        "y": 356,
        "w": 420,
        "h": 86,
        "rotation": 0.0,
        "voltage": "0.65V",
        "bandwidth": "> 2.0 TB/s On-Die",
        "pins": "High-Speed SRAM",
        "summary": "Ultra-fast on-chip SRAM tile buffer keeping color/depth blending on-die to avoid battery-draining external RAM writes.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "m_gpu_noc",
        "designator": "SOC_NOC_BUS",
        "name": "SoC Coherent NoC → LPDDR5X & OLED Display",
        "category": "io",
        "kind": "gold_pads",
        "x": 104,
        "y": 478,
        "w": 452,
        "h": 54,
        "rotation": 0.0,
        "voltage": "0.5V / 0.7V",
        "bandwidth": "76.8 GB/s LPDDR5X",
        "pins": "NoC Interconnect",
        "summary": "On-die Network-on-Chip connecting the mobile GPU to system LPDDR5X memory and MIPI DSI display pipeline.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "mgpu_fe_sh",
        "name": "Command Processor → Shader Clusters 0 & 1",
        "busType": "data",
        "from": "m_gpu_sched",
        "to": "m_gpu_sh0",
        "signalLabel": "TILE_BINNING_DISPATCH",
        "voltage": "0.65V",
        "bandwidth": "Low-Power Binning",
        "impedance": "On-Die Metal",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 189.0,124.0 L 189.0,158.0",
          "M 183.0,124.0 L 183.0,158.0",
          "M 177.0,124.0 L 177.0,158.0",
          "M 171.0,124.0 L 171.0,158.0",
          "M 487.0,124.0 L 487.0,158.0",
          "M 481.0,124.0 L 481.0,158.0",
          "M 475.0,124.0 L 475.0,158.0",
          "M 469.0,124.0 L 469.0,158.0"
        ],
        "vias": [],
        "description": "Dispatches screen-space tile workloads from command front-end to shader clusters."
      },
      {
        "id": "mgpu_sh_gmem",
        "name": "Shader Clusters ↔ On-Chip Tile GMEM SRAM",
        "busType": "memory",
        "from": "m_gpu_sh0",
        "to": "m_gpu_gmem",
        "signalLabel": "TBDR_TILE_SRAM_2TB",
        "voltage": "0.65V",
        "bandwidth": ">2.0 TB/s Internal",
        "impedance": "On-Die SRAM",
        "layer": "top",
        "width": 2.1,
        "paths": [
          "M 223.0,324.0 L 223.0,356.0",
          "M 216.5,324.0 L 216.5,356.0",
          "M 210.0,324.0 L 210.0,356.0",
          "M 203.5,324.0 L 203.5,356.0",
          "M 197.0,324.0 L 197.0,356.0",
          "M 463.0,324.0 L 463.0,356.0",
          "M 456.5,324.0 L 456.5,356.0",
          "M 450.0,324.0 L 450.0,356.0",
          "M 443.5,324.0 L 443.5,356.0",
          "M 437.0,324.0 L 437.0,356.0"
        ],
        "vias": [],
        "description": "Ultra-wide internal SRAM bus storing active render tiles without touching external DRAM."
      },
      {
        "id": "mgpu_gmem_noc",
        "name": "Tile GMEM → SoC NoC & LPDDR5X Framebuffer",
        "busType": "io",
        "from": "m_gpu_gmem",
        "to": "m_gpu_noc",
        "signalLabel": "NOC_AXI_LPDDR5X",
        "voltage": "0.5V / 0.7V",
        "bandwidth": "76.8 GB/s",
        "impedance": "SoC Coherent Fabric",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 347.5,442.0 L 347.5,478.0",
          "M 340.5,442.0 L 340.5,478.0",
          "M 333.5,442.0 L 333.5,478.0",
          "M 326.5,442.0 L 326.5,478.0",
          "M 319.5,442.0 L 319.5,478.0",
          "M 312.5,442.0 L 312.5,478.0"
        ],
        "vias": [
          [
            330,
            460
          ]
        ],
        "description": "Flushes finished tile frames to LPDDR5X and display scanout."
      }
    ]
  },
  {
    "id": "zen5_cpu_pkg",
    "platform": "pc",
    "boardType": "cpu",
    "boardTypeLabel": "CPU",
    "name": "Ryzen 9 9950X (Zen 5 Package)",
    "subtitle": "Dual-CCD 4nm + 6nm cIOD AM5 Processor Substrate",
    "essentialSummary": "16-core / 32-thread AM5 desktop processor splitting two 4nm Zen 5 CCD compute chiplets from a central 6nm cIOD via GMI3 Infinity Fabric links, feeding dual-channel DDR5 and 28× PCIe 5.0.",
    "tdpPower": "170W TDP / 230W PPT",
    "peakBandwidth": "128 GB/s DDR5 + 128 GB/s PCIe 5",
    "voltageRails": "0.80–1.35V VCore / 1.1V VDD_SOC",
    "formFactor": "AM5 LGA1718 Package (40 × 40 mm)",
    "socket": "AM5 / LGA 1718",
    "layers": "14-Layer ABF Organic Substrate",
    "chipset": "2× Zen 5 CCD + 6nm cIOD",
    "width": 760,
    "height": 760,
    "pcbBounds": {
      "x": 14,
      "y": 14,
      "w": 732,
      "h": 732,
      "rx": 12
    },
    "audioMoat": "",
    "components": [
      {
        "id": "zen_pads_t",
        "designator": "LGA_PWR",
        "name": "Top LGA1718 Gold Pad Array (VCore / VDDCR)",
        "category": "power",
        "kind": "gold_pads",
        "x": 66,
        "y": 36,
        "w": 628,
        "h": 52,
        "rotation": 0.0,
        "voltage": "0.80–1.35V",
        "bandwidth": "230W PPT Power Entry",
        "pins": "420+ Power/GND Pads",
        "summary": "Upper array of gold-plated LGA contact pads feeding VCore and VDDIO directly from motherboard VRM.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "zen_pads_l",
        "designator": "LGA_PCIE",
        "name": "Left LGA Pad Array (28× PCIe 5.0 + USB4)",
        "category": "pcie",
        "kind": "gold_pads",
        "x": 36,
        "y": 112,
        "w": 52,
        "h": 536,
        "rotation": 0.0,
        "voltage": "0.8V Diff",
        "bandwidth": "28× PCIe 5.0 (128+ GB/s)",
        "pins": "500+ High-Speed Diff Pads",
        "summary": "Left edge contact matrix routing PCIe 5.0 GPU lanes, NVMe lanes, chipset uplink, and USB4.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "zen_pads_r",
        "designator": "LGA_DDR5",
        "name": "Right LGA Pad Array (Dual-Ch DDR5 A/B)",
        "category": "memory",
        "kind": "gold_pads",
        "x": 672,
        "y": 112,
        "w": 52,
        "h": 536,
        "rotation": 0.0,
        "voltage": "1.1V VDDIO",
        "bandwidth": "DDR5-8000+ (128 GB/s)",
        "pins": "520+ Memory Pads",
        "summary": "Right edge contact pads connecting directly to motherboard DIMM_A and DIMM_B serpentine traces.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "zen_pads_b",
        "designator": "LGA_CTRL",
        "name": "Bottom LGA Pad Array (Clock / SVI3 / SPI)",
        "category": "control",
        "kind": "gold_pads",
        "x": 66,
        "y": 672,
        "w": 628,
        "h": 52,
        "rotation": 0.0,
        "voltage": "1.8V / 3.3V",
        "bandwidth": "100MHz BCLK + SVI3",
        "pins": "250+ Control Pads",
        "summary": "Bottom contact pads for 100 MHz reference clock, SVI3 VRM telemetry, and reset/bootstrap pins.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "zen_ccd0",
        "designator": "CCD0",
        "name": "Zen 5 Compute Die 0 (8 Cores / 16 Threads + 32MB L3)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 148,
        "y": 140,
        "w": 210,
        "h": 174,
        "rotation": 0.0,
        "voltage": "0.80–1.35V",
        "bandwidth": "32MB Shared L3 + AVX-512",
        "pins": "TSMC 4nm FinFET",
        "summary": "Primary 8-core Zen 5 compute chiplet containing 8× 1MB L2 private caches and a unified 32MB L3 victim cache.",
        "details": {
          "Process": "4nm FinFET",
          "Cores": "8× Zen 5",
          "L3 Cache": "32 MB",
          "Link": "GMI3 Wide"
        },
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "zen_ccd1",
        "designator": "CCD1",
        "name": "Zen 5 Compute Die 1 (8 Cores / 16 Threads + 32MB L3)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 148,
        "y": 416,
        "w": 210,
        "h": 174,
        "rotation": 0.0,
        "voltage": "0.80–1.35V",
        "bandwidth": "32MB Shared L3 + AVX-512",
        "pins": "TSMC 4nm FinFET",
        "summary": "Secondary 8-core Zen 5 compute chiplet bringing total CPU core count to 16 cores / 32 threads.",
        "details": {
          "Process": "4nm FinFET",
          "Cores": "8× Zen 5",
          "L3 Cache": "32 MB",
          "Link": "GMI3 Wide"
        },
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "zen_ciod",
        "designator": "cIOD",
        "name": "6nm Client I/O Die (IMC + PCIe 5.0 + RDNA2 iGPU)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 422,
        "y": 198,
        "w": 200,
        "h": 344,
        "rotation": 0.0,
        "voltage": "0.95–1.15V VDD_SOC",
        "bandwidth": "Infinity Fabric + Dual DDR5 + 28× PCIe 5",
        "pins": "TSMC 6nm",
        "summary": "Central hub die housing the dual-channel DDR5 Integrated Memory Controller, 28-lane PCIe 5.0 Root Complex, USB4, and RDNA2 graphics.",
        "details": {
          "Process": "6nm",
          "IMC": "Dual-Channel DDR5",
          "PCIe": "28× Gen 5.0",
          "iGPU": "2 CU RDNA2"
        },
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "zen_caps",
        "designator": "MLCC_RING",
        "name": "On-Package High-Freq Decoupling Capacitors",
        "category": "power",
        "kind": "audio_caps",
        "x": 374,
        "y": 290,
        "w": 32,
        "h": 160,
        "rotation": 0.0,
        "voltage": "1.35V",
        "bandwidth": "GHz Transient Filtering",
        "pins": "Substrate Mounted",
        "summary": "Ultra-low-ESL ceramic capacitors mounted on the package substrate to absorb nanosecond current spikes.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "zen_gmi0",
        "name": "CCD0 ↔ cIOD Infinity Fabric (GMI3 32B/cycle)",
        "busType": "data",
        "from": "zen_ccd0",
        "to": "zen_ciod",
        "signalLabel": "GMI3_IF_LINK_0",
        "voltage": "0.8V",
        "bandwidth": "100+ GB/s Coherent",
        "impedance": "Sub-mm Fanout",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 358.0,220.0 L 389.1,222.2 L 399.1,232.9 L 399.1,243.7 L 408.2,251.8 L 422.0,250.0",
          "M 358.0,224.0 L 386.3,225.3 L 396.2,235.8 L 396.2,245.8 L 406.2,255.1 L 422.0,254.0",
          "M 358.0,228.0 L 383.4,228.4 L 393.4,238.6 L 393.4,248.6 L 403.4,258.4 L 422.0,258.0",
          "M 358.0,232.0 L 380.6,231.6 L 390.6,241.4 L 390.6,251.4 L 400.6,261.6 L 422.0,262.0",
          "M 358.0,236.0 L 377.8,234.8 L 387.8,244.2 L 387.8,254.2 L 397.7,264.8 L 422.0,266.0",
          "M 358.0,240.0 L 375.0,238.2 L 384.9,247.1 L 384.9,257.1 L 394.9,267.9 L 422.0,270.0"
        ],
        "vias": [
          [
            392,
            244
          ]
        ],
        "description": "High-density Global Memory Interconnect (GMI3) bridging CCD0 cores to the central I/O die."
      },
      {
        "id": "zen_gmi1",
        "name": "CCD1 ↔ cIOD Infinity Fabric (GMI3 32B/cycle)",
        "busType": "data",
        "from": "zen_ccd1",
        "to": "zen_ciod",
        "signalLabel": "GMI3_IF_LINK_1",
        "voltage": "0.8V",
        "bandwidth": "100+ GB/s Coherent",
        "impedance": "Sub-mm Fanout",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 358.0,490.0 L 375.0,491.8 L 384.9,482.9 L 384.9,468.9 L 394.9,458.1 L 422.0,456.0",
          "M 358.0,494.0 L 377.8,495.2 L 387.8,485.8 L 387.8,471.8 L 397.7,461.2 L 422.0,460.0",
          "M 358.0,498.0 L 380.6,498.4 L 390.6,488.6 L 390.6,474.6 L 400.6,464.4 L 422.0,464.0",
          "M 358.0,502.0 L 383.4,501.6 L 393.4,491.4 L 393.4,477.4 L 403.4,467.6 L 422.0,468.0",
          "M 358.0,506.0 L 386.3,504.7 L 396.2,494.2 L 396.2,480.2 L 406.2,470.9 L 422.0,472.0",
          "M 358.0,510.0 L 389.1,507.8 L 399.1,497.1 L 399.1,482.3 L 408.2,474.2 L 422.0,476.0"
        ],
        "vias": [
          [
            392,
            482
          ]
        ],
        "description": "High-density GMI3 interconnect bridging CCD1 cores to the cIOD memory & I/O crossbar."
      },
      {
        "id": "zen_ddr",
        "name": "cIOD IMC → DDR5 LGA Package Pads",
        "busType": "memory",
        "from": "zen_ciod",
        "to": "zen_pads_r",
        "signalLabel": "DDR5_IMC_PHY",
        "voltage": "1.1V",
        "bandwidth": "128 GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 622.0,250.0 L 630.9,250.0 L 634.4,251.6 L 635.1,252.4 L 637.9,252.4 L 638.6,251.6 L 641.4,248.4 L 642.1,247.6 L 644.9,247.6 L 645.6,248.4 L 648.4,251.6 L 649.1,252.4 L 651.9,252.4 L 652.6,251.6 L 655.4,248.4 L 656.1,247.6 L 658.9,247.6 L 659.6,248.4 L 663.1,250.0 L 672.0,250.0",
          "M 622.0,320.0 L 630.9,320.0 L 634.4,321.6 L 635.1,322.4 L 637.9,322.4 L 638.6,321.6 L 641.4,318.4 L 642.1,317.6 L 644.9,317.6 L 645.6,318.4 L 648.4,321.6 L 649.1,322.4 L 651.9,322.4 L 652.6,321.6 L 655.4,318.4 L 656.1,317.6 L 658.9,317.6 L 659.6,318.4 L 663.1,320.0 L 672.0,320.0",
          "M 622.0,400.0 L 630.9,400.0 L 634.4,401.6 L 635.1,402.4 L 637.9,402.4 L 638.6,401.6 L 641.4,398.4 L 642.1,397.6 L 644.9,397.6 L 645.6,398.4 L 648.4,401.6 L 649.1,402.4 L 651.9,402.4 L 652.6,401.6 L 655.4,398.4 L 656.1,397.6 L 658.9,397.6 L 659.6,398.4 L 663.1,400.0 L 672.0,400.0",
          "M 622.0,470.0 L 630.9,470.0 L 634.4,471.6 L 635.1,472.4 L 637.9,472.4 L 638.6,471.6 L 641.4,468.4 L 642.1,467.6 L 644.9,467.6 L 645.6,468.4 L 648.4,471.6 L 649.1,472.4 L 651.9,472.4 L 652.6,471.6 L 655.4,468.4 L 656.1,467.6 L 658.9,467.6 L 659.6,468.4 L 663.1,470.0 L 672.0,470.0"
        ],
        "vias": [
          [
            646,
            250
          ],
          [
            646,
            470
          ]
        ],
        "description": "Length-matched substrate routes fanning out from the cIOD memory PHYs to LGA pads."
      },
      {
        "id": "zen_pcie",
        "name": "cIOD Root Complex → Left PCIe 5.0 LGA Pads",
        "busType": "pcie",
        "from": "zen_ciod",
        "to": "zen_pads_l",
        "signalLabel": "PCIE5_SERDES_28X",
        "voltage": "0.8V Diff",
        "bandwidth": "128+ GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 422.0,381.2 L 121.6,381.2 L 102.4,381.2 L 88.0,381.2",
          "M 422.0,376.8 L 121.6,376.8 L 102.4,376.8 L 88.0,376.8",
          "M 422.0,372.2 L 121.6,372.2 L 102.4,372.2 L 88.0,372.2",
          "M 422.0,367.8 L 121.6,367.8 L 102.4,367.8 L 88.0,367.8",
          "M 422.0,363.2 L 121.6,363.2 L 102.4,363.2 L 88.0,363.2",
          "M 422.0,358.8 L 121.6,358.8 L 102.4,358.8 L 88.0,358.8"
        ],
        "vias": [
          [
            120,
            370
          ]
        ],
        "description": "28 PCIe 5.0 lanes routed across inner substrate layers to the left LGA pad field."
      },
      {
        "id": "zen_pwr",
        "name": "Top LGA VCore Pads → CCD0 / CCD1 / cIOD",
        "busType": "power",
        "from": "zen_pads_t",
        "to": "zen_ccd0",
        "signalLabel": "VDDCR_VCORE",
        "voltage": "0.80–1.35V",
        "bandwidth": "230W Peak",
        "impedance": "Multi-Layer Via Grid",
        "layer": "power",
        "width": 3.4,
        "paths": [
          "M 268.0,88.0 L 268.0,140.0",
          "M 260.0,88.0 L 260.0,140.0",
          "M 252.0,88.0 L 252.0,140.0",
          "M 244.0,88.0 L 244.0,140.0",
          "M 236.0,88.0 L 236.0,140.0",
          "M 520.0,88.0 L 520.0,198.0",
          "M 128.0,88.0 L 128.0,408.0 L 136.0,416.0 L 148.0,416.0"
        ],
        "vias": [
          [
            252,
            114
          ],
          [
            520,
            144
          ]
        ],
        "description": "Delivers VCore and VDD_SOC power across thick copper package planes."
      },
      {
        "id": "zen_ctrl",
        "name": "Bottom Control LGA Pads → cIOD Clock & SVI3",
        "busType": "control",
        "from": "zen_pads_b",
        "to": "zen_ciod",
        "signalLabel": "BCLK_SVI3_CTRL",
        "voltage": "1.8V",
        "bandwidth": "100 MHz + SVI3",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 515.5,672.0 L 515.5,542.0",
          "M 520.0,672.0 L 520.0,542.0",
          "M 524.5,672.0 L 524.5,542.0"
        ],
        "vias": [
          [
            520,
            610
          ]
        ],
        "description": "Routes 100 MHz BCLK, SVI3 power telemetry, and reset signals to cIOD."
      }
    ]
  },
  {
    "id": "arl_cpu_pkg",
    "platform": "pc",
    "boardType": "cpu",
    "boardTypeLabel": "CPU",
    "name": "Core Ultra 9 (Foveros 3D)",
    "subtitle": "Disaggregated 4-Tile Foveros 3D Processor Package",
    "essentialSummary": "Disaggregated 3D-stacked desktop CPU uniting 3nm Compute (8P+16E), N5P Xe Graphics, N6 SoC/NPU, and I/O tiles over a 36µm Foveros base interposer.",
    "tdpPower": "125W Base / 250W MTP",
    "peakBandwidth": "400+ GB/s D2D + 102 GB/s DDR5",
    "voltageRails": "0.75–1.35V VCCIA / 0.95V VCCSA",
    "formFactor": "LGA1851 Package (37.5 × 45 mm)",
    "socket": "LGA 1851",
    "layers": "14-Layer Substrate + Foveros Base Tile",
    "chipset": "Compute + GPU + SoC + I/O Tiles",
    "width": 760,
    "height": 760,
    "pcbBounds": {
      "x": 14,
      "y": 14,
      "w": 732,
      "h": 732,
      "rx": 12
    },
    "audioMoat": "",
    "components": [
      {
        "id": "arl_pads_t",
        "designator": "LGA_VCC",
        "name": "Top LGA1851 Power Pad Matrix (VCCIA / VCCSA)",
        "category": "power",
        "kind": "gold_pads",
        "x": 66,
        "y": 36,
        "w": 628,
        "h": 50,
        "rotation": 0.0,
        "voltage": "0.75–1.35V",
        "bandwidth": "250W MTP Power",
        "pins": "480+ Pads",
        "summary": "Upper LGA pad bank delivering core and uncore voltages into the Foveros base tile.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "arl_pads_l",
        "designator": "LGA_PCIE_TB4",
        "name": "Left LGA Pad Matrix (PCIe 5.0 + Thunderbolt 4)",
        "category": "pcie",
        "kind": "gold_pads",
        "x": 36,
        "y": 110,
        "w": 50,
        "h": 540,
        "rotation": 0.0,
        "voltage": "0.8V Diff",
        "bandwidth": "24× PCIe + 2× TB4",
        "pins": "520+ Pads",
        "summary": "High-speed SerDes pad bank for GPU PCIe 5.0 x16, NVMe, and Thunderbolt 4.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "arl_pads_r",
        "designator": "LGA_DDR5",
        "name": "Right LGA Pad Matrix (DDR5-6400+ Dual-Ch)",
        "category": "memory",
        "kind": "gold_pads",
        "x": 674,
        "y": 110,
        "w": 50,
        "h": 540,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "102+ GB/s",
        "pins": "520+ Pads",
        "summary": "Dual-channel DDR5 / CUDIMM memory pad matrix.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "arl_pads_b",
        "designator": "LGA_DMI_CLK",
        "name": "Bottom LGA Pad Matrix (DMI 4.0 x8 + Clock)",
        "category": "control",
        "kind": "gold_pads",
        "x": 66,
        "y": 674,
        "w": 628,
        "h": 50,
        "rotation": 0.0,
        "voltage": "1.8V / 0.8V",
        "bandwidth": "16 GB/s DMI + BCLK",
        "pins": "280+ Pads",
        "summary": "Chipset DMI uplink, clock, and SVID telemetry pads.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "arl_compute",
        "designator": "COMPUTE_TILE",
        "name": "Compute Tile (8× P-Cores + 16× E-Cores + 36MB L3)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 142,
        "y": 134,
        "w": 240,
        "h": 224,
        "rotation": 0.0,
        "voltage": "0.8–1.35V",
        "bandwidth": "Lion Cove + Skymont Hybrid",
        "pins": "TSMC N3B + Foveros 3D",
        "summary": "3nm hybrid compute tile combining 8 high-IPC Lion Cove P-Cores and 16 Skymont E-Cores over an L3 ring bus.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "arl_gpu",
        "designator": "GPU_TILE",
        "name": "Xe-LPG Graphics Tile (4× Xe Cores + Ray Tracing)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 142,
        "y": 412,
        "w": 240,
        "h": 174,
        "rotation": 0.0,
        "voltage": "0.8–1.1V",
        "bandwidth": "FP16 / Media / DP 2.1",
        "pins": "TSMC N5P",
        "summary": "Dedicated integrated GPU tile accelerating display, encode/decode, and compute.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "arl_soc",
        "designator": "SOC_TILE",
        "name": "SoC Tile (DDR5 IMC + NPU 4 + Display + Media)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 426,
        "y": 134,
        "w": 198,
        "h": 282,
        "rotation": 0.0,
        "voltage": "0.95V",
        "bandwidth": "Dual DDR5 + NPU AI Engine",
        "pins": "TSMC N6",
        "summary": "Houses the dual-channel DDR5 memory controller, neural processing unit (NPU), and media engine.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "arl_io",
        "designator": "IO_TILE",
        "name": "I/O Extender Tile (24× PCIe 5.0/4.0 + TB4)",
        "category": "io",
        "kind": "silicon_block",
        "x": 426,
        "y": 448,
        "w": 198,
        "h": 138,
        "rotation": 0.0,
        "voltage": "0.9V",
        "bandwidth": "PCIe 5.0 + Thunderbolt 4",
        "pins": "TSMC N6",
        "summary": "Dedicated PCIe 5.0 and Thunderbolt 4 PHY tile sitting above the Foveros base interposer.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "arl_d2d_comp_soc",
        "name": "Foveros D2D Interposer: Compute ↔ SoC Tile",
        "busType": "data",
        "from": "arl_compute",
        "to": "arl_soc",
        "signalLabel": "FOVEROS_D2D_HIGHBW",
        "voltage": "0.75V",
        "bandwidth": "400+ GB/s Die-to-Die",
        "impedance": "36µm Micro-Bumps",
        "layer": "top",
        "width": 2.1,
        "paths": [
          "M 382.0,206.2 L 426.0,206.2",
          "M 382.0,211.8 L 426.0,211.8",
          "M 382.0,217.2 L 426.0,217.2",
          "M 382.0,222.8 L 426.0,222.8",
          "M 382.0,228.2 L 426.0,228.2",
          "M 382.0,233.8 L 426.0,233.8"
        ],
        "vias": [
          [
            404,
            200
          ],
          [
            404,
            240
          ]
        ],
        "description": "Ultra-dense 36-micron Foveros 3D base-tile bridge linking Compute Tile to SoC Tile."
      },
      {
        "id": "arl_d2d_gpu_soc",
        "name": "Foveros D2D: Graphics ↔ SoC & I/O",
        "busType": "data",
        "from": "arl_gpu",
        "to": "arl_io",
        "signalLabel": "D2D_GPU_SOC_IO",
        "voltage": "0.75V",
        "bandwidth": "200+ GB/s",
        "impedance": "Base Tile Routing",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 382.0,488.5 L 426.0,488.5",
          "M 382.0,493.5 L 426.0,493.5",
          "M 382.0,498.5 L 426.0,498.5",
          "M 382.0,503.5 L 426.0,503.5",
          "M 315.5,412.0 L 316.4,390.8 L 326.8,380.7 L 426.0,379.5",
          "M 320.0,412.0 L 320.0,394.0 L 330.0,384.0 L 426.0,384.0",
          "M 324.5,412.0 L 323.7,397.1 L 333.1,387.3 L 426.0,388.5"
        ],
        "vias": [
          [
            404,
            496
          ]
        ],
        "description": "Connects Xe graphics tile to SoC display engine and I/O tile."
      },
      {
        "id": "arl_ddr",
        "name": "SoC IMC → Right DDR5 LGA Pads",
        "busType": "memory",
        "from": "arl_soc",
        "to": "arl_pads_r",
        "signalLabel": "DDR5_CUDIMM_PHY",
        "voltage": "1.1V",
        "bandwidth": "102+ GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 624.0,180.0 L 632.9,180.0 L 636.4,181.6 L 637.1,182.4 L 639.9,182.4 L 640.6,181.6 L 643.4,178.4 L 644.1,177.6 L 646.9,177.6 L 647.6,178.4 L 650.4,181.6 L 651.1,182.4 L 653.9,182.4 L 654.6,181.6 L 657.4,178.4 L 658.1,177.6 L 660.9,177.6 L 661.6,178.4 L 665.1,180.0 L 674.0,180.0",
          "M 624.0,240.0 L 632.9,240.0 L 636.4,241.6 L 637.1,242.4 L 639.9,242.4 L 640.6,241.6 L 643.4,238.4 L 644.1,237.6 L 646.9,237.6 L 647.6,238.4 L 650.4,241.6 L 651.1,242.4 L 653.9,242.4 L 654.6,241.6 L 657.4,238.4 L 658.1,237.6 L 660.9,237.6 L 661.6,238.4 L 665.1,240.0 L 674.0,240.0",
          "M 624.0,300.0 L 632.9,300.0 L 636.4,301.6 L 637.1,302.4 L 639.9,302.4 L 640.6,301.6 L 643.4,298.4 L 644.1,297.6 L 646.9,297.6 L 647.6,298.4 L 650.4,301.6 L 651.1,302.4 L 653.9,302.4 L 654.6,301.6 L 657.4,298.4 L 658.1,297.6 L 660.9,297.6 L 661.6,298.4 L 665.1,300.0 L 674.0,300.0",
          "M 624.0,360.0 L 632.9,360.0 L 636.4,361.6 L 637.1,362.4 L 639.9,362.4 L 640.6,361.6 L 643.4,358.4 L 644.1,357.6 L 646.9,357.6 L 647.6,358.4 L 650.4,361.6 L 651.1,362.4 L 653.9,362.4 L 654.6,361.6 L 657.4,358.4 L 658.1,357.6 L 660.9,357.6 L 661.6,358.4 L 665.1,360.0 L 674.0,360.0"
        ],
        "vias": [
          [
            648,
            240
          ]
        ],
        "description": "Matched-length DDR5 memory traces fanning out to right LGA pads."
      },
      {
        "id": "arl_pcie",
        "name": "I/O Tile → Left PCIe 5.0 & TB4 LGA Pads",
        "busType": "pcie",
        "from": "arl_io",
        "to": "arl_pads_l",
        "signalLabel": "PCIE5_TB4_PHY",
        "voltage": "0.8V Diff",
        "bandwidth": "128+ GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 426.0,548.0 L 412.6,546.6 L 403.7,554.6 L 403.7,605.7 L 393.7,615.7 L 119.6,617.9 L 100.4,618.0 L 86.0,618.0",
          "M 426.0,544.0 L 410.8,543.3 L 400.8,552.8 L 400.8,602.8 L 390.8,612.9 L 119.6,614.0 L 100.4,614.0 L 86.0,614.0",
          "M 426.0,540.0 L 408.0,540.0 L 398.0,550.0 L 398.0,600.0 L 388.0,610.0 L 119.6,610.0 L 100.4,610.0 L 86.0,610.0",
          "M 426.0,536.0 L 405.2,536.8 L 395.2,547.2 L 395.2,597.2 L 385.2,607.1 L 119.6,606.0 L 100.4,606.0 L 86.0,606.0",
          "M 426.0,532.0 L 402.3,533.6 L 392.3,544.3 L 392.3,594.3 L 382.3,604.3 L 119.6,602.1 L 100.4,602.0 L 86.0,602.0"
        ],
        "vias": [
          [
            110,
            610
          ]
        ],
        "description": "Routes PCIe 5.0 and Thunderbolt 4 differential pairs to the left LGA edge."
      },
      {
        "id": "arl_pwr",
        "name": "Top LGA VCC Pads → Compute & SoC Tiles",
        "busType": "power",
        "from": "arl_pads_t",
        "to": "arl_compute",
        "signalLabel": "VCCIA_VCCSA",
        "voltage": "0.75–1.35V",
        "bandwidth": "250W Peak",
        "impedance": "TSV Power Grid",
        "layer": "power",
        "width": 3.4,
        "paths": [
          "M 276.0,86.0 L 276.0,134.0",
          "M 268.0,86.0 L 268.0,134.0",
          "M 260.0,86.0 L 260.0,134.0",
          "M 252.0,86.0 L 252.0,134.0",
          "M 244.0,86.0 L 244.0,134.0",
          "M 527.0,86.0 L 527.0,134.0",
          "M 520.0,86.0 L 520.0,134.0",
          "M 513.0,86.0 L 513.0,134.0"
        ],
        "vias": [
          [
            260,
            110
          ],
          [
            520,
            110
          ]
        ],
        "description": "Feeds core and SoC voltage through Foveros base-tile TSVs."
      },
      {
        "id": "arl_dmi",
        "name": "SoC & I/O → Bottom DMI 4.0 x8 & Clock Pads",
        "busType": "control",
        "from": "arl_io",
        "to": "arl_pads_b",
        "signalLabel": "DMI4_X8_SVID",
        "voltage": "0.8V / 1.8V",
        "bandwidth": "16 GB/s + SVID",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 526.8,586.0 L 526.8,674.0",
          "M 522.2,586.0 L 522.2,674.0",
          "M 517.8,586.0 L 517.8,674.0",
          "M 513.2,586.0 L 513.2,674.0"
        ],
        "vias": [
          [
            520,
            632
          ]
        ],
        "description": "Routes DMI chipset uplink and SVID voltage telemetry to motherboard."
      }
    ]
  },
  {
    "id": "r7_5800x3d_cpu",
    "platform": "pc",
    "boardType": "cpu",
    "boardTypeLabel": "CPU",
    "name": "Ryzen 7 5800X3D (AM4)",
    "subtitle": "8-Core Zen 3 + 96MB 3D V-Cache + 12nm DDR4 cIOD",
    "essentialSummary": "AM4 PGA-1331 processor combining a 7nm 8-core CCD topped with 64MB TSV-bonded 3D V-Cache (96MB total L3) and a 12nm cIOD supporting DDR4 and PCIe 4.0.",
    "tdpPower": "105W TDP / 142W PPT",
    "peakBandwidth": "57.6 GB/s DDR4 + 64 GB/s PCIe 4",
    "voltageRails": "1.05–1.35V VCore / 1.05V SoC",
    "formFactor": "AM4 PGA1331 Package (40 × 40 mm)",
    "socket": "AM4 (PGA 1331)",
    "layers": "12-Layer Organic Substrate",
    "chipset": "Zen 3 3D V-Cache CCD + 12nm cIOD",
    "width": 760,
    "height": 740,
    "pcbBounds": {
      "x": 14,
      "y": 14,
      "w": 732,
      "h": 712,
      "rx": 12
    },
    "audioMoat": "",
    "components": [
      {
        "id": "am4_pads_t",
        "designator": "PGA_PWR",
        "name": "Upper PGA1331 Gold Pin Array (VCore)",
        "category": "power",
        "kind": "gold_pads",
        "x": 66,
        "y": 36,
        "w": 628,
        "h": 48,
        "rotation": 0.0,
        "voltage": "1.05–1.35V",
        "bandwidth": "142W PPT",
        "pins": "340+ Power Pins",
        "summary": "PGA power pins.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "am4_pads_l",
        "designator": "PGA_PCIE4",
        "name": "Left PGA1331 Pins (24× PCIe 4.0)",
        "category": "pcie",
        "kind": "gold_pads",
        "x": 36,
        "y": 108,
        "w": 48,
        "h": 520,
        "rotation": 0.0,
        "voltage": "0.8V Diff",
        "bandwidth": "64 GB/s PCIe 4.0",
        "pins": "400+ Signal Pins",
        "summary": "PCIe 4.0 GPU/NVMe/Chipset pins.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "am4_pads_r",
        "designator": "PGA_DDR4",
        "name": "Right PGA1331 Pins (Dual-Ch DDR4)",
        "category": "memory",
        "kind": "gold_pads",
        "x": 676,
        "y": 108,
        "w": 48,
        "h": 520,
        "rotation": 0.0,
        "voltage": "1.2V VDD",
        "bandwidth": "57.6 GB/s DDR4",
        "pins": "400+ Memory Pins",
        "summary": "DDR4 memory channel pins.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "am4_ccd",
        "designator": "CCD_3DV",
        "name": "7nm Zen 3 CCD + Stacked 64MB 3D V-Cache (96MB L3)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 142,
        "y": 168,
        "w": 214,
        "h": 340,
        "rotation": 0.0,
        "voltage": "1.05–1.30V",
        "bandwidth": "96MB Total L3 Cache",
        "pins": "TSMC 7nm + TSV Cache Die",
        "summary": "Single 8-core Zen 3 chiplet topped with a 64MB 3D-stacked SRAM L3 cache die linked via copper TSVs.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "am4_ciod",
        "designator": "cIOD_12NM",
        "name": "12nm Client I/O Die (DDR4 IMC + 24× PCIe 4.0)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 418,
        "y": 168,
        "w": 200,
        "h": 340,
        "rotation": 0.0,
        "voltage": "1.05V SoC",
        "bandwidth": "Infinity Fabric + Dual DDR4",
        "pins": "GF 12nm",
        "summary": "Houses the dual-channel DDR4 memory controller and 24 PCIe 4.0 lanes.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "am4_if",
        "name": "CCD 3D-V ↔ cIOD Infinity Fabric (GMI2)",
        "busType": "data",
        "from": "am4_ccd",
        "to": "am4_ciod",
        "signalLabel": "GMI2_IF_LINK",
        "voltage": "0.8V",
        "bandwidth": "50+ GB/s",
        "impedance": "Substrate Fanout",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 356.0,323.0 L 418.0,323.0",
          "M 356.0,329.0 L 418.0,329.0",
          "M 356.0,335.0 L 418.0,335.0",
          "M 356.0,341.0 L 418.0,341.0",
          "M 356.0,347.0 L 418.0,347.0",
          "M 356.0,353.0 L 418.0,353.0"
        ],
        "vias": [
          [
            386,
            338
          ]
        ],
        "description": "Bridges the 8-core 3D V-Cache CCD to the 12nm I/O die."
      },
      {
        "id": "am4_ddr",
        "name": "cIOD IMC → Right DDR4 PGA Pins",
        "busType": "memory",
        "from": "am4_ciod",
        "to": "am4_pads_r",
        "signalLabel": "DDR4_3600_PHY",
        "voltage": "1.2V",
        "bandwidth": "57.6 GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 618.0,240.0 L 628.5,240.0 L 632.4,241.6 L 633.2,242.4 L 636.4,242.4 L 637.3,241.6 L 640.5,238.4 L 641.3,237.6 L 644.6,237.6 L 645.4,238.4 L 648.6,241.6 L 649.4,242.4 L 652.7,242.4 L 653.5,241.6 L 656.7,238.4 L 657.6,237.6 L 660.8,237.6 L 661.6,238.4 L 665.5,240.0 L 676.0,240.0",
          "M 618.0,340.0 L 628.5,340.0 L 632.4,341.6 L 633.2,342.4 L 636.4,342.4 L 637.3,341.6 L 640.5,338.4 L 641.3,337.6 L 644.6,337.6 L 645.4,338.4 L 648.6,341.6 L 649.4,342.4 L 652.7,342.4 L 653.5,341.6 L 656.7,338.4 L 657.6,337.6 L 660.8,337.6 L 661.6,338.4 L 665.5,340.0 L 676.0,340.0",
          "M 618.0,440.0 L 628.5,440.0 L 632.4,441.6 L 633.2,442.4 L 636.4,442.4 L 637.3,441.6 L 640.5,438.4 L 641.3,437.6 L 644.6,437.6 L 645.4,438.4 L 648.6,441.6 L 649.4,442.4 L 652.7,442.4 L 653.5,441.6 L 656.7,438.4 L 657.6,437.6 L 660.8,437.6 L 661.6,438.4 L 665.5,440.0 L 676.0,440.0"
        ],
        "vias": [
          [
            646,
            340
          ]
        ],
        "description": "Routes dual-channel DDR4 signals out to PGA pins."
      },
      {
        "id": "am4_pcie",
        "name": "cIOD → Left PCIe 4.0 PGA Pins & VCore",
        "busType": "pcie",
        "from": "am4_ciod",
        "to": "am4_pads_l",
        "signalLabel": "PCIE4_24X_VCORE",
        "voltage": "0.8V / 1.25V",
        "bandwidth": "64 GB/s + 142W",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 418.0,539.0 L 117.6,539.0 L 98.4,539.0 L 84.0,539.0",
          "M 418.0,534.5 L 117.6,534.5 L 98.4,534.5 L 84.0,534.5",
          "M 418.0,530.0 L 117.6,530.0 L 98.4,530.0 L 84.0,530.0",
          "M 418.0,525.5 L 117.6,525.5 L 98.4,525.5 L 84.0,525.5",
          "M 418.0,521.0 L 117.6,521.0 L 98.4,521.0 L 84.0,521.0",
          "M 260.5,84.0 L 260.5,168.0",
          "M 253.5,84.0 L 253.5,168.0",
          "M 246.5,84.0 L 246.5,168.0",
          "M 239.5,84.0 L 239.5,168.0"
        ],
        "vias": [
          [
            108,
            530
          ]
        ],
        "description": "Routes 24 PCIe 4.0 lanes and VCore power."
      }
    ]
  },
  {
    "id": "i7_4790k_cpu",
    "platform": "pc",
    "boardType": "cpu",
    "boardTypeLabel": "CPU",
    "name": "Core i7-4790K (LGA 1150)",
    "subtitle": "22nm Haswell Monolithic Die with Integrated FIVR & DDR3 IMC",
    "essentialSummary": "Classic 22nm LGA1150 quad-core processor featuring an on-die Fully Integrated Voltage Regulator (FIVR) fed by 1.8V VCCIN, dual-channel DDR3-1866 IMC, and 16× PCIe 3.0 lanes.",
    "tdpPower": "88W TDP",
    "peakBandwidth": "29.8 GB/s DDR3 + 32 GB/s PCIe 3",
    "voltageRails": "1.8V VCCIN / 1.5V DDR3 IMC",
    "formFactor": "LGA1150 Package (37.5 × 37.5 mm)",
    "socket": "LGA 1150",
    "layers": "8-Layer Package + FIVR Substrate",
    "chipset": "4C/8T Haswell + 8MB L3 + FIVR",
    "width": 700,
    "height": 680,
    "pcbBounds": {
      "x": 14,
      "y": 14,
      "w": 672,
      "h": 652,
      "rx": 12
    },
    "audioMoat": "",
    "components": [
      {
        "id": "hw_pads_t",
        "designator": "LGA_VCCIN",
        "name": "Upper LGA1150 Pads (1.8V VCCIN Power)",
        "category": "power",
        "kind": "gold_pads",
        "x": 66,
        "y": 36,
        "w": 568,
        "h": 48,
        "rotation": 0.0,
        "voltage": "1.8V VCCIN",
        "bandwidth": "88W–120W",
        "pins": "300+ Power Pads",
        "summary": "Feeds 1.8V VCCIN to on-die FIVR.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "hw_pads_l",
        "designator": "LGA_PCIE3",
        "name": "Left LGA1150 Pads (16× PCIe 3.0 + DMI 2.0)",
        "category": "pcie",
        "kind": "gold_pads",
        "x": 36,
        "y": 108,
        "w": 48,
        "h": 480,
        "rotation": 0.0,
        "voltage": "0.8V Diff",
        "bandwidth": "32 GB/s PCIe 3.0",
        "pins": "350+ Signal Pads",
        "summary": "PCIe 3.0 GPU & DMI 2.0 pads.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "hw_pads_r",
        "designator": "LGA_DDR3",
        "name": "Right LGA1150 Pads (Dual-Ch DDR3)",
        "category": "memory",
        "kind": "gold_pads",
        "x": 616,
        "y": 108,
        "w": 48,
        "h": 480,
        "rotation": 0.0,
        "voltage": "1.5V VDD",
        "bandwidth": "29.8 GB/s DDR3",
        "pins": "350+ Memory Pads",
        "summary": "Dual-channel DDR3 pins.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "hw_die",
        "designator": "U_HASWELL_DIE",
        "name": "22nm Monolithic Quad-Core Die + FIVR",
        "category": "compute",
        "kind": "silicon_block",
        "x": 162,
        "y": 134,
        "w": 376,
        "h": 420,
        "rotation": 0.0,
        "voltage": "1.8V → 1.25V FIVR",
        "bandwidth": "Ring Bus + 8MB L3 + HD 4600",
        "pins": "Intel 22nm Tri-Gate",
        "summary": "Monolithic 22nm die housing 4× Haswell cores, HD 4600 iGPU, DDR3 IMC, PCIe 3.0 controller, and Fully Integrated Voltage Regulator (FIVR).",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "hw_pwr",
        "name": "Upper VCCIN Pads → On-Die FIVR",
        "busType": "power",
        "from": "hw_pads_t",
        "to": "hw_die",
        "signalLabel": "VCCIN_1.8V",
        "voltage": "1.8V DC",
        "bandwidth": "88W TDP",
        "impedance": "FIVR Inductors",
        "layer": "power",
        "width": 3.4,
        "paths": [
          "M 366.0,84.0 L 366.0,134.0",
          "M 358.0,84.0 L 358.0,134.0",
          "M 350.0,84.0 L 350.0,134.0",
          "M 342.0,84.0 L 342.0,134.0",
          "M 334.0,84.0 L 334.0,134.0"
        ],
        "vias": [
          [
            350,
            110
          ]
        ],
        "description": "Feeds single 1.8V VCCIN rail into Haswell's integrated FIVR inductors."
      },
      {
        "id": "hw_ddr3",
        "name": "Haswell IMC → Right DDR3 LGA Pads",
        "busType": "memory",
        "from": "hw_die",
        "to": "hw_pads_r",
        "signalLabel": "DDR3_1866_PHY",
        "voltage": "1.5V",
        "bandwidth": "29.8 GB/s",
        "impedance": "40 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 538.0,220.0 L 552.7,220.0 L 557.2,221.5 L 558.6,222.5 L 562.6,222.5 L 564.1,221.5 L 568.1,218.5 L 569.5,217.5 L 573.6,217.5 L 575.0,218.5 L 579.0,221.5 L 580.4,222.5 L 584.5,222.5 L 585.9,221.5 L 589.9,218.5 L 591.4,217.5 L 595.4,217.5 L 596.8,218.5 L 601.3,220.0 L 616.0,220.0",
          "M 538.0,340.0 L 552.7,340.0 L 557.2,341.5 L 558.6,342.5 L 562.6,342.5 L 564.1,341.5 L 568.1,338.5 L 569.5,337.5 L 573.6,337.5 L 575.0,338.5 L 579.0,341.5 L 580.4,342.5 L 584.5,342.5 L 585.9,341.5 L 589.9,338.5 L 591.4,337.5 L 595.4,337.5 L 596.8,338.5 L 601.3,340.0 L 616.0,340.0",
          "M 538.0,460.0 L 552.7,460.0 L 557.2,461.5 L 558.6,462.5 L 562.6,462.5 L 564.1,461.5 L 568.1,458.5 L 569.5,457.5 L 573.6,457.5 L 575.0,458.5 L 579.0,461.5 L 580.4,462.5 L 584.5,462.5 L 585.9,461.5 L 589.9,458.5 L 591.4,457.5 L 595.4,457.5 L 596.8,458.5 L 601.3,460.0 L 616.0,460.0"
        ],
        "vias": [
          [
            576,
            340
          ]
        ],
        "description": "Dual-channel 1.5V DDR3 traces."
      },
      {
        "id": "hw_pcie",
        "name": "Haswell Root Complex → Left PCIe 3.0 LGA Pads",
        "busType": "pcie",
        "from": "hw_die",
        "to": "hw_pads_l",
        "signalLabel": "PCIE3_X16_DMI2",
        "voltage": "0.8V Diff",
        "bandwidth": "32 GB/s",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 162.0,351.0 L 84.0,351.0",
          "M 162.0,345.5 L 84.0,345.5",
          "M 162.0,340.0 L 84.0,340.0",
          "M 162.0,334.5 L 84.0,334.5",
          "M 162.0,329.0 L 84.0,329.0"
        ],
        "vias": [
          [
            122,
            340
          ]
        ],
        "description": "16 PCIe 3.0 lanes + DMI 2.0 uplink."
      }
    ]
  },
  {
    "id": "tr_7995wx_cpu",
    "platform": "pc",
    "boardType": "cpu",
    "boardTypeLabel": "CPU",
    "name": "Threadripper PRO 7995WX",
    "subtitle": "96-Core 12-CCD Workstation Processor Substrate (sTR5)",
    "essentialSummary": "96-core / 192-thread HEDT workstation substrate linking 12× 5nm Zen 4 CCDs to a central 6nm sIOD via 12 GMI3 Infinity Fabric links, driving 8-channel DDR5 ECC and 128× PCIe 5.0 lanes.",
    "tdpPower": "350W TDP",
    "peakBandwidth": "460+ GB/s 8-Ch DDR5 + 512 GB/s PCIe 5",
    "voltageRails": "0.85–1.30V VCore / 1.05V VDD_SOC",
    "formFactor": "LGA4844 Package (58.5 × 75.4 mm)",
    "socket": "sTR5 / SP6",
    "layers": "16-Layer High-Density ABF Substrate",
    "chipset": "12× CCD + 6nm sIOD (8-Ch DDR5)",
    "width": 920,
    "height": 760,
    "pcbBounds": {
      "x": 14,
      "y": 14,
      "w": 892,
      "h": 732,
      "rx": 12
    },
    "audioMoat": "",
    "components": [
      {
        "id": "tr_pads_l",
        "designator": "LGA_DDR_L",
        "name": "Left LGA4844 Pads (DDR5 Ch A–D)",
        "category": "memory",
        "kind": "gold_pads",
        "x": 34,
        "y": 60,
        "w": 48,
        "h": 660,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "4× DDR5 Channels (256-Bit)",
        "pins": "1,200+ Pads",
        "summary": "Left half of the 8-channel DDR5 ECC RDIMM LGA interface.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "tr_pads_r",
        "designator": "LGA_DDR_R",
        "name": "Right LGA4844 Pads (DDR5 Ch E–H)",
        "category": "memory",
        "kind": "gold_pads",
        "x": 838,
        "y": 60,
        "w": 48,
        "h": 660,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "4× DDR5 Channels (256-Bit)",
        "pins": "1,200+ Pads",
        "summary": "Right half of the 8-channel DDR5 ECC RDIMM LGA interface.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "tr_pads_b",
        "designator": "LGA_PCIE128",
        "name": "Bottom LGA4844 Pads (128× PCIe 5.0 + VCore)",
        "category": "pcie",
        "kind": "gold_pads",
        "x": 108,
        "y": 680,
        "w": 704,
        "h": 48,
        "rotation": 0.0,
        "voltage": "0.8V / 1.1V",
        "bandwidth": "128× PCIe 5.0 (512 GB/s)",
        "pins": "2,400+ Pads",
        "summary": "Massive PCIe 5.0 SerDes & power delivery LGA contact field.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "tr_siod",
        "designator": "sIOD",
        "name": "Central 6nm Server I/O Die (8-Ch DDR5 + 128× PCIe 5)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 344,
        "y": 210,
        "w": 232,
        "h": 340,
        "rotation": 0.0,
        "voltage": "1.05V VDD_SOC",
        "bandwidth": "12× GMI3 Links + 512 GB/s PCIe 5",
        "pins": "TSMC 6nm",
        "summary": "Massive central I/O hub coordinating 96 Zen 4 cores across 12 chiplets, 8 memory channels, and 128 PCIe 5.0 lanes.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "tr_ccd_l1",
        "designator": "CCD_0_2",
        "name": "Left Upper Chiplet Cluster (3× Zen 4 CCD = 24 Cores)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 122,
        "y": 110,
        "w": 174,
        "h": 230,
        "rotation": 0.0,
        "voltage": "0.85–1.30V",
        "bandwidth": "96MB L3 Cache",
        "pins": "TSMC 5nm",
        "summary": "Three 8-core CCD chiplets arranged along the upper-left flank of the sIOD.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "tr_ccd_l2",
        "designator": "CCD_3_5",
        "name": "Left Lower Chiplet Cluster (3× Zen 4 CCD = 24 Cores)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 122,
        "y": 380,
        "w": 174,
        "h": 230,
        "rotation": 0.0,
        "voltage": "0.85–1.30V",
        "bandwidth": "96MB L3 Cache",
        "pins": "TSMC 5nm",
        "summary": "Three 8-core CCD chiplets arranged along the lower-left flank of the sIOD.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "tr_ccd_r1",
        "designator": "CCD_6_8",
        "name": "Right Upper Chiplet Cluster (3× Zen 4 CCD = 24 Cores)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 624,
        "y": 110,
        "w": 174,
        "h": 230,
        "rotation": 0.0,
        "voltage": "0.85–1.30V",
        "bandwidth": "96MB L3 Cache",
        "pins": "TSMC 5nm",
        "summary": "Three 8-core CCD chiplets on the upper-right flank.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "tr_ccd_r2",
        "designator": "CCD_9_11",
        "name": "Right Lower Chiplet Cluster (3× Zen 4 CCD = 24 Cores)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 624,
        "y": 380,
        "w": 174,
        "h": 230,
        "rotation": 0.0,
        "voltage": "0.85–1.30V",
        "bandwidth": "96MB L3 Cache",
        "pins": "TSMC 5nm",
        "summary": "Three 8-core CCD chiplets on the lower-right flank completing 96 Cores / 192 Threads.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "tr_gmi_l",
        "name": "Left 6× CCDs ↔ Central sIOD (6× GMI3 Infinity Fabric)",
        "busType": "data",
        "from": "tr_ccd_l1",
        "to": "tr_siod",
        "signalLabel": "GMI3_LEFT_6X",
        "voltage": "0.8V",
        "bandwidth": "400+ GB/s",
        "impedance": "Substrate Fanout",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 296.0,226.8 L 344.0,226.8",
          "M 296.0,232.2 L 344.0,232.2",
          "M 296.0,237.8 L 344.0,237.8",
          "M 296.0,243.2 L 344.0,243.2",
          "M 296.0,476.8 L 344.0,476.8",
          "M 296.0,482.2 L 344.0,482.2",
          "M 296.0,487.8 L 344.0,487.8",
          "M 296.0,493.2 L 344.0,493.2"
        ],
        "vias": [
          [
            320,
            235
          ],
          [
            320,
            485
          ]
        ],
        "description": "Six parallel GMI3 Infinity Fabric links bridging the left 48 cores into sIOD."
      },
      {
        "id": "tr_gmi_r",
        "name": "Right 6× CCDs ↔ Central sIOD (6× GMI3 Infinity Fabric)",
        "busType": "data",
        "from": "tr_ccd_r1",
        "to": "tr_siod",
        "signalLabel": "GMI3_RIGHT_6X",
        "voltage": "0.8V",
        "bandwidth": "400+ GB/s",
        "impedance": "Substrate Fanout",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 624.0,243.2 L 576.0,243.2",
          "M 624.0,237.8 L 576.0,237.8",
          "M 624.0,232.2 L 576.0,232.2",
          "M 624.0,226.8 L 576.0,226.8",
          "M 624.0,493.2 L 576.0,493.2",
          "M 624.0,487.8 L 576.0,487.8",
          "M 624.0,482.2 L 576.0,482.2",
          "M 624.0,476.8 L 576.0,476.8"
        ],
        "vias": [
          [
            600,
            235
          ],
          [
            600,
            485
          ]
        ],
        "description": "Six parallel GMI3 Infinity Fabric links bridging the right 48 cores into sIOD."
      },
      {
        "id": "tr_ddr_lr",
        "name": "sIOD 8-Channel IMC → Left & Right DDR5 LGA Pads",
        "busType": "memory",
        "from": "tr_siod",
        "to": "tr_pads_l",
        "signalLabel": "8CH_DDR5_ECC_IMC",
        "voltage": "1.1V",
        "bandwidth": "460+ GB/s",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 344.0,360.0 L 288.9,360.0 L 284.1,361.0 L 279.5,363.0 L 274.9,363.0 L 270.3,361.0 L 265.7,359.0 L 261.1,357.0 L 256.6,357.0 L 252.0,359.0 L 247.4,361.0 L 242.8,363.0 L 238.2,363.0 L 233.6,361.0 L 229.0,359.0 L 224.5,357.0 L 219.9,357.0 L 215.3,359.0 L 210.7,361.0 L 206.1,363.0 L 201.5,363.0 L 197.0,361.0 L 192.4,359.0 L 187.8,357.0 L 183.2,357.0 L 178.6,359.0 L 174.0,361.0 L 169.4,363.0 L 164.9,363.0 L 160.3,361.0 L 155.7,359.0 L 151.1,357.0 L 146.5,357.0 L 141.9,359.0 L 137.1,360.0 L 82.0,360.0",
          "M 576.0,360.0 L 631.1,360.0 L 635.9,361.0 L 640.5,363.0 L 645.1,363.0 L 649.7,361.0 L 654.3,359.0 L 658.9,357.0 L 663.4,357.0 L 668.0,359.0 L 672.6,361.0 L 677.2,363.0 L 681.8,363.0 L 686.4,361.0 L 691.0,359.0 L 695.5,357.0 L 700.1,357.0 L 704.7,359.0 L 709.3,361.0 L 713.9,363.0 L 718.5,363.0 L 723.0,361.0 L 727.6,359.0 L 732.2,357.0 L 736.8,357.0 L 741.4,359.0 L 746.0,361.0 L 750.6,363.0 L 755.1,363.0 L 759.7,361.0 L 764.3,359.0 L 768.9,357.0 L 773.5,357.0 L 778.1,359.0 L 782.9,360.0 L 838.0,360.0"
        ],
        "vias": [
          [
            102,
            360
          ],
          [
            818,
            360
          ]
        ],
        "description": "8-channel DDR5 ECC Registered memory routing out both sides of the sTR5 substrate."
      },
      {
        "id": "tr_pcie_128",
        "name": "sIOD → 128× PCIe 5.0 Lanes & Power LGA Pads",
        "busType": "pcie",
        "from": "tr_siod",
        "to": "tr_pads_b",
        "signalLabel": "PCIE5_128X_350W",
        "voltage": "0.8V / 1.1V",
        "bandwidth": "512 GB/s PCIe 5",
        "impedance": "85 Ω Diff",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 484.5,550.0 L 484.5,680.0",
          "M 477.5,550.0 L 477.5,680.0",
          "M 470.5,550.0 L 470.5,680.0",
          "M 463.5,550.0 L 463.5,680.0",
          "M 456.5,550.0 L 456.5,680.0",
          "M 449.5,550.0 L 449.5,680.0",
          "M 442.5,550.0 L 442.5,680.0",
          "M 435.5,550.0 L 435.5,680.0"
        ],
        "vias": [
          [
            420,
            620
          ],
          [
            500,
            620
          ]
        ],
        "description": "128 PCIe 5.0 lanes and high-current power rails fanning out to the sTR5 LGA4844 socket."
      }
    ]
  },
  {
    "id": "m4_max_cpu",
    "platform": "mobile",
    "boardType": "cpu",
    "boardTypeLabel": "CPU",
    "name": "Apple M4 Max (Unified SoC)",
    "subtitle": "3nm ARM64 SoC + 512-Bit On-Package LPDDR5X Unified Memory",
    "essentialSummary": "Mobile workstation 3nm ARM64 SiP integrating 16 CPU cores, a 40-core GPU, 16-core NPU, and 4 on-package LPDDR5X-8533 stacks over a 512-bit 546 GB/s unified memory bus.",
    "tdpPower": "30W–95W Laptop / Compact SiP",
    "peakBandwidth": "546 GB/s Unified Memory + 120 Gbps TB5",
    "voltageRails": "0.65–1.05V Core / 0.5V LPDDR5X",
    "formFactor": "Custom SiP Substrate (50 × 44 mm)",
    "socket": "Soldered BGA Package",
    "layers": "14-Layer Organic Substrate",
    "chipset": "16-Core CPU + 40-Core GPU + 512b LPDDR5X",
    "width": 760,
    "height": 640,
    "pcbBounds": {
      "x": 14,
      "y": 14,
      "w": 732,
      "h": 612,
      "rx": 12
    },
    "audioMoat": "",
    "components": [
      {
        "id": "m4_die",
        "designator": "U_M4MAX_SOC",
        "name": "M4 Max 3nm Monolithic SoC (16-Core CPU + 40-Core GPU + NPU)",
        "category": "compute",
        "kind": "gpu_die",
        "x": 230,
        "y": 120,
        "w": 300,
        "h": 340,
        "rotation": 0.0,
        "voltage": "0.65–1.05V",
        "bandwidth": "546 GB/s Unified Memory",
        "pins": "TSMC N3E",
        "summary": "Monolithic 3nm ARM64 SoC integrating CPU cores, 40-core GPU, 16-core Neural Engine, ProRes media engines, and 512-bit Unified Memory Controller.",
        "details": {
          "Process": "3nm N3E",
          "CPU": "12P + 4E Cores",
          "GPU": "40 Cores",
          "Memory Bus": "512-Bit LPDDR5X"
        },
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "m4_mem_l",
        "designator": "LPDDR5X_L",
        "name": "On-Package Unified LPDDR5X Stacks (Left 256-Bit)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 68,
        "y": 130,
        "w": 108,
        "h": 320,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ",
        "bandwidth": "273 GB/s (256-Bit)",
        "pins": "Dual Package-on-Substrate",
        "summary": "Two high-density LPDDR5X DRAM stacks bonded directly onto the SoC organic substrate for zero-DIMM-slot latency.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "vertical",
          "chips": 2
        }
      },
      {
        "id": "m4_mem_r",
        "designator": "LPDDR5X_R",
        "name": "On-Package Unified LPDDR5X Stacks (Right 256-Bit)",
        "category": "memory",
        "kind": "vram_bank",
        "x": 584,
        "y": 130,
        "w": 108,
        "h": 320,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ",
        "bandwidth": "273 GB/s (256-Bit)",
        "pins": "Dual Package-on-Substrate",
        "summary": "Right two LPDDR5X stacks completing 512-bit 546 GB/s Unified Memory shared by CPU, GPU, and NPU.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {
          "orientation": "vertical",
          "chips": 2
        }
      },
      {
        "id": "m4_bga_io",
        "designator": "BGA_TB5_PWR",
        "name": "Bottom BGA Ball Grid (Thunderbolt 5 + Display + Power)",
        "category": "io",
        "kind": "gold_pads",
        "x": 104,
        "y": 520,
        "w": 552,
        "h": 74,
        "rotation": 0.0,
        "voltage": "0.8V / 3.3V",
        "bandwidth": "3× Thunderbolt 5 (120 Gbps) + PCIe",
        "pins": "BGA-3000+ Balls",
        "summary": "Bottom solder-ball interface connecting the SoC package to the logic board's power rails, SSD NAND, and Thunderbolt 5 PHYs.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "m4_mem_bus_l",
        "name": "SoC 256-Bit UMC ↔ Left On-Package LPDDR5X",
        "busType": "memory",
        "from": "m4_die",
        "to": "m4_mem_l",
        "signalLabel": "UNIFIED_256B_L",
        "voltage": "0.5V VDDQ",
        "bandwidth": "273 GB/s",
        "impedance": "Ultra-Short Substrate",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 230.0,184.0 L 220.2,184.0 L 216.6,185.4 L 215.9,186.1 L 212.8,186.1 L 212.1,185.4 L 209.0,182.6 L 208.3,181.9 L 205.3,181.9 L 204.5,182.6 L 201.5,185.4 L 200.7,186.1 L 197.7,186.1 L 197.0,185.4 L 193.9,182.6 L 193.2,181.9 L 190.1,181.9 L 189.4,182.6 L 185.8,184.0 L 176.0,184.0",
          "M 230.0,250.0 L 220.2,250.0 L 216.6,251.4 L 215.9,252.1 L 212.8,252.1 L 212.1,251.4 L 209.0,248.6 L 208.3,247.9 L 205.3,247.9 L 204.5,248.6 L 201.5,251.4 L 200.7,252.1 L 197.7,252.1 L 197.0,251.4 L 193.9,248.6 L 193.2,247.9 L 190.1,247.9 L 189.4,248.6 L 185.8,250.0 L 176.0,250.0",
          "M 230.0,320.0 L 220.2,320.0 L 216.6,321.4 L 215.9,322.1 L 212.8,322.1 L 212.1,321.4 L 209.0,318.6 L 208.3,317.9 L 205.3,317.9 L 204.5,318.6 L 201.5,321.4 L 200.7,322.1 L 197.7,322.1 L 197.0,321.4 L 193.9,318.6 L 193.2,317.9 L 190.1,317.9 L 189.4,318.6 L 185.8,320.0 L 176.0,320.0",
          "M 230.0,390.0 L 220.2,390.0 L 216.6,391.4 L 215.9,392.1 L 212.8,392.1 L 212.1,391.4 L 209.0,388.6 L 208.3,387.9 L 205.3,387.9 L 204.5,388.6 L 201.5,391.4 L 200.7,392.1 L 197.7,392.1 L 197.0,391.4 L 193.9,388.6 L 193.2,387.9 L 190.1,387.9 L 189.4,388.6 L 185.8,390.0 L 176.0,390.0"
        ],
        "vias": [
          [
            202,
            250
          ],
          [
            202,
            390
          ]
        ],
        "description": "Sub-centimeter 256-bit traces inside the package substrate feeding LPDDR5X at 8533 MT/s."
      },
      {
        "id": "m4_mem_bus_r",
        "name": "SoC 256-Bit UMC ↔ Right On-Package LPDDR5X",
        "busType": "memory",
        "from": "m4_die",
        "to": "m4_mem_r",
        "signalLabel": "UNIFIED_256B_R",
        "voltage": "0.5V VDDQ",
        "bandwidth": "273 GB/s",
        "impedance": "Ultra-Short Substrate",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 530.0,184.0 L 539.8,184.0 L 543.4,185.4 L 544.1,186.1 L 547.2,186.1 L 547.9,185.4 L 551.0,182.6 L 551.7,181.9 L 554.7,181.9 L 555.5,182.6 L 558.5,185.4 L 559.3,186.1 L 562.3,186.1 L 563.0,185.4 L 566.1,182.6 L 566.8,181.9 L 569.9,181.9 L 570.6,182.6 L 574.2,184.0 L 584.0,184.0",
          "M 530.0,250.0 L 539.8,250.0 L 543.4,251.4 L 544.1,252.1 L 547.2,252.1 L 547.9,251.4 L 551.0,248.6 L 551.7,247.9 L 554.7,247.9 L 555.5,248.6 L 558.5,251.4 L 559.3,252.1 L 562.3,252.1 L 563.0,251.4 L 566.1,248.6 L 566.8,247.9 L 569.9,247.9 L 570.6,248.6 L 574.2,250.0 L 584.0,250.0",
          "M 530.0,320.0 L 539.8,320.0 L 543.4,321.4 L 544.1,322.1 L 547.2,322.1 L 547.9,321.4 L 551.0,318.6 L 551.7,317.9 L 554.7,317.9 L 555.5,318.6 L 558.5,321.4 L 559.3,322.1 L 562.3,322.1 L 563.0,321.4 L 566.1,318.6 L 566.8,317.9 L 569.9,317.9 L 570.6,318.6 L 574.2,320.0 L 584.0,320.0",
          "M 530.0,390.0 L 539.8,390.0 L 543.4,391.4 L 544.1,392.1 L 547.2,392.1 L 547.9,391.4 L 551.0,388.6 L 551.7,387.9 L 554.7,387.9 L 555.5,388.6 L 558.5,391.4 L 559.3,392.1 L 562.3,392.1 L 563.0,391.4 L 566.1,388.6 L 566.8,387.9 L 569.9,387.9 L 570.6,388.6 L 574.2,390.0 L 584.0,390.0"
        ],
        "vias": [
          [
            558,
            250
          ],
          [
            558,
            390
          ]
        ],
        "description": "Right 256-bit LPDDR5X unified memory traces."
      },
      {
        "id": "m4_bga_out",
        "name": "SoC ↔ BGA Pads (Thunderbolt 5, PCIe & Power)",
        "busType": "io",
        "from": "m4_die",
        "to": "m4_bga_io",
        "signalLabel": "TB5_NVME_POWER",
        "voltage": "0.8V / 3.3V",
        "bandwidth": "120 Gbps TB5 + NVMe",
        "impedance": "85–90 Ω Diff",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 309.0,460.0 L 309.0,520.0",
          "M 303.0,460.0 L 303.0,520.0",
          "M 297.0,460.0 L 297.0,520.0",
          "M 291.0,460.0 L 291.0,520.0",
          "M 469.0,460.0 L 469.0,520.0",
          "M 463.0,460.0 L 463.0,520.0",
          "M 457.0,460.0 L 457.0,520.0",
          "M 451.0,460.0 L 451.0,520.0"
        ],
        "vias": [
          [
            300,
            490
          ],
          [
            460,
            490
          ]
        ],
        "description": "Routes Thunderbolt 5, PCIe/NVMe storage, display, and core power through package BGA balls."
      }
    ]
  },
  {
    "id": "snapdragon_8_soc",
    "platform": "mobile",
    "boardType": "cpu",
    "boardTypeLabel": "CPU",
    "name": "Snapdragon 8 Elite Mobile SoC",
    "subtitle": "3nm Smartphone SoC (Oryon CPU + Hexagon NPU + 5G + PoP)",
    "essentialSummary": "3nm smartphone System-on-Chip integrating 8 Oryon ARMv9 cores (up to 4.32 GHz), sliced Adreno GPU, 75+ TOPS NPU, triple AI ISP, 5G modem, and PoP LPDDR5X-9600 pads inside a 5–10W envelope.",
    "tdpPower": "5W–10W Mobile Peak",
    "peakBandwidth": "76.8 GB/s LPDDR5X + 10 Gbps 5G",
    "voltageRails": "0.55–1.05V DVFS / 0.5V LPDDR5X",
    "formFactor": "PoP Mobile SoC (14 × 14 mm)",
    "socket": "Package-on-Package (PoP) BGA",
    "layers": "15-Metal 3nm + PoP Interposer",
    "chipset": "Oryon + Adreno + Hexagon + X80 5G",
    "width": 660,
    "height": 660,
    "pcbBounds": {
      "x": 14,
      "y": 14,
      "w": 632,
      "h": 632,
      "rx": 12
    },
    "audioMoat": "",
    "components": [
      {
        "id": "sd_cpu",
        "designator": "ORYON_CPU",
        "name": "Oryon CPU Cluster (2× Prime 4.3GHz + 6× Perf)",
        "category": "compute",
        "kind": "silicon_block",
        "x": 64,
        "y": 62,
        "w": 260,
        "h": 174,
        "rotation": 0.0,
        "voltage": "0.55–1.05V",
        "bandwidth": "24MB L2 Cache",
        "pins": "TSMC N3E",
        "summary": "Custom ARMv9 CPU cluster pairing 2 ultra-wide Prime cores and 6 Performance cores without legacy efficiency cores.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "sd_gpu",
        "designator": "ADRENO_GPU",
        "name": "Adreno Sliced GPU + Ray Tracing",
        "category": "compute",
        "kind": "silicon_block",
        "x": 358,
        "y": 62,
        "w": 238,
        "h": 174,
        "rotation": 0.0,
        "voltage": "0.55–0.90V",
        "bandwidth": "3.3 TFLOPS + 18MB GMEM",
        "pins": "TSMC N3E",
        "summary": "Sliced mobile GPU architecture with dedicated on-die tile memory.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "sd_npu",
        "designator": "HEXAGON_NPU",
        "name": "Hexagon Tensor NPU + Always-On Sensing Hub",
        "category": "compute",
        "kind": "silicon_block",
        "x": 64,
        "y": 264,
        "w": 260,
        "h": 152,
        "rotation": 0.0,
        "voltage": "0.55–0.85V",
        "bandwidth": "75+ TOPS INT4/FP16",
        "pins": "TSMC N3E",
        "summary": "Low-power AI accelerator running on-device LLMs, camera denoising, and voice wake-word sensing.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "sd_isp_disp",
        "designator": "SPECTRA_DPU",
        "name": "Triple 18-Bit AI ISP & 120Hz OLED Display Engine",
        "category": "io",
        "kind": "silicon_block",
        "x": 358,
        "y": 264,
        "w": 238,
        "h": 152,
        "rotation": 0.0,
        "voltage": "0.65V",
        "bandwidth": "4.3 GPixels/s + MIPI CSI/DSI",
        "pins": "TSMC N3E",
        "summary": "Processes three simultaneous 48MP camera streams and drives 4K/QHD+ OLED panels.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "sd_modem",
        "designator": "X80_5G_MODEM",
        "name": "Integrated 5G Modem-RF Baseband + Wi-Fi 7 MAC",
        "category": "io",
        "kind": "pch_chip",
        "x": 64,
        "y": 444,
        "w": 532,
        "h": 92,
        "rotation": 0.0,
        "voltage": "0.75V",
        "bandwidth": "10 Gbps Downlink + 6-Rx Carrier Agg",
        "pins": "Integrated Baseband",
        "summary": "Handles 5G NR Sub-6/mmWave modulation, AI antenna tuning, and satellite connectivity.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "sd_pop_pads",
        "designator": "POP_LPDDR5X",
        "name": "Top-Layer PoP Pads (Quad-Channel LPDDR5X-9600)",
        "category": "memory",
        "kind": "gold_pads",
        "x": 104,
        "y": 566,
        "w": 452,
        "h": 62,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ",
        "bandwidth": "76.8 GB/s (64-Bit Quad-Ch)",
        "pins": "PoP Perimeter Array",
        "summary": "Perimeter Package-on-Package solder balls bonding LPDDR5X memory directly atop the SoC.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "sd_noc",
        "name": "SoC Coherent NoC Fabric (CPU ↔ GPU ↔ NPU ↔ ISP)",
        "busType": "data",
        "from": "sd_cpu",
        "to": "sd_gpu",
        "signalLabel": "COHERENT_NOC_BUS",
        "voltage": "0.65V",
        "bandwidth": "200+ GB/s On-Die",
        "impedance": "3nm Metal Stack",
        "layer": "top",
        "width": 2.0,
        "paths": [
          "M 324.0,138.0 L 358.0,138.0",
          "M 324.0,143.0 L 358.0,143.0",
          "M 324.0,148.0 L 358.0,148.0",
          "M 324.0,153.0 L 358.0,153.0",
          "M 324.0,158.0 L 358.0,158.0",
          "M 202.2,236.0 L 202.2,264.0",
          "M 196.8,236.0 L 196.8,264.0",
          "M 191.2,236.0 L 191.2,264.0",
          "M 185.8,236.0 L 185.8,264.0",
          "M 484.2,236.0 L 484.2,264.0",
          "M 478.8,236.0 L 478.8,264.0",
          "M 473.2,236.0 L 473.2,264.0",
          "M 467.8,236.0 L 467.8,264.0",
          "M 324.0,332.5 L 358.0,332.5",
          "M 324.0,337.5 L 358.0,337.5",
          "M 324.0,342.5 L 358.0,342.5",
          "M 324.0,347.5 L 358.0,347.5"
        ],
        "vias": [],
        "description": "On-die Network-on-Chip interconnecting CPU, GPU, NPU, and ISP with shared system cache."
      },
      {
        "id": "sd_modem_link",
        "name": "SoC Fabric ↔ 5G Baseband Modem",
        "busType": "io",
        "from": "sd_npu",
        "to": "sd_modem",
        "signalLabel": "5G_BASEBAND_AXI",
        "voltage": "0.75V",
        "bandwidth": "10 Gbps 5G + Wi-Fi 7",
        "impedance": "On-Die Bus",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 207.5,416.0 L 207.5,444.0",
          "M 202.5,416.0 L 202.5,444.0",
          "M 197.5,416.0 L 197.5,444.0",
          "M 192.5,416.0 L 192.5,444.0",
          "M 483.5,416.0 L 483.5,444.0",
          "M 478.5,416.0 L 478.5,444.0",
          "M 473.5,416.0 L 473.5,444.0",
          "M 468.5,416.0 L 468.5,444.0"
        ],
        "vias": [],
        "description": "Links CPU/NPU directly to the 5G baseband modem for AI-assisted beam management."
      },
      {
        "id": "sd_pop_mem",
        "name": "Memory Controller → PoP LPDDR5X Solder Ring",
        "busType": "memory",
        "from": "sd_modem",
        "to": "sd_pop_pads",
        "signalLabel": "POP_LPDDR5X_9600",
        "voltage": "0.5V VDDQ",
        "bandwidth": "76.8 GB/s",
        "impedance": "PoP Vertical Ball",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 354.5,536.0 L 354.5,566.0",
          "M 347.5,536.0 L 347.5,566.0",
          "M 340.5,536.0 L 340.5,566.0",
          "M 333.5,536.0 L 333.5,566.0",
          "M 326.5,536.0 L 326.5,566.0",
          "M 319.5,536.0 L 319.5,566.0",
          "M 312.5,536.0 L 312.5,566.0",
          "M 305.5,536.0 L 305.5,566.0"
        ],
        "vias": [
          [
            250,
            550
          ],
          [
            410,
            550
          ]
        ],
        "description": "Routes quad-channel 16-bit LPDDR5X signals up to the stacked PoP memory package."
      }
    ]
  },
  {
    "id": "ddr3_udimm",
    "platform": "pc",
    "boardType": "ram",
    "boardTypeLabel": "RAM",
    "name": "DDR3-1866 UDIMM (240-Pin)",
    "subtitle": "1.5V Legacy Desktop DIMM — Motherboard Regulated, Unified 64-Bit Bus",
    "essentialSummary": "Legacy 240-pin desktop memory module powered directly at 1.5V by the motherboard VRM (no on-DIMM PMIC), using a unified 64-bit SSTL_15 data bus and fly-by Command/Address terminated to 0.75V VTT.",
    "tdpPower": "~3W–5W per DIMM",
    "peakBandwidth": "14.9 GB/s (PC3-14900)",
    "voltageRails": "1.5V VDD / 0.75V VTT / 3.3V SPD",
    "formFactor": "240-Pin DDR3 UDIMM (133.35 × 30 mm)",
    "socket": "DDR3 240-Pin Slot",
    "layers": "6-Layer PCB",
    "chipset": "8× DDR3 4Gb ICs + SPD (No PMIC)",
    "width": 1020,
    "height": 360,
    "pcbBounds": {
      "x": 14,
      "y": 24,
      "w": 992,
      "h": 312,
      "rx": 8
    },
    "audioMoat": "",
    "components": [
      {
        "id": "d3_edge",
        "designator": "J_DIMM240",
        "name": "240-Pin Gold Edge Connector (64-Bit Single Channel)",
        "category": "memory",
        "kind": "pcie_fingers",
        "x": 40,
        "y": 286,
        "w": 940,
        "h": 44,
        "rotation": 0.0,
        "voltage": "1.5V VDD / 0.75V VTT",
        "bandwidth": "DDR3-1866 (14.9 GB/s)",
        "pins": "240 Gold Fingers",
        "summary": "Classic 240-pin DDR3 edge connector. Unlike DDR5, 1.5V VDD is regulated entirely on the motherboard—there is no PMIC on the stick.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3_spd",
        "designator": "U_SPD",
        "name": "2Kb I2C SPD EEPROM (JEDEC Profile)",
        "category": "control",
        "kind": "ic_qfp",
        "x": 488,
        "y": 224,
        "w": 44,
        "h": 34,
        "rotation": 0.0,
        "voltage": "3.3V VDDSPD",
        "bandwidth": "100/400 kHz I2C",
        "pins": "8-Pin SOIC",
        "summary": "Stores JEDEC & XMP timings read by the BIOS during POST via SMBus/I2C.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3_vtt",
        "designator": "R_VTT1-8",
        "name": "VTT Fly-By Termination Resistor Pack (0.75V)",
        "category": "power",
        "kind": "header_pins",
        "x": 864,
        "y": 52,
        "w": 86,
        "h": 30,
        "rotation": 0.0,
        "voltage": "0.75V VTT",
        "bandwidth": "Signal Termination",
        "pins": "SMD Array",
        "summary": "End-of-line parallel termination resistors sinking Command/Address/Clock reflections to 0.75V VTT.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3_ic0",
        "designator": "U1",
        "name": "DDR3 4Gb SDRAM IC [DQ0..7]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 64,
        "y": 96,
        "w": 86,
        "h": 118,
        "rotation": 0.0,
        "voltage": "1.5V",
        "bandwidth": "1866 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "512MB DDR3 chip 0.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3_ic1",
        "designator": "U2",
        "name": "DDR3 4Gb SDRAM IC [DQ8..15]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 174,
        "y": 96,
        "w": 86,
        "h": 118,
        "rotation": 0.0,
        "voltage": "1.5V",
        "bandwidth": "1866 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "512MB DDR3 chip 1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3_ic2",
        "designator": "U3",
        "name": "DDR3 4Gb SDRAM IC [DQ16..23]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 284,
        "y": 96,
        "w": 86,
        "h": 118,
        "rotation": 0.0,
        "voltage": "1.5V",
        "bandwidth": "1866 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "512MB DDR3 chip 2.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3_ic3",
        "designator": "U4",
        "name": "DDR3 4Gb SDRAM IC [DQ24..31]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 394,
        "y": 96,
        "w": 86,
        "h": 118,
        "rotation": 0.0,
        "voltage": "1.5V",
        "bandwidth": "1866 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "512MB DDR3 chip 3.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3_ic4",
        "designator": "U5",
        "name": "DDR3 4Gb SDRAM IC [DQ32..39]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 540,
        "y": 96,
        "w": 86,
        "h": 118,
        "rotation": 0.0,
        "voltage": "1.5V",
        "bandwidth": "1866 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "512MB DDR3 chip 4.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3_ic5",
        "designator": "U6",
        "name": "DDR3 4Gb SDRAM IC [DQ40..47]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 650,
        "y": 96,
        "w": 86,
        "h": 118,
        "rotation": 0.0,
        "voltage": "1.5V",
        "bandwidth": "1866 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "512MB DDR3 chip 5.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3_ic6",
        "designator": "U7",
        "name": "DDR3 4Gb SDRAM IC [DQ48..55]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 760,
        "y": 96,
        "w": 86,
        "h": 118,
        "rotation": 0.0,
        "voltage": "1.5V",
        "bandwidth": "1866 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "512MB DDR3 chip 6.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3_ic7",
        "designator": "U8",
        "name": "DDR3 4Gb SDRAM IC [DQ56..63]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 870,
        "y": 96,
        "w": 86,
        "h": 118,
        "rotation": 0.0,
        "voltage": "1.5V",
        "bandwidth": "1866 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "512MB DDR3 chip 7.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "d3_vdd_rail",
        "name": "Motherboard 1.5V VDD → All 8× DDR3 ICs",
        "busType": "power",
        "from": "d3_edge",
        "to": "d3_ic0",
        "signalLabel": "VDD_1.5V_MOBO",
        "voltage": "1.5V DC",
        "bandwidth": "Motherboard Regulated",
        "impedance": "Wide Copper Rail",
        "layer": "power",
        "width": 3.0,
        "paths": [
          "M 107.0,286.0 L 107.0,82.0 L 117.0,72.0 L 903.4,72.0 L 913.0,81.6 L 913.0,96.0",
          "M 217.0,72.0 L 217.0,96.0",
          "M 327.0,72.0 L 327.0,96.0",
          "M 437.0,72.0 L 437.0,96.0",
          "M 583.0,72.0 L 583.0,96.0",
          "M 693.0,72.0 L 693.0,96.0",
          "M 803.0,72.0 L 803.0,96.0"
        ],
        "vias": [
          [
            217,
            72
          ],
          [
            583,
            72
          ],
          [
            803,
            72
          ]
        ],
        "description": "In DDR3, the motherboard VRM supplies 1.5V directly through the DIMM pins to every SDRAM chip."
      },
      {
        "id": "d3_dq_bus",
        "name": "240-Pin Fingers ↔ 64-Bit Data Bus (DQ0..63)",
        "busType": "memory",
        "from": "d3_edge",
        "to": "d3_ic4",
        "signalLabel": "DDR3_64B_DQ",
        "voltage": "1.5V SSTL_15",
        "bandwidth": "14.9 GB/s",
        "impedance": "40 Ω SE",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 107.0,286.0 L 107.0,272.7 L 108.6,268.2 L 109.4,267.1 L 109.4,263.2 L 108.6,262.0 L 105.4,258.1 L 104.6,257.0 L 104.6,253.1 L 105.4,252.0 L 108.6,248.0 L 109.4,246.9 L 109.4,243.0 L 108.6,241.9 L 105.4,238.0 L 104.6,236.8 L 104.6,232.9 L 105.4,231.8 L 107.0,227.3 L 107.0,214.0",
          "M 217.0,286.0 L 217.0,272.7 L 218.6,268.2 L 219.4,267.1 L 219.4,263.2 L 218.6,262.0 L 215.4,258.1 L 214.6,257.0 L 214.6,253.1 L 215.4,252.0 L 218.6,248.0 L 219.4,246.9 L 219.4,243.0 L 218.6,241.9 L 215.4,238.0 L 214.6,236.8 L 214.6,232.9 L 215.4,231.8 L 217.0,227.3 L 217.0,214.0",
          "M 327.0,286.0 L 327.0,272.7 L 328.6,268.2 L 329.4,267.1 L 329.4,263.2 L 328.6,262.0 L 325.4,258.1 L 324.6,257.0 L 324.6,253.1 L 325.4,252.0 L 328.6,248.0 L 329.4,246.9 L 329.4,243.0 L 328.6,241.9 L 325.4,238.0 L 324.6,236.8 L 324.6,232.9 L 325.4,231.8 L 327.0,227.3 L 327.0,214.0",
          "M 437.0,286.0 L 437.0,272.7 L 438.6,268.2 L 439.4,267.1 L 439.4,263.2 L 438.6,262.0 L 435.4,258.1 L 434.6,257.0 L 434.6,253.1 L 435.4,252.0 L 438.6,248.0 L 439.4,246.9 L 439.4,243.0 L 438.6,241.9 L 435.4,238.0 L 434.6,236.8 L 434.6,232.9 L 435.4,231.8 L 437.0,227.3 L 437.0,214.0",
          "M 583.0,286.0 L 583.0,272.7 L 584.6,268.2 L 585.4,267.1 L 585.4,263.2 L 584.6,262.0 L 581.4,258.1 L 580.6,257.0 L 580.6,253.1 L 581.4,252.0 L 584.6,248.0 L 585.4,246.9 L 585.4,243.0 L 584.6,241.9 L 581.4,238.0 L 580.6,236.8 L 580.6,232.9 L 581.4,231.8 L 583.0,227.3 L 583.0,214.0",
          "M 693.0,286.0 L 693.0,272.7 L 694.6,268.2 L 695.4,267.1 L 695.4,263.2 L 694.6,262.0 L 691.4,258.1 L 690.6,257.0 L 690.6,253.1 L 691.4,252.0 L 694.6,248.0 L 695.4,246.9 L 695.4,243.0 L 694.6,241.9 L 691.4,238.0 L 690.6,236.8 L 690.6,232.9 L 691.4,231.8 L 693.0,227.3 L 693.0,214.0",
          "M 803.0,286.0 L 803.0,272.7 L 804.6,268.2 L 805.4,267.1 L 805.4,263.2 L 804.6,262.0 L 801.4,258.1 L 800.6,257.0 L 800.6,253.1 L 801.4,252.0 L 804.6,248.0 L 805.4,246.9 L 805.4,243.0 L 804.6,241.9 L 801.4,238.0 L 800.6,236.8 L 800.6,232.9 L 801.4,231.8 L 803.0,227.3 L 803.0,214.0",
          "M 913.0,286.0 L 913.0,272.7 L 914.6,268.2 L 915.4,267.1 L 915.4,263.2 L 914.6,262.0 L 911.4,258.1 L 910.6,257.0 L 910.6,253.1 L 911.4,252.0 L 914.6,248.0 L 915.4,246.9 L 915.4,243.0 L 914.6,241.9 L 911.4,238.0 L 910.6,236.8 L 910.6,232.9 L 911.4,231.8 L 913.0,227.3 L 913.0,214.0"
        ],
        "vias": [
          [
            107,
            250
          ],
          [
            437,
            250
          ],
          [
            583,
            250
          ],
          [
            913,
            250
          ]
        ],
        "description": "Single unified 64-bit data bus across all 8 DDR3 chips."
      },
      {
        "id": "d3_flyby",
        "name": "Fly-By Clock & Command/Address → VTT Terminator",
        "busType": "clock",
        "from": "d3_edge",
        "to": "d3_vtt",
        "signalLabel": "DDR3_FLYBY_CA_CK",
        "voltage": "1.5V / 0.75V VTT",
        "bandwidth": "933 MHz Clock",
        "impedance": "50 Ω Fly-By",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 510.0,286.0 L 510.0,250.0 L 500.0,240.0 L 117.0,240.0 L 107.0,230.0 L 107.0,214.0",
          "M 510.0,240.0 L 903.0,240.0 L 913.0,230.0 L 913.0,82.0"
        ],
        "vias": [
          [
            510,
            240
          ],
          [
            913,
            240
          ]
        ],
        "description": "DDR3 introduced fly-by topology for Address/Command/Clock terminated at 0.75V VTT on the right end."
      },
      {
        "id": "d3_spd_bus",
        "name": "Edge SMBus ↔ SPD EEPROM",
        "busType": "control",
        "from": "d3_edge",
        "to": "d3_spd",
        "signalLabel": "SMBUS_SPD",
        "voltage": "3.3V",
        "bandwidth": "400 kHz",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.5,
        "paths": [
          "M 510.0,286.0 L 510.0,258.0"
        ],
        "vias": [],
        "description": "I2C/SMBus connection exposing JEDEC SPD timing table."
      }
    ]
  },
  {
    "id": "ddr3l_sodimm",
    "platform": "mobile",
    "boardType": "ram",
    "boardTypeLabel": "RAM",
    "name": "DDR3L-1600 SO-DIMM (204-Pin)",
    "subtitle": "1.35V Compact Laptop Memory Module (67.6 mm)",
    "essentialSummary": "Low-voltage 1.35V compact 204-pin laptop SO-DIMM utilizing four x16-wide DDR3L SDRAM packages on a 67.6 mm PCB for notebooks and mini-PCs.",
    "tdpPower": "~2W–3.5W Mobile",
    "peakBandwidth": "12.8 GB/s (PC3L-12800)",
    "voltageRails": "1.35V VDDL / 0.675V VTT",
    "formFactor": "204-Pin SO-DIMM (67.6 × 30 mm)",
    "socket": "Laptop DDR3L SO-DIMM",
    "layers": "6-Layer Compact PCB",
    "chipset": "4× x16 DDR3L ICs + SPD",
    "width": 680,
    "height": 340,
    "pcbBounds": {
      "x": 14,
      "y": 24,
      "w": 652,
      "h": 292,
      "rx": 8
    },
    "audioMoat": "",
    "components": [
      {
        "id": "d3s_edge",
        "designator": "J_SODIMM204",
        "name": "204-Pin SO-DIMM Gold Edge Fingers",
        "category": "memory",
        "kind": "pcie_fingers",
        "x": 36,
        "y": 268,
        "w": 608,
        "h": 42,
        "rotation": 0.0,
        "voltage": "1.35V VDDL",
        "bandwidth": "DDR3L-1600 (12.8 GB/s)",
        "pins": "204 Gold Fingers",
        "summary": "Compact laptop 204-pin edge connector running at low-voltage 1.35V DDR3L.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3s_spd",
        "designator": "U_SPD",
        "name": "SPD EEPROM",
        "category": "control",
        "kind": "ic_qfp",
        "x": 318,
        "y": 206,
        "w": 40,
        "h": 34,
        "rotation": 0.0,
        "voltage": "3.3V",
        "bandwidth": "I2C 400 kHz",
        "pins": "8-Pin",
        "summary": "Laptop DDR3L SPD timing chip.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3s_0",
        "designator": "U1",
        "name": "DDR3L IC [DQ0..15]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 54,
        "y": 72,
        "w": 114,
        "h": 116,
        "rotation": 0.0,
        "voltage": "1.35V",
        "bandwidth": "x16 FBGA",
        "pins": "96-Ball",
        "summary": "16-bit wide laptop DDR3L DRAM chip 0.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3s_1",
        "designator": "U2",
        "name": "DDR3L IC [DQ16..31]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 184,
        "y": 72,
        "w": 114,
        "h": 116,
        "rotation": 0.0,
        "voltage": "1.35V",
        "bandwidth": "x16 FBGA",
        "pins": "96-Ball",
        "summary": "16-bit wide laptop DDR3L DRAM chip 1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3s_2",
        "designator": "U3",
        "name": "DDR3L IC [DQ32..47]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 382,
        "y": 72,
        "w": 114,
        "h": 116,
        "rotation": 0.0,
        "voltage": "1.35V",
        "bandwidth": "x16 FBGA",
        "pins": "96-Ball",
        "summary": "16-bit wide laptop DDR3L DRAM chip 2.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d3s_3",
        "designator": "U4",
        "name": "DDR3L IC [DQ48..63]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 512,
        "y": 72,
        "w": 114,
        "h": 116,
        "rotation": 0.0,
        "voltage": "1.35V",
        "bandwidth": "x16 FBGA",
        "pins": "96-Ball",
        "summary": "16-bit wide laptop DDR3L DRAM chip 3.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "d3s_pwr",
        "name": "1.35V VDDL Power Rail → 4× x16 DRAM ICs",
        "busType": "power",
        "from": "d3s_edge",
        "to": "d3s_0",
        "signalLabel": "VDDL_1.35V",
        "voltage": "1.35V DC",
        "bandwidth": "Low Power Mobile",
        "impedance": "Copper Rail",
        "layer": "power",
        "width": 3.0,
        "paths": [
          "M 110.0,268.0 L 110.0,62.0 L 120.0,52.0 L 560.0,52.0 L 568.0,60.0 L 568.0,72.0",
          "M 240.0,52.0 L 240.0,72.0",
          "M 438.0,52.0 L 438.0,72.0"
        ],
        "vias": [
          [
            240,
            52
          ],
          [
            438,
            52
          ]
        ],
        "description": "Supplies reduced 1.35V DDR3L rail across the compact 67.6mm SO-DIMM PCB."
      },
      {
        "id": "d3s_dq",
        "name": "204-Pin Fingers ↔ 64-Bit Data Bus (4× x16 ICs)",
        "busType": "memory",
        "from": "d3s_edge",
        "to": "d3s_3",
        "signalLabel": "SODIMM_64B_DQ",
        "voltage": "1.35V",
        "bandwidth": "12.8 GB/s",
        "impedance": "40 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 110.0,268.0 L 110.0,252.9 L 111.5,248.4 L 112.5,246.8 L 112.5,242.8 L 111.5,241.2 L 108.5,237.2 L 107.5,235.6 L 107.5,231.6 L 108.5,230.0 L 111.5,226.0 L 112.5,224.4 L 112.5,220.4 L 111.5,218.8 L 108.5,214.8 L 107.5,213.2 L 107.5,209.2 L 108.5,207.6 L 110.0,203.1 L 110.0,188.0",
          "M 240.0,268.0 L 240.0,252.9 L 241.5,248.4 L 242.5,246.8 L 242.5,242.8 L 241.5,241.2 L 238.5,237.2 L 237.5,235.6 L 237.5,231.6 L 238.5,230.0 L 241.5,226.0 L 242.5,224.4 L 242.5,220.4 L 241.5,218.8 L 238.5,214.8 L 237.5,213.2 L 237.5,209.2 L 238.5,207.6 L 240.0,203.1 L 240.0,188.0",
          "M 438.0,268.0 L 438.0,252.9 L 439.5,248.4 L 440.5,246.8 L 440.5,242.8 L 439.5,241.2 L 436.5,237.2 L 435.5,235.6 L 435.5,231.6 L 436.5,230.0 L 439.5,226.0 L 440.5,224.4 L 440.5,220.4 L 439.5,218.8 L 436.5,214.8 L 435.5,213.2 L 435.5,209.2 L 436.5,207.6 L 438.0,203.1 L 438.0,188.0",
          "M 568.0,268.0 L 568.0,252.9 L 569.5,248.4 L 570.5,246.8 L 570.5,242.8 L 569.5,241.2 L 566.5,237.2 L 565.5,235.6 L 565.5,231.6 L 566.5,230.0 L 569.5,226.0 L 570.5,224.4 L 570.5,220.4 L 569.5,218.8 L 566.5,214.8 L 565.5,213.2 L 565.5,209.2 L 566.5,207.6 L 568.0,203.1 L 568.0,188.0"
        ],
        "vias": [
          [
            110,
            228
          ],
          [
            568,
            228
          ]
        ],
        "description": "Compact serpentine data routing using four x16-wide DRAM ICs per side."
      },
      {
        "id": "d3s_ca",
        "name": "Fly-By Clock/CA & SPD Bus",
        "busType": "clock",
        "from": "d3s_edge",
        "to": "d3s_spd",
        "signalLabel": "FLYBY_CA_SPD",
        "voltage": "1.35V / 3.3V",
        "bandwidth": "800 MHz",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 338.0,268.0 L 338.0,230.0 L 328.0,220.0 L 120.0,220.0 L 110.0,210.0 L 110.0,188.0",
          "M 338.0,220.0 L 558.0,220.0 L 568.0,210.0 L 568.0,188.0"
        ],
        "vias": [
          [
            338,
            220
          ]
        ],
        "description": "Distributes differential clock, command/address, and SPD SMBus."
      }
    ]
  },
  {
    "id": "ddr4_udimm",
    "platform": "pc",
    "boardType": "ram",
    "boardTypeLabel": "RAM",
    "name": "DDR4-3600 UDIMM (288-Pin)",
    "subtitle": "1.2V POD12 Desktop DIMM — Bank Groups & Fly-By 0.6V VTT",
    "essentialSummary": "288-pin desktop memory module adopting 1.2V POD12 signaling, internal Bank Groups, and a separate 2.5V VPP wordline boost rail supplied from the motherboard.",
    "tdpPower": "~3W–5W per DIMM",
    "peakBandwidth": "28.8 GB/s (PC4-28800)",
    "voltageRails": "1.2V VDD / 2.5V VPP / 0.6V VTT",
    "formFactor": "288-Pin DDR4 UDIMM (133.35 × 31.25 mm)",
    "socket": "DDR4 288-Pin Slot",
    "layers": "8-Layer Low-Noise PCB",
    "chipset": "8× DDR4 8Gb ICs + EE1004 SPD",
    "width": 1020,
    "height": 370,
    "pcbBounds": {
      "x": 14,
      "y": 24,
      "w": 992,
      "h": 322,
      "rx": 8
    },
    "audioMoat": "",
    "components": [
      {
        "id": "d4_edge",
        "designator": "J_DIMM288",
        "name": "288-Pin Curved Gold Edge Connector (64-Bit)",
        "category": "memory",
        "kind": "pcie_fingers",
        "x": 40,
        "y": 296,
        "w": 940,
        "h": 44,
        "rotation": 0.0,
        "voltage": "1.2V VDD / 2.5V VPP",
        "bandwidth": "DDR4-3600 (28.8 GB/s)",
        "pins": "288 Curved Fingers",
        "summary": "288-pin DDR4 edge connector with gentle curved center profile for lower insertion force; powered by motherboard 1.2V VDD + 2.5V VPP.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4_spd",
        "designator": "U_SPD_TS",
        "name": "SPD + Thermal Sensor IC (TSOD)",
        "category": "control",
        "kind": "ic_qfp",
        "x": 488,
        "y": 226,
        "w": 44,
        "h": 38,
        "rotation": 0.0,
        "voltage": "2.5V / 3.3V",
        "bandwidth": "1 MHz I2C / SMBus",
        "pins": "8-Pin TDFN",
        "summary": "4Kb EE1004 SPD EEPROM with integrated thermal sensor for XMP 2.0 profiles.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4_vtt",
        "designator": "R_VTT",
        "name": "0.6V VTT Fly-By Termination Array",
        "category": "power",
        "kind": "header_pins",
        "x": 864,
        "y": 52,
        "w": 86,
        "h": 30,
        "rotation": 0.0,
        "voltage": "0.6V VTT",
        "bandwidth": "Termination",
        "pins": "SMD Array",
        "summary": "Absorbs high-frequency signal reflections on the 1800 MHz Command/Address/Clock bus.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4_ic0",
        "designator": "U1",
        "name": "DDR4 8Gb IC [DQ0..7] (4 Bank Groups)",
        "category": "memory",
        "kind": "dram_ic",
        "x": 64,
        "y": 96,
        "w": 84,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "3600 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "1GB DDR4 DRAM chip 0.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4_ic1",
        "designator": "U2",
        "name": "DDR4 8Gb IC [DQ8..15]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 172,
        "y": 96,
        "w": 84,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "3600 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "1GB DDR4 DRAM chip 1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4_ic2",
        "designator": "U3",
        "name": "DDR4 8Gb IC [DQ16..23]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 280,
        "y": 96,
        "w": 84,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "3600 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "1GB DDR4 DRAM chip 2.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4_ic3",
        "designator": "U4",
        "name": "DDR4 8Gb IC [DQ24..31]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 388,
        "y": 96,
        "w": 84,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "3600 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "1GB DDR4 DRAM chip 3.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4_ic4",
        "designator": "U5",
        "name": "DDR4 8Gb IC [DQ32..39]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 548,
        "y": 96,
        "w": 84,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "3600 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "1GB DDR4 DRAM chip 4.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4_ic5",
        "designator": "U6",
        "name": "DDR4 8Gb IC [DQ40..47]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 656,
        "y": 96,
        "w": 84,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "3600 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "1GB DDR4 DRAM chip 5.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4_ic6",
        "designator": "U7",
        "name": "DDR4 8Gb IC [DQ48..55]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 764,
        "y": 96,
        "w": 84,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "3600 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "1GB DDR4 DRAM chip 6.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4_ic7",
        "designator": "U8",
        "name": "DDR4 8Gb IC [DQ56..63]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 872,
        "y": 96,
        "w": 84,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "3600 MT/s x8",
        "pins": "78-Ball FBGA",
        "summary": "1GB DDR4 DRAM chip 7.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "d4_pwr",
        "name": "Motherboard 1.2V VDD & 2.5V VPP → 8× DDR4 ICs",
        "busType": "power",
        "from": "d4_edge",
        "to": "d4_ic0",
        "signalLabel": "VDD_1.2V_VPP_2.5V",
        "voltage": "1.2V / 2.5V",
        "bandwidth": "Motherboard Regulated",
        "impedance": "Dual Power Planes",
        "layer": "power",
        "width": 3.0,
        "paths": [
          "M 106.0,296.0 L 106.0,82.0 L 116.0,72.0 L 904.4,72.0 L 914.0,81.6 L 914.0,96.0",
          "M 214.0,72.0 L 214.0,96.0",
          "M 322.0,72.0 L 322.0,96.0",
          "M 430.0,72.0 L 430.0,96.0",
          "M 590.0,72.0 L 590.0,96.0",
          "M 698.0,72.0 L 698.0,96.0",
          "M 806.0,72.0 L 806.0,96.0"
        ],
        "vias": [
          [
            214,
            72
          ],
          [
            590,
            72
          ],
          [
            806,
            72
          ]
        ],
        "description": "DDR4 separates 1.2V core/IO power from the 2.5V VPP wordline boost rail (still supplied by the motherboard)."
      },
      {
        "id": "d4_dq",
        "name": "288-Pin Fingers ↔ 64-Bit POD12 Data Bus (Serpentine)",
        "busType": "memory",
        "from": "d4_edge",
        "to": "d4_ic4",
        "signalLabel": "DDR4_POD12_DQ",
        "voltage": "1.2V POD12",
        "bandwidth": "28.8 GB/s",
        "impedance": "40 Ω SE",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 106.0,296.0 L 106.0,280.6 L 107.7,276.9 L 108.5,276.2 L 108.5,273.2 L 107.7,272.4 L 104.3,269.4 L 103.5,268.7 L 103.5,265.7 L 104.3,265.0 L 107.7,262.0 L 108.5,261.2 L 108.5,258.2 L 107.7,257.5 L 104.3,254.5 L 103.5,253.8 L 103.5,250.8 L 104.3,250.0 L 107.7,247.0 L 108.5,246.3 L 108.5,243.3 L 107.7,242.6 L 104.3,239.6 L 103.5,238.8 L 103.5,235.8 L 104.3,235.1 L 106.0,231.4 L 106.0,216.0",
          "M 214.0,296.0 L 214.0,280.6 L 215.7,276.9 L 216.5,276.2 L 216.5,273.2 L 215.7,272.4 L 212.3,269.4 L 211.5,268.7 L 211.5,265.7 L 212.3,265.0 L 215.7,262.0 L 216.5,261.2 L 216.5,258.2 L 215.7,257.5 L 212.3,254.5 L 211.5,253.8 L 211.5,250.8 L 212.3,250.0 L 215.7,247.0 L 216.5,246.3 L 216.5,243.3 L 215.7,242.6 L 212.3,239.6 L 211.5,238.8 L 211.5,235.8 L 212.3,235.1 L 214.0,231.4 L 214.0,216.0",
          "M 322.0,296.0 L 322.0,280.6 L 323.7,276.9 L 324.5,276.2 L 324.5,273.2 L 323.7,272.4 L 320.3,269.4 L 319.5,268.7 L 319.5,265.7 L 320.3,265.0 L 323.7,262.0 L 324.5,261.2 L 324.5,258.2 L 323.7,257.5 L 320.3,254.5 L 319.5,253.8 L 319.5,250.8 L 320.3,250.0 L 323.7,247.0 L 324.5,246.3 L 324.5,243.3 L 323.7,242.6 L 320.3,239.6 L 319.5,238.8 L 319.5,235.8 L 320.3,235.1 L 322.0,231.4 L 322.0,216.0",
          "M 430.0,296.0 L 430.0,280.6 L 431.7,276.9 L 432.5,276.2 L 432.5,273.2 L 431.7,272.4 L 428.3,269.4 L 427.5,268.7 L 427.5,265.7 L 428.3,265.0 L 431.7,262.0 L 432.5,261.2 L 432.5,258.2 L 431.7,257.5 L 428.3,254.5 L 427.5,253.8 L 427.5,250.8 L 428.3,250.0 L 431.7,247.0 L 432.5,246.3 L 432.5,243.3 L 431.7,242.6 L 428.3,239.6 L 427.5,238.8 L 427.5,235.8 L 428.3,235.1 L 430.0,231.4 L 430.0,216.0",
          "M 590.0,296.0 L 590.0,280.6 L 591.7,276.9 L 592.5,276.2 L 592.5,273.2 L 591.7,272.4 L 588.3,269.4 L 587.5,268.7 L 587.5,265.7 L 588.3,265.0 L 591.7,262.0 L 592.5,261.2 L 592.5,258.2 L 591.7,257.5 L 588.3,254.5 L 587.5,253.8 L 587.5,250.8 L 588.3,250.0 L 591.7,247.0 L 592.5,246.3 L 592.5,243.3 L 591.7,242.6 L 588.3,239.6 L 587.5,238.8 L 587.5,235.8 L 588.3,235.1 L 590.0,231.4 L 590.0,216.0",
          "M 698.0,296.0 L 698.0,280.6 L 699.7,276.9 L 700.5,276.2 L 700.5,273.2 L 699.7,272.4 L 696.3,269.4 L 695.5,268.7 L 695.5,265.7 L 696.3,265.0 L 699.7,262.0 L 700.5,261.2 L 700.5,258.2 L 699.7,257.5 L 696.3,254.5 L 695.5,253.8 L 695.5,250.8 L 696.3,250.0 L 699.7,247.0 L 700.5,246.3 L 700.5,243.3 L 699.7,242.6 L 696.3,239.6 L 695.5,238.8 L 695.5,235.8 L 696.3,235.1 L 698.0,231.4 L 698.0,216.0",
          "M 806.0,296.0 L 806.0,280.6 L 807.7,276.9 L 808.5,276.2 L 808.5,273.2 L 807.7,272.4 L 804.3,269.4 L 803.5,268.7 L 803.5,265.7 L 804.3,265.0 L 807.7,262.0 L 808.5,261.2 L 808.5,258.2 L 807.7,257.5 L 804.3,254.5 L 803.5,253.8 L 803.5,250.8 L 804.3,250.0 L 807.7,247.0 L 808.5,246.3 L 808.5,243.3 L 807.7,242.6 L 804.3,239.6 L 803.5,238.8 L 803.5,235.8 L 804.3,235.1 L 806.0,231.4 L 806.0,216.0",
          "M 914.0,296.0 L 914.0,280.6 L 915.7,276.9 L 916.5,276.2 L 916.5,273.2 L 915.7,272.4 L 912.3,269.4 L 911.5,268.7 L 911.5,265.7 L 912.3,265.0 L 915.7,262.0 L 916.5,261.2 L 916.5,258.2 L 915.7,257.5 L 912.3,254.5 L 911.5,253.8 L 911.5,250.8 L 912.3,250.0 L 915.7,247.0 L 916.5,246.3 L 916.5,243.3 L 915.7,242.6 L 912.3,239.6 L 911.5,238.8 L 911.5,235.8 L 912.3,235.1 L 914.0,231.4 L 914.0,216.0"
        ],
        "vias": [
          [
            106,
            256
          ],
          [
            430,
            256
          ],
          [
            590,
            256
          ],
          [
            914,
            256
          ]
        ],
        "description": "POD12 pseudo-open-drain signaling cuts I/O power draw in half compared to DDR3 SSTL."
      },
      {
        "id": "d4_flyby",
        "name": "Fly-By Clock & Command/Address → 0.6V VTT",
        "busType": "clock",
        "from": "d4_edge",
        "to": "d4_vtt",
        "signalLabel": "DDR4_FLYBY_1800MHz",
        "voltage": "1.2V / 0.6V VTT",
        "bandwidth": "1800 MHz CK",
        "impedance": "50 Ω Fly-By",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 510.0,296.0 L 510.0,256.0 L 500.0,246.0 L 116.0,246.0 L 106.0,236.0 L 106.0,216.0",
          "M 510.0,246.0 L 904.0,246.0 L 914.0,236.0 L 914.0,82.0"
        ],
        "vias": [
          [
            510,
            246
          ],
          [
            914,
            246
          ]
        ],
        "description": "Fly-by Command/Address and differential clock bus routed from center edge pins to VTT."
      },
      {
        "id": "d4_spd_bus",
        "name": "Edge I2C ↔ EE1004 SPD + Thermal Sensor",
        "busType": "control",
        "from": "d4_edge",
        "to": "d4_spd",
        "signalLabel": "I2C_EE1004_TSOD",
        "voltage": "2.5V / 3.3V",
        "bandwidth": "1 MHz I2C",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.5,
        "paths": [
          "M 510.0,296.0 L 510.0,264.0"
        ],
        "vias": [],
        "description": "Exposes XMP 2.0 timings and live DIMM temperature."
      }
    ]
  },
  {
    "id": "ddr4_rdimm",
    "platform": "pc",
    "boardType": "ram",
    "boardTypeLabel": "RAM",
    "name": "DDR4-3200 ECC RDIMM (288-Pin)",
    "subtitle": "1.2V Server Registered ECC DIMM with RCD + 9× DRAM",
    "essentialSummary": "72-bit enterprise server memory module integrating a Registering Clock Driver (RCD) to buffer Command/Address/Clock signals alongside 8 data ICs and 1 dedicated ECC parity chip.",
    "tdpPower": "~6W–9W Server Load",
    "peakBandwidth": "25.6 GB/s ECC (PC4-25600)",
    "voltageRails": "1.2V VDD / 2.5V VPP",
    "formFactor": "288-Pin Server DDR4 RDIMM",
    "socket": "Server DDR4 Slot",
    "layers": "10-Layer Server PCB",
    "chipset": "RCD + 8× Data + 1× ECC DRAM",
    "width": 1020,
    "height": 380,
    "pcbBounds": {
      "x": 14,
      "y": 24,
      "w": 992,
      "h": 332,
      "rx": 8
    },
    "audioMoat": "",
    "components": [
      {
        "id": "d4r_edge",
        "designator": "J_RDIMM288",
        "name": "288-Pin Server DDR4 ECC Edge Connector",
        "category": "memory",
        "kind": "pcie_fingers",
        "x": 36,
        "y": 306,
        "w": 968,
        "h": 44,
        "rotation": 0.0,
        "voltage": "1.2V VDD / 2.5V VPP",
        "bandwidth": "DDR4-3200 ECC (25.6 GB/s)",
        "pins": "288 Fingers",
        "summary": "72-bit ECC server DDR4 interface (64 data + 8 ECC bits).",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4r_rcd",
        "designator": "U_RCD",
        "name": "DDR4 Registering Clock Driver (RCD)",
        "category": "compute",
        "kind": "ic_qfp",
        "x": 482,
        "y": 126,
        "w": 76,
        "h": 112,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "Buffered CA/CLK",
        "pins": "152-Ball FBGA",
        "summary": "Buffers Command/Address and Clock signals before distributing them to 9+ DRAM packages.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4r_0",
        "designator": "U1",
        "name": "DDR4 Data IC [DQ0..7]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 54,
        "y": 92,
        "w": 74,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "x8",
        "pins": "FBGA",
        "summary": "Data IC 0.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4r_1",
        "designator": "U2",
        "name": "DDR4 Data IC [DQ8..15]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 144,
        "y": 92,
        "w": 74,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "x8",
        "pins": "FBGA",
        "summary": "Data IC 1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4r_2",
        "designator": "U3",
        "name": "DDR4 Data IC [DQ16..23]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 234,
        "y": 92,
        "w": 74,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "x8",
        "pins": "FBGA",
        "summary": "Data IC 2.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4r_3",
        "designator": "U4",
        "name": "DDR4 Data IC [DQ24..31]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 324,
        "y": 92,
        "w": 74,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "x8",
        "pins": "FBGA",
        "summary": "Data IC 3.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4r_ecc",
        "designator": "U5_ECC",
        "name": "ECC Parity IC [CB0..7]",
        "category": "control",
        "kind": "dram_ic",
        "x": 412,
        "y": 92,
        "w": 54,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "8-Bit ECC",
        "pins": "FBGA",
        "summary": "Stores 8-bit ECC check bits for single-bit correction / double-bit detection.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4r_4",
        "designator": "U6",
        "name": "DDR4 Data IC [DQ32..39]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 574,
        "y": 92,
        "w": 74,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "x8",
        "pins": "FBGA",
        "summary": "Data IC 4.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4r_5",
        "designator": "U7",
        "name": "DDR4 Data IC [DQ40..47]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 664,
        "y": 92,
        "w": 74,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "x8",
        "pins": "FBGA",
        "summary": "Data IC 5.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4r_6",
        "designator": "U8",
        "name": "DDR4 Data IC [DQ48..55]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 754,
        "y": 92,
        "w": 74,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "x8",
        "pins": "FBGA",
        "summary": "Data IC 6.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "d4r_7",
        "designator": "U9",
        "name": "DDR4 Data IC [DQ56..63]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 844,
        "y": 92,
        "w": 74,
        "h": 120,
        "rotation": 0.0,
        "voltage": "1.2V",
        "bandwidth": "x8",
        "pins": "FBGA",
        "summary": "Data IC 7.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "d4r_pwr",
        "name": "1.2V VDD / 2.5V VPP → RCD & 9× ECC DRAMs",
        "busType": "power",
        "from": "d4r_edge",
        "to": "d4r_0",
        "signalLabel": "VDD_1.2V_ECC",
        "voltage": "1.2V / 2.5V",
        "bandwidth": "Server Rail",
        "impedance": "Copper Plane",
        "layer": "power",
        "width": 3.0,
        "paths": [
          "M 90.0,306.0 L 90.0,80.0 L 100.0,70.0 L 871.2,70.0 L 880.0,78.8 L 880.0,92.0",
          "M 520.0,70.0 L 520.0,126.0"
        ],
        "vias": [
          [
            270,
            70
          ],
          [
            520,
            70
          ],
          [
            790,
            70
          ]
        ],
        "description": "Distributes 1.2V VDD and 2.5V VPP across all 9 DRAM packages and the center RCD."
      },
      {
        "id": "d4r_rcd",
        "name": "Edge CA/CLK → RCD → Left & Right DRAM Wings",
        "busType": "clock",
        "from": "d4r_edge",
        "to": "d4r_rcd",
        "signalLabel": "RCD_QCA_QCK",
        "voltage": "1.2V",
        "bandwidth": "1600 MHz Buffered",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 515.5,306.0 L 515.5,238.0",
          "M 520.0,306.0 L 520.0,238.0",
          "M 524.5,306.0 L 524.5,238.0",
          "M 482.0,182.0 L 90.0,182.0",
          "M 558.0,182.0 L 880.0,182.0"
        ],
        "vias": [
          [
            438,
            182
          ],
          [
            610,
            182
          ]
        ],
        "description": "RCD buffers Command/Address/Clock to eliminate loading limits on multi-DIMM server channels."
      },
      {
        "id": "d4r_dq",
        "name": "Edge Fingers ↔ 72-Bit Data + ECC Bus",
        "busType": "memory",
        "from": "d4r_edge",
        "to": "d4r_ecc",
        "signalLabel": "DDR4_72B_ECC",
        "voltage": "1.2V POD12",
        "bandwidth": "25.6 GB/s ECC",
        "impedance": "40 Ω SE",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 90.0,306.0 L 90.0,287.6 L 91.5,283.6 L 92.3,282.7 L 92.3,279.2 L 91.5,278.3 L 88.5,274.8 L 87.7,273.9 L 87.7,270.4 L 88.5,269.5 L 91.5,266.0 L 92.3,265.1 L 92.3,261.6 L 91.5,260.8 L 88.5,257.2 L 87.7,256.4 L 87.7,252.9 L 88.5,252.0 L 91.5,248.5 L 92.3,247.6 L 92.3,244.1 L 91.5,243.2 L 88.5,239.7 L 87.7,238.8 L 87.7,235.3 L 88.5,234.4 L 90.0,230.4 L 90.0,212.0",
          "M 180.0,306.0 L 180.0,287.6 L 181.5,283.6 L 182.3,282.7 L 182.3,279.2 L 181.5,278.3 L 178.5,274.8 L 177.7,273.9 L 177.7,270.4 L 178.5,269.5 L 181.5,266.0 L 182.3,265.1 L 182.3,261.6 L 181.5,260.8 L 178.5,257.2 L 177.7,256.4 L 177.7,252.9 L 178.5,252.0 L 181.5,248.5 L 182.3,247.6 L 182.3,244.1 L 181.5,243.2 L 178.5,239.7 L 177.7,238.8 L 177.7,235.3 L 178.5,234.4 L 180.0,230.4 L 180.0,212.0",
          "M 270.0,306.0 L 270.0,287.6 L 271.5,283.6 L 272.3,282.7 L 272.3,279.2 L 271.5,278.3 L 268.5,274.8 L 267.7,273.9 L 267.7,270.4 L 268.5,269.5 L 271.5,266.0 L 272.3,265.1 L 272.3,261.6 L 271.5,260.8 L 268.5,257.2 L 267.7,256.4 L 267.7,252.9 L 268.5,252.0 L 271.5,248.5 L 272.3,247.6 L 272.3,244.1 L 271.5,243.2 L 268.5,239.7 L 267.7,238.8 L 267.7,235.3 L 268.5,234.4 L 270.0,230.4 L 270.0,212.0",
          "M 360.0,306.0 L 360.0,287.6 L 361.5,283.6 L 362.3,282.7 L 362.3,279.2 L 361.5,278.3 L 358.5,274.8 L 357.7,273.9 L 357.7,270.4 L 358.5,269.5 L 361.5,266.0 L 362.3,265.1 L 362.3,261.6 L 361.5,260.8 L 358.5,257.2 L 357.7,256.4 L 357.7,252.9 L 358.5,252.0 L 361.5,248.5 L 362.3,247.6 L 362.3,244.1 L 361.5,243.2 L 358.5,239.7 L 357.7,238.8 L 357.7,235.3 L 358.5,234.4 L 360.0,230.4 L 360.0,212.0",
          "M 438.0,306.0 L 438.0,287.6 L 439.5,283.6 L 440.3,282.7 L 440.3,279.2 L 439.5,278.3 L 436.5,274.8 L 435.7,273.9 L 435.7,270.4 L 436.5,269.5 L 439.5,266.0 L 440.3,265.1 L 440.3,261.6 L 439.5,260.8 L 436.5,257.2 L 435.7,256.4 L 435.7,252.9 L 436.5,252.0 L 439.5,248.5 L 440.3,247.6 L 440.3,244.1 L 439.5,243.2 L 436.5,239.7 L 435.7,238.8 L 435.7,235.3 L 436.5,234.4 L 438.0,230.4 L 438.0,212.0",
          "M 610.0,306.0 L 610.0,287.6 L 611.5,283.6 L 612.3,282.7 L 612.3,279.2 L 611.5,278.3 L 608.5,274.8 L 607.7,273.9 L 607.7,270.4 L 608.5,269.5 L 611.5,266.0 L 612.3,265.1 L 612.3,261.6 L 611.5,260.8 L 608.5,257.2 L 607.7,256.4 L 607.7,252.9 L 608.5,252.0 L 611.5,248.5 L 612.3,247.6 L 612.3,244.1 L 611.5,243.2 L 608.5,239.7 L 607.7,238.8 L 607.7,235.3 L 608.5,234.4 L 610.0,230.4 L 610.0,212.0",
          "M 700.0,306.0 L 700.0,287.6 L 701.5,283.6 L 702.3,282.7 L 702.3,279.2 L 701.5,278.3 L 698.5,274.8 L 697.7,273.9 L 697.7,270.4 L 698.5,269.5 L 701.5,266.0 L 702.3,265.1 L 702.3,261.6 L 701.5,260.8 L 698.5,257.2 L 697.7,256.4 L 697.7,252.9 L 698.5,252.0 L 701.5,248.5 L 702.3,247.6 L 702.3,244.1 L 701.5,243.2 L 698.5,239.7 L 697.7,238.8 L 697.7,235.3 L 698.5,234.4 L 700.0,230.4 L 700.0,212.0",
          "M 790.0,306.0 L 790.0,287.6 L 791.5,283.6 L 792.3,282.7 L 792.3,279.2 L 791.5,278.3 L 788.5,274.8 L 787.7,273.9 L 787.7,270.4 L 788.5,269.5 L 791.5,266.0 L 792.3,265.1 L 792.3,261.6 L 791.5,260.8 L 788.5,257.2 L 787.7,256.4 L 787.7,252.9 L 788.5,252.0 L 791.5,248.5 L 792.3,247.6 L 792.3,244.1 L 791.5,243.2 L 788.5,239.7 L 787.7,238.8 L 787.7,235.3 L 788.5,234.4 L 790.0,230.4 L 790.0,212.0",
          "M 880.0,306.0 L 880.0,287.6 L 881.5,283.6 L 882.3,282.7 L 882.3,279.2 L 881.5,278.3 L 878.5,274.8 L 877.7,273.9 L 877.7,270.4 L 878.5,269.5 L 881.5,266.0 L 882.3,265.1 L 882.3,261.6 L 881.5,260.8 L 878.5,257.2 L 877.7,256.4 L 877.7,252.9 L 878.5,252.0 L 881.5,248.5 L 882.3,247.6 L 882.3,244.1 L 881.5,243.2 L 878.5,239.7 L 877.7,238.8 L 877.7,235.3 L 878.5,234.4 L 880.0,230.4 L 880.0,212.0"
        ],
        "vias": [
          [
            90,
            260
          ],
          [
            438,
            260
          ],
          [
            610,
            260
          ],
          [
            880,
            260
          ]
        ],
        "description": "72-bit data + ECC check-bit traces routed to all 9 DRAM ICs."
      }
    ]
  },
  {
    "id": "ddr5_udimm",
    "platform": "pc",
    "boardType": "ram",
    "boardTypeLabel": "RAM",
    "name": "DDR5-8000 UDIMM 32GB PCB",
    "subtitle": "10-Layer Desktop Memory Module with On-DIMM PMIC & CKD",
    "essentialSummary": "High-speed DDR5 module moving voltage regulation onto the DIMM via an On-DIMM PMIC (5V→1.1V), adding a Clock Driver (CKD) and SPD5118 I3C hub, and splitting into dual 32-bit+ECC sub-channels.",
    "tdpPower": "~5W–8W (5V Input to PMIC)",
    "peakBandwidth": "64.0 GB/s (PC5-64000)",
    "voltageRails": "+5V_IN → 1.1V VDD / 1.8V VPP",
    "formFactor": "288-Pin UDIMM (133.35 × 31.25 mm)",
    "socket": "DDR5 DIMM Slot",
    "layers": "10-Layer Low-Skew PCB",
    "chipset": "PMIC + SPD5118 + CKD + 8× DRAM",
    "width": 1020,
    "height": 380,
    "pcbBounds": {
      "x": 14,
      "y": 24,
      "w": 992,
      "h": 332,
      "rx": 8
    },
    "audioMoat": "",
    "components": [
      {
        "id": "ram_edge",
        "designator": "J_DIMM288",
        "name": "288-Pin Gold Edge Connector (Sub-Ch A + B)",
        "category": "memory",
        "kind": "pcie_fingers",
        "x": 40,
        "y": 306,
        "w": 940,
        "h": 44,
        "rotation": 0.0,
        "voltage": "5V_IN / 1.1V I/O",
        "bandwidth": "DDR5-8000 (64 GB/s)",
        "pins": "288 Gold Fingers (Keyed)",
        "summary": "288-pin motherboard DIMM slot interface splitting into two independent 32-bit + ECC sub-channels (A & B) plus +5V PMIC input.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "ram_pmic",
        "designator": "U_PMIC",
        "name": "On-DIMM PMIC Regulator (5V → 1.1V VDD / 1.8V VPP)",
        "category": "power",
        "kind": "ic_qfp",
        "x": 474,
        "y": 82,
        "w": 72,
        "h": 72,
        "rotation": 0.0,
        "voltage": "5V → 1.1V / 1.8V",
        "bandwidth": "Up to 15A Dual-Phase",
        "pins": "32-Pin QFN + 2× Chokes",
        "summary": "DDR5 moved voltage regulation onto the DIMM stick itself: steps +5V down to ultra-clean 1.1V VDD/VDDQ and 1.8V VPP.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "ram_spd",
        "designator": "U_SPD",
        "name": "SPD5118 Hub + Dual Temp Sensor EEPROM",
        "category": "control",
        "kind": "ic_qfp",
        "x": 488,
        "y": 198,
        "w": 44,
        "h": 42,
        "rotation": 0.0,
        "voltage": "1.8V / 3.3V",
        "bandwidth": "I3C 12.5 MHz / I2C",
        "pins": "8-Pin DFN",
        "summary": "Stores XMP/EXPO timing profiles and reports live DIMM temperatures over the I3C sideband bus.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "ram_ckd",
        "designator": "U_CKD",
        "name": "Client Clock Driver (CUDIMM Redriver)",
        "category": "clock",
        "kind": "ic_qfp",
        "x": 488,
        "y": 250,
        "w": 44,
        "h": 34,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "4000 MHz CK_t/c",
        "pins": "24-Pin QFN",
        "summary": "Buffers and cleans the differential clock from the CPU before fanning out to the DRAM ICs.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dram_a0",
        "designator": "U1_CHA",
        "name": "DDR5 16Gb DRAM IC — Sub-Ch A [DQ0..7]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 64,
        "y": 96,
        "w": 80,
        "h": 128,
        "rotation": 0.0,
        "voltage": "1.1V VDD",
        "bandwidth": "16 Gb (2 GB) x8",
        "pins": "82-Ball FBGA",
        "summary": "Stores bits DQ[7:0] of Sub-Channel A with built-in On-Die ECC.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dram_a1",
        "designator": "U2_CHA",
        "name": "DDR5 16Gb DRAM IC — Sub-Ch A [DQ8..15]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 164,
        "y": 96,
        "w": 80,
        "h": 128,
        "rotation": 0.0,
        "voltage": "1.1V VDD",
        "bandwidth": "16 Gb (2 GB) x8",
        "pins": "82-Ball FBGA",
        "summary": "Stores bits DQ[15:8] of Sub-Channel A.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dram_a2",
        "designator": "U3_CHA",
        "name": "DDR5 16Gb DRAM IC — Sub-Ch A [DQ16..23]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 264,
        "y": 96,
        "w": 80,
        "h": 128,
        "rotation": 0.0,
        "voltage": "1.1V VDD",
        "bandwidth": "16 Gb (2 GB) x8",
        "pins": "82-Ball FBGA",
        "summary": "Stores bits DQ[23:16] of Sub-Channel A.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dram_a3",
        "designator": "U4_CHA",
        "name": "DDR5 16Gb DRAM IC — Sub-Ch A [DQ24..31]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 364,
        "y": 96,
        "w": 80,
        "h": 128,
        "rotation": 0.0,
        "voltage": "1.1V VDD",
        "bandwidth": "16 Gb (2 GB) x8",
        "pins": "82-Ball FBGA",
        "summary": "Stores bits DQ[31:24] of Sub-Channel A.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dram_b0",
        "designator": "U5_CHB",
        "name": "DDR5 16Gb DRAM IC — Sub-Ch B [DQ0..7]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 576,
        "y": 96,
        "w": 80,
        "h": 128,
        "rotation": 0.0,
        "voltage": "1.1V VDD",
        "bandwidth": "16 Gb (2 GB) x8",
        "pins": "82-Ball FBGA",
        "summary": "Stores bits DQ[7:0] of Sub-Channel B.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dram_b1",
        "designator": "U6_CHB",
        "name": "DDR5 16Gb DRAM IC — Sub-Ch B [DQ8..15]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 676,
        "y": 96,
        "w": 80,
        "h": 128,
        "rotation": 0.0,
        "voltage": "1.1V VDD",
        "bandwidth": "16 Gb (2 GB) x8",
        "pins": "82-Ball FBGA",
        "summary": "Stores bits DQ[15:8] of Sub-Channel B.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dram_b2",
        "designator": "U7_CHB",
        "name": "DDR5 16Gb DRAM IC — Sub-Ch B [DQ16..23]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 776,
        "y": 96,
        "w": 80,
        "h": 128,
        "rotation": 0.0,
        "voltage": "1.1V VDD",
        "bandwidth": "16 Gb (2 GB) x8",
        "pins": "82-Ball FBGA",
        "summary": "Stores bits DQ[23:16] of Sub-Channel B.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "dram_b3",
        "designator": "U8_CHB",
        "name": "DDR5 16Gb DRAM IC — Sub-Ch B [DQ24..31]",
        "category": "memory",
        "kind": "dram_ic",
        "x": 876,
        "y": 96,
        "w": 80,
        "h": 128,
        "rotation": 0.0,
        "voltage": "1.1V VDD",
        "bandwidth": "16 Gb (2 GB) x8",
        "pins": "82-Ball FBGA",
        "summary": "Stores bits DQ[31:24] of Sub-Channel B.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "ram_5v_pmic",
        "name": "288-Pin +5V_VIN → On-DIMM PMIC",
        "busType": "power",
        "from": "ram_edge",
        "to": "ram_pmic",
        "signalLabel": "VIN_5V_DIMM",
        "voltage": "+5.0V DC",
        "bandwidth": "Up to 15W",
        "impedance": "Heavy Power Trace",
        "layer": "power",
        "width": 3.2,
        "paths": [
          "M 507.5,306.0 L 507.9,295.3 L 515.3,288.2 L 550.2,288.2 L 560.2,278.2 L 560.2,125.5 L 554.5,120.1 L 546.0,120.5",
          "M 512.5,306.0 L 512.1,297.5 L 517.5,291.8 L 553.8,291.8 L 563.8,281.8 L 563.8,123.3 L 556.7,115.9 L 546.0,115.5"
        ],
        "vias": [
          [
            562,
            200
          ]
        ],
        "description": "Carries +5V supply from the motherboard slot up to the center PMIC."
      },
      {
        "id": "ram_pmic_vdd",
        "name": "PMIC → 1.1V VDD / 1.8V VPP Distribution to DRAM ICs",
        "busType": "power",
        "from": "ram_pmic",
        "to": "dram_a0",
        "signalLabel": "VDD_1.1V_VPP_1.8V",
        "voltage": "1.1V / 1.8V",
        "bandwidth": "15A Clean DC",
        "impedance": "Low-ESL Rail",
        "layer": "power",
        "width": 3.2,
        "paths": [
          "M 474.0,108.0 L 104.0,108.0",
          "M 546.0,108.0 L 916.0,108.0"
        ],
        "vias": [
          [
            204,
            108
          ],
          [
            304,
            108
          ],
          [
            404,
            108
          ],
          [
            616,
            108
          ],
          [
            716,
            108
          ],
          [
            816,
            108
          ]
        ],
        "description": "Distributes regulated 1.1V VDD/VDDQ and 1.8V VPP across all 8 DRAM packages."
      },
      {
        "id": "ram_dq_a",
        "name": "Gold Fingers ↔ Sub-Channel A Data & Strobe (Serpentine)",
        "busType": "memory",
        "from": "ram_edge",
        "to": "dram_a0",
        "signalLabel": "DDR5_SUBCH_A_DQ",
        "voltage": "1.1V",
        "bandwidth": "32 GB/s (32-bit)",
        "impedance": "40 Ω SE",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 104.0,306.0 L 104.0,290.3 L 105.8,286.4 L 106.7,285.7 L 106.7,282.6 L 105.8,281.8 L 102.2,278.8 L 101.3,278.0 L 101.3,274.9 L 102.2,274.2 L 105.8,271.1 L 106.7,270.4 L 106.7,267.3 L 105.8,266.5 L 102.2,263.5 L 101.3,262.7 L 101.3,259.6 L 102.2,258.9 L 105.8,255.8 L 106.7,255.1 L 106.7,252.0 L 105.8,251.2 L 102.2,248.2 L 101.3,247.4 L 101.3,244.3 L 102.2,243.6 L 104.0,239.7 L 104.0,224.0",
          "M 204.0,306.0 L 204.0,290.3 L 205.8,286.4 L 206.7,285.7 L 206.7,282.6 L 205.8,281.8 L 202.2,278.8 L 201.3,278.0 L 201.3,274.9 L 202.2,274.2 L 205.8,271.1 L 206.7,270.4 L 206.7,267.3 L 205.8,266.5 L 202.2,263.5 L 201.3,262.7 L 201.3,259.6 L 202.2,258.9 L 205.8,255.8 L 206.7,255.1 L 206.7,252.0 L 205.8,251.2 L 202.2,248.2 L 201.3,247.4 L 201.3,244.3 L 202.2,243.6 L 204.0,239.7 L 204.0,224.0",
          "M 304.0,306.0 L 304.0,290.3 L 305.8,286.4 L 306.7,285.7 L 306.7,282.6 L 305.8,281.8 L 302.2,278.8 L 301.3,278.0 L 301.3,274.9 L 302.2,274.2 L 305.8,271.1 L 306.7,270.4 L 306.7,267.3 L 305.8,266.5 L 302.2,263.5 L 301.3,262.7 L 301.3,259.6 L 302.2,258.9 L 305.8,255.8 L 306.7,255.1 L 306.7,252.0 L 305.8,251.2 L 302.2,248.2 L 301.3,247.4 L 301.3,244.3 L 302.2,243.6 L 304.0,239.7 L 304.0,224.0",
          "M 404.0,306.0 L 404.0,290.3 L 405.8,286.4 L 406.7,285.7 L 406.7,282.6 L 405.8,281.8 L 402.2,278.8 L 401.3,278.0 L 401.3,274.9 L 402.2,274.2 L 405.8,271.1 L 406.7,270.4 L 406.7,267.3 L 405.8,266.5 L 402.2,263.5 L 401.3,262.7 L 401.3,259.6 L 402.2,258.9 L 405.8,255.8 L 406.7,255.1 L 406.7,252.0 L 405.8,251.2 L 402.2,248.2 L 401.3,247.4 L 401.3,244.3 L 402.2,243.6 L 404.0,239.7 L 404.0,224.0"
        ],
        "vias": [
          [
            104,
            266
          ],
          [
            204,
            266
          ],
          [
            304,
            266
          ],
          [
            404,
            266
          ]
        ],
        "description": "Length-matched serpentine DQ and DQS strobe traces connecting edge fingers to Sub-Ch A DRAMs."
      },
      {
        "id": "ram_dq_b",
        "name": "Gold Fingers ↔ Sub-Channel B Data & Strobe (Serpentine)",
        "busType": "memory",
        "from": "ram_edge",
        "to": "dram_b0",
        "signalLabel": "DDR5_SUBCH_B_DQ",
        "voltage": "1.1V",
        "bandwidth": "32 GB/s (32-bit)",
        "impedance": "40 Ω SE",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 616.0,306.0 L 616.0,290.3 L 617.8,286.4 L 618.7,285.7 L 618.7,282.6 L 617.8,281.8 L 614.2,278.8 L 613.3,278.0 L 613.3,274.9 L 614.2,274.2 L 617.8,271.1 L 618.7,270.4 L 618.7,267.3 L 617.8,266.5 L 614.2,263.5 L 613.3,262.7 L 613.3,259.6 L 614.2,258.9 L 617.8,255.8 L 618.7,255.1 L 618.7,252.0 L 617.8,251.2 L 614.2,248.2 L 613.3,247.4 L 613.3,244.3 L 614.2,243.6 L 616.0,239.7 L 616.0,224.0",
          "M 716.0,306.0 L 716.0,290.3 L 717.8,286.4 L 718.7,285.7 L 718.7,282.6 L 717.8,281.8 L 714.2,278.8 L 713.3,278.0 L 713.3,274.9 L 714.2,274.2 L 717.8,271.1 L 718.7,270.4 L 718.7,267.3 L 717.8,266.5 L 714.2,263.5 L 713.3,262.7 L 713.3,259.6 L 714.2,258.9 L 717.8,255.8 L 718.7,255.1 L 718.7,252.0 L 717.8,251.2 L 714.2,248.2 L 713.3,247.4 L 713.3,244.3 L 714.2,243.6 L 716.0,239.7 L 716.0,224.0",
          "M 816.0,306.0 L 816.0,290.3 L 817.8,286.4 L 818.7,285.7 L 818.7,282.6 L 817.8,281.8 L 814.2,278.8 L 813.3,278.0 L 813.3,274.9 L 814.2,274.2 L 817.8,271.1 L 818.7,270.4 L 818.7,267.3 L 817.8,266.5 L 814.2,263.5 L 813.3,262.7 L 813.3,259.6 L 814.2,258.9 L 817.8,255.8 L 818.7,255.1 L 818.7,252.0 L 817.8,251.2 L 814.2,248.2 L 813.3,247.4 L 813.3,244.3 L 814.2,243.6 L 816.0,239.7 L 816.0,224.0",
          "M 916.0,306.0 L 916.0,290.3 L 917.8,286.4 L 918.7,285.7 L 918.7,282.6 L 917.8,281.8 L 914.2,278.8 L 913.3,278.0 L 913.3,274.9 L 914.2,274.2 L 917.8,271.1 L 918.7,270.4 L 918.7,267.3 L 917.8,266.5 L 914.2,263.5 L 913.3,262.7 L 913.3,259.6 L 914.2,258.9 L 917.8,255.8 L 918.7,255.1 L 918.7,252.0 L 917.8,251.2 L 914.2,248.2 L 913.3,247.4 L 913.3,244.3 L 914.2,243.6 L 916.0,239.7 L 916.0,224.0"
        ],
        "vias": [
          [
            616,
            266
          ],
          [
            716,
            266
          ],
          [
            816,
            266
          ],
          [
            916,
            266
          ]
        ],
        "description": "Length-matched serpentine DQ and DQS strobe traces for Sub-Ch B DRAMs."
      },
      {
        "id": "ram_ckd_clk",
        "name": "CKD Clock Driver → Fly-By Clock & CA Bus",
        "busType": "clock",
        "from": "ram_ckd",
        "to": "dram_a3",
        "signalLabel": "FLYBY_CK_CA_BUS",
        "voltage": "1.1V Diff",
        "bandwidth": "4000 MHz",
        "impedance": "80 Ω Diff",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 488.0,266.0 L 114.0,266.0 L 104.0,256.0 L 104.0,224.0",
          "M 532.0,266.0 L 906.0,266.0 L 916.0,256.0 L 916.0,224.0",
          "M 510.0,306.0 L 510.0,284.0"
        ],
        "vias": [
          [
            404,
            266
          ],
          [
            616,
            266
          ]
        ],
        "description": "Fly-by topology distributing synchronized clock and command/address signals across DRAM packages."
      },
      {
        "id": "ram_spd_bus",
        "name": "Gold Fingers ↔ SPD5118 Hub (I3C Telemetry)",
        "busType": "control",
        "from": "ram_edge",
        "to": "ram_spd",
        "signalLabel": "I3C_SPD_HOST",
        "voltage": "1.8V",
        "bandwidth": "12.5 MHz I3C",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.6,
        "paths": [
          "M 488.0,306.0 L 488.0,218.0"
        ],
        "vias": [
          [
            488,
            280
          ]
        ],
        "description": "Reads XMP/EXPO SPD profiles and reports PMIC/thermal telemetry."
      }
    ]
  },
  {
    "id": "ddr5_rdimm",
    "platform": "pc",
    "boardType": "ram",
    "boardTypeLabel": "RAM",
    "name": "DDR5-6400 ECC RDIMM 128GB",
    "subtitle": "Server Registered ECC Memory PCB with RCD + 10× DRAM",
    "essentialSummary": "Enterprise DDR5 RDIMM powered by a 12V-input server PMIC, RCD01 command/clock register, and 10 DRAM packages forming dual 40-bit (32 data + 8 ECC) sub-channels.",
    "tdpPower": "~10W–15W (12V Input to PMIC)",
    "peakBandwidth": "51.2 GB/s ECC (PC5-51200)",
    "voltageRails": "+12V_IN → 1.1V VDD / 1.8V VPP",
    "formFactor": "288-Pin Server RDIMM",
    "socket": "Server DDR5 Slot",
    "layers": "12-Layer Low-Loss Server PCB",
    "chipset": "RCD + Server PMIC + 10× DRAM",
    "width": 1040,
    "height": 400,
    "pcbBounds": {
      "x": 14,
      "y": 24,
      "w": 1012,
      "h": 352,
      "rx": 8
    },
    "audioMoat": "",
    "components": [
      {
        "id": "rdimm_edge",
        "designator": "J_RDIMM288",
        "name": "288-Pin Server ECC RDIMM Edge Connector",
        "category": "memory",
        "kind": "pcie_fingers",
        "x": 36,
        "y": 326,
        "w": 968,
        "h": 44,
        "rotation": 0.0,
        "voltage": "12V_VIN / 1.1V",
        "bandwidth": "DDR5-6400 ECC",
        "pins": "288 Gold Fingers",
        "summary": "Server RDIMM connector carrying 12V PMIC input, dual 40-bit (32+8 ECC) sub-channels.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rdimm_rcd",
        "designator": "U_RCD",
        "name": "Registering Clock Driver (RCD01)",
        "category": "compute",
        "kind": "ic_qfp",
        "x": 482,
        "y": 134,
        "w": 76,
        "h": 108,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "1:2 CA & Clock Buffer",
        "pins": "180-Ball FBGA",
        "summary": "Re-drives and buffers Command/Address and Clock signals from the server CPU to reduce capacitive load across high-capacity DRAM banks.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rdimm_pmic",
        "designator": "U_PMIC_SRV",
        "name": "Server High-Current PMIC (12V → 1.1V)",
        "category": "power",
        "kind": "ic_qfp",
        "x": 490,
        "y": 52,
        "w": 60,
        "h": 56,
        "rotation": 0.0,
        "voltage": "12V → 1.1V / 1.8V",
        "bandwidth": "25A Continuous",
        "pins": "QFN + Inductors",
        "summary": "Steps server 12V DIMM rail down to 1.1V VDD/VDDQ and 1.8V VPP.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rdimm_a0",
        "designator": "U1_A",
        "name": "DRAM A0 (DQ0..7)",
        "category": "memory",
        "kind": "dram_ic",
        "x": 52,
        "y": 92,
        "w": 68,
        "h": 126,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "x8 ECC",
        "pins": "FBGA",
        "summary": "Sub-Ch A Data IC 0.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rdimm_a1",
        "designator": "U2_A",
        "name": "DRAM A1 (DQ8..15)",
        "category": "memory",
        "kind": "dram_ic",
        "x": 136,
        "y": 92,
        "w": 68,
        "h": 126,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "x8 ECC",
        "pins": "FBGA",
        "summary": "Sub-Ch A Data IC 1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rdimm_a2",
        "designator": "U3_A",
        "name": "DRAM A2 (DQ16..23)",
        "category": "memory",
        "kind": "dram_ic",
        "x": 220,
        "y": 92,
        "w": 68,
        "h": 126,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "x8 ECC",
        "pins": "FBGA",
        "summary": "Sub-Ch A Data IC 2.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rdimm_a3",
        "designator": "U4_A",
        "name": "DRAM A3 (DQ24..31)",
        "category": "memory",
        "kind": "dram_ic",
        "x": 304,
        "y": 92,
        "w": 68,
        "h": 126,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "x8 ECC",
        "pins": "FBGA",
        "summary": "Sub-Ch A Data IC 3.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rdimm_ecc_a",
        "designator": "U5_ECCA",
        "name": "ECC Check-Bit IC (Sub-Ch A)",
        "category": "control",
        "kind": "dram_ic",
        "x": 388,
        "y": 92,
        "w": 68,
        "h": 126,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "8-Bit ECC SECDED",
        "pins": "FBGA",
        "summary": "Dedicated 8-bit ECC parity/syndrome storage for Sub-Ch A.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rdimm_ecc_b",
        "designator": "U6_ECCB",
        "name": "ECC Check-Bit IC (Sub-Ch B)",
        "category": "control",
        "kind": "dram_ic",
        "x": 584,
        "y": 92,
        "w": 68,
        "h": 126,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "8-Bit ECC SECDED",
        "pins": "FBGA",
        "summary": "Dedicated 8-bit ECC parity/syndrome storage for Sub-Ch B.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rdimm_b0",
        "designator": "U7_B",
        "name": "DRAM B0 (DQ0..7)",
        "category": "memory",
        "kind": "dram_ic",
        "x": 668,
        "y": 92,
        "w": 68,
        "h": 126,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "x8 ECC",
        "pins": "FBGA",
        "summary": "Sub-Ch B Data IC 0.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rdimm_b1",
        "designator": "U8_B",
        "name": "DRAM B1 (DQ8..15)",
        "category": "memory",
        "kind": "dram_ic",
        "x": 752,
        "y": 92,
        "w": 68,
        "h": 126,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "x8 ECC",
        "pins": "FBGA",
        "summary": "Sub-Ch B Data IC 1.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rdimm_b2",
        "designator": "U9_B",
        "name": "DRAM B2 (DQ16..23)",
        "category": "memory",
        "kind": "dram_ic",
        "x": 836,
        "y": 92,
        "w": 68,
        "h": 126,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "x8 ECC",
        "pins": "FBGA",
        "summary": "Sub-Ch B Data IC 2.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "rdimm_b3",
        "designator": "U10_B",
        "name": "DRAM B3 (DQ24..31)",
        "category": "memory",
        "kind": "dram_ic",
        "x": 920,
        "y": 92,
        "w": 68,
        "h": 126,
        "rotation": 0.0,
        "voltage": "1.1V",
        "bandwidth": "x8 ECC",
        "pins": "FBGA",
        "summary": "Sub-Ch B Data IC 3.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "rdimm_pwr",
        "name": "12V Input → Server PMIC → 1.1V DRAM Rails",
        "busType": "power",
        "from": "rdimm_edge",
        "to": "rdimm_pmic",
        "signalLabel": "SRV_12V_TO_1V1",
        "voltage": "12V → 1.1V",
        "bandwidth": "25A Rail",
        "impedance": "Low-ESR",
        "layer": "power",
        "width": 3.2,
        "paths": [
          "M 520.0,326.0 L 520.0,270.0 L 530.0,260.0 L 560.0,260.0 L 570.0,250.0 L 570.0,88.0 L 562.0,80.0 L 550.0,80.0",
          "M 490.0,80.0 L 90.8,80.0 L 86.0,84.8 L 86.0,92.0",
          "M 550.0,80.0 L 949.2,80.0 L 954.0,84.8 L 954.0,92.0"
        ],
        "vias": [
          [
            170,
            80
          ],
          [
            422,
            80
          ],
          [
            618,
            80
          ],
          [
            870,
            80
          ]
        ],
        "description": "Steps 12V down via server PMIC to supply all 10 ECC DRAM packages and the RCD."
      },
      {
        "id": "rdimm_rcd_bus",
        "name": "Edge CA/CLK → RCD Buffer → Left & Right DRAM Banks",
        "busType": "clock",
        "from": "rdimm_edge",
        "to": "rdimm_rcd",
        "signalLabel": "RCD_QCA_QCK",
        "voltage": "1.1V",
        "bandwidth": "6400 MT/s Buffered",
        "impedance": "40 Ω / 80 Ω",
        "layer": "top",
        "width": 1.8,
        "paths": [
          "M 515.5,326.0 L 515.5,242.0",
          "M 520.0,326.0 L 520.0,242.0",
          "M 524.5,326.0 L 524.5,242.0",
          "M 482.0,188.0 L 86.0,188.0",
          "M 558.0,188.0 L 954.0,188.0"
        ],
        "vias": [
          [
            422,
            188
          ],
          [
            618,
            188
          ]
        ],
        "description": "RCD receives host Command/Address/Clock and fans out clean re-driven signals to left and right wings."
      },
      {
        "id": "rdimm_dq_left",
        "name": "Edge Fingers ↔ Sub-Ch A + ECC Data Bus",
        "busType": "memory",
        "from": "rdimm_edge",
        "to": "rdimm_a0",
        "signalLabel": "ECC_SUBCH_A_40B",
        "voltage": "1.1V",
        "bandwidth": "40-Bit Data+ECC",
        "impedance": "40 Ω SE",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 86.0,326.0 L 86.0,304.7 L 87.6,300.3 L 88.4,299.2 L 88.4,295.2 L 87.6,294.1 L 84.4,290.2 L 83.6,289.1 L 83.6,285.2 L 84.4,284.0 L 87.6,280.1 L 88.4,279.0 L 88.4,275.1 L 87.6,274.0 L 84.4,270.0 L 83.6,268.9 L 83.6,265.0 L 84.4,263.9 L 87.6,260.0 L 88.4,258.8 L 88.4,254.9 L 87.6,253.8 L 84.4,249.9 L 83.6,248.8 L 83.6,244.8 L 84.4,243.7 L 86.0,239.3 L 86.0,218.0",
          "M 170.0,326.0 L 170.0,304.7 L 171.6,300.3 L 172.4,299.2 L 172.4,295.2 L 171.6,294.1 L 168.4,290.2 L 167.6,289.1 L 167.6,285.2 L 168.4,284.0 L 171.6,280.1 L 172.4,279.0 L 172.4,275.1 L 171.6,274.0 L 168.4,270.0 L 167.6,268.9 L 167.6,265.0 L 168.4,263.9 L 171.6,260.0 L 172.4,258.8 L 172.4,254.9 L 171.6,253.8 L 168.4,249.9 L 167.6,248.8 L 167.6,244.8 L 168.4,243.7 L 170.0,239.3 L 170.0,218.0",
          "M 254.0,326.0 L 254.0,304.7 L 255.6,300.3 L 256.4,299.2 L 256.4,295.2 L 255.6,294.1 L 252.4,290.2 L 251.6,289.1 L 251.6,285.2 L 252.4,284.0 L 255.6,280.1 L 256.4,279.0 L 256.4,275.1 L 255.6,274.0 L 252.4,270.0 L 251.6,268.9 L 251.6,265.0 L 252.4,263.9 L 255.6,260.0 L 256.4,258.8 L 256.4,254.9 L 255.6,253.8 L 252.4,249.9 L 251.6,248.8 L 251.6,244.8 L 252.4,243.7 L 254.0,239.3 L 254.0,218.0",
          "M 338.0,326.0 L 338.0,304.7 L 339.6,300.3 L 340.4,299.2 L 340.4,295.2 L 339.6,294.1 L 336.4,290.2 L 335.6,289.1 L 335.6,285.2 L 336.4,284.0 L 339.6,280.1 L 340.4,279.0 L 340.4,275.1 L 339.6,274.0 L 336.4,270.0 L 335.6,268.9 L 335.6,265.0 L 336.4,263.9 L 339.6,260.0 L 340.4,258.8 L 340.4,254.9 L 339.6,253.8 L 336.4,249.9 L 335.6,248.8 L 335.6,244.8 L 336.4,243.7 L 338.0,239.3 L 338.0,218.0",
          "M 422.0,326.0 L 422.0,304.7 L 423.6,300.3 L 424.4,299.2 L 424.4,295.2 L 423.6,294.1 L 420.4,290.2 L 419.6,289.1 L 419.6,285.2 L 420.4,284.0 L 423.6,280.1 L 424.4,279.0 L 424.4,275.1 L 423.6,274.0 L 420.4,270.0 L 419.6,268.9 L 419.6,265.0 L 420.4,263.9 L 423.6,260.0 L 424.4,258.8 L 424.4,254.9 L 423.6,253.8 L 420.4,249.9 L 419.6,248.8 L 419.6,244.8 L 420.4,243.7 L 422.0,239.3 L 422.0,218.0"
        ],
        "vias": [
          [
            86,
            270
          ],
          [
            254,
            270
          ],
          [
            422,
            270
          ]
        ],
        "description": "40-bit Sub-Channel A data + ECC traces."
      },
      {
        "id": "rdimm_dq_right",
        "name": "Edge Fingers ↔ Sub-Ch B + ECC Data Bus",
        "busType": "memory",
        "from": "rdimm_edge",
        "to": "rdimm_b3",
        "signalLabel": "ECC_SUBCH_B_40B",
        "voltage": "1.1V",
        "bandwidth": "40-Bit Data+ECC",
        "impedance": "40 Ω SE",
        "layer": "top",
        "width": 1.7,
        "paths": [
          "M 618.0,326.0 L 618.0,304.7 L 619.6,300.3 L 620.4,299.2 L 620.4,295.2 L 619.6,294.1 L 616.4,290.2 L 615.6,289.1 L 615.6,285.2 L 616.4,284.0 L 619.6,280.1 L 620.4,279.0 L 620.4,275.1 L 619.6,274.0 L 616.4,270.0 L 615.6,268.9 L 615.6,265.0 L 616.4,263.9 L 619.6,260.0 L 620.4,258.8 L 620.4,254.9 L 619.6,253.8 L 616.4,249.9 L 615.6,248.8 L 615.6,244.8 L 616.4,243.7 L 618.0,239.3 L 618.0,218.0",
          "M 702.0,326.0 L 702.0,304.7 L 703.6,300.3 L 704.4,299.2 L 704.4,295.2 L 703.6,294.1 L 700.4,290.2 L 699.6,289.1 L 699.6,285.2 L 700.4,284.0 L 703.6,280.1 L 704.4,279.0 L 704.4,275.1 L 703.6,274.0 L 700.4,270.0 L 699.6,268.9 L 699.6,265.0 L 700.4,263.9 L 703.6,260.0 L 704.4,258.8 L 704.4,254.9 L 703.6,253.8 L 700.4,249.9 L 699.6,248.8 L 699.6,244.8 L 700.4,243.7 L 702.0,239.3 L 702.0,218.0",
          "M 786.0,326.0 L 786.0,304.7 L 787.6,300.3 L 788.4,299.2 L 788.4,295.2 L 787.6,294.1 L 784.4,290.2 L 783.6,289.1 L 783.6,285.2 L 784.4,284.0 L 787.6,280.1 L 788.4,279.0 L 788.4,275.1 L 787.6,274.0 L 784.4,270.0 L 783.6,268.9 L 783.6,265.0 L 784.4,263.9 L 787.6,260.0 L 788.4,258.8 L 788.4,254.9 L 787.6,253.8 L 784.4,249.9 L 783.6,248.8 L 783.6,244.8 L 784.4,243.7 L 786.0,239.3 L 786.0,218.0",
          "M 870.0,326.0 L 870.0,304.7 L 871.6,300.3 L 872.4,299.2 L 872.4,295.2 L 871.6,294.1 L 868.4,290.2 L 867.6,289.1 L 867.6,285.2 L 868.4,284.0 L 871.6,280.1 L 872.4,279.0 L 872.4,275.1 L 871.6,274.0 L 868.4,270.0 L 867.6,268.9 L 867.6,265.0 L 868.4,263.9 L 871.6,260.0 L 872.4,258.8 L 872.4,254.9 L 871.6,253.8 L 868.4,249.9 L 867.6,248.8 L 867.6,244.8 L 868.4,243.7 L 870.0,239.3 L 870.0,218.0",
          "M 954.0,326.0 L 954.0,304.7 L 955.6,300.3 L 956.4,299.2 L 956.4,295.2 L 955.6,294.1 L 952.4,290.2 L 951.6,289.1 L 951.6,285.2 L 952.4,284.0 L 955.6,280.1 L 956.4,279.0 L 956.4,275.1 L 955.6,274.0 L 952.4,270.0 L 951.6,268.9 L 951.6,265.0 L 952.4,263.9 L 955.6,260.0 L 956.4,258.8 L 956.4,254.9 L 955.6,253.8 L 952.4,249.9 L 951.6,248.8 L 951.6,244.8 L 952.4,243.7 L 954.0,239.3 L 954.0,218.0"
        ],
        "vias": [
          [
            618,
            270
          ],
          [
            786,
            270
          ],
          [
            954,
            270
          ]
        ],
        "description": "40-bit Sub-Channel B data + ECC traces."
      }
    ]
  },
  {
    "id": "ddr5_camm2_mobile",
    "platform": "mobile",
    "boardType": "ram",
    "boardTypeLabel": "RAM",
    "name": "LPCAMM2 LPDDR5X-7500 (Mobile)",
    "subtitle": "Slim Compression-Mount 128-Bit Laptop Memory Module",
    "essentialSummary": "Next-gen slim laptop memory standard (2.8 mm Z-height) delivering a full 128-bit dual-channel LPDDR5X-7500 bus (120 GB/s) through a single compression interposer instead of two SO-DIMM slots.",
    "tdpPower": "~3W–5W Ultra-Low Power",
    "peakBandwidth": "120 GB/s (128-Bit Dual-Channel)",
    "voltageRails": "+5V_IN → 0.5V VDDQ / 1.05V",
    "formFactor": "JEDEC LPCAMM2 (78 × 34 mm)",
    "socket": "CAMM2 Compression Connector",
    "layers": "10-Layer HDI PCB",
    "chipset": "4× LPDDR5X + PMIC + SPD5118",
    "width": 700,
    "height": 340,
    "pcbBounds": {
      "x": 14,
      "y": 18,
      "w": 672,
      "h": 304,
      "rx": 10
    },
    "audioMoat": "",
    "components": [
      {
        "id": "cam_pads",
        "designator": "J_CAMM2",
        "name": "CAMM2 Compression Interposer Land Grid (600+ Pins)",
        "category": "memory",
        "kind": "gold_pads",
        "x": 70,
        "y": 250,
        "w": 560,
        "h": 68,
        "rotation": 0.0,
        "voltage": "5V_IN / 0.5V–1.1V",
        "bandwidth": "128-Bit Dual-Channel (120 GB/s)",
        "pins": "Compression Interposer",
        "summary": "Replaces stacked SO-DIMM slots in thin laptops with a flat compression connector carrying two full 64-bit channels on a single module.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cam_pmic",
        "designator": "U_PMIC",
        "name": "Low-Profile On-Module PMIC (5V → 1.05V / 0.5V)",
        "category": "power",
        "kind": "ic_qfp",
        "x": 320,
        "y": 62,
        "w": 60,
        "h": 54,
        "rotation": 0.0,
        "voltage": "5V → 1.05V / 0.5V",
        "bandwidth": "12A Dual-Rail",
        "pins": "QFN-32",
        "summary": "Regulates ultra-low LPDDR5X / DDR5 voltages directly on the CAMM2 PCB.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cam_spd",
        "designator": "U_SPD",
        "name": "SPD5118 I3C Telemetry Hub",
        "category": "control",
        "kind": "ic_qfp",
        "x": 328,
        "y": 152,
        "w": 44,
        "h": 38,
        "rotation": 0.0,
        "voltage": "1.8V",
        "bandwidth": "I3C 12.5 MHz",
        "pins": "DFN-8",
        "summary": "Stores JEDEC timings and module temperature.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cam_ic0",
        "designator": "U1_CH_A",
        "name": "LPDDR5X 16GB Package A",
        "category": "memory",
        "kind": "dram_ic",
        "x": 70,
        "y": 74,
        "w": 102,
        "h": 126,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ",
        "bandwidth": "60 GB/s",
        "pins": "315-Ball FBGA",
        "summary": "Channel A/B LPDDR5X DRAM.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cam_ic1",
        "designator": "U2_CH_B",
        "name": "LPDDR5X 16GB Package B",
        "category": "memory",
        "kind": "dram_ic",
        "x": 192,
        "y": 74,
        "w": 102,
        "h": 126,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ",
        "bandwidth": "60 GB/s",
        "pins": "315-Ball FBGA",
        "summary": "Channel C/D LPDDR5X DRAM.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cam_ic2",
        "designator": "U3_CH_C",
        "name": "LPDDR5X 16GB Package C",
        "category": "memory",
        "kind": "dram_ic",
        "x": 406,
        "y": 74,
        "w": 102,
        "h": 126,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ",
        "bandwidth": "60 GB/s",
        "pins": "315-Ball FBGA",
        "summary": "Channel E/F LPDDR5X DRAM.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "cam_ic3",
        "designator": "U4_CH_D",
        "name": "LPDDR5X 16GB Package D",
        "category": "memory",
        "kind": "dram_ic",
        "x": 528,
        "y": 74,
        "w": 102,
        "h": 126,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ",
        "bandwidth": "60 GB/s",
        "pins": "315-Ball FBGA",
        "summary": "Channel G/H LPDDR5X DRAM (64GB total).",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "cam_pwr",
        "name": "5V Input → On-Module PMIC → 4× LPDDR5X ICs",
        "busType": "power",
        "from": "cam_pads",
        "to": "cam_pmic",
        "signalLabel": "CAMM2_5V_TO_0V5",
        "voltage": "5V → 0.5V / 1.05V",
        "bandwidth": "12A Rail",
        "impedance": "Low-Inductance",
        "layer": "power",
        "width": 3.0,
        "paths": [
          "M 350.0,250.0 L 350.0,224.0 L 360.0,214.0 L 384.0,214.0 L 394.0,204.0 L 394.0,93.6 L 388.4,88.0 L 380.0,88.0",
          "M 320.0,88.0 L 121.0,88.0",
          "M 380.0,88.0 L 579.0,88.0"
        ],
        "vias": [
          [
            243,
            88
          ],
          [
            457,
            88
          ]
        ],
        "description": "Delivers regulated low-voltage power to all four LPDDR5X packages."
      },
      {
        "id": "cam_dq_l",
        "name": "CAMM2 Pads ↔ Left 64-Bit Channels",
        "busType": "memory",
        "from": "cam_pads",
        "to": "cam_ic0",
        "signalLabel": "CAMM2_CH_A_B",
        "voltage": "0.5V VDDQ",
        "bandwidth": "60 GB/s",
        "impedance": "40 Ω",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 121.0,250.0 L 121.0,241.0 L 122.4,237.6 L 123.1,236.9 L 123.1,234.1 L 122.4,233.4 L 119.6,230.6 L 118.9,229.9 L 118.9,227.1 L 119.6,226.4 L 122.4,223.6 L 123.1,222.9 L 123.1,220.1 L 122.4,219.4 L 119.6,216.6 L 118.9,215.9 L 118.9,213.1 L 119.6,212.4 L 121.0,209.0 L 121.0,200.0",
          "M 243.0,250.0 L 243.0,241.0 L 244.4,237.6 L 245.1,236.9 L 245.1,234.1 L 244.4,233.4 L 241.6,230.6 L 240.9,229.9 L 240.9,227.1 L 241.6,226.4 L 244.4,223.6 L 245.1,222.9 L 245.1,220.1 L 244.4,219.4 L 241.6,216.6 L 240.9,215.9 L 240.9,213.1 L 241.6,212.4 L 243.0,209.0 L 243.0,200.0"
        ],
        "vias": [
          [
            121,
            224
          ],
          [
            243,
            224
          ]
        ],
        "description": "Ultra-short compression-pad traces avoiding SO-DIMM signal reflection stubs."
      },
      {
        "id": "cam_dq_r",
        "name": "CAMM2 Pads ↔ Right 64-Bit Channels",
        "busType": "memory",
        "from": "cam_pads",
        "to": "cam_ic3",
        "signalLabel": "CAMM2_CH_C_D",
        "voltage": "0.5V VDDQ",
        "bandwidth": "60 GB/s",
        "impedance": "40 Ω",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 457.0,250.0 L 457.0,241.0 L 458.4,237.6 L 459.1,236.9 L 459.1,234.1 L 458.4,233.4 L 455.6,230.6 L 454.9,229.9 L 454.9,227.1 L 455.6,226.4 L 458.4,223.6 L 459.1,222.9 L 459.1,220.1 L 458.4,219.4 L 455.6,216.6 L 454.9,215.9 L 454.9,213.1 L 455.6,212.4 L 457.0,209.0 L 457.0,200.0",
          "M 579.0,250.0 L 579.0,241.0 L 580.4,237.6 L 581.1,236.9 L 581.1,234.1 L 580.4,233.4 L 577.6,230.6 L 576.9,229.9 L 576.9,227.1 L 577.6,226.4 L 580.4,223.6 L 581.1,222.9 L 581.1,220.1 L 580.4,219.4 L 577.6,216.6 L 576.9,215.9 L 576.9,213.1 L 577.6,212.4 L 579.0,209.0 L 579.0,200.0"
        ],
        "vias": [
          [
            457,
            224
          ],
          [
            579,
            224
          ]
        ],
        "description": "Right 64-bit channels enabling full 128-bit memory on a single slim module."
      },
      {
        "id": "cam_spd_bus",
        "name": "CAMM2 Pads ↔ SPD5118 I3C Hub",
        "busType": "control",
        "from": "cam_pads",
        "to": "cam_spd",
        "signalLabel": "I3C_TELEMETRY",
        "voltage": "1.8V",
        "bandwidth": "12.5 MHz",
        "impedance": "50 Ω",
        "layer": "top",
        "width": 1.5,
        "paths": [
          "M 350.0,250.0 L 350.0,190.0"
        ],
        "vias": [],
        "description": "Reports timings and thermal telemetry."
      }
    ]
  },
  {
    "id": "lpddr5x_pop_ram",
    "platform": "mobile",
    "boardType": "ram",
    "boardTypeLabel": "RAM",
    "name": "LPDDR5X-9600 PoP (Smartphone RAM)",
    "subtitle": "0.5V Stacked Package-on-Package Mobile Memory (16GB)",
    "essentialSummary": "Ultra-thin Package-on-Package (PoP) DRAM mounted directly atop smartphone SoCs, running four 16-bit channels at 9600 MT/s (76.8 GB/s) using 0.5V VDDQ swing for maximum battery life.",
    "tdpPower": "1.5W–3.2W Smartphone Load",
    "peakBandwidth": "76.8 GB/s (Quad 16-Bit @ 9600 MT/s)",
    "voltageRails": "1.8V VDD1 / 1.05V VDD2 / 0.5V VDDQ",
    "formFactor": "14 × 14 × 0.7 mm PoP Package",
    "socket": "Top-of-SoC PoP Ball Grid",
    "layers": "4-Layer PoP Substrate + 8 Stacked Dies",
    "chipset": "4× 16-Bit LPDDR5X Channels",
    "width": 660,
    "height": 460,
    "pcbBounds": {
      "x": 14,
      "y": 14,
      "w": 632,
      "h": 432,
      "rx": 10
    },
    "audioMoat": "",
    "components": [
      {
        "id": "pop_ball_l",
        "designator": "POP_BALLS_A_B",
        "name": "Left PoP Solder Ball Array (Ch A/B 32-Bit)",
        "category": "memory",
        "kind": "gold_pads",
        "x": 44,
        "y": 62,
        "w": 60,
        "h": 296,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ",
        "bandwidth": "38.4 GB/s (2× 16-bit)",
        "pins": "180+ Perimeter Balls",
        "summary": "Bottom perimeter solder balls mating directly onto the top of a smartphone SoC.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "pop_ball_r",
        "designator": "POP_BALLS_C_D",
        "name": "Right PoP Solder Ball Array (Ch C/D 32-Bit)",
        "category": "memory",
        "kind": "gold_pads",
        "x": 556,
        "y": 62,
        "w": 60,
        "h": 296,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ",
        "bandwidth": "38.4 GB/s (2× 16-bit)",
        "pins": "180+ Perimeter Balls",
        "summary": "Right half of the 64-bit quad-channel LPDDR5X PoP ball grid.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "pop_die_0",
        "designator": "DRAM_DIE_0_1",
        "name": "Quad-Channel LPDDR5X Die Stack (Ch A & B — 8GB)",
        "category": "memory",
        "kind": "dram_bank",
        "x": 142,
        "y": 62,
        "w": 166,
        "h": 296,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ / 1.05V",
        "bandwidth": "38.4 GB/s @ 9600 MT/s",
        "pins": "4-Die Wirebond Stack",
        "summary": "Four thinned 1βnm LPDDR5X DRAM dies stacked inside an ultra-thin 0.7mm PoP epoxy package.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "pop_die_1",
        "designator": "DRAM_DIE_2_3",
        "name": "Quad-Channel LPDDR5X Die Stack (Ch C & D — 8GB)",
        "category": "memory",
        "kind": "dram_bank",
        "x": 352,
        "y": 62,
        "w": 166,
        "h": 296,
        "rotation": 0.0,
        "voltage": "0.5V VDDQ / 1.05V",
        "bandwidth": "38.4 GB/s @ 9600 MT/s",
        "pins": "4-Die Wirebond Stack",
        "summary": "Completes 16GB 64-bit mobile RAM with Dynamic Voltage & Frequency Scaling (DVFS).",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      },
      {
        "id": "pop_dvfs",
        "designator": "DVFS_PWR_CTRL",
        "name": "PoP VDD1 / VDD2 / VDDQ Rail & Thermal Coupling",
        "category": "power",
        "kind": "silicon_block",
        "x": 180,
        "y": 384,
        "w": 300,
        "h": 48,
        "rotation": 0.0,
        "voltage": "1.8V / 1.05V / 0.5V",
        "bandwidth": "Low-Leakage PASR",
        "pins": "Bottom Power Balls",
        "summary": "Distributes 1.8V VDD1, 1.05V VDD2, and 0.5V VDDQ rails from the phone PMIC.",
        "details": {},
        "hasHeatsink": false,
        "heatsinkLabel": "",
        "meta": {}
      }
    ],
    "traces": [
      {
        "id": "pop_link_l",
        "name": "Left PoP Balls ↔ DRAM Channels A & B",
        "busType": "memory",
        "from": "pop_ball_l",
        "to": "pop_die_0",
        "signalLabel": "LPDDR5X_CH_A_B",
        "voltage": "0.5V VDDQ",
        "bandwidth": "38.4 GB/s",
        "impedance": "Ultra-Short PoP",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 104.0,140.0 L 110.8,140.0 L 113.4,141.2 L 114.0,141.8 L 116.1,141.8 L 116.6,141.2 L 118.7,138.8 L 119.3,138.2 L 121.4,138.2 L 121.9,138.8 L 124.1,141.2 L 124.6,141.8 L 126.7,141.8 L 127.3,141.2 L 129.4,138.8 L 129.9,138.2 L 132.0,138.2 L 132.6,138.8 L 135.2,140.0 L 142.0,140.0",
          "M 104.0,210.0 L 110.8,210.0 L 113.4,211.2 L 114.0,211.8 L 116.1,211.8 L 116.6,211.2 L 118.7,208.8 L 119.3,208.2 L 121.4,208.2 L 121.9,208.8 L 124.1,211.2 L 124.6,211.8 L 126.7,211.8 L 127.3,211.2 L 129.4,208.8 L 129.9,208.2 L 132.0,208.2 L 132.6,208.8 L 135.2,210.0 L 142.0,210.0",
          "M 104.0,280.0 L 110.8,280.0 L 113.4,281.2 L 114.0,281.8 L 116.1,281.8 L 116.6,281.2 L 118.7,278.8 L 119.3,278.2 L 121.4,278.2 L 121.9,278.8 L 124.1,281.2 L 124.6,281.8 L 126.7,281.8 L 127.3,281.2 L 129.4,278.8 L 129.9,278.2 L 132.0,278.2 L 132.6,278.8 L 135.2,280.0 L 142.0,280.0"
        ],
        "vias": [
          [
            124,
            210
          ]
        ],
        "description": "Millimeter-length PoP redistribution traces feeding Channels A & B."
      },
      {
        "id": "pop_link_r",
        "name": "Right PoP Balls ↔ DRAM Channels C & D",
        "busType": "memory",
        "from": "pop_ball_r",
        "to": "pop_die_1",
        "signalLabel": "LPDDR5X_CH_C_D",
        "voltage": "0.5V VDDQ",
        "bandwidth": "38.4 GB/s",
        "impedance": "Ultra-Short PoP",
        "layer": "top",
        "width": 1.9,
        "paths": [
          "M 556.0,140.0 L 549.2,140.0 L 546.6,141.2 L 546.0,141.8 L 543.9,141.8 L 543.4,141.2 L 541.3,138.8 L 540.7,138.2 L 538.6,138.2 L 538.1,138.8 L 535.9,141.2 L 535.4,141.8 L 533.3,141.8 L 532.7,141.2 L 530.6,138.8 L 530.1,138.2 L 528.0,138.2 L 527.4,138.8 L 524.8,140.0 L 518.0,140.0",
          "M 556.0,210.0 L 549.2,210.0 L 546.6,211.2 L 546.0,211.8 L 543.9,211.8 L 543.4,211.2 L 541.3,208.8 L 540.7,208.2 L 538.6,208.2 L 538.1,208.8 L 535.9,211.2 L 535.4,211.8 L 533.3,211.8 L 532.7,211.2 L 530.6,208.8 L 530.1,208.2 L 528.0,208.2 L 527.4,208.8 L 524.8,210.0 L 518.0,210.0",
          "M 556.0,280.0 L 549.2,280.0 L 546.6,281.2 L 546.0,281.8 L 543.9,281.8 L 543.4,281.2 L 541.3,278.8 L 540.7,278.2 L 538.6,278.2 L 538.1,278.8 L 535.9,281.2 L 535.4,281.8 L 533.3,281.8 L 532.7,281.2 L 530.6,278.8 L 530.1,278.2 L 528.0,278.2 L 527.4,278.8 L 524.8,280.0 L 518.0,280.0"
        ],
        "vias": [
          [
            538,
            210
          ]
        ],
        "description": "Millimeter-length PoP redistribution traces feeding Channels C & D."
      },
      {
        "id": "pop_pwr_bus",
        "name": "PMIC Power Balls → LPDDR5X Die Stacks",
        "busType": "power",
        "from": "pop_dvfs",
        "to": "pop_die_0",
        "signalLabel": "VDD1_VDD2_VDDQ",
        "voltage": "1.8V / 1.05V / 0.5V",
        "bandwidth": "1.5W–3W Active",
        "impedance": "Low-Loss Grid",
        "layer": "power",
        "width": 2.8,
        "paths": [
          "M 234.0,384.0 L 234.0,358.0",
          "M 240.0,384.0 L 240.0,358.0",
          "M 246.0,384.0 L 246.0,358.0",
          "M 414.0,384.0 L 414.0,358.0",
          "M 420.0,384.0 L 420.0,358.0",
          "M 426.0,384.0 L 426.0,358.0"
        ],
        "vias": [
          [
            240,
            370
          ],
          [
            420,
            370
          ]
        ],
        "description": "Feeds triple power rails into the stacked LPDDR5X dies."
      }
    ]
  }
] as HardwareBoard[];
