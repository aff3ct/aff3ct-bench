window.BENCH = {
 "levels": [
  "Reported",
  "Model",
  "Bit-exact",
  "Implemented",
  "Measured"
 ],
 "scenarios": [
  {
   "title": "5G NR LDPC decoder",
   "status": "draft",
   "tags": [
    "LDPC",
    "5G NR",
    "flexible",
    "FPGA",
    "ASIC",
    "CPU",
    "GPU"
   ],
   "summary": "A decoder for the 5G NR LDPC codes, on any target. Draft scenario: the operating points (base graph, lifting size, rate, number of iterations) and the flexibility required from a candidate are still to be agreed. The entries below are published results, given as landmarks.\n",
   "context": "The most implemented code of the decade and the hardest to compare: every paper picks its own code length, rate, iteration count and throughput definition.\n",
   "code": {
    "family": "LDPC (5G NR)",
    "N": 16896,
    "K": 8448,
    "construction": "base graph 1, lifting size 384 (proposal)"
   },
   "channel": "BPSK over AWGN, soft input",
   "interface": "free",
   "constraints": [
    {
     "metric": "info_throughput_gbps",
     "op": ">=",
     "value": 1,
     "label": "Information throughput",
     "unit": "Gb/s"
    },
    {
     "metric": "verification",
     "op": ">=",
     "value": 2,
     "label": "Verification level"
    }
   ],
   "ranking": {
    "x": "area_mm2",
    "y": "info_throughput_gbps"
   },
   "bench": {
    "aff3ct": "aff3ct -C LDPC --enc-type LDPC_5G -K 8448 -N 16896 --dec-type BP_HORIZONTAL_LAYERED --dec-implem NMS --dec-norm 0.75 -i 10 -m 0.5 -M 2 -s 0.25",
    "aff3ct_note": "Draft command, not validated yet. Decoder, normalisation and iteration count are open."
   },
   "open_questions": [
    "Which operating points (BG1 and BG2, which lifting sizes, which rates)?",
    "Full flexibility required, or one track per operating point?",
    "Peak throughput at the highest rate, or throughput at a fixed iteration count and rate?",
    "Fixed-point 5G LDPC in AFF3CT needs checking before it can serve as the reference."
   ],
   "id": "ldpc-5g-nr",
   "submissions": [
    {
     "title": "Generalized adjusted min-sum, block-parallel (Ren et al.)",
     "kind": "literature",
     "date": "2024",
     "authors": [
      "Y. Ren",
      "H. Harb",
      "Y. Shen",
      "A. Balatsoukas-Stimming",
      "A. Burg"
     ],
     "source": {
      "paper": "A Generalized Adjusted Min-Sum Decoder for 5G LDPC Codes: Algorithm and Implementation, IEEE TCAS-I, 2024, arXiv:2310.15801",
      "url": "https://arxiv.org/abs/2310.15801"
     },
     "target": {
      "class": "ASIC",
      "device": "28 nm CMOS, post-layout",
      "node_nm": 28,
      "tool": "as published"
     },
     "architecture": {
      "summary": "Block-parallel, flexible over the 5G NR codes (N up to 26112), 4 iterations at peak throughput."
     },
     "metrics": {
      "clock_mhz": 895,
      "info_throughput_gbps": 24.42,
      "area_mm2": 1.823,
      "energy_pj_per_bit": 12.56
     },
     "verification": {
      "level": 3,
      "notes": "Numbers copied from the paper (full text read). Peak throughput; whether coded or information is not stated in our notes. Not re-run on this bench."
     },
     "id": "ren-2024-tcas",
     "checks": [
      {
       "status": "pass",
       "value": 24.42
      },
      {
       "status": "pass",
       "value": 3
      }
     ],
     "status": "pass"
    },
    {
     "title": "SOMS algorithm, QC-LDPC decoder (Verma and Shrestha)",
     "kind": "literature",
     "date": "2022",
     "authors": [
      "Verma",
      "Shrestha"
     ],
     "source": {
      "paper": "Low Computational-Complexity SOMS-Algorithm and High-Throughput Decoder Architecture for QC-LDPC Codes, IEEE TVT, 2022",
      "url": "https://doi.org/10.1109/tvt.2022.3203802"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Zynq UltraScale+",
      "node_nm": 16,
      "tool": "as published"
     },
     "architecture": {
      "summary": "5G NR QC-LDPC, 10 iterations."
     },
     "metrics": {
      "clock_mhz": 128.36,
      "info_throughput_gbps": 13.3
     },
     "verification": {
      "level": 3,
      "notes": "Numbers read in the abstract only, to be checked against the full text before any comparison. Peak throughput."
     },
     "id": "verma-2022-tvt",
     "checks": [
      {
       "status": "pass",
       "value": 13.3
      },
      {
       "status": "pass",
       "value": 3
      }
     ],
     "status": "pass"
    }
   ]
  },
  {
   "title": "Fully pipelined SC polar decoder, (1024,512)",
   "status": "open",
   "tags": [
    "polar",
    "SC",
    "unrolled",
    "FPGA",
    "ASIC"
   ],
   "summary": "One codeword in and one codeword out at every clock cycle. Successive cancellation decoding of a rate-1/2 polar code of length 1024, fully unrolled and pipelined. The question is how much area and how much clock frequency it takes, on which device, for which loss against floating-point SC.\n",
   "context": "Reference point of the unrolled polar decoder literature since 2015. A good first scenario: the architecture is regular, the oracle is exact and cheap, and published numbers exist.\n",
   "code": {
    "family": "polar",
    "N": 1024,
    "K": 512,
    "construction": "Gaussian approximation, designed at Eb/N0 = 2.5 dB, no CRC, systematic encoding"
   },
   "channel": "BPSK over AWGN, soft input (quantized LLRs, format free)",
   "interface": "N channel LLRs in parallel per clock cycle, N hard decisions out",
   "constraints": [
    {
     "metric": "coded_throughput_gbps",
     "op": ">=",
     "value": 50,
     "label": "Coded throughput",
     "unit": "Gb/s"
    },
    {
     "metric": "fer",
     "at_ebn0": 3.5,
     "op": "<=",
     "value": 0.001,
     "label": "FER at Eb/N0 = 3.5 dB"
    },
    {
     "metric": "verification",
     "op": ">=",
     "value": 2,
     "label": "Verification level"
    }
   ],
   "ranking": {
    "x": "lut",
    "y": "coded_throughput_gbps"
   },
   "bench": {
    "aff3ct": "aff3ct -C POLAR -K 512 -N 1024 --dec-type SC --dec-implem FAST --enc-fb-gen-method GA --enc-fb-noise 0.7499 -m 1 -M 4 -s 0.25",
    "aff3ct_note": "--enc-fb-noise is the noise standard deviation of the design point (0.7499 is Eb/N0 = 2.5 dB at rate 1/2).",
    "harness": {
     "repo": "https://github.com/bonben/hw-aff3ct",
     "path": "Polar_SC/bench",
     "command": "polar_sc_bench --N 1024 --K 512 --qc 3 --qi 4 --ebn0 1:0.25:4",
     "note": "AFF3CT chain (source, systematic encoder, BPSK, AWGN) with four decoders side by side: floating-point SC, quantized SC, the bit-accurate model of the circuit, and the FPGA itself through a serial port (--fpga). Every decoded word of the circuit is compared with the model."
    }
   },
   "reference": {
    "label": "AFF3CT floating-point SC",
    "fer": [
     [
      1.0,
      0.7325
     ],
     [
      1.5,
      0.3601
     ],
     [
      2.0,
      0.08212
     ],
     [
      2.5,
      0.01257
     ],
     [
      3.0,
      0.001223
     ],
     [
      3.5,
      0.000103
     ],
     [
      4.0,
      9.7e-06
     ]
    ]
   },
   "open_questions": [
    "Should the frozen set be imposed (file in the scenario) or only the design rule?",
    "Decoder alone (out of context) or with the interfaces that bring N LLRs per cycle?",
    "How to compare FPGA families and ASIC nodes in one table (normalisation or separate tracks)?"
   ],
   "id": "polar-sc-1024-512-unrolled",
   "submissions": [
    {
     "title": "A 237 Gbps unrolled polar decoder (Giard et al.)",
     "kind": "literature",
     "date": "2015",
     "authors": [
      "P. Giard",
      "G. Sarkis",
      "C. Thibeault",
      "W. J. Gross"
     ],
     "source": {
      "paper": "A 237 Gbps Unrolled Hardware Polar Decoder, Electronics Letters 51(10), 2015, arXiv:1412.6043",
      "url": "https://arxiv.org/abs/1412.6043"
     },
     "target": {
      "class": "FPGA",
      "device": "Altera Stratix IV EP4SGX530",
      "node_nm": 40,
      "tool": "as published"
     },
     "architecture": {
      "summary": "Fast-SSC, fully unrolled.",
      "quantization": "as published"
     },
     "metrics": {
      "clock_mhz": 231,
      "coded_throughput_gbps": 237,
      "info_throughput_gbps": 118.5,
      "lut": 155858,
      "ff": 158185
     },
     "verification": {
      "level": 3,
      "notes": "Numbers copied from the paper (full text read). Not re-run on this bench."
     },
     "id": "giard-2015-el",
     "checks": [
      {
       "status": "pass",
       "value": 237
      },
      {
       "status": "unknown",
       "value": null
      },
      {
       "status": "pass",
       "value": 3
      }
     ],
     "status": "unknown"
    },
    {
     "title": "Fast-SSC unrolled, deeply pipelined (Giard et al.)",
     "kind": "literature",
     "date": "2015",
     "authors": [
      "P. Giard",
      "G. Sarkis",
      "C. Thibeault",
      "W. J. Gross"
     ],
     "source": {
      "paper": "Unrolled Polar Decoders, Part I: Hardware Architectures, arXiv:1505.01459v1",
      "url": "https://arxiv.org/abs/1505.01459v1"
     },
     "target": {
      "class": "FPGA",
      "device": "Altera Stratix IV EP4SGX530",
      "node_nm": 40,
      "tool": "as published"
     },
     "architecture": {
      "summary": "Fast-SSC, fully unrolled, deep pipeline.",
      "quantization": "as published"
     },
     "metrics": {
      "clock_mhz": 248,
      "coded_throughput_gbps": 254.1,
      "info_throughput_gbps": 127.05,
      "lut": 136874,
      "ff": 188071
     },
     "verification": {
      "level": 3,
      "notes": "Numbers copied from the paper (full text read). Not re-run on this bench: frozen set and quantization differ from the scenario."
     },
     "id": "giard-2015-tcas",
     "checks": [
      {
       "status": "pass",
       "value": 254.1
      },
      {
       "status": "unknown",
       "value": null
      },
      {
       "status": "pass",
       "value": 3
      }
     ],
     "status": "unknown"
    },
    {
     "title": "Unrolled SC, 3-bit internal LLRs, 125 MHz",
     "kind": "submitted",
     "date": "2026-12-17",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Artix-7 XC7A100T (Nexys A7-100T board)",
      "node_nm": 28,
      "tool": "Vivado 2024.1"
     },
     "architecture": {
      "summary": "Fully unrolled SC generated in Chisel. Rate-0, rate-1, SPC and repetition pruning. Pipeline registers inserted automatically from a logic-depth budget; long delay lines in block RAM.",
      "quantization": "sign-magnitude, 3-bit channel LLRs, 3-bit internal LLRs",
      "parameters": "budget 3, direct computation of g"
     },
     "metrics": {
      "clock_mhz": 125,
      "coded_throughput_gbps": 128.0,
      "info_throughput_gbps": 64.0,
      "latency_cycles": 161,
      "lut": 33562,
      "ff": 55026,
      "bram": 116
     },
     "verification": {
      "level": 4,
      "mismatches": 0,
      "notes": "Board in the loop, 2 s at full rate, 0 mismatch with the bit-accurate model. Core voltage during the test: 0.934 V (below the 0.95 V specification)."
     },
     "fer": [
      [
       1.0,
       0.9094
      ],
      [
       1.5,
       0.6376
      ],
      [
       2.0,
       0.3052
      ],
      [
       2.5,
       0.08008
      ],
      [
       3.0,
       0.01582
      ],
      [
       3.5,
       0.002081
      ],
      [
       4.0,
       0.0003616
      ]
     ],
     "id": "nexys-q3-b3-125",
     "checks": [
      {
       "status": "pass",
       "value": 128.0
      },
      {
       "status": "fail",
       "value": 0.0020810000000000004
      },
      {
       "status": "pass",
       "value": 4
      }
     ],
     "status": "fail"
    },
    {
     "title": "Unrolled SC, 3-bit internal LLRs, 100 MHz",
     "kind": "submitted",
     "date": "2026-12-17",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Artix-7 XC7A100T (Nexys A7-100T board)",
      "node_nm": 28,
      "tool": "Vivado 2024.1"
     },
     "architecture": {
      "summary": "Fully unrolled SC generated in Chisel. Rate-0, rate-1, SPC and repetition pruning. Pipeline registers inserted automatically from a logic-depth budget; long delay lines in block RAM.",
      "quantization": "sign-magnitude, 3-bit channel LLRs, 3-bit internal LLRs",
      "parameters": "budget 4, direct computation of g"
     },
     "metrics": {
      "clock_mhz": 100,
      "coded_throughput_gbps": 102.4,
      "info_throughput_gbps": 51.2,
      "latency_cycles": 123,
      "lut": 31181,
      "ff": 56367,
      "bram": 116
     },
     "verification": {
      "level": 4,
      "mismatches": 0,
      "notes": "Board in the loop, 2 s at full rate, 0 mismatch with the bit-accurate model. Core voltage during the test: 0.948 V (below the 0.95 V specification)."
     },
     "fer": [
      [
       1.0,
       0.9094
      ],
      [
       1.5,
       0.6376
      ],
      [
       2.0,
       0.3052
      ],
      [
       2.5,
       0.08008
      ],
      [
       3.0,
       0.01582
      ],
      [
       3.5,
       0.002081
      ],
      [
       4.0,
       0.0003616
      ]
     ],
     "id": "nexys-q3-b4-100",
     "checks": [
      {
       "status": "pass",
       "value": 102.4
      },
      {
       "status": "fail",
       "value": 0.0020810000000000004
      },
      {
       "status": "pass",
       "value": 4
      }
     ],
     "status": "fail"
    },
    {
     "title": "Unrolled SC, 4-bit internal LLRs, 75 MHz",
     "kind": "submitted",
     "date": "2026-12-17",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Artix-7 XC7A100T (Nexys A7-100T board)",
      "node_nm": 28,
      "tool": "Vivado 2024.1"
     },
     "architecture": {
      "summary": "Fully unrolled SC generated in Chisel. Rate-0, rate-1, SPC and repetition pruning. Pipeline registers inserted automatically from a logic-depth budget; long delay lines in block RAM.",
      "quantization": "sign-magnitude, 3-bit channel LLRs, 4-bit internal LLRs",
      "parameters": "budget 4, direct computation of g"
     },
     "metrics": {
      "clock_mhz": 75,
      "coded_throughput_gbps": 76.8,
      "info_throughput_gbps": 38.4,
      "latency_cycles": 123,
      "lut": 45738,
      "ff": 62138,
      "bram": 104.5
     },
     "verification": {
      "level": 4,
      "mismatches": 0,
      "notes": "Board in the loop, 2 s at full rate, 0 mismatch with the bit-accurate model. Core voltage during the test: 0.950 V."
     },
     "fer": [
      [
       1.0,
       0.8517
      ],
      [
       1.5,
       0.5005
      ],
      [
       2.0,
       0.1542
      ],
      [
       2.5,
       0.02774
      ],
      [
       3.0,
       0.003435
      ],
      [
       3.5,
       0.0003259
      ],
      [
       4.0,
       3.203e-05
      ]
     ],
     "id": "nexys-q4-b4-075",
     "checks": [
      {
       "status": "pass",
       "value": 76.8
      },
      {
       "status": "pass",
       "value": 0.0003258999999999999
      },
      {
       "status": "pass",
       "value": 4
      }
     ],
     "status": "pass"
    },
    {
     "title": "Unrolled SC, 4-bit internal LLRs, 87.5 MHz",
     "kind": "submitted",
     "date": "2026-12-17",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Artix-7 XC7A100T (Nexys A7-100T board)",
      "node_nm": 28,
      "tool": "Vivado 2024.1"
     },
     "architecture": {
      "summary": "Fully unrolled SC generated in Chisel. Rate-0, rate-1, SPC and repetition pruning. Pipeline registers inserted automatically from a logic-depth budget; long delay lines in block RAM.",
      "quantization": "sign-magnitude, 3-bit channel LLRs, 4-bit internal LLRs",
      "parameters": "budget 4, direct computation of g"
     },
     "metrics": {
      "clock_mhz": 87.5,
      "coded_throughput_gbps": 89.6,
      "info_throughput_gbps": 44.8,
      "latency_cycles": 123,
      "lut": 45674,
      "ff": 62130,
      "bram": 104.5
     },
     "verification": {
      "level": 4,
      "mismatches": 0,
      "notes": "Board in the loop, 2 s at full rate, 0 mismatch with the bit-accurate model. Core voltage during the test: 0.942 V (below the 0.95 V specification)."
     },
     "fer": [
      [
       1.0,
       0.8517
      ],
      [
       1.5,
       0.5005
      ],
      [
       2.0,
       0.1542
      ],
      [
       2.5,
       0.02774
      ],
      [
       3.0,
       0.003435
      ],
      [
       3.5,
       0.0003259
      ],
      [
       4.0,
       3.203e-05
      ]
     ],
     "id": "nexys-q4-b4-087",
     "checks": [
      {
       "status": "pass",
       "value": 89.6
      },
      {
       "status": "pass",
       "value": 0.0003258999999999999
      },
      {
       "status": "pass",
       "value": 4
      }
     ],
     "status": "pass"
    },
    {
     "title": "Unrolled SC, 4-bit internal LLRs, 100 MHz",
     "kind": "submitted",
     "date": "2026-12-17",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Artix-7 XC7A100T (Nexys A7-100T board)",
      "node_nm": 28,
      "tool": "Vivado 2024.1"
     },
     "architecture": {
      "summary": "Fully unrolled SC generated in Chisel. Rate-0, rate-1, SPC and repetition pruning. Pipeline registers inserted automatically from a logic-depth budget; long delay lines in block RAM.",
      "quantization": "sign-magnitude, 3-bit channel LLRs, 4-bit internal LLRs",
      "parameters": "budget 4, direct computation of g"
     },
     "metrics": {
      "clock_mhz": 100,
      "coded_throughput_gbps": 102.4,
      "info_throughput_gbps": 51.2,
      "latency_cycles": 123,
      "lut": 45676,
      "ff": 62130,
      "bram": 104.5
     },
     "verification": {
      "level": 4,
      "mismatches": 0,
      "notes": "Board in the loop, 2 s at full rate, 0 mismatch with the bit-accurate model. Core voltage during the test: 0.934 V (below the 0.95 V specification)."
     },
     "fer": [
      [
       1.0,
       0.8517
      ],
      [
       1.5,
       0.5005
      ],
      [
       2.0,
       0.1542
      ],
      [
       2.5,
       0.02774
      ],
      [
       3.0,
       0.003435
      ],
      [
       3.5,
       0.0003259
      ],
      [
       4.0,
       3.203e-05
      ]
     ],
     "id": "nexys-q4-b4-100",
     "checks": [
      {
       "status": "pass",
       "value": 102.4
      },
      {
       "status": "pass",
       "value": 0.0003258999999999999
      },
      {
       "status": "pass",
       "value": 4
      }
     ],
     "status": "pass"
    }
   ]
  },
  {
   "title": "Fully pipelined SC polar decoder, (512,256)",
   "status": "open",
   "tags": [
    "polar",
    "SC",
    "unrolled",
    "FPGA"
   ],
   "summary": "Same question as the (1024,512) scenario at half the length: one codeword per clock cycle, fully unrolled successive cancellation. Small enough to fit a low-cost FPGA board, so that candidates can be measured with the hardware in the loop.\n",
   "context": "Entry scenario for hardware-in-the-loop verification: a 100 Gb/s class decoder on a board that costs a few hundred euros.\n",
   "code": {
    "family": "polar",
    "N": 512,
    "K": 256,
    "construction": "Gaussian approximation, designed at Eb/N0 = 2.5 dB, no CRC, systematic encoding"
   },
   "channel": "BPSK over AWGN, soft input (quantized LLRs, format free)",
   "interface": "N channel LLRs in parallel per clock cycle, N hard decisions out",
   "constraints": [
    {
     "metric": "coded_throughput_gbps",
     "op": ">=",
     "value": 50,
     "label": "Coded throughput",
     "unit": "Gb/s"
    },
    {
     "metric": "fer",
     "at_ebn0": 4.0,
     "op": "<=",
     "value": 0.001,
     "label": "FER at Eb/N0 = 4.0 dB"
    },
    {
     "metric": "verification",
     "op": ">=",
     "value": 2,
     "label": "Verification level"
    }
   ],
   "ranking": {
    "x": "lut",
    "y": "coded_throughput_gbps"
   },
   "bench": {
    "aff3ct": "aff3ct -C POLAR -K 256 -N 512 --dec-type SC --dec-implem FAST --enc-fb-gen-method GA --enc-fb-noise 0.7499 -m 1 -M 4.5 -s 0.25",
    "aff3ct_note": "--enc-fb-noise is the noise standard deviation of the design point (0.7499 is Eb/N0 = 2.5 dB at rate 1/2).",
    "harness": {
     "repo": "https://github.com/bonben/hw-aff3ct",
     "path": "Polar_SC/bench",
     "command": "polar_sc_bench --N 512 --K 256 --qc 3 --qi 4 --ebn0 1:0.25:4.5 --fpga /dev/ttyUSB1",
     "note": "With --fpga the board is in the loop: each frame goes through the circuit by UART and the decoded word is compared with the bit-accurate model."
    }
   },
   "reference": {
    "label": "AFF3CT floating-point SC",
    "fer": [
     [
      1.0,
      0.6167
     ],
     [
      1.5,
      0.3425
     ],
     [
      2.0,
      0.1241
     ],
     [
      2.5,
      0.02969
     ],
     [
      3.0,
      0.004945
     ],
     [
      3.5,
      0.0007657
     ],
     [
      4.0,
      8.318e-05
     ],
     [
      4.5,
      8.5e-06
     ]
    ]
   },
   "open_questions": [
    "Is a board-level constraint (core voltage within specification during the test) part of the scenario?"
   ],
   "id": "polar-sc-512-256-unrolled",
   "submissions": [
    {
     "title": "Fast-SSC unrolled, deeply pipelined (Giard et al.)",
     "kind": "literature",
     "date": "2015",
     "authors": [
      "P. Giard",
      "G. Sarkis",
      "C. Thibeault",
      "W. J. Gross"
     ],
     "source": {
      "paper": "Unrolled Polar Decoders, Part I: Hardware Architectures, arXiv:1505.01459v1",
      "url": "https://arxiv.org/abs/1505.01459v1"
     },
     "target": {
      "class": "FPGA",
      "device": "Altera Stratix IV EP4SGX530",
      "node_nm": 40,
      "tool": "as published"
     },
     "architecture": {
      "summary": "Fast-SSC, fully unrolled, deep pipeline.",
      "quantization": "5.4.0 (as published)"
     },
     "metrics": {
      "clock_mhz": 275,
      "coded_throughput_gbps": 141.1,
      "info_throughput_gbps": 70.55,
      "lut": 64723,
      "ff": 105687
     },
     "verification": {
      "level": 3,
      "notes": "Numbers copied from the paper (full text read). Not re-run on this bench: frozen set and quantization differ from the scenario."
     },
     "id": "giard-2015-tcas",
     "checks": [
      {
       "status": "pass",
       "value": 141.1
      },
      {
       "status": "unknown",
       "value": null
      },
      {
       "status": "pass",
       "value": 3
      }
     ],
     "status": "unknown"
    },
    {
     "title": "Unrolled SC, budget 1, direct computation of g, 250 MHz",
     "kind": "submitted",
     "date": "2026-12-16",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Artix-7 XC7A100T (Nexys A7-100T board)",
      "node_nm": 28,
      "tool": "Vivado 2024.1"
     },
     "architecture": {
      "summary": "Fully unrolled SC generated in Chisel. Rate-0, rate-1, SPC and repetition pruning. Pipeline registers inserted automatically from a logic-depth budget.",
      "quantization": "sign-magnitude, 3-bit channel LLRs, 4-bit internal LLRs",
      "parameters": "budget 1, direct computation of g"
     },
     "metrics": {
      "clock_mhz": 250,
      "coded_throughput_gbps": 128.0,
      "info_throughput_gbps": 64.0,
      "latency_cycles": 263,
      "lut": 31016,
      "ff": 36885,
      "bram": 26,
      "power_w": 2.574
     },
     "verification": {
      "level": 4,
      "frames": 560234156,
      "mismatches": 0,
      "notes": "Board in the loop at full rate, 0 mismatch with the bit-accurate model. Core voltage during the test: 0.932 V (below the 0.95 V specification). Power is the Vivado estimate for the whole board design, not a measurement."
     },
     "fer": [
      [
       1.0,
       0.7355
      ],
      [
       1.5,
       0.4414
      ],
      [
       2.0,
       0.1852
      ],
      [
       2.5,
       0.05133
      ],
      [
       3.0,
       0.01014
      ],
      [
       3.5,
       0.001657
      ],
      [
       4.0,
       0.0002155
      ],
      [
       4.5,
       2.53e-05
      ]
     ],
     "id": "nexys-b1-direct-250",
     "checks": [
      {
       "status": "pass",
       "value": 128.0
      },
      {
       "status": "pass",
       "value": 0.00021549999999999993
      },
      {
       "status": "pass",
       "value": 4
      }
     ],
     "status": "pass"
    },
    {
     "title": "Unrolled SC, budget 2, direct computation of g, 200 MHz",
     "kind": "submitted",
     "date": "2026-12-16",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Artix-7 XC7A100T (Nexys A7-100T board)",
      "node_nm": 28,
      "tool": "Vivado 2024.1"
     },
     "architecture": {
      "summary": "Fully unrolled SC generated in Chisel. Rate-0, rate-1, SPC and repetition pruning. Pipeline registers inserted automatically from a logic-depth budget.",
      "quantization": "sign-magnitude, 3-bit channel LLRs, 4-bit internal LLRs",
      "parameters": "budget 2, direct computation of g"
     },
     "metrics": {
      "clock_mhz": 200,
      "coded_throughput_gbps": 102.4,
      "info_throughput_gbps": 51.2,
      "latency_cycles": 135,
      "lut": 30786,
      "ff": 28574,
      "bram": 0,
      "power_w": 1.484
     },
     "verification": {
      "level": 4,
      "frames": 60000000000,
      "mismatches": 0,
      "notes": "Board in the loop at full rate, 0 mismatch with the bit-accurate model. Core voltage during the test: 0.954 V. Power is the Vivado estimate for the whole board design, not a measurement."
     },
     "fer": [
      [
       1.0,
       0.7355
      ],
      [
       1.5,
       0.4414
      ],
      [
       2.0,
       0.1852
      ],
      [
       2.5,
       0.05133
      ],
      [
       3.0,
       0.01014
      ],
      [
       3.5,
       0.001657
      ],
      [
       4.0,
       0.0002155
      ],
      [
       4.5,
       2.53e-05
      ]
     ],
     "id": "nexys-b2-direct-200",
     "checks": [
      {
       "status": "pass",
       "value": 102.4
      },
      {
       "status": "pass",
       "value": 0.00021549999999999993
      },
      {
       "status": "pass",
       "value": 4
      }
     ],
     "status": "pass"
    },
    {
     "title": "Unrolled SC, budget 2, precomputed g, 200 MHz",
     "kind": "submitted",
     "date": "2026-12-16",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Artix-7 XC7A100T (Nexys A7-100T board)",
      "node_nm": 28,
      "tool": "Vivado 2024.1"
     },
     "architecture": {
      "summary": "Fully unrolled SC generated in Chisel. Rate-0, rate-1, SPC and repetition pruning. Pipeline registers inserted automatically from a logic-depth budget.",
      "quantization": "sign-magnitude, 3-bit channel LLRs, 4-bit internal LLRs",
      "parameters": "budget 2, precomputed g"
     },
     "metrics": {
      "clock_mhz": 200,
      "coded_throughput_gbps": 102.4,
      "info_throughput_gbps": 51.2,
      "latency_cycles": 116,
      "lut": 33627,
      "ff": 29091,
      "bram": 0,
      "power_w": 1.787
     },
     "verification": {
      "level": 4,
      "frames": 447795860,
      "mismatches": 0,
      "notes": "Board in the loop at full rate, 0 mismatch with the bit-accurate model. Core voltage during the test: 0.950 V. Power is the Vivado estimate for the whole board design, not a measurement."
     },
     "fer": [
      [
       1.0,
       0.7355
      ],
      [
       1.5,
       0.4414
      ],
      [
       2.0,
       0.1852
      ],
      [
       2.5,
       0.05133
      ],
      [
       3.0,
       0.01014
      ],
      [
       3.5,
       0.001657
      ],
      [
       4.0,
       0.0002155
      ],
      [
       4.5,
       2.53e-05
      ]
     ],
     "id": "nexys-b2-precomp-200",
     "checks": [
      {
       "status": "pass",
       "value": 102.4
      },
      {
       "status": "pass",
       "value": 0.00021549999999999993
      },
      {
       "status": "pass",
       "value": 4
      }
     ],
     "status": "pass"
    }
   ]
  },
  {
   "title": "CRC-aided SCL polar decoder, (2048,1723), CRC-32",
   "status": "open",
   "tags": [
    "polar",
    "SCL",
    "CRC",
    "FPGA",
    "ASIC",
    "CPU",
    "GPU"
   ],
   "summary": "List decoding of a long, high-rate polar code with a 32-bit CRC. Throughput is not the first objective here: the scenario asks for the error-rate gain of the list at the lowest hardware cost, with the list size left to the candidate.\n",
   "context": "The opposite corner of the design space from the unrolled scenarios: one datapath reused over many cycles, memory-dominated, where the trade-off is list size against area and clock frequency.\n",
   "code": {
    "family": "polar",
    "N": 2048,
    "K": 1723,
    "construction": "Gaussian approximation, designed at Eb/N0 = 4.5 dB, CRC-32 (GZIP), 1755 non-frozen positions"
   },
   "channel": "BPSK over AWGN, soft input (quantized LLRs, format free)",
   "interface": "free (serial or parallel LLR input)",
   "constraints": [
    {
     "metric": "info_throughput_gbps",
     "op": ">=",
     "value": 0.01,
     "label": "Information throughput",
     "unit": "Gb/s"
    },
    {
     "metric": "fer",
     "at_ebn0": 4.25,
     "op": "<=",
     "value": 0.001,
     "label": "FER at Eb/N0 = 4.25 dB"
    },
    {
     "metric": "verification",
     "op": ">=",
     "value": 2,
     "label": "Verification level"
    }
   ],
   "ranking": {
    "x": "lut",
    "y": "info_throughput_gbps"
   },
   "bench": {
    "aff3ct": "aff3ct -C POLAR -K 1723 -N 2048 --crc-type 32-GZIP --dec-type SCL -L 8 --enc-fb-gen-method GA --enc-fb-noise 0.4592 -m 3.5 -M 4.75 -s 0.25",
    "aff3ct_note": "--enc-fb-noise is the noise standard deviation of the design point (0.4592 is Eb/N0 = 4.5 dB at rate 1723/2048). Command to be cross-checked against the harness.",
    "harness": {
     "repo": "https://github.com/bonben/hw-aff3ct",
     "path": "Polar_SC/bench",
     "command": "polar_scl_folded_bench --N 2048 --K 1755 --L 8 --qp 8 --fmax 16 --crc 32-GZIP --design-ebn0 4.5 --scale 4",
     "note": "Floating-point SC and SCL, quantized SCL and the bit-accurate model of the folded circuit, side by side."
    }
   },
   "reference": {
    "label": "AFF3CT floating-point SCL, L = 8",
    "fer": [
     [
      3.5,
      0.05157
     ],
     [
      3.75,
      0.007374
     ],
     [
      4.0,
      0.0006534
     ],
     [
      4.25,
      5.409e-05
     ],
     [
      4.5,
      4.682e-06
     ]
    ]
   },
   "open_questions": [
    "One scenario per list size, or the list size left free as it is here?",
    "Is average latency enough, or must the worst case be reported?"
   ],
   "id": "polar-scl-2048-1723",
   "submissions": [
    {
     "title": "Folded SCL, L=32, 16 LLRs per path and per cycle",
     "kind": "submitted",
     "date": "2026-12-18",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Zynq UltraScale+ XCZU19EG",
      "node_nm": 16,
      "tool": "Vivado 2024.1, out of context"
     },
     "architecture": {
      "summary": "One datapath reused over the whole tree, microprogram derived from the frozen set, fast leaves.",
      "quantization": "4-bit channel LLRs, 6-bit internal LLRs, 8-bit path metrics",
      "parameters": "L=32, p=16, largest fast leaf f=16"
     },
     "metrics": {
      "clock_mhz": 74.1,
      "coded_throughput_gbps": 0.019,
      "info_throughput_gbps": 0.016,
      "latency_cycles": 7985,
      "lut": 219307,
      "ff": 27356,
      "bram": 133
     },
     "verification": {
      "level": 3,
      "frames": 300,
      "mismatches": 0,
      "notes": "RTL identical to the bit-accurate model in xsim. Place and route out of context with positive slack. Latency is the average number of cycles per frame, CRC check included. L=32 only routes with AltSpreadLogic_high and AlternateRoutability."
     },
     "id": "folded-l32-p16",
     "checks": [
      {
       "status": "pass",
       "value": 0.016
      },
      {
       "status": "unknown",
       "value": null
      },
      {
       "status": "pass",
       "value": 3
      }
     ],
     "status": "unknown"
    },
    {
     "title": "Folded SCL, L=32, 8 LLRs per path and per cycle",
     "kind": "submitted",
     "date": "2026-12-18",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Zynq UltraScale+ XCZU19EG",
      "node_nm": 16,
      "tool": "Vivado 2024.1, out of context"
     },
     "architecture": {
      "summary": "One datapath reused over the whole tree, microprogram derived from the frozen set, fast leaves.",
      "quantization": "4-bit channel LLRs, 6-bit internal LLRs, 8-bit path metrics",
      "parameters": "L=32, p=8, largest fast leaf f=8"
     },
     "metrics": {
      "clock_mhz": 90.9,
      "coded_throughput_gbps": 0.0136,
      "info_throughput_gbps": 0.0115,
      "latency_cycles": 13658,
      "lut": 133531,
      "ff": 25229,
      "bram": 128
     },
     "verification": {
      "level": 3,
      "frames": 200,
      "mismatches": 0,
      "notes": "RTL identical to the bit-accurate model in xsim. Place and route out of context with positive slack. Latency is the average number of cycles per frame, CRC check included. L=32 only routes with AltSpreadLogic_high and AlternateRoutability."
     },
     "id": "folded-l32-p8",
     "checks": [
      {
       "status": "pass",
       "value": 0.0115
      },
      {
       "status": "unknown",
       "value": null
      },
      {
       "status": "pass",
       "value": 3
      }
     ],
     "status": "unknown"
    },
    {
     "title": "Folded SCL, L=8, 16 LLRs per path and per cycle",
     "kind": "submitted",
     "date": "2026-12-18",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Zynq UltraScale+ XCZU19EG",
      "node_nm": 16,
      "tool": "Vivado 2024.1, out of context"
     },
     "architecture": {
      "summary": "One datapath reused over the whole tree, microprogram derived from the frozen set, fast leaves.",
      "quantization": "4-bit channel LLRs, 6-bit internal LLRs, 8-bit path metrics",
      "parameters": "L=8, p=16, largest fast leaf f=16"
     },
     "metrics": {
      "clock_mhz": 192.3,
      "coded_throughput_gbps": 0.0974,
      "info_throughput_gbps": 0.082,
      "latency_cycles": 4042,
      "lut": 34934,
      "ff": 17239,
      "bram": 38
     },
     "verification": {
      "level": 3,
      "frames": 300,
      "mismatches": 0,
      "notes": "RTL identical to the bit-accurate model in xsim. Place and route out of context with positive slack. Latency is the average number of cycles per frame, CRC check included."
     },
     "fer": [
      [
       3.5,
       0.1041
      ],
      [
       3.75,
       0.01891
      ],
      [
       4.0,
       0.002253
      ],
      [
       4.25,
       0.0001865
      ],
      [
       4.5,
       1.463e-05
      ],
      [
       4.75,
       2e-06
      ]
     ],
     "id": "folded-l8-p16",
     "checks": [
      {
       "status": "pass",
       "value": 0.082
      },
      {
       "status": "pass",
       "value": 0.00018650000000000006
      },
      {
       "status": "pass",
       "value": 3
      }
     ],
     "status": "pass"
    },
    {
     "title": "Folded SCL, L=8, 8 LLRs per path and per cycle",
     "kind": "submitted",
     "date": "2026-12-18",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Zynq UltraScale+ XCZU19EG",
      "node_nm": 16,
      "tool": "Vivado 2024.1, out of context"
     },
     "architecture": {
      "summary": "One datapath reused over the whole tree, microprogram derived from the frozen set, fast leaves.",
      "quantization": "4-bit channel LLRs, 6-bit internal LLRs, 8-bit path metrics",
      "parameters": "L=8, p=8, largest fast leaf f=8"
     },
     "metrics": {
      "clock_mhz": 200.0,
      "coded_throughput_gbps": 0.0567,
      "info_throughput_gbps": 0.047700000000000006,
      "latency_cycles": 7230,
      "lut": 19697,
      "ff": 16701,
      "bram": 65.5
     },
     "verification": {
      "level": 3,
      "frames": 300,
      "mismatches": 0,
      "notes": "RTL identical to the bit-accurate model in xsim. Place and route out of context with positive slack. Latency is the average number of cycles per frame, CRC check included."
     },
     "fer": [
      [
       3.75,
       0.01894
      ],
      [
       4.0,
       0.002167
      ],
      [
       4.25,
       0.0001679
      ]
     ],
     "id": "folded-l8-p8",
     "checks": [
      {
       "status": "pass",
       "value": 0.047700000000000006
      },
      {
       "status": "pass",
       "value": 0.00016790000000000007
      },
      {
       "status": "pass",
       "value": 3
      }
     ],
     "status": "pass"
    }
   ]
  },
  {
   "title": "Short block, rate 0.8, 100 Gb/s class (400,320)",
   "status": "open",
   "tags": [
    "any code",
    "short block",
    "very high throughput",
    "optical",
    "FPGA",
    "ASIC",
    "CPU",
    "GPU"
   ],
   "summary": "A scenario defined by the link, not by the code: 320 information bits in 400 transmitted bits, more than 100 Gb/s of information throughput, and a target frame error rate. Any code family is allowed. A candidate is an encoder and decoder pair.\n",
   "context": "Very high throughput links with short frames (optical interconnects, sub-THz backhaul). The point of the scenario is to compare families (polar, LDPC, turbo, product codes) under the same contract.\n",
   "code": {
    "family": "free",
    "N": 400,
    "K": 320,
    "construction": "free (the candidate brings its encoder; it must be available as an AFF3CT module or model)"
   },
   "channel": "BPSK over AWGN, soft input",
   "interface": "400 channel LLRs per frame, 320 information bits out",
   "constraints": [
    {
     "metric": "info_throughput_gbps",
     "op": ">=",
     "value": 100,
     "label": "Information throughput",
     "unit": "Gb/s"
    },
    {
     "metric": "fer",
     "at_ebn0": 6.0,
     "op": "<=",
     "value": 0.0001,
     "label": "FER at Eb/N0 = 6.0 dB"
    },
    {
     "metric": "verification",
     "op": ">=",
     "value": 2,
     "label": "Verification level"
    }
   ],
   "ranking": {
    "x": "lut",
    "y": "info_throughput_gbps"
   },
   "bench": {
    "aff3ct_note": "No single AFF3CT command line: the code is free. The harness below runs the AFF3CT chain around the candidate's bit-accurate model; each candidate documents its own command.",
    "harness": {
     "repo": "https://github.com/bonben/hw-aff3ct",
     "path": "Polar_SC/bench",
     "command": "polar_sc_bench --N 512 --M 400 --K 320 --qc 4 --qi 6 --scale 4 --design-ebn0 5 --ebn0 3:0.5:7",
     "note": "Example for a polar candidate: mother code of length 512 shortened to 400 (the last 112 positions are not transmitted and enter the decoder as saturated LLRs)."
    }
   },
   "reference": {
    "label": "Floating-point SC, shortened polar (400,320)",
    "fer": [
     [
      3.0,
      0.3697
     ],
     [
      3.5,
      0.1382
     ],
     [
      4.0,
      0.03033
     ],
     [
      4.5,
      0.005342
     ],
     [
      5.0,
      0.0004717
     ],
     [
      5.5,
      6.974e-05
     ],
     [
      6.0,
      6.222e-06
     ],
     [
      6.5,
      8.013e-07
     ],
     [
      7.0,
      1.2e-07
     ]
    ]
   },
   "open_questions": [
    {
     "Which reference curve for a code-agnostic scenario": "a finite-length bound (normal approximation) rather than one decoder?"
    },
    "Are the interfaces (serial links bringing 400 LLRs per cycle) inside or outside the perimeter?",
    "Fixed latency budget, or latency reported only?"
   ],
   "id": "short-400-320-100g",
   "submissions": [
    {
     "title": "Shortened polar (400,320), unrolled SC, budget 1",
     "kind": "submitted",
     "date": "2026-12-18",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Virtex UltraScale+ XCVU13P",
      "node_nm": 16,
      "tool": "Vivado 2024.1, out of context"
     },
     "code": "Polar, mother code 512 shortened by 112, Gaussian approximation at Eb/N0 = 5 dB, no CRC",
     "architecture": {
      "summary": "Fully unrolled SC, one codeword per clock cycle. Shortened positions enter as saturated LLRs.",
      "quantization": "sign-magnitude, 4-bit channel LLRs, 6-bit internal LLRs",
      "parameters": "budget 1"
     },
     "metrics": {
      "clock_mhz": 500,
      "coded_throughput_gbps": 200.0,
      "info_throughput_gbps": 160.0,
      "latency_cycles": 203,
      "lut": 22388,
      "ff": 33459,
      "bram": 138
     },
     "verification": {
      "level": 3,
      "frames": 2000,
      "mismatches": 0,
      "notes": "RTL identical to the bit-accurate model on 2000 frames (xsim). Place and route out of context, 2.0 ns requested and met, estimated fmax 562 MHz; throughput reported at 500 MHz. Decoder alone: the interfaces bringing 400 LLRs per cycle are not counted."
     },
     "fer": [
      [
       3.0,
       0.437
      ],
      [
       3.5,
       0.1727
      ],
      [
       4.0,
       0.03877
      ],
      [
       4.5,
       0.008347
      ],
      [
       5.0,
       0.0008577
      ],
      [
       5.5,
       0.0001368
      ],
      [
       6.0,
       1.414e-05
      ],
      [
       6.5,
       1.603e-06
      ],
      [
       7.0,
       2.7e-07
      ]
     ],
     "id": "polar-sc-vu13p-b1",
     "checks": [
      {
       "status": "pass",
       "value": 160.0
      },
      {
       "status": "pass",
       "value": 1.4139999999999992e-05
      },
      {
       "status": "pass",
       "value": 3
      }
     ],
     "status": "pass"
    },
    {
     "title": "Shortened polar (400,320), unrolled SC, budget 2",
     "kind": "submitted",
     "date": "2026-12-18",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Virtex UltraScale+ XCVU13P",
      "node_nm": 16,
      "tool": "Vivado 2024.1, out of context"
     },
     "code": "Polar, mother code 512 shortened by 112, Gaussian approximation at Eb/N0 = 5 dB, no CRC",
     "architecture": {
      "summary": "Fully unrolled SC, one codeword per clock cycle. Shortened positions enter as saturated LLRs.",
      "quantization": "sign-magnitude, 4-bit channel LLRs, 6-bit internal LLRs",
      "parameters": "budget 2"
     },
     "metrics": {
      "clock_mhz": 500,
      "coded_throughput_gbps": 200.0,
      "info_throughput_gbps": 160.0,
      "latency_cycles": 181,
      "lut": 21883,
      "ff": 32594,
      "bram": 138
     },
     "verification": {
      "level": 3,
      "frames": 2000,
      "mismatches": 0,
      "notes": "RTL identical to the bit-accurate model on 2000 frames (xsim). Place and route out of context, 2.0 ns requested and met, estimated fmax 521 MHz; throughput reported at 500 MHz. Decoder alone: the interfaces bringing 400 LLRs per cycle are not counted."
     },
     "fer": [
      [
       3.0,
       0.437
      ],
      [
       3.5,
       0.1727
      ],
      [
       4.0,
       0.03877
      ],
      [
       4.5,
       0.008347
      ],
      [
       5.0,
       0.0008577
      ],
      [
       5.5,
       0.0001368
      ],
      [
       6.0,
       1.414e-05
      ],
      [
       6.5,
       1.603e-06
      ],
      [
       7.0,
       2.7e-07
      ]
     ],
     "id": "polar-sc-vu13p-b2",
     "checks": [
      {
       "status": "pass",
       "value": 160.0
      },
      {
       "status": "pass",
       "value": 1.4139999999999992e-05
      },
      {
       "status": "pass",
       "value": 3
      }
     ],
     "status": "pass"
    },
    {
     "title": "Shortened polar (400,320), unrolled SCL L=2, CRC-4",
     "kind": "submitted",
     "date": "2026-12-18",
     "authors": [
      "M. Léonardon"
     ],
     "source": {
      "repo": "https://github.com/bonben/hw-aff3ct",
      "commit": "a06c3fc",
      "path": "Polar_SC"
     },
     "target": {
      "class": "FPGA",
      "device": "AMD Virtex UltraScale+ XCVU13P",
      "node_nm": 16,
      "tool": "Vivado 2024.1, out of context"
     },
     "code": "Polar, mother code 512 shortened by 112, 4-bit CRC (324 non-frozen positions), Gaussian approximation at Eb/N0 = 5 dB",
     "architecture": {
      "summary": "Fully unrolled SC list decoder, list size 2, CRC selection at the output.",
      "quantization": "sign-magnitude, 4-bit channel LLRs, 6-bit internal LLRs, 8-bit path metrics"
     },
     "metrics": {
      "clock_mhz": 333.3,
      "coded_throughput_gbps": 133.3,
      "info_throughput_gbps": 106.7,
      "lut": 50050,
      "ff": 69222,
      "bram": 212
     },
     "verification": {
      "level": 3,
      "mismatches": 0,
      "notes": "Place and route out of context, 3.0 ns requested and met (estimated fmax 350 MHz). RTL against model: frame count not recorded in this entry, to be completed."
     },
     "fer": [
      [
       4.0,
       0.01348
      ],
      [
       4.5,
       0.001357
      ],
      [
       5.0,
       0.0001036
      ],
      [
       5.5,
       9.032e-06
      ],
      [
       6.0,
       2.667e-07
      ]
     ],
     "id": "polar-scl2-crc4-vu13p",
     "checks": [
      {
       "status": "pass",
       "value": 106.7
      },
      {
       "status": "pass",
       "value": 2.6669999999999987e-07
      },
      {
       "status": "pass",
       "value": 3
      }
     ],
     "status": "pass"
    }
   ]
  }
 ]
};
