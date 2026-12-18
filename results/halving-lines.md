# Almost-linear upper bounds for halving lines and planar k-sets

Qiyuan Gu

- Hexagon: [2612.02442](https://hexagonmath.org/2612.02442)
- Zenodo (concept DOI): [10.5281/zenodo.25221085](https://doi.org/10.5281/zenodo.25221085)
- GitHub: https://github.com/FireflySentinel/halving-lines
- PDF: https://github.com/FireflySentinel/halving-lines/blob/main/paper/halving_lines.pdf
- Lean: https://github.com/FireflySentinel/halving-lines/tree/main/lean
- First public: GitHub 2026-12-14 21:30 · Zenodo 2026-12-14 21:58 · Hexagon 2026-12-15 13:45 (US Central Time)

## Abstract

For even $n$, we prove that $n$ points in general position in the plane determine at most $n^{1+o(1)}$ halving lines. This settles a 1973 conjecture of Erdős, Lovász, Simmons and Straus. More generally, for every $\varepsilon>0$, any $n$ points in general position in the plane determine $O_\varepsilon(nk^\varepsilon)$ $k$-sets uniformly for $1\le k\le n/2$, as conjectured by Mulmuley in the planar case. The proof rests on an estimate for a line that rotates while keeping $k$ points below it: among any $m$ intervals of slopes with pairwise disjoint interiors there is one during which at most $nm^{-1+o(1)}$ points change sides, uniformly in the point set and in $k$.

## Main theorems

**Theorem 1.** For even $n$, the maximum number $h(n)$ of halving lines of $n$ points in general position in the plane satisfies
$$h(n)=n^{1+o(1)}.$$

**Theorem 2.** For every $\varepsilon>0$, any set of $n$ points in general position in the plane determines $O_\varepsilon(nk^\varepsilon)$ $k$-sets, uniformly for $1\le k\le n/2$.

**Theorem 3.** Let $X$ be a set of $N$ points with distinct abscissae such that the lines through two points of $X$ have distinct slopes, and let $1\le k<N$. For $s$ distinct from these slopes let $M(s)$ be the set of the $k$ points of $X$ with the largest values of $sx-y$. A point of $X$ is active on an interval $I$ of slopes if its membership in $M(s)$ is not constant for the slopes $s\in I$ at which $M(s)$ is defined, and $b(I)$ is the proportion of active points in $X$. For every $\varepsilon>0$ there is a constant $C_\varepsilon$ such that, for all such $X$ and $k$, among any $m$ intervals of slopes with pairwise disjoint interiors there is one, $I$, with $b(I)\le C_\varepsilon m^{-1+\varepsilon}$.

## Lean formalization

https://github.com/FireflySentinel/halving-lines/tree/main/lean

The Lean formalization proves: Theorem 1, as $h(n)\ge n/2$ for even $n$, $h(n)\le n^{1+\delta}$ for $n\ge N_0(\delta)$, and $\log h(2k)/\log(2k)\to1$; Theorem 3, as $\sup_{m\ge2}\big(-\log A(m)/\log m\big)=1$, where $A(m)$ is the supremum of the $a\ge0$ for which some $X$, $k$ and $m$ intervals of slopes with disjoint interiors have $b(I)\ge a$ on every interval; for every $\varepsilon>0$, at most $C_\varepsilon n^{1+\varepsilon}$ $k$-sets and $k$-edges for every $k$; the openai/math statements `halvingCount` and `switchCount`. Statements: [`lean/Challenge.lean`](https://github.com/FireflySentinel/halving-lines/blob/main/lean/Challenge.lean).
