# Probability I — exam patterns (from all past papers)

**What exists now.**

- **5 real final exams** from an old students' Google Drive (earlier ESPRIT classes 4 DS / 4 INFINI): **Jan 2018** (4 INFINI), **Jan 2018** (4 DS), **June 2018** (4 DS, probably the resit), **March 2019** (with a handwritten correction), **Jan 2021** (4 DS / INFINI, with a typed correction). English translation: `6-real-finals.pdf`; full solutions: `6-real-finals-solutions.pdf`.
- **4 DS papers** (the 1-hour midterm) on Blackboard: 2021-22, 2022-23, 2023-24, 2024-25. Each covers Chapters 1–2 with 2 exercises.
- Also on that Drive: 2 revision series with corrections (Jan 2021), a Chapter 5 quiz with its answer key, a convergence exercise sheet with solutions (Paris 6 university, not ESPRIT), and the teacher's **Chapter 5 slides and series 5** in French (2020-21).

**What a final looks like** (Jan 2021, the most recent): 1h30, 20 points, 4 exercises. Ex 1 Gaussian vector (5 pts), Ex 2 random pair + change of variables (7 pts), Ex 3 binomial law + generating function (5 pts), Ex 4 Chapter 5: sum of Poissons + CLT (3 pts). The 2018–2019 finals have the same mix, with 2–3 exercises.

## A. The final exam — ranked by how many of the 5 finals contain it

**Scope check.** The old finals followed older programs. Every pattern below was checked against this year's Blackboard course (Chapters 1–4) and the Chapter 5 the 2026-27 module sheet announces. Patterns outside it are dropped from the ranking and listed under the table, marked EXTRA.

| # | Pattern | Finals | Where to learn it |
|---|---|---|---|
| R1 | **Chapter 5**: Chebyshev → convergence in probability, or CLT approximation | Jan18-DS, Jun18, Mar19, Jan21 (**4/5**) | F5 below, summary §5, exercises 30–38 |
| R2 | **Random pair**: constant $k$, marginals, independence, covariance matrix | Jan18-INFINI, Jun18, Mar19 (discrete), Jan21 (**4/5**) | F1, F2 below; exercises 22–24, 41 |
| R3 | **Function of a pair**: $(U,V)=g(X,Y)$ by Jacobian or joint CDF, or the density of $X+Y$ | Jan18-INFINI, Jun18, Jan21 (**3/5**) | F3 below; exercises 25, 41. For $X+Y$ use the Chapter 3 change of variables $U=X+Y$, $V=X$; the convolution formula is EXTRA |
| R4 | **Law of $Y=g(X)$** by the CDF ($Z=\lvert Y\rvert$, $Y=X^2$) | Jan18-INFINI, Jun18 (2/5) | pattern 9; exercises 12, 13 |
| R5 | **Gaussian vector**: find $\Sigma$, density, law of $AX$, CF of $X+Y$ | Jan18-DS, Jan21 (2/5) | F4 below; exercises 26–29 (29 = the exam type: $\Sigma$ read from a density, law of $AX$) |
| R6 | **Discrete law from a story** + PGF or Bayes (keys, traffic lights) | Mar19, Jan21 (2/5) | patterns 1, 3, 6; exercises 2–5, 9, 15 |
| R7 | **Exponential law**: memoryless, $\lambda$ from a condition, conditional probability | Mar19 (1/5) | exercise 11 |
| R8 | **Normal table / Gaussian integral** in disguise | Jan18-INFINI (1/5) | summary "tools seen in the finals" (normal table: Chapter 1, exercise 14) |
| R9 | **Min of $n$ i.i.d.** | Jun18 (1/5) | Chapter 1 (min of two exponentials); exercise 11d |

**Dropped from the ranking** (**EXTRA: not in this year's Blackboard course.**)

- Conditional density and $E(X/Y)$: Jan18-INFINI (1/5), Ex 2 Q4–Q5. If it comes up anyway, the recipe is in the summary, marked EXTRA.
- The name "Rayleigh law" (Jun18 Ex 1): the questions themselves are Chapter 1 work (R4), so that exercise stays in scope.

**What this means for you.**

1. **Random pairs and functions of a pair (R2 + R3) carry the most points**: 7 of 20 in Jan 2021. The favourite domain is the triangle $0<x<y$ with an exponential, e.g. $4e^{-2y}$, $ke^{-y}$. Exercise 41 of your sheet is exactly this.
2. **Chapter 5 is almost always there**, but it is short (about 3 points): one Chebyshev argument or one CLT computation. The four types:
   - "show $\frac1n\sum\to c$ in probability" (Chebyshev);
   - "$\min(U_1..U_n)\to0$ in probability";
   - "smallest $n$ such that $P(\lvert\bar X_n-m\rvert\le0.01)\ge95\%$" (CLT, $n\ge(1.96\,\sigma/0.01)^2$);
   - "$\frac{S_n-n}{\sqrt n}\to$ ?" with the CF of a Poisson sum.

   The teacher's own series 5 (2020-21) adds two more: "$f_n$ is a density, show $X_n\to0$ in probability" (compute $P(X_n>\varepsilon)$) and the **Gumbel exercise** ($Y_i=e^{-(X_i-a)}\sim\mathcal E(1)$, then LLN and CLT). The Gumbel exercise appears twice (series 5 and the revision series 2021): learn it (Ex 36).
3. **The best practice is to sit the real finals.** Do Jan 2021 first: it is the most recent and has a full correction.

**Each real final, in one line.**

- **Jan 2018 (4 INFINI):**
  - Ex 1: pair $\mathcal N(2,1)\times\mathcal U[-1,1]$, then $Z=\lvert Y\rvert\sim\mathcal U[0,1]$, the density of $Z_1+Z_2$ (triangle), and the normal table with a Gaussian integral.
  - Ex 2: $ke^{-y}$ on $0<x<y$: $k$, marginals, independence, conditional density and $E(X/Y)$ (**EXTRA**), $U=Y-X$, $V=X$, covariance matrix.
- **Jan 2018 (4 DS):**
  - Ex 1: Gaussian vector with correlation $\rho$: marginals, independence, CF of $X+Y$, $(X,X+Y)$ Gaussian with density.
  - Ex 2: $Y_n=X_nX_{n-1}$ (Bernoulli), Chebyshev ⇒ $\frac1n\sum Y_i\to p^2$ in probability.
- **June 2018 (4 DS):**
  - Ex 1: Rayleigh $xe^{-x^2/2}$, law of $X^2$, $E$, $V$.
  - Ex 2: $Cxye^{-(x^2+y^2)/4}$ on $\mathbb R_+^2$: $C$, marginals, independence, CDFs, density of $X+Y$, covariance.
  - Ex 3: $\min$ of uniforms $\to0$ in probability.
- **March 2019:**
  - Ex 1: exponential waiting time: $E$, $V$, memoryless, $\lambda=1$ from the median, CLT ⇒ $n\ge38416$.
  - Ex 2: discrete pair with a parameter $p$: marginals, covariance, independent iff $p=\frac16$.
  - Ex 3: keys in the dark: uniform vs geometric, then Bayes, limit $\frac1{1+2e}$.
- **Jan 2021:** described above.

## B. The DS (midterm) — ranked by how many of the 4 DS contain it

The DS is the 1-hour midterm on Chapters 1–2. Its patterns also appear in the final (R6, and the CF/PGF questions inside R1 and R5).

| # | Pattern | DS years | Also in |
|---|---|---|---|
| 1 | Generating function $G_X$: compute it, get $E$, $V$ (or the law) from it | 2122, 2223, 2324, 2425 (**4/4**) | series 2 |
| 2 | Characteristic function $\Phi_X$ of a density, then moments | 2122, 2223, 2324, 2425 (**4/4**) | series 2 |
| 3 | Name the law from a story (binomial, Poisson, geometric, "until the 2nd success") | 2122, 2223, 2425 (3/4) | series 1, 2 |
| 4 | Check a density / find the constant / sketch it | 2223, 2324, 2425 (3/4) | series 1 |
| 5 | Affine change $aX+b$ or sum of independent variables via $\Phi$ (normal stability) | 2122, 2324, 2425 (3/4) | series 2 |
| 6 | Total probability with a conditional law ($Z/Y=n\sim\mathcal B(n,p)$, printer states) | 2122, 2223 (2/4) | series 1, ch3 |
| 7 | Symmetry ⇒ mean 0, $\Phi$ real & even | 2324, 2425 (2/4) | — |
| 8 | Inversion formula: from $\Phi$ back to the density | 2122, 2324 (2/4) | series 2 Ex 5 |
| 9 | CDF $F_X$ and law of $Y=g(X)$ (e.g. $Y=e^X$) | 2223 (1/4) | series 1 (many) |
| 10 | "At least one" via the complement | 2223 (1/4) | series 1 |
| 11 | A law on $\{0,1,2\}$ from $G'(1)$ and $G''(1)$ | 2425 (1/4) | — |
| F1 | Discrete pair: table, marginals, independence, covariance | final (Mar 2019) | ch3, series 3 |
| F2 | Continuous pair: constant $k$, marginals, $P(\text{region})$, cov | finals (3 of 5) | series 3 |
| F3 | Change of variables (Jacobian) | finals (3 of 5) | series 3, ch3 |
| F4 | Gaussian vectors: $\Sigma$, $AX$, density, CF, independence ⇔ cov $=0$ | finals (2 of 5) | ch4 Applications |
| F5 | Ch 5: Chebyshev bound, convergence in probability / in law, LLN, CLT approximation | final only (**4 of the 5 real finals**) | exercises 30–34 |

**How a DS is scored (typical).** Ex 1 ≈ 10 pts, Ex 2 ≈ 10 pts, 5–7 questions each. The questions build on each other, so **if you are stuck, assume the result of a question and use it in the next one** — you still get those points.

---

## 1. Generating function (PGF) — 4/4 DS

**What it looks like.** "Compute $G_X(z)$", "deduce $E(X)$ and $V(X)$", sometimes "deduce the law of $X$" or "the law of $X+Y$".

**Plain words.** $G_X(z)=E(z^X)=\sum_k P(X=k)z^k$ is a polynomial/series that **stores the whole law**: the coefficient of $z^k$ is $P(X=k)$. Derivatives at $z=1$ give the moments.

**Recipe.**
1. Write $G_X(z)=\sum_k P(X=k)z^k$ and recognize a known sum: binomial $(a+b)^n$, exponential $\sum\frac{x^k}{k!}=e^x$, geometric $\sum x^k=\frac1{1-x}$.
2. $E(X)=G'(1)$. $V(X)=G''(1)+G'(1)-G'(1)^2$ (**do not forget the $+G'(1)$**).
3. Law from $G$: expand it as a series, or use $P(X=k)=\frac{G^{(k)}(0)}{k!}$.
4. Sum of **independent** variables: $G_{X+Y}=G_XG_Y$, then recognize the result (uniqueness).

**Worked mini-example (DS 2021-22).** A 3-bit code with each bit $0$ or $1$ with probability $\frac12$; $X$ = number of 1s ⇒ $X\sim\mathcal B(3,\frac12)$. $G_X(z)=\sum C_3^k(\frac12)^3z^k=\frac{(1+z)^3}8$. $G'(z)=\frac{3(1+z)^2}8$, $G'(1)=\frac32$; $G''(z)=\frac{6(1+z)}8$, $G''(1)=\frac32$; $V=\frac32+\frac32-\frac94=\frac34$ ✓ ($np(1-p)$).

**Also seen.** 2022-23: $G_Z(z)=e^{\lambda p(z-1)}$. 2023-24: high jumper $P(X=n)=\frac n{(n+1)!}$, $G_X(z)=\frac{(z-1)e^z+1}{z}$, $E=e-1$. 2024-25: $G_Y(z)=\left(\frac p{1-(1-p)z}\right)^2$.

**Traps.** $G(1)=1$ always (check!). Sums start where the law starts ($k=0$ or $k=1$). Shift the index when needed ($m=k-1$).

## 2. Characteristic function (CF) of a density — 4/4 DS

**What it looks like.** "Show that $\Phi_X(t)=\dots$", then "deduce $E(X)$, $V(X)$".

**Plain words.** $\Phi_X(t)=E(e^{itX})=\int e^{itx}f(x)dx$. It always exists, $\Phi(0)=1$, $\lvert\Phi\rvert\le1$.

**Recipe.**
1. Write the integral **only on the support** of $f$. With $\lvert x\rvert$: split $\int_{-\infty}^0+\int_0^\infty$.
2. Integrate $e^{(a+it)x}$ like $e^{cx}$: $\int_0^\infty e^{-(\lambda-it)x}dx=\frac1{\lambda-it}$ (valid because $\lvert e^{itx}\rvert=1$).
3. Put fractions together: $\frac1{1-it}+\frac1{1+it}=\frac2{1+t^2}$.
4. Moments: $E(X)=\frac{\Phi'(0)}{i}=-i\Phi'(0)$, $E(X^2)=-\Phi''(0)$, $V=E(X^2)-E(X)^2$.

**Worked mini-example (DS 2023-24).** $f(x)=\frac12e^{-\lvert x\rvert}$: $\Phi(t)=\frac12\left[\frac1{1+it}+\frac1{1-it}\right]=\frac1{1+t^2}$. $\Phi'(t)=\frac{-2t}{(1+t^2)^2}$, $\Phi'(0)=0\Rightarrow E=0$; $\Phi''(0)=-2\Rightarrow E(X^2)=2$, $V=2$.

**Also seen.** 2022-23: $f=\lambda^2xe^{-\lambda x}$ ⇒ $\Phi=\left(\frac\lambda{\lambda-it}\right)^2$ (integrate by parts, or note it is the sum of two $\mathcal E(\lambda)$). 2021-22 & 2024-25: normal, $\Phi=e^{imt-\sigma^2t^2/2}$ (learn it by heart).

**Traps.** Signs of $i$: $i^2=-1$, $\frac1i=-i$. If $\Phi$ has a corner at 0 (like $e^{-\lvert t\rvert}$) there is **no** mean.

## 3. Name the law from a story — 3/4 DS


**Plain words.** Before computing anything, ask: *what is counted, and how?*
| Story | Law |
|---|---|
| $n$ independent identical trials, count the successes | $\mathcal B(n,p)$ |
| a count of rare events in a fixed time/space, "on average $\lambda$" | $\mathcal P(\lambda)$ |
| repeat until the **first** success, count the trials | $\mathcal G(p)$ on $\{1,2,\dots\}$ |
| repeat until the **$r$-th** success | negative binomial: $P(X=k)=C_{k-1}^{r-1}p^rq^{k-r}$, $k\ge r$ |

**Recipe.** Say the 3 things the grader wants: *independent* trials, *same* probability $p$, $X$ counts the successes ⇒ $X\sim\mathcal B(n,p)$. Then use the table for $E$, $V$.

**Seen.** 2021-22 $\mathcal B(3,\frac12)$; 2022-23 $\mathcal B(4,0.25)$ ($E=1$, $V=0.75$) and calls $\sim\mathcal P(\lambda)$; 2024-25 "toss until the 2nd heads": $P(Y=k)=(k+1)p^2(1-p)^k$ ($Y$ = number of tails), $X_2=Y+2$, $E(X_2)=\frac2p$.

## 4. Check a density / find the constant — 3/4 DS


**Recipe.** A function $f$ is a density ⇔ (i) $f\ge0$ and (ii) $\int_{\mathbb R}f=1$. Write **both** points. To find $c$: compute $\int$ with $c$ outside, set it $=1$.

**Tools.** $\int_0^\infty xe^{-\lambda x}dx=\frac1{\lambda^2}$ (by parts); $\int_0^\infty e^{-\lambda x}dx=\frac1\lambda$; even $f$: $\int_{\mathbb R}=2\int_0^\infty$; Gaussian $\int e^{-x^2/2}=\sqrt{2\pi}$.

**Seen.** 2022-23 $\lambda^2xe^{-\lambda x}$ (by parts); 2023-24 $\frac12e^{-\lvert x\rvert}$ (+ sketch); 2024-25 density of $\mathcal N(0,1)$ (sketch the bell, max $\frac1{\sqrt{2\pi}}$ at 0). 2021-22: find $c$ such that $ce^{-2\lvert t\rvert}$ is a CF ⇒ $\Phi(0)=1\Rightarrow c=1$.

**Sketch tips.** Mark the maximum, the symmetry axis, the behaviour at $\pm\infty$, and zeros outside the support.

## 5. Affine change and sums via the CF — 3/4 DS


**Rules.** $\Phi_{aX+b}(t)=e^{ibt}\Phi_X(at)$. Independent: $\Phi_{X+Y}=\Phi_X\Phi_Y$. $\Phi_{-X}(t)=\Phi_X(-t)=\overline{\Phi_X(t)}$. Then **recognize** the result (uniqueness theorem: same CF ⇒ same law).

**Normal facts.** $X\sim\mathcal N(m,\sigma^2)$ ⇒ $\frac{X-m}\sigma\sim\mathcal N(0,1)$; $aX+b\sim\mathcal N(am+b,a^2\sigma^2)$; independent: $\mathcal N(m_1,\sigma_1^2)+\mathcal N(m_2,\sigma_2^2)=\mathcal N(m_1+m_2,\sigma_1^2+\sigma_2^2)$.

**Seen.** 2024-25: $X\sim\mathcal N(2,4)$, $Z=\frac X2-1\sim\mathcal N(0,1)$; $S=X+Y$, $Y\sim\mathcal N(3,3)$ ⇒ $\mathcal N(5,7)$. 2023-24: $Y=\frac X2$ ⇒ $\Phi_Y=\frac4{4+t^2}$; $Z=\frac X\lambda$ ⇒ symmetric exponential with parameter $\lambda$. 2021-22: $-Y$, $X-Y$.

**Trap.** Variances **add** even for a difference: $V(X-Y)=V(X)+V(Y)$ if independent. With $\sigma^2$ vs $\sigma$: $\mathcal N(2,4)$ means $\sigma=2$.

## 6. Total probability with a conditional law — 2/4 DS


**Recipe.** 1) Find a complete system: the possible values of the "first" variable ($\{N=n\}_n$) or the machine states. 2) $P(A)=\sum_nP(A/N=n)P(N=n)$. 3) For a Poisson total: pull out the factors that do not depend on $n$, shift $m=n-k$, recognize $\sum\frac{x^m}{m!}=e^x$.

**Seen.** 2022-23: calls $Y\sim\mathcal P(\lambda)$, delayed $Z/Y=n\sim\mathcal B(n,p)$ ⇒ $Z\sim\mathcal P(\lambda p)$ ("Poisson thinning", same as exercise 39 of the sheet). 2021-22: printer in states $E_0,E_1,E_2$, $P(C)=0.7125$ by total probability.

**Bayes** (the reverse question): $P(E_i/C)=\frac{P(C/E_i)P(E_i)}{P(C)}$.

## 7. Symmetry ⇒ mean 0 and real CF — 2/4 DS


**Recipe.** $f$ even ($f(-x)=f(x)$) ⇒ $X$ and $-X$ have the same law ⇒ (if $E\lvert X\rvert<\infty$) $E(X)=0$, because $xf(x)$ is odd. And $\Phi_X(t)=\Phi_{-X}(t)=\Phi_X(-t)=\overline{\Phi_X(t)}$ ⇒ $\Phi_X$ is **real and even**.

**Seen.** 2023-24 (Laplace), 2024-25 ($\varphi_Z$ even for $\mathcal N(0,1)$).

## 8. Inversion formula — 2/4 DS


**Recipe.** If $\int_{\mathbb R}\lvert\Phi_X(t)\rvert dt<\infty$, $X$ has the density $f(x)=\frac1{2\pi}\int_{\mathbb R}e^{-itx}\Phi_X(t)dt$. Usually the statement gives a **hint integral**; rewrite your integral to look exactly like the hint (change of variable $u=at$).

**Seen.** 2021-22: $\Phi=e^{-2\lvert t\rvert}$ ⇒ $f(x)=\frac2{\pi(4+x^2)}$ (Cauchy). 2023-24: $\Phi_Y=\frac4{4+t^2}$ with the hint $\int\frac{e^{-itx}}{1+t^2}dt=\pi e^{-\lvert x\rvert}$ ⇒ $f_Y(y)=e^{-2\lvert y\rvert}$.

**Shortcut.** "Duality": the CF of Laplace is Cauchy-shaped and the CF of Cauchy is Laplace-shaped.

## 9. CDF and law of $Y=g(X)$ — 1/4 DS, very frequent in series 1


**Recipe (Method B).** 1) Find where $Y$ lives. 2) $F_Y(y)=P(g(X)\le y)$; **isolate $X$** (if $g$ is decreasing the inequality flips; for $X^2$ you get $-\sqrt y\le X\le\sqrt y$). 3) Write it with $F_X$. 4) Differentiate for $f_Y$.

**Seen.** 2022-23: $F_X(x)=1-e^{-\lambda x}(\lambda x+1)$, $Y=e^X$: $F_Y(y)=F_X(\ln y)=1-\frac{\lambda\ln y+1}{y^\lambda}$ for $y\ge1$, $0$ before.

## 10. "At least one" — 1/4 DS

$P(X\ge1)=1-P(X=0)$. 2022-23: $1-0.75^4\approx0.68$.

## 11. A law on $\{0,1,2\}$ from $G'(1)$, $G''(1)$ — 2024-25

Unknowns $p_0,p_1,p_2$. Equations: $p_0+p_1+p_2=1$; $G'(1)=p_1+2p_2$; $G''(1)=2p_2$. With $G'(1)=\frac34$, $G''(1)=\frac12$: $p_2=\frac14$, $p_1=\frac14$, $p_0=\frac12$.

---

## Final patterns F1–F5 in detail (confirmed by the real finals, section A)

**F1 Discrete pair (table).** Missing value: all cells sum to 1. Marginals = row/column sums. Independent ⇔ **every** cell = product of its marginals (one counterexample is enough to say "no"). $\mathrm{cov}=E(XY)-E(X)E(Y)$; $V(X+Y)=V(X)+V(Y)+2\mathrm{cov}$. The ch3 course table gives $\alpha=0.05$.
**F2 Continuous pair.** $k$: $\iint f=1$ — **draw the domain first** (square or triangle), then write the bounds. $f_X(x)=\int f(x,y)dy$ (integrate out $y$, bounds depend on $x$ in a triangle). Independent ⇔ $f=f_Xf_Y$ **and** the domain is a product (a triangle ⇒ never independent). $P((X,Y)\in D)=\iint_Df$.
**F3 Change of variables (Method E).** $(U,V)=g(X,Y)$. 1) Invert: $x=\dots$, $y=\dots$ in terms of $u,v$. 2) $J=\det\begin{pmatrix}\partial x/\partial u&\partial x/\partial v\\\partial y/\partial u&\partial y/\partial v\end{pmatrix}$. 3) $f_{U,V}(u,v)=f_{X,Y}(x(u,v),y(u,v))\,\lvert J\rvert$. 4) Translate the domain. 5) Marginals by integrating. Classic: $U=X+Y$, $V=\frac X{X+Y}$ with exponentials; $Z=\frac XY$.
**F4 Gaussian vectors.** $X$ is Gaussian ⇔ every linear combination $a^tX$ is normal. Independent normal components ⇒ Gaussian vector; $AX+b$ of a Gaussian vector is Gaussian with mean $Am+b$ and covariance $A\Sigma A^t$. Density (if $\det\Sigma\ne0$): $\frac1{(2\pi)^{d/2}\sqrt{\det\Sigma}}e^{-\frac12(x-m)^t\Sigma^{-1}(x-m)}$. CF: $e^{iu^tm-\frac12u^t\Sigma u}$. **In a Gaussian vector: independent ⇔ uncorrelated ⇔ $\Sigma$ diagonal.** Classic trick question: two $\mathcal N(0,1)$ that do **not** form a Gaussian vector (Rademacher sign, or "$-Z$ outside $[-1,1]$").
**F5 Chapter 5** (in 4 of the 5 real finals; the usual questions are below).
- *Bound a probability*: rewrite as $\lvert X-EX\rvert<\varepsilon$, then Chebyshev $P(\lvert X-E X\rvert\ge\varepsilon)\le\frac{V(X)}{\varepsilon^2}$ (Markov $P(X\ge a)\le\frac{E X}a$ for $X\ge0$).
- *Show $X_n\to c$ in probability*: $E X_n\to c$ and $V X_n\to0$, then Chebyshev. The weak LLN proof is exactly this with $\bar X_n$: $V\bar X_n=\frac{\sigma^2}n$.
- *Show convergence in law*: limit of $\Phi_{X_n}$ with $(1+\frac an)^n\to e^a$ (binomial → Poisson), then recognize the CF.
- *Approximate a sum of many i.i.d.*: CLT, $S_n\approx\mathcal N(nm,n\sigma^2)$, standardize, read the table ($\Pi(1)=0.8413$, $\Pi(1.96)=0.975$, $\Pi(2)=0.9772$). Often followed by "compare with the Chebyshev bound".
- *Classify the modes*: a.s. ⇒ in probability ⇒ in law; $L^p$ ⇒ in probability; counterexample $P(X_n=n)=\frac1n$.

## Exam-day checklist

1. Name the law first (pattern 3), then use the tables. 2. Density questions: two points (≥0 and integral 1). 3. PGF: $V=G''(1)+G'(1)-G'(1)^2$. 4. CF: $E=-i\Phi'(0)$, $E(X^2)=-\Phi''(0)$. 5. Independent ⇒ products ($G$, $\Phi$, densities). 6. Stuck? Assume the previous result and keep going. 7. Write the **justification words**: "independent", "complete system", "by uniqueness of the CF", "even function".
