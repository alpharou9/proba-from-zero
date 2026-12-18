# Probability I (4DAS) — complete summary

**Exam:** written, theory, ~1h30 (the DS was 1h, 2 exercises, 20 pts). **Grading:** unknown this year (the module was restructured when BI merged with Data Science; the old module sheet said quizzes 20% + DS 30% + Exam 50%, the Blackboard page CC 40% + Exam 60%). **Syllabus:** Ch1 → Ch4 have material on Blackboard; the module sheet also lists **Ch5 (convergence, LLN, CLT)** with no material posted yet; it IS in the exam (full section at the end). Blue-print of every past DS: *1 exercise discrete (PGF) + 1 exercise continuous (density / characteristic function)*. Blue-print of the **real finals** 2018–2021 (Drive): 1h30, 3–4 exercises; a random pair / change of variables (the biggest), a Gaussian vector or discrete law + PGF, and a short Chapter 5 exercise (Chebyshev or CLT) — Ch5 was in 4 of the 5 finals. **Scope:** this year's Blackboard course (Ch1–4) plus the Chapter 5 the module sheet announces. Anything outside it is marked **EXTRA: not in this year's Blackboard course.**

> **How to read this sheet.** "**Use when:**" lines tell you which tool a question is asking for. ⚠ marks classic traps. *(course error)* marks a typo in the official slides or corrections. The errata list is at the very end.

## Chapter 1 — Fundamental tools for probability

### 1.1 Experiment, sample space, events
- **Random experiment:** mechanism with a definite outcome that cannot be predicted with certainty (coin, die, number of iPhones sold, defective items in a batch, running time of a machine).
- **Sample space $\Omega$:** set of all possible outcomes. Coin $\{H,T\}$; die $\{1,\dots,6\}$; clients in a queue $\{1,2,3,\dots\}$; running time $[0,a]$.
- **Event:** subset of $\Omega$; $\mathcal A$ = set of events. $A=\Omega$ certain, $A=\emptyset$ impossible, $\bar A=\Omega\setminus A$ complement, $A\cap B$ "A and B", $A\cup B$ "A or B".
- **Incompatible (disjoint):** $A\cap B=\emptyset$ (cannot happen simultaneously).
- **Complete system of events** (*système complet*, partition): $A_i\cap A_j=\emptyset$ for $i\ne j$ and $\bigcup_i A_i=\Omega$. Typical: $\{A,\bar A\}$; $\{Y=n\}_{n\in\mathbb N}$ for a discrete $Y$.

### 1.2 σ-algebra
A **σ-algebra** $\mathcal A$ on $\Omega$ is a class of subsets with: (1) $\Omega\in\mathcal A$; (2) stable by complement ($A\in\mathcal A\Rightarrow\bar A\in\mathcal A$); (3) stable by **countable** union ($A_n\in\mathcal A\ \forall n\Rightarrow\bigcup_n A_n\in\mathcal A$). Examples: $\mathcal P(\Omega)$ (all subsets, the largest, "discrete σ-algebra"); $\{\emptyset,A,\bar A,\Omega\}$. $(\Omega,\mathcal A)$ = measurable space.

### 1.3 Probability
A **probability** on $(\Omega,\mathcal A)$ is $P:\mathcal A\to[0,1]$ with $P(\Omega)=1$ and **σ-additivity**: for pairwise incompatible $A_1,A_2,\dots$: $P(\bigcup A_i)=\sum P(A_i)$. $(\Omega,\mathcal A,P)$ = probability space.
Properties: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ · $P(\bar A)=1-P(A)$ · $A\subset B\Rightarrow P(A)\le P(B)$ · $P(\emptyset)=0$.
> **Use when:** "at least one" → $1-P(\text{none})$.

### 1.4 Conditioning, total probability, Bayes, independence
- **Conditional probability** ($P(B)>0$): $\;P(A/B)=\dfrac{P(A\cap B)}{P(B)}$. It is a probability: $P(\bar A/B)=1-P(A/B)$. Product form: $P(A\cap B)=P(A/B)P(B)$.
- **Total probability formula (FPT):** $(A_i)$ complete system, $P(A_i)>0$:
$$P(B)=\sum_i P(B\cap A_i)=\sum_i P(B/A_i)P(A_i).$$
> **Use when:** the probability of $B$ depends on a "hidden state/cause" (risk class, assembly line, printer state, number of calls $Y=n$). **Also for discrete laws:** $P(Z=k)=\sum_n P(Z=k/Y=n)P(Y=n)$.
- **Bayes' formula:** $\;P(A_i/B)=\dfrac{P(B/A_i)P(A_i)}{\sum_j P(B/A_j)P(A_j)}=\dfrac{P(B/A_i)P(A_i)}{P(B)}$.
> **Use when:** you know $P(\text{effect}/\text{cause})$ and are asked $P(\text{cause}/\text{effect})$ ("the article is defective; probability it comes from line A").
- **Independence of events:** $P(A\cap B)=P(A)P(B)$ ⇔ (if $P(B)>0$) $P(A/B)=P(A)$. ⚠ Independent ≠ incompatible.
- **Mutual vs pairwise independence** (Ch4): $X_1,\dots,X_d$ mutually independent if $P(X_1\in I_1,\dots,X_j\in I_j)=\prod P(X_k\in I_k)$ for all intervals; mutual ⇒ pairwise, converse **false** (two fair tosses: "results differ", "1st is heads", "2nd is tails" are pairwise but not mutually independent).

### 1.5 Random variables (r.v., *v.a.*)
- **Definition:** $X:\Omega\to E$ **measurable**: $\forall B\in\mathcal B,\ X^{-1}(B)=\{\omega: X(\omega)\in B\}\in\mathcal A$. **Discrete** if $X(\Omega)$ finite or countable.
- **Law (distribution) of a discrete r.v.:** the numbers $p_k=P(X=x_k)$, $x_k\in X(\Omega)$, with $p_k\ge0$ and $\sum_k p_k=1$.
- **CDF** (*fonction de répartition*): $F_X(x)=P(X\le x)=\sum_{k\le x}P(X=k)$ (discrete), $=\int_{-\infty}^x f(y)\,dy$ (continuous).
  $P(X>a)=1-F_X(a)$ · $P(a<X\le b)=F_X(b)-F_X(a)$ · $F_X$ non-decreasing, $\lim_{-\infty}F=0$, $\lim_{+\infty}F=1$, right-continuous (continuous r.v.: continuous) · $X\overset{\mathcal L}=Y\iff F_X=F_Y$.
- **Independence of discrete r.v.:** $P(X=x,Y=y)=P(X=x)P(Y=y)$ for **all** $x,y$. One failing pair ⇒ not independent.

### 1.6 Expectation, variance, moments
| | Discrete | Continuous (density $f$) |
|---|---|---|
| $E(X)$ | $\sum_k k\,P(X=k)$ | $\int_{\mathbb R}x f(x)dx$ |
| $E(\varphi(X))$ (**transfer theorem**) | $\sum_k \varphi(k)P(X=k)$ | $\int_{\mathbb R}\varphi(x)f(x)dx$ |
| moment of order $p$ exists iff | $\sum \lvert x\rvert^pP(X=x)<\infty$ | $\int\lvert x\rvert^pf(x)dx<\infty$ |

- $V(X)=E[(X-E X)^2]=E(X^2)-E(X)^2\ \ge0$; $\sigma=\sqrt{V}$.
- $E(aX+b)=aE(X)+b$ · $E(X+Y)=E(X)+E(Y)$ (always) · $X\le Y$ a.s. ⇒ $E X\le EY$ · $V(aX+b)=a^2V(X)$ · $X\perp\!\!\!\perp Y\Rightarrow V(X+Y)=V(X)+V(Y)$.
- $E(\mathbf 1_A)=P(A)$. If the $p$-th moment exists, all moments $q\le p$ exist. Non-central moment $E(X^p)$; central moment $E[(X-EX)^p]$; $V$ = 2nd central moment.
- **Factorial moments trick** (discrete): $E(X^2)=E[X(X-1)]+E(X)$; $E(X^3)=E[X(X-1)(X-2)]+3E(X^2)-2E(X)$.
> **Use when:** $E(X^2)$ by direct sum is ugly ($k^2/k!$): compute $E[X(X-1)]$ instead, the $k(k-1)$ cancels with $k!$.

### 1.7 Usual discrete laws
- **Bernoulli trial:** 2 outcomes, success prob. $p$. **Bernoulli scheme $(n,p)$:** $n$ independent repetitions.

| Law | Model | $X(\Omega)$ | $P(X=k)$ | $E$ | $V$ |
|---|---|---|---|---|---|
| Bernoulli $\mathcal B(p)$ | 1 trial, $X=1$ if success | $\{0,1\}$ | $p^k(1-p)^{1-k}$ | $p$ | $p(1-p)$ |
| Binomial $\mathcal B(n,p)$ | **number of successes** in $n$ indep. trials | $\{0,\dots,n\}$ | $C_n^kp^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Geometric $\mathcal G(p)$ | **rank of 1st success** $X=\inf\{i: X_i=1\}$ | $\mathbb N^*$ | $(1-p)^{k-1}p$ | $\frac1p$ | $\frac{1-p}{p^2}$ |
| Poisson $\mathcal P(\lambda)$ | number of rare events | $\mathbb N$ | $e^{-\lambda}\frac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ |
| Negative binomial (TD) | rank of the $n$-th success | $\{n,n+1,\dots\}$ | $C_{m-1}^{n-1}p^n(1-p)^{m-n}$ | $\frac np$ | $\frac{n(1-p)}{p^2}$ |

- **Binomial = sum of Bernoullis:** $X=X_1+\dots+X_n$, $X_i$ i.i.d. $\mathcal B(p)$. $X_1\sim\mathcal B(n_1,p)\perp\!\!\!\perp X_2\sim\mathcal B(n_2,p)\Rightarrow X_1+X_2\sim\mathcal B(n_1+n_2,p)$.
- **Poisson approximation:** $n$ large, $p$ small: $\mathcal B(n,p)\approx\mathcal P(np)$. **Poisson stability:** $\mathcal P(\lambda)+\mathcal P(\mu)$ independent $=\mathcal P(\lambda+\mu)$.
- **Poisson thinning** (DS 22-23, series 1 Ex2, ch3 Ex1, ch2 application): $Y\sim\mathcal P(\lambda)$ and $Z/Y=n\sim\mathcal B(n,p)$ ⇒ $P(Z=k,Y=n)=C_n^kp^kq^{n-k}e^{-\lambda}\frac{\lambda^n}{n!}$ ($k\le n$) and $Z\sim\mathcal P(\lambda p)$ (and $Y-Z\sim\mathcal P(\lambda q)$).
> **Use when:** "a Poisson number of items, each independently has property X with prob. $p$".

### 1.8 Continuous r.v. and densities
- **Density:** $f\ge0$, measurable (piecewise continuous), $\int_{\mathbb R}f=1$. $X$ has density $f$ if $P(X\in]a,b[)=\int_a^bf(x)dx$. Then $P(X=x)=0$ for all $x$ (so $<$ or $\le$ does not matter).
- $F_X(x)=\int_{-\infty}^xf$; $F_X$ continuous, non-decreasing; $f=F_X'$ where $F_X$ is differentiable. If $X\ge0$: $F_X(x)=0$ for $x\le0$.
- **Independence (general):** $X\perp\!\!\!\perp Y$ iff $E[f(X)g(Y)]=E[f(X)]E[g(Y)]$ for all bounded measurable $f,g$. Independent ⇒ $\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)=0$ (converse false).

**Method A — "show that $f$ is a density"** (every DS): (1) $f\ge0$ (and piecewise continuous); (2) $\int_{\mathbb R}f=1$ — split where the formula changes ($x<0$ / $x\ge0$, $\lvert x\rvert$), use parts for $x e^{-\lambda x}$, parity for even $f$. To **find a constant** $k$: solve $\int f=1$.

**Method B — law of $Y=g(X)$ by the CDF** (series 1 Ex4-5, DS 22-23, ch2):
1. $Y(\Omega)$ = where $Y$ lives (e.g. $Y=e^X\ge1$, $Y=X^2\ge0$). Outside: $F_Y=0$ or $1$.
2. $F_Y(y)=P(g(X)\le y)$ → rewrite as an event on $X$: $P(X\le\ln y)=F_X(\ln y)$; $P(X^2\le y)=F_X(\sqrt y)-F_X(-\sqrt y)$; $P(X/\lambda\le y)=F_X(\lambda y)$; $P(\ln(1+\lvert X\rvert)\le t)=F(e^t-1)-F(1-e^t)$.
3. $f_Y=F_Y'$ (chain rule), then **recognize** the law.
- **Inverse transform:** $U\sim\mathcal U[0,1]$, $F$ a CDF ⇒ $Y=F^{-1}(U)$ has CDF $F$ (because $P(F^{-1}(U)\le y)=P(U\le F(y))=F(y)$). Used for simulation.
- **Survival function** $S(x)=P(X>x)=1-F(x)$. **Weibull** $(k,\lambda)$: $F(x)=1-e^{-(x/\lambda)^k}$, $f(x)=\frac k\lambda(\frac x\lambda)^{k-1}e^{-(x/\lambda)^k}$, $x\ge0$; $k=1$ ⇒ $\mathcal E(1/\lambda)$.

### 1.9 Usual continuous laws
| Law | Density | CDF | $E$ | $V$ |
|---|---|---|---|---|
| Uniform $\mathcal U[a,b]$ | $\frac1{b-a}\mathbf 1_{[a,b]}(x)$ | $\frac{x-a}{b-a}$ on $[a,b]$ (0 before, 1 after) | $\frac{a+b}2$ | $\frac{(b-a)^2}{12}$ |
| Exponential $\mathcal E(\lambda)$ | $\lambda e^{-\lambda x}\mathbf 1_{x\ge0}$ | $1-e^{-\lambda x}$ ($x\ge0$) | $\frac1\lambda$ | $\frac1{\lambda^2}$ |
| Normal $\mathcal N(m,\sigma^2)$ | $\frac1{\sigma\sqrt{2\pi}}e^{-\frac{(x-m)^2}{2\sigma^2}}$ | no closed form ($\Phi$ table) | $m$ | $\sigma^2$ |
| Cauchy $\mathcal C(0,a)$ | $\frac{a}{\pi(a^2+x^2)}$ | — | **does not exist** | — |
| Symmetric exp. (Laplace) $\lambda$ | $\frac\lambda2e^{-\lambda\lvert x\rvert}$ | — | $0$ | $\frac2{\lambda^2}$ |
| Gamma$(2,\lambda)$ (DS 22-23) | $\lambda^2xe^{-\lambda x}\mathbf 1_{x\ge0}$ | $1-e^{-\lambda x}(1+\lambda x)$ | $\frac2\lambda$ | $\frac2{\lambda^2}$ |

- **Normal:** symmetric about $x=m$, maximum $\frac1{\sigma\sqrt{2\pi}}$ at $x=m$. **Standard** $\mathcal N(0,1)$: $f(x)=\frac1{\sqrt{2\pi}}e^{-x^2/2}$. **Standardization:** $Z=\frac{X-m}\sigma\sim\mathcal N(0,1)$, i.e. $X\overset{\mathcal L}=\sigma Z+m$. **Stability:** independent $\mathcal N(m_1,\sigma_1^2)\pm\mathcal N(m_2,\sigma_2^2)=\mathcal N(m_1\pm m_2,\ \sigma_1^2+\sigma_2^2)$ (variances **add** even for a difference).
- **Exponential:** $\min(X_1,X_2)$ of independent $\mathcal E(\lambda_1),\mathcal E(\lambda_2)$ is $\mathcal E(\lambda_1+\lambda_2)$ (proof: $P(\min>x)=P(X_1>x)P(X_2>x)=e^{-(\lambda_1+\lambda_2)x}$). **Memoryless:** $P(X>s+t/X>s)=P(X>t)$.
> **Use when:** "device breaks as soon as one component fails" → $T=\min$ → use $P(T>t)=\prod P(X_i>t)$. "Still working after $x$ hours" → $P(X>x)=1-F(x)$.

## Chapter 2 — Generating function & characteristic function

### 2.1 Moments (Blackboard ch2-II)
$X$ has a first moment if $\int_\Omega\lvert X\rvert dP<\infty$; $E(X)=\int_\Omega X\,dP=\int_{\mathbb R}x\,dP_X$. **Transfer theorem:** $E(\varphi(X))=\int\varphi(x)\,dP_X$ ⇒ discrete $\sum\varphi(k)P(X=k)$, continuous $\int\varphi(x)f(x)dx$. $p$-th moment $E(X^p)$ exists if $X^p$ integrable; then lower ones exist. **Independence of $n$ r.v.:** $E[f_1(X_1)\cdots f_n(X_n)]=\prod E[f_i(X_i)]$; discrete: $P(X_1=x_1,\dots,X_n=x_n)=\prod P(X_i=x_i)$.

### 2.2 Probability generating function (PGF, *fonction génératrice*) — **in every DS**
For $X$ with values in $\mathbb N$:
$$G_X(z)=E(z^X)=\sum_{n\in X(\Omega)}P(X=n)z^n,\qquad -1\le z\le1 .$$
- Depends only on the law. Radius of convergence $\ge1$; $G_X\in C^\infty$ on $]-1,1[$. **Finite support** $\{0..m\}$ ⇒ $G_X$ is a **polynomial** of degree $m=\max X(\Omega)$.
- $G_X(1)=1$ (→ **find a constant**) · $G_X(0)=P(X=0)$.
- $G_X^{(n)}(z)=\sum_{k\ge n}\frac{k!}{(k-n)!}P(X=k)z^{k-n}$ ⇒ $\boxed{P(X=n)=\frac{G_X^{(n)}(0)}{n!}}$ (law from $G$). If $G^{(n)}(0)=0$ for all $n>N$, $X(\Omega)\subset\{0,\dots,N\}$.
- **Characterization:** $X\overset{\mathcal L}=Y\iff G_X=G_Y$ on $[-1,1]$.
- **Sum:** $X\perp\!\!\!\perp Y$ ⇒ $G_{X+Y}=G_XG_Y$ (⚠ converse false). **Shift:** $G_{X+c}(z)=z^cG_X(z)$ (e.g. $X_2=Y+2$ ⇒ $G_{X_2}=z^2G_Y$).
- **Moments:** $X$ has a $p$-th moment ⇔ $G_X$ is $p$ times differentiable at 1, and $G_X^{(p)}(1)=E[X(X-1)\cdots(X-p+1)]$. *Quiz App. III.2:* $X\sim\mathcal P(\lambda)$: $G'''(1)=\lambda^3=E[X(X-1)(X-2)]$ ⇒ $E(X^3)=\lambda^3+3(\lambda^2+\lambda)-2\lambda=\lambda^3+3\lambda^2+\lambda$.
$$\boxed{E(X)=G_X'(1)\qquad V(X)=G_X''(1)+G_X'(1)-\big(G_X'(1)\big)^2}$$
- **Random sum** (ch2 application): $N\sim\mathcal P(\lambda)$, $X_i$ i.i.d. $\mathcal B(p)$ independent of $N$, $Z=\sum_{i=1}^NX_i$: $G_Z(s)=E[(G_{X_1}(s))^N]=G_N(1-p+ps)=e^{\lambda p(s-1)}$ ⇒ $Z\sim\mathcal P(\lambda p)$.

| Law | $G_X(z)$ |
|---|---|
| $\mathcal B(p)$ | $1-p+pz$ |
| $\mathcal B(n,p)$ | $(1-p+pz)^n$ |
| $\mathcal G(p)$ on $\mathbb N^*$ | $\dfrac{pz}{1-(1-p)z}$, $\lvert z\rvert<\frac1{1-p}$ |
| $\mathcal P(\lambda)$ | $e^{\lambda(z-1)}$ |
| Negative binomial (rank of $n$-th success) | $\left(\dfrac{pz}{1-(1-p)z}\right)^n$ |
| $P(X=k)=\frac{p^k}{(1+p)^{k+1}}$ (TD, $E=p$, $V=p(p+1)$) | $\dfrac1{1+p-pz}$ |
| $P(Y=k)=(k+1)p^2(1-p)^k$ (DS 24-25) | $\left(\dfrac{p}{1-(1-p)z}\right)^2$ |

**Method C — PGF question chain:** (1) write $G_X(z)=\sum P(X=n)z^n$; (2) pull constants out, recognize $\sum x^n$ / $\sum nx^{n-1}$ / $\sum \frac{x^n}{n!}$ with $x$ = (something)·$z$; (3) $G(1)=1$ for constants; (4) law: expand the polynomial and read coefficients, or $G^{(n)}(0)/n!$; (5) $E=G'(1)$, $V=G''(1)+G'(1)-G'(1)^2$; (6) identify the law by comparing with the table.

### 2.3 Moment generating function (MGF)
$M_X(t)=E(e^{tX})$ where it exists. If it exists near 0: $M_X(0)=1$, $M_X^{(n)}(0)=E(X^n)$ ($M'(0)=E X$, $M''(0)=E X^2$), $M_{aX+b}(t)=e^{bt}M_X(at)$, $X\perp\!\!\!\perp Y\Rightarrow M_{X+Y}=M_XM_Y$.

### 2.4 Characteristic function (CF) — **in every DS**
$$\Phi_X(t)=E(e^{itX})=\sum_{n}e^{itn}P(X=n)\ \text{(discrete)}\;=\;\int_{\mathbb R}e^{itx}f(x)dx\ \text{(density)},\quad t\in\mathbb R .$$
- **Always exists.** $\Phi_X(0)=1$ (→ constant) · $\lvert\Phi_X(t)\rvert\le1$ · continuous · $\Phi_X(-t)=\overline{\Phi_X(t)}$ · **$X$ symmetric ($X\overset{\mathcal L}=-X$) ⇒ $\Phi_X$ real** (and even); conversely $\Phi$ real/even ⇒ $\Phi_{-X}(t)=\Phi_X(-t)=\Phi_X(t)$ ⇒ symmetric.
- **Uniqueness:** same CF ⇔ same law. ⇒ *identify a law by recognizing its CF.*
- **Affine:** $\Phi_{aX+b}(t)=e^{ibt}\Phi_X(at)$. **Sum:** $X\perp\!\!\!\perp Y\Rightarrow\Phi_{X+Y}=\Phi_X\Phi_Y$; $\Phi_{X-Y}=\Phi_X(t)\Phi_Y(-t)$.
- **Inversion:** if $\int_{\mathbb R}\lvert\Phi_X(t)\rvert dt<\infty$, $X$ has the density $f(x)=\frac1{2\pi}\int_{\mathbb R}e^{-itx}\Phi_X(t)\,dt$.
> **Use when:** "show that the density of $X$ is …" and you are given $\Phi$ (Cauchy $e^{-a\lvert t\rvert}$, $\frac{4}{4+t^2}$). Split $\int_{-\infty}^0+\int_0^{+\infty}$ because of $\lvert t\rvert$.
- **Moments:** $p$-th moment exists ⇒ $\Phi$ is $p$ times differentiable and $E(X^p)=\frac{\Phi^{(p)}(0)}{i^p}$. *Quiz App. VI.3:* $X\sim\mathcal E(\lambda)$, $\Phi=\frac{\lambda}{\lambda-it}$, $\Phi'''(t)=\frac{6i^3\lambda}{(\lambda-it)^4}$ ⇒ $E(X^3)=\frac{6}{\lambda^3}$ (in general $E(X^k)=\frac{k!}{\lambda^k}$).
$$\boxed{E(X)=-i\,\Phi_X'(0)\qquad V(X)=-\Phi_X''(0)+\big(\Phi_X'(0)\big)^2}$$
  **$\Phi$ not differentiable at 0 ⇒ no first moment** (Cauchy: $e^{-a\lvert t\rvert}$ has a corner at 0).

| Law | $\Phi_X(t)$ |
|---|---|
| $\mathcal B(p)$ / $\mathcal B(n,p)$ | $1-p+pe^{it}$ / $(1-p+pe^{it})^n$ |
| $\mathcal P(\lambda)$ | $e^{\lambda(e^{it}-1)}$ |
| Geometric on $\mathbb N^*$ / failures before 1st success | $\frac{pe^{it}}{1-(1-p)e^{it}}$ / $\frac{p}{1-(1-p)e^{it}}$ |
| $\mathcal U[0,1]$ / $\mathcal U[a,b]$ | $\frac{e^{it}-1}{it}$ / $\frac{e^{itb}-e^{ita}}{it(b-a)}$ ($=1$ at $t=0$) |
| $\mathcal U[-1,1]$ / $\mathcal U[-a,a]$ | $\frac{\sin t}t$ / $\frac{\sin at}{at}$ |
| $\mathcal E(1)$ / $\mathcal E(\lambda)$ | $\frac1{1-it}$ / $\frac{\lambda}{\lambda-it}$ |
| Gamma$(2,\lambda)$ = sum of 2 indep. $\mathcal E(\lambda)$ | $\left(\frac{\lambda}{\lambda-it}\right)^2$ |
| Laplace $\frac\lambda2e^{-\lambda\lvert x\rvert}$ | $\frac{\lambda^2}{\lambda^2+t^2}$ ($\lambda=1$: $\frac1{1+t^2}$) |
| Cauchy $\mathcal C(0,1)$ / $\mathcal C(x_0,a)$ | $e^{-\lvert t\rvert}$ / $e^{ix_0t}e^{-a\lvert t\rvert}$ |
| $\mathcal N(0,1)$ / $\mathcal N(m,\sigma^2)$ | $e^{-t^2/2}$ / $e^{itm}e^{-\sigma^2t^2/2}$ |
| $Z^2$ with $Z\sim\mathcal N(0,1)$ (chi-square, 1 degree) — **EXTRA** | $(1-2it)^{-1/2}$ |

- The $Z^2$ row is **EXTRA: not in this year's Blackboard course.** (chi-square is not in this year's chapter 2 list.)
- Stability read off the CF: $\mathcal C(a)+\mathcal C(b)=\mathcal C(a+b)$; $\alpha\,\mathcal C(a)=\mathcal C(\alpha a)$; $\mathcal N(m_1,\sigma_1^2)+\mathcal N(m_2,\sigma_2^2)=\mathcal N(m_1+m_2,\sigma_1^2+\sigma_2^2)$; $\frac1\lambda\mathcal E(1)=\mathcal E(\lambda)$; $\frac1\lambda\times$Laplace(1) $=$ Laplace($\lambda$).
- Useful integrals: $\int_{\mathbb R}\frac{e^{itx}}{1+x^2}dx=\pi e^{-\lvert t\rvert}$; $\int_{\mathbb R}\frac{e^{-itx}}{1+t^2}dt=\pi e^{-\lvert x\rvert}$.

**Method D — CF of a density:** (1) $\Phi(t)=\int e^{itx}f(x)dx$ on the support; (2) group exponents: $e^{itx}e^{-\lambda x}=e^{-(\lambda-it)x}$; (3) integrate like a real exponential; at $\infty$ the term $\to0$ because $\lvert e^{itx}\rvert=1$; (4) with $x e^{\dots}$ use parts; with $\lvert x\rvert$ split at 0; (5) simplify with conjugates. **Then** moments by $\Phi'(0)$, $\Phi''(0)$; law of $aX+b$ by the affine rule; law of a sum by the product.

## Chapter 3 — Real random vectors

### 3.1 Definitions and laws
- **Random vector** of dimension $d$: $X=(X_1,\dots,X_d):(\Omega,\mathcal A)\to(\mathbb R^d,\mathcal B(\mathbb R^d))$, each $X_i$ a real r.v. (measurable: $X^{-1}(B)\in\mathcal A$). $d=2$: **random pair/couple**.
- **Joint law:** $P_X(B)=P(X^{-1}(B))$, a probability on $\mathbb R^d$. **Marginal laws** = laws of the components. ⚠ Marginals do **not** determine the joint law.
- **Joint CDF:** $F_X(x_1,\dots,x_d)=P(X_1\le x_1,\dots,X_d\le x_d)$: increasing in each variable; $\to0$ if one $x_i\to-\infty$; $\to1$ if all $\to+\infty$; right-continuous; discontinuous where $P(X=x)>0$. **Marginal CDF:** $F_{X_i}(x_i)=F_X(+\infty,\dots,x_i,\dots,+\infty)$.

### 3.2 Discrete pair
- Joint law = table $p_{ij}=P(X=i,Y=j)$, $\sum_i\sum_jp_{ij}=1$ (→ constant).
- **Marginals:** $P(X=i)=\sum_jp_{ij}$ (row sums), $P(Y=j)=\sum_ip_{ij}$ (column sums).
- $F_{(X,Y)}(x,y)=\sum_{i\le x}\sum_{j\le y}p_{ij}$.
- **Conditional → joint:** $P(X=k,N=n)=P(X=k/N=n)P(N=n)$; then marginal by summing over $n$ (Poisson thinning).
- Example (Blackboard ch3): $X\in\{-2,0,1\}$, $Y\in\{-1,1,2\}$, rows $(0.2,0.2,\alpha)$, $(0.1,0.1,0.05)$, $(0.2,0,0.1)$: $\alpha=0.05$, $P(X=-2)=0.45$, $P(X=0)=0.25$, $P(X=1)=0.3$.

### 3.3 Continuous pair (vector with density)
- $f_X\ge0$, $\int_{\mathbb R^d}f_X=1$. $F_X(x)=\int_{-\infty}^{x_1}\cdots\int_{-\infty}^{x_d}f_X$; $f_X=\frac{\partial^dF_X}{\partial x_1\cdots\partial x_d}$ where $f$ is continuous.
- **Marginal densities:** $f_X(x)=\int_{\mathbb R}f_{(X,Y)}(x,y)\,dy$, $f_Y(y)=\int_{\mathbb R}f_{(X,Y)}(x,y)\,dx$ (joint ⇒ marginals, not the reverse). ⚠ Keep the domain: on $0<x<y$, $f_X(x)=\int_x^\infty$, $f_Y(y)=\int_0^y$.
- **Probability of a region:** $P((X,Y)\in D)=\iint_Df$. **Law of $Z=X/Y$** (or $X+Y$…): $F_Z(z)=\iint_{\{x/y\le z\}}f$, then $f_Z=F_Z'$. Example: $f=e^{-(x+y)}$ on $\mathbb R_+^2$ ⇒ $F_Z(z)=1-\frac1{1+z}$, $f_Z(z)=\frac1{(1+z)^2}$, $z>0$.
- Example: $f=\frac1{2\pi}e^{-(x^2+y^2)/2}$ ⇒ $X,Y\sim\mathcal N(0,1)$; $f=e^{-(x+y)}\mathbf 1_{x,y\ge0}$ ⇒ $X,Y\sim\mathcal E(1)$.

### 3.4 Moments of a vector
- **Transfer theorem:** $E(g(X))=\sum g(x)P(X=x)$ or $\int_{\mathbb R^d}g(x)f_X(x)dx$. E.g. $E(XY)=\sum_{i,j}ij\,p_{ij}$ or $\iint xy\,f(x,y)$.
- **Expectation vector:** $E(X)=(E X_1,\dots,E X_d)$.
- **Covariance:** $\mathrm{cov}(X,Y)=E[(X-EX)(Y-EY)]=E(XY)-E(X)E(Y)$; $=0$ ⇒ *uncorrelated*. Properties: $\mathrm{cov}(aX+b,cY+d)=ac\,\mathrm{cov}(X,Y)$; bilinear $\mathrm{cov}(X+Y,Z)=\mathrm{cov}(X,Z)+\mathrm{cov}(Y,Z)$; symmetric; $\mathrm{cov}(X,X)=V(X)$; $V(X+Y)=V(X)+V(Y)+2\mathrm{cov}(X,Y)$; $V(\sum X_i)=\sum V(X_i)+2\sum_{i<j}\mathrm{cov}(X_i,X_j)$.
- **Covariance matrix:** $\Sigma_X=(\mathrm{cov}(X_i,X_j))_{i,j}$ (variances on the diagonal) $=E[(X-EX)(X-EX)^t]=E(XX^t)-E(X)E(X)^t$. Properties: $\Sigma_{\alpha X}=\alpha^2\Sigma_X$; $\Sigma_{u+X}=\Sigma_X$; symmetric; positive semi-definite (eigenvalues $\ge0$); $Y=AX\Rightarrow\Sigma_Y=A\Sigma_XA^t$. Pair: $\Sigma=\begin{pmatrix}V(X)&\mathrm{cov}\\\mathrm{cov}&V(Y)\end{pmatrix}$.

### 3.5 Independence of components
$X_1,\dots,X_d$ independent **iff** any of: $F_X=\prod F_{X_i}$ · (discrete) $P(X=k)=\prod P(X_i=k_i)$ for all $k$ · (density) $f_X(x)=\prod f_{X_i}(x_i)$ for all $x$. **Consequences:** $h_i(X_i)$ independent; $E(\prod X_i)=\prod E(X_i)$; $\mathrm{cov}(X_i,X_j)=0$; $\Sigma$ diagonal; $V(\sum X_i)=\sum V(X_i)$. ⚠ Uncorrelated ⇏ independent: $X\sim\mathcal U[-1,1]$, $\mathrm{cov}(X,X^2)=E(X^3)-E(X)E(X^2)=0$ but $X,X^2$ dependent.
> **Use when / quick test:** density of the form $g(x)h(y)$ **on a product domain** (rectangle like $\mathbb R_+^2$, $[-1,1]^2$) ⇒ independent. Domain $0<x<y$ (triangle) ⇒ **not** independent. Discrete: find one cell with $p_{ij}\ne P(X=i)P(Y=j)$ ⇒ not independent.

### 3.6 Change of variables (Jacobian)
- $g:U\to V$ is a **$C^k$-diffeomorphism** if bijective with $g$ and $g^{-1}$ of class $C^k$.
- **Theorem:** $X$ with density $f_X$, $Y=g(X)$ ⇒
$$f_Y(y)=f_X\big(g^{-1}(y)\big)\,\big\lvert J_{g^{-1}}(y)\big\rvert\,\mathbf 1_V(y),\qquad J_{g^{-1}}=\det\Big(\frac{\partial g_j^{-1}}{\partial y_k}\Big).$$
**Method E:** (1) write $(u,v)=g(x,y)$; (2) **invert**: $x=\dots$, $y=\dots$ in terms of $u,v$; (3) Jacobian of the inverse, take $\lvert\cdot\rvert$; (4) plug into $f$; (5) **transform the domain** (e.g. $0<x<y$ with $x=v$, $y=u+v$ ⇒ $u>0,v>0$); (6) marginals / independence of $(U,V)$.
- Example: $(X,Y)$ i.i.d. $\mathcal N(0,1)$, $U=\frac{X+Y}{\sqrt2}$, $V=\frac{X-Y}{\sqrt2}$: $\lvert J\rvert=1$, $f_{(U,V)}=\frac1{2\pi}e^{-(u^2+v^2)/2}$ (rotation keeps the standard Gaussian).

## Chapter 4 — Gaussian vectors

- **Definition:** $X=(X_1,\dots,X_d)$ is **Gaussian** if **every** linear combination $a^tX=\sum a_iX_i$ is normal (constants count as $\mathcal N(m,0)$). Example: $X\sim\mathcal N(0,1)$, $(X,2X)$ is Gaussian.
- Components of a Gaussian vector are Gaussian. ⚠ **Converse false:** $Z\sim\mathcal N(0,1)\perp\!\!\!\perp Y$ Rademacher ($\pm1$ w.p. $\frac12$): $X_2=YZ\sim\mathcal N(0,1)$ (via $F_{X_2}=F_Z$ by symmetry) but $P(Z+YZ=0)=\frac12$, so $Z+YZ$ is not normal (a continuous law gives 0 to a point) ⇒ $(Z,YZ)$ not Gaussian.
> **Use when:** "show $X$ is not Gaussian" → find a linear combination with an atom ($P(\cdot=c)>0$) or a non-normal law.
- **Parameters:** mean vector $m=(E X_i)$, covariance matrix $\Sigma=(\mathrm{cov}(X_i,X_j))$; they **characterize** the law: $X\sim\mathcal N_d(m,\Sigma)$. **Standard:** $\mathcal N_d(0,I_d)$ (centered, uncorrelated, variance 1).
- **Affine transformation:** $Z\sim\mathcal N_n(m,\Sigma)$, $A\in M_{d,n}$, $b\in\mathbb R^d$ ⇒ $AZ+b\sim\mathcal N_d(Am+b,\ A\Sigma A^t)$. From standard: $AZ+b\sim\mathcal N_d(b,AA^t)$ *(slide writes $A^2$ — course error)*. Linear images of Gaussian vectors are Gaussian.
- **CF of a random vector:** $\varphi_X(u)=E(e^{iu^tX})$. **Gaussian:** $\varphi_X(u)=e^{iu^tm}\,e^{-\frac12u^t\Sigma u}$.
- **Density** (if $\Sigma$ invertible, $\det\Sigma\ne0$): $f_X(x)=\Big(\frac1{\sqrt{2\pi}}\Big)^d\frac1{\sqrt{\det\Sigma}}e^{-\frac12(x-m)^t\Sigma^{-1}(x-m)}$. Diagonal $\Sigma=\mathrm{diag}(\sigma_1^2,\sigma_2^2)$: $f=\prod\frac1{\sigma_i\sqrt{2\pi}}e^{-(x_i-m_i)^2/2\sigma_i^2}$.
- **Independence (Gaussian vectors only!):** mutual ⇔ pairwise; components independent ⇔ **uncorrelated** ⇔ $\Sigma$ **diagonal** ⇔ $\varphi_X(u)=\prod\varphi_{X_i}(u_i)$.
**Method F (Application 2-3):** (1) build $\Sigma$ with bilinearity: $V(Y+Z)$, $\mathrm{cov}(Y+Z,Y-Z)=V(Y)-V(Z)$; (2) $\det\Sigma\ne0$ ⇒ density; (3) $u^t\Sigma u$ for the CF; (4) "independent" for linear combos of a Gaussian vector ⇔ cov $=0$ → solve for an unknown covariance. E.g. $V(X_1)=4,V(X_2)=1$, $2X_1+X_2\perp\!\!\!\perp X_1-3X_2$ ⇒ $\mathrm{cov}=2\cdot4-6c+c-3=5-5c=0$ ⇒ $c=1$; then $\mathrm{cov}(X_1+X_2,2X_1-5X_2)=8-5-3=0$ ⇒ $Y_1,Y_2$ independent ($Y=AX$ is Gaussian).
- **Coins example (mutual vs pairwise):** see 1.4.

## Chapter 5 — Modes of convergence, LLN, CLT (**in the exam**; not on Blackboard, but the teacher's own French slides of 2020-21 are in the Drive and match this section)

**The teacher's slides** (*Chapitre V : Modes de convergence d'une suite de variables aléatoires réelles*, 29 slides, 4 DS & INFINI 2020-21) cover: a.s., in probability, $L^p$, in law, weak and strong LLN, CLT. French words you will see: *convergence presque sûre (p.s.)* = almost sure; *en probabilité* = in probability; *en moyenne* = in $L^1$; *en moyenne quadratique* = in $L^2$; *en loi* = in law; *loi faible / forte des grands nombres (L.f.G.N / L.F.G.N)* = weak / strong LLN; *théorème limite central (T.L.C)* = CLT; *inégalité de Tchebitchev* = Chebyshev; *i.i.d.* = *indépendantes et identiquement distribuées*.
**5.1 Inequalities** (the tools for every "bound" or "show it tends to 0" question)
- **Markov:** $X\ge0$, $a>0$: $P(X\ge a)\le\frac{E(X)}a$. More generally $P(\lvert X\rvert\ge a)\le\frac{E\lvert X\rvert^p}{a^p}$.
- **Bienaymé–Chebyshev:** $P(\lvert X-E X\rvert\ge\varepsilon)\le\frac{V(X)}{\varepsilon^2}$; equivalently $P(\lvert X-EX\rvert<\varepsilon)\ge1-\frac{V(X)}{\varepsilon^2}$.

> Use when: "give an upper/lower bound", "without knowing the law", "show $P(\lvert\cdot\rvert>\varepsilon)\to0$". Rewrite the interval as $\lvert X-E X\rvert<\varepsilon$ first ($64<S<96$ with $E S=80$ ⇒ $\varepsilon=16$).

**5.2 The four modes** ($X_n$, $X$ on the same $\Omega$)
- **Almost sure (a.s., *presque sûre*):** $P(\{\omega: X_n(\omega)\to X(\omega)\})=1$. **EXTRA: not in this year's Blackboard course.** **Borel–Cantelli test:** if $\sum_n P(\lvert X_n-X\rvert\ge\varepsilon)<\infty$ for every $\varepsilon>0$, then $X_n\to X$ a.s. If the $X_n$ are independent and the sum is $+\infty$ for some $\varepsilon$, then $X_n\not\to X$ a.s. Example: independent $X_n\sim\mathcal B(\frac1n)$: $\sum\frac1n=\infty$, so not a.s.
- **In probability:** $\forall\varepsilon>0$, $P(\lvert X_n-X\rvert>\varepsilon)\xrightarrow[n\to\infty]{}0$.
- **In $L^p$ (the slides take $p\ge1$):** $E\lvert X_n-X\rvert^p\to0$; $L^q$ ⇒ $L^p$ when $q\ge p$, so $L^2$ ⇒ $L^1$ ($p=2$: "in quadratic mean").
- **In law (*en loi*):** $F_{X_n}(x)\to F_X(x)$ at every point where $F_X$ is continuous. **Lévy:** ⇔ $\Phi_{X_n}(t)\to\Phi_X(t)$ for all $t$. Integer-valued: ⇔ $P(X_n=k)\to P(X=k)$ for all $k$. **EXTRA: not in this year's Blackboard course.** Also ⇔ $E[f(X_n)]\to E[f(X)]$ for every bounded continuous $f$.
- **Implications:** a.s. ⇒ in probability ⇒ in law; $L^p$ ⇒ in probability; in law to a **constant** $c$ ⇒ in probability to $c$. The other directions are false in general.
- **Counterexample:** $P(X_n=n)=\frac1n$, $P(X_n=0)=1-\frac1n$: $X_n\to0$ in probability ($P(\lvert X_n\rvert>\varepsilon)=\frac1n$) but $E(X_n)=1$, so **not** in $L^1$.
- **More from the slides:**
  - **Continuous function:** if $X_n\to X$ a.s. (or in probability) and $h$ is continuous, then $h(X_n)\to h(X)$ the same way. Example: $\frac1{X_n}\to\frac1X$ if $P(X=0)=0$.
  - **Monotone convergence:** $0\le X_n$ increasing ⇒ $\lim E(X_n)=E(\lim X_n)$. **Dominated convergence:** $X_n\to X$ a.s. and $\lvert X_n\rvert\le Y$ with $E(Y)<\infty$ ⇒ $\lim E(X_n)=E(X)$.
  - **In law with densities:** if $f_{X_n}(x)\to f_X(x)$ for all $x$, then $X_n\to X$ in law.
  - **The slides' 5 examples** (Ex 37 of the exercise sheet): $Y_n=n\,\mathbf 1_{\{X\le1/n\}}$, $X\sim\mathcal U[0,1]$: a.s. to $0$, not in $L^1$ ($E Y_n=1$). Independent $X_n\sim\mathcal B(\frac1n)$: to $0$ in probability, not a.s. $X_n=\mathbf 1_{A_n}$ with $P(A_n)\to0$: to $0$ in every $L^p$ ($E\lvert X_n\rvert^p=P(A_n)$). $(-1)^nX$, $X\sim\mathcal N(0,1)$: to $X$ in law, not in probability.

> Method G, "show $X_n\to c$ in probability": compute $E(X_n)$ and $V(X_n)$; if $E(X_n)\to c$ and $V(X_n)\to0$, this is $L^2$ convergence ($E(X_n-c)^2=V(X_n)+(E X_n-c)^2\to0$) and hence convergence in probability. Or use Chebyshev directly, or compute $P(\lvert X_n-c\rvert>\varepsilon)$ if the law is simple.
> Method H, "show $X_n\to X$ in law": compute $\Phi_{X_n}(t)$ (or $G_{X_n}$, or $F_{X_n}$), take the limit using $(1+\frac an)^n\to e^a$, and recognize a known CF. Example: $\mathcal B(n,\frac\lambda n)$: $\Phi=\left(1+\frac{\lambda(e^{it}-1)}n\right)^n\to e^{\lambda(e^{it}-1)}$ ⇒ $\mathcal P(\lambda)$ (the Poisson approximation of Ch 1).

**5.3 Laws of large numbers** ($X_1,X_2,\dots$ i.i.d., mean $m$, $\bar X_n=\frac{X_1+\dots+X_n}n$)
- **Weak LLN:** $\bar X_n\to m$ in probability. Proof when $V(X_1)=\sigma^2<\infty$: $E\bar X_n=m$, $V\bar X_n=\frac{\sigma^2}n$, Chebyshev ⇒ $P(\lvert\bar X_n-m\rvert\ge\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}\to0$. **Learn this proof**: it is the classic exam question.
- **Strong LLN:** $E\lvert X_1\rvert<\infty$ ⇒ $\bar X_n\to m$ almost surely.
- The slides' **"Chinese problem"** (Ex 38): couples have children until the first boy; the proportion of boys is $\frac N{X_1+\dots+X_N}=\frac1{\bar X_N}\to\frac1{E X}=\frac12$ a.s. (strong LLN + $h(x)=\frac1x$ continuous).
- Frequency: $X_i\sim\mathcal B(p)$ ⇒ $F_n=\frac{S_n}n\to p$ ("the frequency tends to the probability").

> Use when: "average of $n$ i.i.d.", "frequency", "how many trials so that $P(\lvert\bar X_n-m\rvert\ge\varepsilon)\le\alpha$?": Chebyshev gives $n\ge\frac{\sigma^2}{\alpha\varepsilon^2}$.

**5.4 Central limit theorem (CLT, *TCL*)** — i.i.d., mean $m$, variance $\sigma^2\in]0,\infty[$, $S_n=X_1+\dots+X_n$:
$$\frac{S_n-nm}{\sigma\sqrt n}=\frac{\bar X_n-m}{\sigma/\sqrt n}\xrightarrow{\text{law}}\mathcal N(0,1),\quad\text{so for large }n:\ S_n\approx\mathcal N(nm,n\sigma^2),\ \bar X_n\approx\mathcal N\!\left(m,\tfrac{\sigma^2}n\right).$$
- Proof idea (CF): $\Phi_{(S_n-nm)/\sigma\sqrt n}(t)=\left(1-\frac{t^2}{2n}+o(\frac1n)\right)^n\to e^{-t^2/2}$.
- **Normal approximations:** $\mathcal B(n,p)\approx\mathcal N(np,np(1-p))$ (rule of thumb $np\ge5$ and $n(1-p)\ge5$); $\mathcal P(\lambda)\approx\mathcal N(\lambda,\lambda)$ for large $\lambda$. **Continuity correction** for integer variables: $P(a\le S\le b)\approx P(a-0.5\le N\le b+0.5)$.
- **Table values to know:** $\Pi(1)=0.8413$, $\Pi(1.645)=0.95$, $\Pi(1.96)=0.975$, $\Pi(2)=0.9772$, $\Pi(2.58)=0.995$; $P(\lvert Z\rvert\le z)=2\Pi(z)-1$; $\Pi(-z)=1-\Pi(z)$ ($\Pi$ = CDF of $\mathcal N(0,1)$).

> Use when: "sum/average of many (≥30) i.i.d.", "approximate", "a total over 100 items". Steps: (1) $m$ and $\sigma^2$ of **one** variable; (2) $E S_n=nm$, $V S_n=n\sigma^2$; (3) standardize; (4) read the table. Chebyshev gives a guaranteed but rough bound; the CLT gives an approximate but sharp value. Exams often ask for both and a comparison.

## Tools seen in the real finals 2018–2021 (from an old students' Drive)

These came up in old ESPRIT finals. Each one was checked against this year's Blackboard course: the ones marked EXTRA are not in it, the others are in it but only practised in the finals. Learn the recipe; each takes 5 minutes.

- **Density of a sum** $Z=X+Y$. **In the course (Chapter 3):** change of variables $U=X+Y$, $V=X$, then the marginal $f_U(u)=\int f_{(U,V)}(u,v)\,dv$. **EXTRA: not in this year's Blackboard course.** The shortcut formula for $X\perp\!\!\!\perp Y$ with densities: $f_Z(z)=\int_{\mathbb R}f_X(x)\,f_Y(z-x)\,dx$ (convolution), or the CDF route $F_Z(z)=\iint_{\{x+y\le z\}}f$, then $f_Z=F_Z'$. Results to know: two $\mathcal U[0,1]$ ⇒ **triangle** $f_Z(z)=z$ on $[0,1]$, $2-z$ on $[1,2]$; two $\mathcal E(\lambda)$ ⇒ $f_Z(z)=\lambda^2ze^{-\lambda z}$, $z>0$ (Gamma$(2,\lambda)$).
> Use when: "determine the density of $X+Y$" (finals Jan 2018, June 2018, revision series 2021). ⚠ The bounds of $x$ depend on $z$: draw the line $x+y=z$ in the domain.
- **Min / max of $n$ i.i.d.** (in the course: Chapter 1 proves $\min(X_1,X_2)\sim\mathcal E(\lambda_1+\lambda_2)$ with this same trick) with CDF $F$: $F_{\min}(x)=1-(1-F(x))^n$, $F_{\max}(x)=F(x)^n$; densities $nf(1-F)^{n-1}$ and $nfF^{n-1}$. Example: $Z_n=\min(U_1..U_n)$, $U_i\sim\mathcal U[0,1]$: $P(Z_n>\varepsilon)=(1-\varepsilon)^n\to0$ ⇒ $Z_n\to0$ in probability (final June 2018).
- **Joint CDF route** (in the course: Chapter 3 defines the joint CDF and $f=\frac{\partial^2F}{\partial x\,\partial y}$) for $(U,V)=g(X,Y)$: $F_{(U,V)}(u,v)=P(U\le u,V\le v)=\iint_{\{\dots\}}f$, then $f_{(U,V)}=\dfrac{\partial^2F}{\partial u\,\partial v}$. The final Jan 2021 asks this **and then** the Jacobian method for the same $(U,V)$ (they must agree).
- **Find $\Sigma$ from an independence condition** (Gaussian vector): "$2X_1+X_2$ and $X_1-3X_2$ are independent" ⇒ their covariance is $0$; expand by bilinearity: $2V(X_1)-5\,\mathrm{cov}(X_1,X_2)-3V(X_2)=0$ ⇒ solve for $\mathrm{cov}$ (final Jan 2021: $V_1=4$, $V_2=1$ ⇒ $\mathrm{cov}=1$).
- **Gaussian-integral trick**: an integral of $e^{-\frac12(\text{quadratic})}$ is a normal probability in disguise. Complete the square, then use $\int_a^be^{-(x-m)^2/2}dx=\sqrt{2\pi}\,[\Pi(b-m)-\Pi(a-m)]$. Example (final Jan 2018): $x^2-4x=(x-2)^2-4$ ⇒ $\int_1^2e^{-\frac12(x^2-4x)}dx=e^2\sqrt{2\pi}\,(\Pi(0)-\Pi(-1))=e^2\sqrt{2\pi}\,(\Pi(1)-\frac12)\approx6.3214$.
- **Conditional density** (only in the final Jan 2018). **EXTRA: not in this year's Blackboard course.** $f_{X/Y=y}(x)=\dfrac{f_{(X,Y)}(x,y)}{f_Y(y)}$ for $f_Y(y)>0$; $E(X/Y=y)=\int x\,f_{X/Y=y}(x)\,dx=\varphi(y)$; then $E(X/Y)=\varphi(Y)$ (a random variable). Example: $f=e^{-y}$ on $0<x<y$ ⇒ $f_Y(y)=ye^{-y}$, $X/Y=y\sim\mathcal U[0,y]$, $E(X/Y)=\frac Y2$.
- **Chebyshev with neighbours that are dependent** (final Jan 2018): $Y_i=X_iX_{i-1}$ (Bernoulli $p$). $Y_i,Y_{i+1}$ share $X_i$ (dependent), $Y_i,Y_{i+2}$ do not (independent). $V(\sum Y_i)=\sum V(Y_i)+2\sum\mathrm{cov}(Y_i,Y_{i+1})$ with $V(Y_i)=p^2(1-p^2)$, $\mathrm{cov}(Y_i,Y_{i+1})=p^3-p^4$ ⇒ $V(S_n)\le\frac kn\to0$ ⇒ $S_n=\frac1n\sum Y_i\to p^2$ in probability.
- **Rayleigh law** $f(x)=xe^{-x^2/2}$, $x\ge0$ (final June 2018). The name is **EXTRA: not in this year's Blackboard course.** The questions only use Chapter 1 methods: $Y=X^2\sim\mathcal E(\frac12)$ (CDF method), $E(X)=\sqrt{\pi/2}$, $V(X)=2-\frac\pi2$.

## One-page decision card
| The question says… | Do this |
|---|---|
| "identify the law of X" (counting successes in $n$ trials) | $X=\sum$ Bernoullis ⇒ $\mathcal B(n,p)$, then $E=np$, $V=np(1-p)$ |
| "probability that … at least one" | $1-P(X=0)$ |
| "given that … deduce $P(\cdot)$" / hidden state | total probability formula (name the complete system!) |
| "it is defective, probability it came from A" | Bayes |
| "show $P(X=n)=\dots$" from a story | translate $\{X=n\}$ into a sequence (S…SE), multiply by independence, count arrangements ($C$) |
| "$Y\sim\mathcal P(\lambda)$, each one independently…" | $P(Z=k/Y=n)$ binomial → joint → sum over $n\ge k$, shift $m=n-k$, $e^x$ series ⇒ $\mathcal P(\lambda p)$ |
| "find $k$/$a$/$\beta$/$c$" | $\sum P=1$, $\int f=1$, $G(1)=1$ or $\Phi(0)=1$ |
| "generating function", "deduce $E$, $V$" | Method C; $E=G'(1)$, $V=G''(1)+G'(1)-G'(1)^2$ |
| "deduce $P(X=1),P(X=2)$ from $G$" | $P(X=n)=G^{(n)}(0)/n!$ (or expand as polynomial) |
| "characteristic function of … deduce $E(X)$" | Method D; $E=-i\Phi'(0)$, $V=-\Phi''(0)+\Phi'(0)^2$ |
| "$\Phi$ given, show the density is …" | inversion formula, split at 0 |
| "does $X$ have a mean?" | $\Phi$ not differentiable at 0, or $\int\lvert x\rvert f=\infty$ |
| "law of $Y=aX+b$", "law of $X+Y$ (indep.)" | $\Phi_{aX+b}=e^{ibt}\Phi_X(at)$; product of CFs; recognize the table |
| "law of $Y=g(X)$" (not affine) | Method B (CDF) then derive |
| "draw the density, deduce the mean is 0" | symmetric about 0 ⇒ $E=0$ |
| "joint law / marginals / independent?" (pair) | table sums or $\int f\,dy$; product test |
| "covariance matrix" | $V$ on diagonal, $\mathrm{cov}=E(XY)-EXEY$ off-diagonal |
| "density of $(U,V)=g(X,Y)$" | Method E (inverse, Jacobian, domain) |
| "Gaussian vector?" / "independent?" | every linear combination normal; for Gaussian vectors cov $=0$ ⇔ independent |
| "bound", "at least / at most … without the law" | Markov / Chebyshev (5.1) |
| "show $X_n\to c$ in probability" | $E X_n\to c$, $V X_n\to0$ + Chebyshev (Method G) |
| "show $X_n\to X$ in law" | limit of $\Phi_{X_n}$, $(1+\frac an)^n\to e^a$ (Method H) |
| "sum of many i.i.d., approximate $P$" | CLT: $S_n\approx\mathcal N(nm,n\sigma^2)$, standardize, table |
| "density of $X+Y$" (independent, with densities) | change of variables $U=X+Y$, $V=X$, then the marginal of $U$ (Ch3); draw $x+y=z$. Convolution formula: **EXTRA** |
| "min / max of $n$ i.i.d." | $P(\min>x)=(1-F)^n$, $P(\max\le x)=F^n$ |
| "$aX_1+bX_2$ and $cX_1+dX_2$ independent, find $\Sigma$" | their cov $=0$, expand by bilinearity |

## Errata found in the official material (so you are not confused)
1. Ch1 slides: "$V[aX+b]=a^2E[X]$" → **$a^2V[X]$**. σ-algebra written with "$A_1,\dots,A_n$" → **countable** union.
2. Ch1 mice/antibody application: slides give $P(A/B)=\frac23$, $P(\bar A/\bar B)=\frac47$ (**correct**). The Blackboard page mixes events ($\frac35,\frac13,\frac12$).
3. Series 1 correction: $E(X)=50\times0.95=$ **47.5** (not 47); $P(X\le48)=1-[P(X=49)+P(X=50)]$ (brackets); $P(X=50)=0.95^{50}\approx$ **0.077**; Ex2 result $X\sim\mathcal P(2)$ ($\frac{2^ke^{-2}}{k!}$); Ex3 Q5 uses $\lambda=3$ — with $\lambda=2$: $P(X>5)=e^{-5/2}\approx$ **0.082**; Ex4: $Y\le t\iff1-e^t\le X\le e^t-1$.
4. DS 23-24 correction: $V(X)=G''(1)+G'(1)-(G'(1))^2=e(3-e)$ (sign typo in the text, final value correct).
5. Ch2 Blackboard corollary "Consider $X\sim\mathcal N(0,1)$ … $e^{itm}e^{-t^2\sigma^2/2}$" → $X\sim\mathcal N(m,\sigma^2)$. Correction Ex 2: "$X\sim\mathcal E(\lambda)$" means Poisson $\mathcal P(\lambda)$.
6. Ch4: standard case $X\sim\mathcal N_d(b,A^2)$ → **$\mathcal N_d(b,AA^t)$**. Application 3 Q2: $Y$ is Gaussian because $Y=AX$; the zero covariance shows $Y_1\perp\!\!\!\perp Y_2$.
7. DS 21-22 correction: the second $P(C/E_0)=\frac12$ is $P(C/E_1)$. Series 2 correction: "$V[X(X-1)]$" is $V[X]=\frac{e(e-2)}{(e-1)^2}$.
8. Drive, correction of the final Jan 2021: Ex 1 Q2 the density's exponent should be $-\frac16x_1^2+\frac13x_1x_2-\frac23x_2^2$ (sign of the cross term, $x_2^2$ term missing); Ex 3 Q2 the sum starts at $k=0$; method 2 has $(\frac34)^{15-k}$, not $(\frac14)^{15-k}$; Ex 4 "$S_n\sim\mathcal N(n,n)$" is only an approximation for large $n$.
9. Drive, correction of the revision series Jan 2021: Ex 1 third line is $P(N_1\cap N_2)$; Ex 2 $F_X(x)=P(X\le x)$; **Ex 5 conclusion is wrong**: a limit in law cannot depend on $n$. Correct: $T_n\to1$ (LLN) and $\sqrt n\,(T_n-1)\to\mathcal N(0,1)$ in law.
10. Drive, Chapter V quiz (Google Form, 2021): Q7 key says $X_n\to1$ in law; **correct is $0$** ($P(X_n=0)\to1$). Q9 "$S_n\to\mathcal N(n,n)$" is an abuse of notation: $\frac{S_n-n}{\sqrt n}\to\mathcal N(0,1)$. Q10 has no key; correct: "we cannot conclude".
11. Drive, correction of the March 2019 exam: Ex 2 Q1 the interval for $\frac12-p$ is $[-\frac12,\frac12]$ (result $p\in[0,\frac13]$ unchanged).
12. Drive, teacher's Chapter 5 slides (2020-21): the CLT slide writes $\frac{\bar X_n-nm}{\sigma\sqrt n}$; it should be $\frac{S_n-nm}{\sigma\sqrt n}$ (or $\frac{\bar X_n-m}{\sigma/\sqrt n}$). Proposition 3 says "in law **iff** $f_n\to f_X$"; only "$f_n\to f_X$ ⇒ in law" is true. The series 5 correction, Ex 3, ends with the same wrong "$S_n\to\mathcal N(1,\frac1{\sqrt n})$" as item 9.
