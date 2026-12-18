# AFF3CT Bench (prototype)

Open scenarios for FEC decoder implementations, checked against [AFF3CT](https://github.com/aff3ct/aff3ct).

This repository is a prototype made to support a discussion. Scenarios, thresholds and verification levels are
proposals. Nothing here is decided.

## Motivation

**Problem.** Implementations of FEC decoders, on FPGA, ASIC, CPU or GPU, are published one paper at a time. Each paper
picks its own code length, rate, quantization, iteration count, target and definition of throughput. The comparison
table at the end mixes coded and information throughput, post-layout estimates and measured silicon, average and
worst-case figures. Two results are rarely comparable, and a reader cannot tell which one answers a given need.

The numbers are also hard to check. The source code, the RTL or the generator behind a result is seldom released, and
the error-rate curve shown is not always the curve of the implementation that was measured.

Finally, the literature is organised by code and by architecture, while a system designer starts from a link: a block
size, a rate, a throughput, a target error rate. The question "what is the best decoder for this link?" has no place
where it can be asked.

**Why now.** AFF3CT gives an exact and cheap oracle. A software decoder, or the bit-accurate model of a circuit,
written as an AFF3CT module, runs in the same simulation chain as the reference decoders. A software implementation is
measured where it runs; a circuit is compared with its model word for word, in RTL simulation or with the hardware in
the loop. AFF3CT already publishes reference error-rate curves; this project extends the idea to implementations on
any target: throughput, latency, resources and energy.

At the same time the cost of producing a design is falling: code and hardware generators, high-level synthesis and
coding agents make it possible to explore many architectures quickly. When a design becomes cheap to produce, what
becomes scarce is the contract it must meet and the proof that it meets it. That is what a shared bench provides.

**Proposal.** Write the contract first. A scenario fixes the code or the link, the channel, the interface and the
constraints, before any design, and comes with the AFF3CT bench that checks them.

Use the same bench for everyone. The error rate of a candidate is the curve of its decoder, or of the bit-accurate
model of its circuit, in the bench of the scenario, not a curve drawn in other conditions.

Grade the evidence. A number backed by a tool report or by a measurement on the real target does not weigh the same as
a number that is only reported, and the page says which is which.

Compute the status. Whether a candidate meets the constraints is derived from its files, never declared.

Keep everything open to discussion. Scenarios, thresholds and entries are files in a repository: anyone can propose a
scenario, submit a candidate, or dispute an entry.

**Scope.** This is not a ranking of people or of papers, and it does not replace publication. Published results are
entered as landmarks, marked as such, with the differences from the scenario stated. The aim is that a new result,
from a research group, a company or a student project, can be placed next to the others under the same contract, and
reproduced.

## Idea

- A **scenario** is a contract written before any design: a code (or only a block size and a rate), a channel, an
  interface, and constraints on throughput, error rate and verification. Examples: very high throughput optical link
  with a given block size, 5G LDPC decoder, fully pipelined SC polar decoder.
- Each scenario comes with its **AFF3CT bench**: the command line of the reference curve, and a harness that runs the
  AFF3CT chain around the candidate (the decoder itself for software, the bit-accurate model for a circuit, and the
  circuit itself when hardware is in the loop).
- A **candidate** is an implementation on any target (FPGA, ASIC, CPU, GPU): throughput, latency, resources or area,
  power, and the reports behind the numbers. Published results can be entered as landmarks and are marked as such.

## Look at it

https://aff3ct.github.io/aff3ct-bench/

Or open `site/index.html` in a browser (no server needed). The page is static and reads `site/data.js`, generated from
the YAML files.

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
| L1 Model | the decoder, or a bit-accurate software model of the circuit, runs in the scenario bench |
| L2 Bit-exact | the implementation gives the same decoded words as the model (RTL simulation for a circuit) |
| L3 Implemented | built for the target: place and route reports, or build recipe and compiler flags |
| L4 Measured | measured on the real target: hardware in the loop, or throughput on the named machine |

## Seed data

The first candidates come from the polar decoders of [bonben/hw-aff3ct](https://github.com/bonben/hw-aff3ct) and from
published papers (numbers copied from the papers, not re-run).