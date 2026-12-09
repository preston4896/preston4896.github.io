---
title: Automata On Chain PCCS
summary: "On-chain contracts that give every verifier open access to Intel DCAP collaterals."
order: 2
url: https://github.com/automata-network/automata-on-chain-pccs
---

Intel Provisioning Certificate Caching Service (PCCS) is infrastructure that stores certificates and other supplementary data that are required for DCAP quote verification. These data are collectively known as **collaterals**.

Automata On-chain PCCS provides open access to DCAP collaterals for all, without requiring verifiers to set up and run their own PCCS infrastructure.

An on-chain PCCS is essentially made up of a set of contracts, each responsible for its own collateral, and performs all the essential checks, ensuring all data are signed and can be traced back to the correct root of trust.