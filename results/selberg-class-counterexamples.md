# The Riemann hypothesis, the orthogonality conjectures and the degree conjecture fail in the Selberg class

Qiyuan Gu

- Hexagon: [2612.02573](https://hexagonmath.org/2612.02573)
- Zenodo (concept DOI): [10.5281/zenodo.25259392](https://doi.org/10.5281/zenodo.25259392)
- GitHub: https://github.com/FireflySentinel/selberg-class-counterexamples
- PDF: https://github.com/FireflySentinel/selberg-class-counterexamples/blob/main/paper/selberg.pdf
- Lean: https://github.com/FireflySentinel/selberg-class-counterexamples/tree/main/lean
- First public: GitHub 2026-12-15 17:15 · Zenodo 2026-12-15 17:14 · Hexagon 2026-12-15 18:30 (US Central Time)

## Abstract

The Riemann hypothesis for the Selberg class asserts that the zeros of every function in the class in the strip $0<\operatorname{Re}s<1$ lie on the line $\operatorname{Re}s=1/2$. Selberg conjectured in 1989 that for primitive functions $F,G$ in his class the sum of $a_F(p)\overline{a_G(p)}/p$ over primes $p\le x$ is $\log\log x+O(1)$ if $F=G$ and is bounded otherwise. We disprove these three assertions in every degree $d\ge7$, with Euler factors that are reciprocals of polynomials of degree $d$ with distinct roots on the unit circle. Our functions have infinitely many zeros with real part greater than $1-2/d$ and violate the Lindelöf hypothesis and the analogue of the density hypothesis, and we determine the matrices of leading coefficients of the prime sums that occur; their diagonal entries need not be integers, contrary to Selberg's Conjecture A. In particular the Selberg class contains primitive functions of every degree $d\ge7$ that do not come from automorphic representations, contrary to the expectation that it consists of automorphic $L$-functions. For $d\ge23$ we construct everywhere tempered representations of $\mathrm{GL}_d(\mathbb A_{\mathbb Q})$ that are not nearly equivalent to any automorphic representation, although every primitive Dirichlet twist of their $L$-function is primitive in the Selberg class and satisfies the standard functional equation. This disproves a conjecture of Piatetski-Shapiro on converse theorems with twists by characters. The Riemann hypothesis and both orthogonality conjectures fail for each of these twists. In degrees $5$ and $9$ we construct functions that satisfy the Riemann hypothesis, with all zeros simple, but do not come from automorphic representations; in degree $9$ the same holds for all primitive Dirichlet twists, which disproves the conjecture of Piatetski-Shapiro also in degree $9$, with the Riemann hypothesis for every twist. A second construction gives primitive functions of every real degree $d>3$ with prescribed zeros and bounded diagonal sums, contrary to the degree conjecture, primitive functions without zeros on the critical line, and a function of degree $43$ with two different factorizations into primitive functions. Coupling two such functions, we obtain functions with real zeros arbitrarily close to $1$ in terms of the conductor, and functions vanishing at $s=1$, for which the prime number theorem fails.

## Main theorems

Notation: $\mathcal S$ is the Selberg class. For $F,G\in\mathcal S$ with Dirichlet coefficients $a_F(n),a_G(n)$,
$$\langle F,G\rangle_x=\sum_{p\le x}\frac{a_F(p)\overline{a_G(p)}}{p}.$$
Selberg's Conjecture A: for every $F\in\mathcal S$ with $F\ne1$ there is a positive integer $n_F$ with $\langle F,F\rangle_x=n_F\log\log x+O(1)$. Conjecture B: (i) $\langle F,F\rangle_x=\log\log x+O(1)$ for primitive $F$; (ii) $\langle F,G\rangle_x=O(1)$ for distinct primitive $F,G$. Write $p_j$ for the $j$th prime and consider Euler products
$$F(s)=\prod_p\prod_{j=1}^{d}(1-\alpha_{p,j}p^{-s})^{-1},\qquad|\alpha_{p,j}|=1,\qquad\alpha_{p,j}\ne\alpha_{p,j'}\ (j\ne j').\tag{E}$$

**Theorem 1 (orthogonality).** Let $d\ge7$ and $k\ge1$ be integers. There is a family $(G_\xi)_{|\xi|=1}$ of pairwise distinct primitive entire functions of degree $d$ in $\mathcal S$, with the same functional equation and Euler products (E), such that
$$|a_{G_\xi}(n)|\in\{0,1\}\ (n\ge1),\qquad|a_{G_\xi}(p_j)|=\mathbf 1_{k\mid j},\qquad\langle G_\xi,G_{\xi'}\rangle_x=\frac{\xi\bar\xi'}{k}\log\log x+O_{d,k}(1).$$

**Theorem 2 (Riemann hypothesis).** Let $\tau=1/(100d(d-1))$. Every function $G_\xi$ of Theorem 1 and every twist $F_{\pm,\chi}$ of Theorem 4 has, for every $b<1-1/d-\tau$, infinitely many zeros with $b<\operatorname{Re}s<1$.

**Theorem 3 (non-automorphy).** For every integer $d\ge7$ there is a primitive entire function $G\in\mathcal S$ of degree $d$ with Euler product (E) such that no automorphic representation of $\mathrm{GL}_n(\mathbb A_{\mathbb Q})$, $n\ge1$, has the local parameters of $G$ as its Satake parameters at almost all primes.

**Theorem 4 (twists).** For every integer $d\ge23$ there are two self-dual irreducible admissible representations $\Pi_+,\Pi_-$ of $\mathrm{GL}_d(\mathbb A_{\mathbb Q})$ with trivial central character. Both are everywhere tempered and locally generic, regular algebraic at infinity and unramified at every finite prime, with distinct Satake parameters. Neither is nearly equivalent to an automorphic representation. Write $F_\pm$ for their finite standard $L$-functions. For every primitive Dirichlet character $\chi$, the twists $F_{\pm,\chi}$ are distinct primitive entire functions in $\mathcal S$. Their completions and those of their duals are entire of finite order, bounded in vertical strips, and satisfy the standard functional equations. Moreover
$$\big(\langle F_{i,\chi},F_{j,\chi}\rangle_x\big)_{i,j\in\{+,-\}}=\frac{\log\log x}{4}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}+O_\chi(1).$$
In particular $\Pi_\pm$ satisfy the hypotheses of the conjecture of Piatetski-Shapiro on converse theorems with twists by characters but are not quasi-automorphic.

**Theorem 5 (degree conjecture).** Let $d>3$ be real. Let $z_1,\ldots,z_k$ be points of the strip $0<\operatorname{Re}s<1$, forming a set invariant under $s\mapsto\bar s$ and $s\mapsto1-s$, and let $m_1,\ldots,m_k\ge0$ be integers that are equal at points of the same orbit, with $m_j$ even if $z_j=1/2$. There is a primitive entire function $F\in\mathcal S$ of degree $d$, with real completely multiplicative coefficients, which vanishes to order exactly $m_j$ at $z_j$ for every $j$.

**Theorem 6 (unique factorization).** Let $L_3$ and $L_4$ be the $L$-functions of the primitive odd quadratic characters of conductors $3$ and $4$. There are entire functions $U_3,U_4\in\mathcal S$ of degree $42$ with $U_3L_4=U_4L_3$, such that $L_3\nmid U_3$ and $L_4\nmid U_4$ in $\mathcal S$. Hence this function of degree $43$ has two factorizations into primitive functions, only one of which contains $L_3$, and neither $L_3$ nor $L_4$ is a prime element of $\mathcal S$.

## Lean formalization

https://github.com/FireflySentinel/selberg-class-counterexamples/tree/main/lean

The Lean formalization proves: Selberg's Conjecture A and both parts of Conjecture B are false, with entire functions of degree $101$ in $\mathcal S$ whose prime sums are $\varepsilon\delta\,W(x)+O(1)$, $\varepsilon,\delta=\pm1$, $W(x)=(\log2)^{39}\log x+\tfrac{39}{2}(\log2)^{40}\log\log x$ (the construction of version 2 of the paper); every function in $\mathcal S$ is a finite product of primitive functions; a family $(G_t)_{t\in\mathbb R}$ of degree $101$ with $\langle G_t,G_v\rangle_x=tv\log\log x+O(1)$; an entire function of degree $25$ in $\mathcal S$ with abscissa of absolute convergence at most $3/5$ and bounded diagonal sum. Statements: [`lean/SelbergChallenge.lean`](https://github.com/FireflySentinel/selberg-class-counterexamples/blob/main/lean/SelbergChallenge.lean).
