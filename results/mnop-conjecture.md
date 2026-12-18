# The GW/DT correspondence for primary insertions on smooth projective threefolds

Qiyuan Gu

- Hexagon: [2612.02543](https://hexagonmath.org/2612.02543)
- Zenodo (concept DOI): [10.5281/zenodo.25256105](https://doi.org/10.5281/zenodo.25256105)
- GitHub: https://github.com/FireflySentinel/mnop-conjecture
- PDF: https://github.com/FireflySentinel/mnop-conjecture/blob/main/paper/mnop.pdf
- First public: GitHub 2026-12-15 15:35 · Zenodo 2026-12-15 15:35 · Hexagon 2026-12-15 17:15 (US Central Time)

## Abstract

We prove the primary Gromov–Witten/Donaldson–Thomas correspondence of Maulik, Nekrasov, Okounkov and Pandharipande for every smooth projective complex threefold. For any primary insertions and any nonzero integral curve class, the reduced ideal sheaf series is rational in $q$ and determines the Gromov–Witten series under $-q=e^{\mathrm i u}$. Our proof moves the class of the primary insertions in Pardon's Grothendieck group to the locus of cycles on which each irreducible component has nonnegative first Chern number. We also construct reduced Donaldson–Thomas invariants for compactly supported classes on spaces of cycles in open threefolds. The cancellation of points away from the curve takes place before virtual integration. These two results reduce the correspondence to the equivariant theory of local curves.

## Main theorems

Notation: $X$ is a smooth projective complex threefold, $0\ne\beta\in H_2(X,\mathbb Z)$, $d=\int_\beta c_1(TX)$, and $\boldsymbol\gamma=(\gamma_1,\ldots,\gamma_s)$ with $\gamma_j\in H^*(X,\mathbb Q)$. The Gromov–Witten series is
$$Z'_{\mathrm{GW}}(X;u\mid\boldsymbol\gamma)_\beta=\sum_\chi u^{-2\chi}\int_{[\overline{\mathcal M}'_{\chi,s}(X,\beta)]^{\mathrm{vir}}}\prod_{j=1}^s\mathrm{ev}_j^*\gamma_j,$$
where the domain $D$ may be disconnected, $\chi=\chi(\mathcal O_D)$, and the map is nonconstant on every connected component. On the Hilbert scheme $I_n(X,\beta)$ of subschemes $C\subset X$ of dimension at most one with $[C]_1=\beta$ and $\chi(\mathcal O_C)=n$, with universal ideal $\mathcal I$ and projections $p\colon I_n(X,\beta)\times X\to I_n(X,\beta)$, $e\colon I_n(X,\beta)\times X\to X$, put $\widetilde\tau_0(\gamma)=p_*(-\mathrm{ch}_2(\mathcal I)\smile e^*\gamma)$ and
$$Z_{\mathrm{DT}}(X;q\mid\boldsymbol\gamma)_\beta=\sum_nq^n\int_{[I_n(X,\beta)]^{\mathrm{vir}}}\prod_{j=1}^s\widetilde\tau_0(\gamma_j),\qquad Z'_{\mathrm{DT}}(X;q\mid\boldsymbol\gamma)_\beta=\frac{Z_{\mathrm{DT}}(X;q\mid\boldsymbol\gamma)_\beta}{Z_{\mathrm{DT}}(X;q)_0}.$$

**Theorem 1.** For any $\gamma_1,\ldots,\gamma_s\in H^*(X,\mathbb Q)$, including the empty tuple, $Z'_{\mathrm{DT}}(X;q\mid\boldsymbol\gamma)_\beta$ is the Laurent expansion at $q=0$ of a rational function $F_\beta(q)\in\mathbb Q(q)$. In $\mathbb C((u))$ we have
$$(-\mathrm iu)^dZ'_{\mathrm{GW}}(X;u\mid\boldsymbol\gamma)_\beta=e^{-\mathrm idu/2}F_\beta(-e^{\mathrm iu}).$$
This is Conjecture 3 and the primary case of Conjecture 2 of Maulik, Nekrasov, Okounkov and Pandharipande, *Gromov–Witten theory and Donaldson–Thomas theory, II*.

**Corollary 2.** $F_\beta(q^{-1})=q^{-d}F_\beta(q)$. For a Calabi–Yau threefold and empty insertions the functions $F_\beta$ are invariant under $q\mapsto q^{-1}$, and
$$\exp\Big(\sum_{\beta\ne0}\sum_{g\ge0}N_{g,\beta}\,u^{2g-2}v^\beta\Big)=1+\sum_{\beta\ne0}F_\beta(-e^{\mathrm iu})\,v^\beta,$$
where $N_{g,\beta}$ counts connected stable maps of genus $g$ by virtual integration.
