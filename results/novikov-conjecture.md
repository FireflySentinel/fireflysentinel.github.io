# The Novikov conjecture for all groups

Qiyuan Gu

- Hexagon: [2612.04025](https://hexagonmath.org/2612.04025)
- Zenodo (concept DOI): [10.5281/zenodo.25396049](https://doi.org/10.5281/zenodo.25396049)
- GitHub: https://github.com/FireflySentinel/novikov-conjecture
- PDF: https://github.com/FireflySentinel/novikov-conjecture/blob/main/paper/novikov.pdf
- First public: GitHub 2026-12-18 13:23 · Zenodo 2026-12-18 13:24 · Hexagon 2026-12-18 13:23 (US Central Time)

## Abstract

We prove Novikov's conjecture on the homotopy invariance of higher signatures for every discrete group. For a countable discrete group $G$, assembly from the finite subgroups computes the rational projective $L$-theory of the complex Banach algebra $\ell^1 G$. In the torsion-free case this gives the two-periodic rational homology of $BG$. The main step is a transfer of Hermitian forms to matrices of small propagation. We let the same word in the group algebra act on two paths in opposite orders. A polynomial congruence ensures that, for both the form and its inverse, the terminal paths in each nonconstant term depend only on the word and the lengths of its intervals. This allows us to discretize the two operators simultaneously.

## Main theorems

Notation: for a closed oriented $n$-manifold $M$, $L_i(M)\in H^{4i}(M;\mathbb Q)$ are the components of the Hirzebruch $L$-class. The higher signature associated to a continuous map $f\colon M\to BG$ and $x\in H^{n-4i}(BG;\mathbb Q)$ is
$$\operatorname{sign}_x(M,f)=\langle f^*x\smile L_i(M),[M]\rangle=\big\langle x,f_*(L_i(M)\cap[M])\big\rangle.$$

**Theorem 1 (Novikov conjecture).** Let $G$ be a discrete group, let $h\colon M'\to M$ be an orientation-preserving homotopy equivalence of closed oriented $n$-manifolds and let $f\colon M\to BG$ be continuous. For every integer $0\le i\le n/4$ and every $x\in H^{n-4i}(BG;\mathbb Q)$,
$$\operatorname{sign}_x(M',f\circ h)=\operatorname{sign}_x(M,f).$$
For a connected aspherical $M$ this gives $h^*L_i(M)=L_i(M')$ for every $i$, so the rational Pontryagin classes of aspherical manifolds are invariant under oriented homotopy equivalence.

Notation: $\ell^1G$ is the Banach group algebra with involution $a^*(g)=\overline{a(g^{-1})}$. $\mathbf L(R)$ is the projective $L$-theory spectrum of a ring with involution, $L_j(R)=\pi_j\mathbf L(R)$ and $\mathbf L_{\mathbb Q}(R)=\mathbf L(R)\otimes\mathbb Q$. $\underline EG$ is the classifying space for proper $G$-actions and $H^G_*(-;\mathbf L_{\mathbb C})$ is the Davis–Lück equivariant homology theory whose coefficients on $G/H$ are the $L$-theory of $\mathbb CH$. For a complex $G$-$C^*$-algebra $A$, $\ell^1(G,A)$ is the $\ell^1$ crossed product.

**Theorem 2.** For every countable discrete group $G$ and every $j\in\mathbb Z$, the composite of assembly and extension of scalars
$$H^G_j(\underline EG;\mathbf L_{\mathbb C})\otimes\mathbb Q\longrightarrow L_j(\mathbb CG)\otimes\mathbb Q\longrightarrow L_j(\ell^1G)\otimes\mathbb Q$$
is an isomorphism. In particular, assembly into $L_j(\mathbb CG)$ is rationally split injective, and for torsion-free $G$
$$L_j(\ell^1G)\otimes\mathbb Q\cong\bigoplus_{k\in\mathbb Z}H_{j-2k}(BG;\mathbb Q).$$

**Theorem 3.** Let $G$ be a countable discrete group and $A$ a separable complex $G$-$C^*$-algebra. If $\mathbf L_{\mathbb Q}(\ell^1(H,A))=0$ for every finite subgroup $H\le G$, then $\mathbf L_{\mathbb Q}(\ell^1(G,A))=0$.
