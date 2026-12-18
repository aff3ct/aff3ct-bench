# AFF3CT Bench (prototype)

Open scenarios for hardware FEC decoders, checked against [AFF3CT](https://github.com/aff3ct/aff3ct).

This repository is a prototype made to support a discussion. Scenarios, thresholds and verification levels are
proposals. Nothing here is decided.

## Idea

- A **scenario** is a contract written before any design: a code (or only a block size and a rate), a channel, an
  interface, and constraints on throughput, error rate and verification. Examples: very high throughput optical link
  with a given block size, hardware 5G LDPC decoder, fully pipelined SC polar decoder.
- Each scenario comes with its **AFF3CT bench**: the command line of the reference curve, and a harness that runs the
  AFF3CT chain around the candidate (its bit-accurate model, and the circuit itself when hardware is in the loop).
- A **candidate** is an architecture and its implementation: throughput, latency, resources or area, power, and the
  reports behind the numbers. Published results can be entered as landmarks and are marked as such.

## Look at it

https://aff3ct.github.io/aff3ct-bench/

Or open `site/index.html` in a browser (no server needed). The page is static and reads `site/data.js`, generated
from the YAML files.

## Layout

| Path | Content |
|---|---|
| `scenarios/<id>/scenario.yml` | contract, constraints, bench, reference curve, open questions |
| `scenarios/<id>/submissions/<name>.yml` | one candidate |
| `tools/build.py` | validates the files, checks each candidate against the constraints, writes `site/data.js` |
| `site/` | the page |
| `docs/candidate-template.yml` | template of a candidate |

## Add a candidate

Copy `docs/candidate-template.yml` to `scenarios/<id>/submissions/<name>.yml`, fill it in, then:

```bash
python3 tools/build.py
```

and open a pull request. The status of a candidate (meets the constraints, outside, incomplete) is computed from the
file, never declared.

## Verification levels

| Level | Meaning |
|---|---|
| L0 Reported | numbers reported, nothing to check them against |
| L1 Model | a bit-accurate software model of the circuit runs in the scenario bench |
| L2 RTL | the RTL gives the same decoded words as the model in simulation |
| L3 Implemented | placed and routed, tool reports attached |
| L4 Measured | hardware in the loop, every decoded word compared with the model |

## Seed data

The first candidates come from the polar decoders of [bonben/hw-aff3ct](https://github.com/bonben/hw-aff3ct)
and from published papers (numbers copied from the papers, not re-run).
