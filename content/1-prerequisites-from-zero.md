# 00 · Prerequisites from zero (Probability I, 4DAS)

Read this **before** the summary. It covers every tool the course uses without explaining it. Each section has: the rule, a tiny worked example, and **where the course uses it**. If a section feels easy, skip to the next one. If it feels hard, do the "Try" line before going on.

Notation used in the course (French ↔ English): *loi* = distribution/law · *fonction de répartition* $F_X$ = cumulative distribution function (CDF) · *densité* = density · *espérance* $E$ = expectation/mean · *variance* $V$ · *v.a.* = r.v. = random variable · *fonction génératrice* $G_X$ = probability generating function (PGF) · *fonction caractéristique* $\Phi_X$ · *système complet* = partition · *p.s.* = a.s. = almost surely · $C_n^k$ = "$k$ among $n$" $=\binom{n}{k}$.

## 1. Sets (events are sets)

An **event** is a subset of $\Omega$ (all possible outcomes).

| Symbol | Read | Meaning for events |
|---|---|---|
| $A\cup B$ | A union B | A **or** B (at least one) |
| $A\cap B$ | A inter B | A **and** B (both) |
| $\bar A=\Omega\setminus A$ | complement | **not** A |
| $A\subset B$ | A included in B | if A happens then B happens |
| $A\cap B=\emptyset$ | disjoint | A and B cannot happen together (*incompatibles*) |
| $\emptyset$, $\Omega$ | empty / whole | impossible / certain event |

- **De Morgan:** $\overline{A\cup B}=\bar A\cap\bar B$ and $\overline{A\cap B}=\bar A\cup\bar B$.
- **Partition** (*système complet*): $A_1,\dots,A_n$ pairwise disjoint and $A_1\cup\dots\cup A_n=\Omega$. Example: for a die, $\{1,2\},\{3,4,5\},\{6\}$.
- **Cartesian product:** $\{0,1\}\times\{a,b\}=\{(0,a),(0,b),(1,a),(1,b)\}$ (used for pairs $(X,Y)$).
- **Indicator function:** $\mathbf 1_A(x)=1$ if $x\in A$, $0$ otherwise. Example: $f(x)=e^{-x}\mathbf 1_{[0,+\infty[}(x)$ means "$e^{-x}$ when $x\ge0$, $0$ when $x<0$".

**Example.** Die roll, $A$ = "even" $=\{2,4,6\}$, $B$ = "$\ge4$" $=\{4,5,6\}$. $A\cap B=\{4,6\}$, $A\cup B=\{2,4,5,6\}$, $\bar A=\{1,3,5\}$.

*Where used:* Chapter 1 (events, complete system, total probability). **"At least one"** is almost always computed with the complement: $P(\text{at least one})=1-P(\text{none})$.

## 2. Counting

- **Multiplication principle:** $k$ successive choices with $n_1,n_2,\dots$ options give $n_1 n_2\cdots$ outcomes. A 3-digit code of 0/1: $2^3=8$ codes (DS 2021-22).
- **Factorial:** $n!=1\cdot2\cdots n$, $0!=1$. $\;4!=24$. Useful: $\dfrac{n!}{(n-1)!}=n$, $\;\dfrac{k}{k!}=\dfrac1{(k-1)!}$, $\;\dfrac{k(k-1)}{k!}=\dfrac1{(k-2)!}$.
- **Combinations:** $C_n^k=\dbinom nk=\dfrac{n!}{k!\,(n-k)!}$ = number of ways to choose $k$ positions among $n$ (order does not matter).
  - $C_4^2=\frac{24}{2\cdot2}=6$; $C_n^0=C_n^n=1$; $C_n^1=n$; $C_n^k=C_n^{n-k}$.
- **Binomial theorem:** $(a+b)^n=\sum_{k=0}^n C_n^k a^k b^{n-k}$. Example: $(1+z)^3=1+3z+3z^2+z^3$.
  - With $a=p,\ b=1-p$: $\sum_k C_n^k p^k(1-p)^{n-k}=(p+1-p)^n=1$ → the binomial law sums to 1.

**Why $C_n^k p^k(1-p)^{n-k}$?** One precise sequence with $k$ successes and $n-k$ failures has probability $p^k(1-p)^{n-k}$ (independence → multiply). There are $C_n^k$ ways to place the $k$ successes. Add them up.

**Try:** How many sequences of 5 coin tosses have exactly 2 heads? *(Answer: $C_5^2=10$.)*

## 3. Sums $\Sigma$

- $\sum_{k=0}^{n} a_k=a_0+a_1+\dots+a_n$. Constants go out: $\sum c\,a_k=c\sum a_k$.
- **Index shift** (used in every Poisson computation): put $m=n-k$. When $n$ goes from $k$ to $\infty$, $m$ goes from $0$ to $\infty$:
$$\sum_{n=k}^{+\infty}\frac{x^{n-k}}{(n-k)!}=\sum_{m=0}^{+\infty}\frac{x^m}{m!}=e^x .$$
- **Starting index:** $\sum_{k=0}^{\infty} k\,a_k=\sum_{k=1}^{\infty}k\,a_k$ (the $k=0$ term is $0$).
- **Double sums:** $\sum_i\sum_j a_{ij}$ — you can sum in any order (all terms $\ge0$). With a table: sum a row → marginal of $X$, sum a column → marginal of $Y$.
- **Finite geometric sum:** $1+q+\dots+q^{n}=\dfrac{1-q^{n+1}}{1-q}$ ($q\ne1$).

## 4. The four series you must know by heart

| Series | Valid for | Course use |
|---|---|---|
| $\displaystyle\sum_{n=0}^{\infty}x^n=\frac1{1-x}$ | $\lvert x\rvert<1$ | geometric law, $P(X=k)=\frac{p^k}{(1+p)^{k+1}}$ |
| $\displaystyle\sum_{n=1}^{\infty}n\,x^{n-1}=\frac1{(1-x)^2}$ | $\lvert x\rvert<1$ | $E$ of geometric-type laws, $(k+1)p^2(1-p)^k$ (DS 24-25) |
| $\displaystyle\sum_{n=2}^{\infty}n(n-1)x^{n-2}=\frac2{(1-x)^3}$ | $\lvert x\rvert<1$ | $E[X(X-1)]$, variances |
| $\displaystyle\sum_{n=0}^{\infty}\frac{x^n}{n!}=e^x$ | all $x$ | **Poisson** everything, $a/k!$ laws, $\frac{n}{(n+1)!}$ (DS 23-24) |

Lines 2 and 3 are lines 1 differentiated once and twice. Also: $\sum_{k=0}^\infty C^{n-1}_{n+k-1}x^k=\frac1{(1-x)^n}$ (given as a hint when needed).

**Example 1.** $\sum_{k=0}^{\infty}\frac{1}{2^k}=\frac1{1-1/2}=2$.  
**Example 2.** $\sum_{k=0}^{\infty}\frac{3^k}{k!}=e^3$, so $\sum_{k=0}^{\infty}\frac{3^k}{k!}e^{-3}=1$ → this is why the Poisson law sums to 1.  
**Example 3.** $\sum_{k=1}^{\infty}\frac{1}{k!}=e-1$ (the full series minus the $k=0$ term $=1$).  
**Example 4 (trick for $E$).** $\sum_{k=0}^\infty k\frac{\lambda^k}{k!}=\sum_{k=1}^\infty \frac{\lambda^k}{(k-1)!}=\lambda\sum_{m=0}^\infty\frac{\lambda^m}{m!}=\lambda e^\lambda$.

## 5. Derivatives

| $f(x)$ | $f'(x)$ |
|---|---|
| $x^n$ | $n x^{n-1}$ |
| $e^{ax}$ | $a e^{ax}$ |
| $\ln x$ | $1/x$ |
| $\dfrac1{u}$ | $-\dfrac{u'}{u^2}$ |
| $u^n$ | $n\,u'\,u^{n-1}$ (chain rule) |
| $e^{u}$ | $u' e^{u}$ |
| $uv$ | $u'v+uv'$ |
| $u/v$ | $(u'v-uv')/v^2$ |

**Examples (all from the course).**
- $G(z)=e^{\lambda(z-1)}$: $G'(z)=\lambda e^{\lambda(z-1)}$, $G''(z)=\lambda^2e^{\lambda(z-1)}$, so $G'(1)=\lambda$, $G''(1)=\lambda^2$.
- $\Phi(t)=\dfrac{\lambda}{\lambda-it}=\lambda(\lambda-it)^{-1}$: $\Phi'(t)=\lambda\cdot(-1)(-i)(\lambda-it)^{-2}=\dfrac{i\lambda}{(\lambda-it)^2}$.
- $\Phi(t)=\dfrac{1}{1+t^2}$: $\Phi'(t)=\dfrac{-2t}{(1+t^2)^2}$, so $\Phi'(0)=0$.
- $G(z)=\left(\dfrac{p}{1-qz}\right)^2=p^2(1-qz)^{-2}$: $G'(z)=p^2\cdot(-2)(-q)(1-qz)^{-3}=\dfrac{2p^2q}{(1-qz)^3}$.
- $F_Y(y)=F_X(\sqrt y)$: $f_Y(y)=\dfrac{1}{2\sqrt y}f_X(\sqrt y)$ (chain rule, used for $Y=X^2$).

**Limits you need:** $e^{-x}\to0$ and $x^n e^{-x}\to0$ as $x\to+\infty$ (exponential wins). $\dfrac{e^z-1}{z}\to1$ as $z\to0$ (use $e^z=1+z+\frac{z^2}2+\dots$). $\frac{\sin t}{t}\to1$ as $t\to0$.

## 6. Integrals

**Basic antiderivatives:** $\int x^n dx=\frac{x^{n+1}}{n+1}$ · $\int e^{ax}dx=\frac{e^{ax}}{a}$ (also when $a$ is **complex**) · $\int\frac{dx}{x}=\ln\lvert x\rvert$ · $\int\frac{dx}{(1+x)^2}=-\frac1{1+x}$ · $\int\frac{2x}{a^2+x^2}dx=\ln(a^2+x^2)$ · $\int x e^{-x^2/2}dx=-e^{-x^2/2}$.

**Improper integral to $+\infty$:** compute the antiderivative, take the limit.
$$\int_0^{+\infty}\lambda e^{-\lambda x}dx=\big[-e^{-\lambda x}\big]_0^{+\infty}=0-(-1)=1 .$$

**Integration by parts (IPP)** — used for $E$ of exponential laws and for densities like $\lambda^2xe^{-\lambda x}$:
$$\int_a^b u\,v'\,dx=\big[uv\big]_a^b-\int_a^b u'\,v\,dx .$$
Choose $u=$ the polynomial ($x$), $v'=$ the exponential. Example:
$$\int_0^{\infty}x e^{-x}dx=\big[-xe^{-x}\big]_0^{\infty}+\int_0^\infty e^{-x}dx=0+1=1 .$$
Useful results: $\int_0^\infty x^n e^{-x}dx=n!$, so $\int_0^\infty x e^{-\lambda x}dx=\frac1{\lambda^2}$ and $\int_0^\infty x^2e^{-\lambda x}dx=\frac{2}{\lambda^3}$.

**Substitution:** $\int_1^{\infty}e^{-yx^2}dx$ with $z=x\sqrt{2y}$ → $dx=\frac{dz}{\sqrt{2y}}$ (series 3, Ex 5).

**Absolute values: split at 0.** $\int_{\mathbb R}\frac12e^{-\lvert x\rvert}dx=\frac12\int_{-\infty}^0e^{x}dx+\frac12\int_0^{\infty}e^{-x}dx=\frac12+\frac12=1$.

**Even / odd shortcut** (saves time in exams):
- $g$ **even** ($g(-x)=g(x)$): $\int_{-a}^{a}g=2\int_0^a g$.
- $g$ **odd** ($g(-x)=-g(x)$): $\int_{-a}^{a}g=0$. So if the density $f$ is even, $E(X)=\int x f(x)dx=0$ (if it exists).

**Gaussian integral (memorize):** $\displaystyle\int_{\mathbb R}e^{-x^2/2}dx=\sqrt{2\pi}$, so $\frac1{\sqrt{2\pi}}e^{-x^2/2}$ integrates to 1.

**Try:** $\int_0^\infty 2e^{-2x}dx$. *(Answer: 1.)*

## 7. Double integrals (Chapter 3)

- **Separable integrand on a rectangle:** $\iint e^{-(x+y)}\,dx\,dy$ over $x>0,y>0$ $=\left(\int_0^\infty e^{-x}dx\right)\left(\int_0^\infty e^{-y}dy\right)=1\cdot1=1$.
- **Non-rectangular domain:** draw it! For $0<x<y$: either "for each $x>0$, $y$ goes from $x$ to $\infty$" or "for each $y>0$, $x$ goes from $0$ to $y$".
  - Marginal $f_X(x)=\int f(x,y)\,dy$ → integrate **out** $y$ (keep $x$ fixed). Example $f=e^{-y}$ on $0<x<y$: $f_X(x)=\int_x^\infty e^{-y}dy=e^{-x}$.
- **Fubini:** integrate inside first, then outside; the order can be swapped.

## 8. Complex numbers (Chapter 2, characteristic function)

- $i^2=-1$, $i^3=-i$, $i^4=1$, $\frac1i=-i$, $\frac1{i^2}=-1$, $\frac1{i^3}=i$.
- **Euler:** $e^{it}=\cos t+i\sin t$, $\lvert e^{it}\rvert=1$, $e^{i0}=1$, $\overline{e^{it}}=e^{-it}$.
- $\sin t=\dfrac{e^{it}-e^{-it}}{2i}$ (gives $\Phi=\frac{\sin t}{t}$ for $U[-1,1]$), $\cos t=\frac{e^{it}+e^{-it}}2$.
- **Integrate complex exponentials like real ones:** $\int_0^{\infty}e^{(-\lambda+it)x}dx=\left[\frac{e^{(-\lambda+it)x}}{-\lambda+it}\right]_0^\infty=0-\frac1{-\lambda+it}=\frac1{\lambda-it}$ (the limit is $0$ because $\lvert e^{(-\lambda+it)x}\rvert=e^{-\lambda x}\to0$).
- **Adding conjugate fractions:** $\frac1{a-ib}+\frac1{a+ib}=\frac{(a+ib)+(a-ib)}{a^2+b^2}=\frac{2a}{a^2+b^2}$. This gives $\frac{\lambda}{2}\left(\frac1{\lambda-it}+\frac1{\lambda+it}\right)=\frac{\lambda^2}{\lambda^2+t^2}$.

## 9. Matrices (Chapters 3–4)

- Transpose: rows ↔ columns. $\begin{pmatrix}1&2\\3&4\end{pmatrix}^t=\begin{pmatrix}1&3\\2&4\end{pmatrix}$. Symmetric: $M^t=M$ (covariance matrices are).
- Product (row × column): $\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}2&0\\0&2\end{pmatrix}=\begin{pmatrix}2&2\\2&-2\end{pmatrix}$.
- $2\times2$ determinant: $\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.
- $2\times2$ inverse: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$. Diagonal: $\mathrm{diag}(2,2)^{-1}=\mathrm{diag}(\frac12,\frac12)$.
- **Quadratic form:** $u^t\Sigma u$ with $u=(u_1,u_2)$, $\Sigma=\begin{pmatrix}a&c\\c&b\end{pmatrix}$: $u^t\Sigma u=a u_1^2+2c\,u_1u_2+b u_2^2$.
- **Jacobian** of $g^{-1}(u,v)=(x(u,v),y(u,v))$: $J=\det\begin{pmatrix}\partial x/\partial u&\partial x/\partial v\\ \partial y/\partial u&\partial y/\partial v\end{pmatrix}$; use $\lvert J\rvert$.
  Example: $x=v,\ y=u+v$ → $J=\det\begin{pmatrix}0&1\\1&1\end{pmatrix}=-1$, $\lvert J\rvert=1$.

## 10. Solving small inequalities and systems

- Each probability must be in $[0,1]$: from $\frac16+a\ge0$, $\frac13-a\ge0$, $\frac12-a\ge0$, $a\ge0$ you get $a\in[0,\frac13]$ (intersect all conditions).
- Two equations, two unknowns (DS 24-25): $p_1+2p_2=\frac34$ and $2p_2=\frac12$ → $p_2=\frac14$, then $p_1=\frac34-\frac12=\frac14$.
- Solving $e^{-\lambda}=0.4$ → $\lambda=-\ln 0.4\approx0.916$. Solving $1-e^{-\lambda x}\le y$ → $x\ge-\frac{\ln(1-y)}\lambda$ (inverse CDF).

## 11. "Reading" a random experiment (the skill the DS tests most)

1. **Name the variable in words**: "$X$ = number of delays among 4 calls".
2. **List its possible values** $X(\Omega)$: $\{0,1,2,3,4\}$. If it is "the rank of the first success": $\{1,2,3,\dots\}$.
3. **Translate an event into a sequence**: "$X=2$ for the high jumper" = Success, Success, Failure (SSE).
4. **Independence → multiply**, **"or" between disjoint cases → add**, **"at least one" → complement**.
5. **Recognize a model**: fixed number $n$ of independent same-probability trials → Binomial. Wait until first success → Geometric. Count of rare events per time unit → Poisson. Lifetime / waiting time → Exponential.

**Mini-example.** A coin with $P(\text{heads})=p$ is tossed until the first heads. $P(X=3)=P(TTH)=(1-p)(1-p)p=(1-p)^2p$. That is the geometric law.

## 12. Probability from zero (what chapter 1 calls "reminders")

- **Equally likely outcomes (Laplace):** $P(A)=\dfrac{\text{number of outcomes in }A}{\text{number of outcomes in }\Omega}$. Die: $P(\text{even})=\frac36=\frac12$.
- **Rules:** $0\le P(A)\le1$, $P(\Omega)=1$, $P(\bar A)=1-P(A)$, $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ (subtract the overlap counted twice).
- **Conditional probability** = probability *inside* the world where $B$ happened: $P(A/B)=\frac{P(A\cap B)}{P(B)}$. Die: $P(\text{even}/\ge4)=\frac{P(\{4,6\})}{P(\{4,5,6\})}=\frac{2/6}{3/6}=\frac23$.
- **Tree diagram** = total probability + Bayes. First branch: which "cause" $A_i$ (high risk 0.3 / moderate 0.7). Second branch: the effect $B$ given the cause (accident 0.4 / 0.2). Multiply along a path, add the paths that end in $B$: $P(B)=0.3\cdot0.4+0.7\cdot0.2=0.26$. Bayes goes **backwards**: $P(\text{high}/B)=\frac{0.3\cdot0.4}{0.26}\approx0.46$.
- **Independence:** $P(A\cap B)=P(A)P(B)$ — knowing $B$ does not change $A$. Independent ≠ disjoint! (Disjoint events with positive probabilities are *dependent*: if one happens, the other cannot.)
- **Random variable** = a number attached to each outcome. Two dice, $S$ = sum: $S(\Omega)=\{2,\dots,12\}$, $P(S=3)=P(\{(1,2),(2,1)\})=\frac{2}{36}$.
- **Expectation = weighted average:** $E(X)=\sum x\,P(X=x)$. Fair die: $E=\frac{1+2+\dots+6}{6}=3.5$.
- **Variance = average squared distance to the mean:** $V(X)=E(X^2)-E(X)^2$. Fair die: $E(X^2)=\frac{91}{6}$, $V=\frac{91}6-3.5^2=\frac{35}{12}$.
- **Discrete vs continuous:** discrete → probabilities $P(X=k)$ that **add** to 1. Continuous → a density $f$ whose **integral** is 1, and $P(a\le X\le b)=\int_a^b f$ (area under the curve); $P(X=a)=0$.

## 13. Self-check (answers at the bottom — cover them)

1. Expand $(1+2z)^2$ and $\left(\frac12+\frac z2\right)^3$.
2. Compute $C_6^2$, $C_6^4$ and $\frac{5!}{3!}$.
3. Compute $\sum_{k=0}^\infty \left(\frac13\right)^k$ and $\sum_{k=2}^\infty \frac{2^k}{k!}$.
4. Compute $\sum_{k=1}^\infty k\left(\frac12\right)^{k-1}$.
5. Compute $\int_0^2 \frac x2\,dx$ and $\int_0^\infty 3e^{-3x}dx$.
6. By parts: $\int_0^\infty x\,2e^{-2x}dx$.
7. Compute $\int_{-\infty}^{+\infty}e^{-2\lvert t\rvert}dt$.
8. Compute $\int_0^\infty e^{(2i-1)x}dx$.
9. $i^3=?$ and $\frac1{i^2}=?$
10. $\det\begin{pmatrix}2&1\\1&2\end{pmatrix}$ and its inverse.
11. Urn: 3 red, 2 blue. Draw one ball. $P(\text{red})$? Draw two with replacement: $P(\text{both red})$?
12. $P(A)=0.5$, $P(B)=0.4$, $A,B$ independent. $P(A\cup B)$?

*Answers:* 1) $1+4z+4z^2$; $\frac18(1+z)^3=\frac18+\frac38z+\frac38z^2+\frac18z^3$. 2) 15; 15; 20. 3) $\frac32$; $e^2-1-2=e^2-3$. 4) $\frac1{(1-1/2)^2}=4$. 5) $1$; $1$. 6) $\frac12$. 7) $2\int_0^\infty e^{-2t}dt=1$. 8) $\frac1{1-2i}$. 9) $-i$; $-1$. 10) $3$; $\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$. 11) $\frac35$; $\frac9{25}$. 12) $0.5+0.4-0.2=0.7$.

---
**You are ready for the summary when you can:** expand $(1+z)^3$, compute $C_5^2$, sum $\sum\frac{\lambda^k}{k!}$ and $\sum x^n$, integrate $\int_0^\infty xe^{-x}dx$ by parts, compute $\int_0^\infty e^{(it-1)x}dx$, and find a $2\times2$ determinant.
