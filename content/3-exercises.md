# Probability I — exercise sheet (easy → exam level)

Do them **in order**. ★ = warm-up, ★★ = course level, ★★★ = DS/exam level. Try each one for 10–15 minutes before looking at the solution (they are all at the end, with every step written out). After this sheet, redo the official series 1–3 and the 4 DS **without** looking at the corrections.

## Level 1 — warm-up (prerequisites + Chapter 1)

**Ex 1 ★ (events).** A fair die is rolled. $A$ = "even result", $B$ = "result $\ge4$". Compute $P(A\cup B)$ and $P(A/B)$. Are $A$ and $B$ independent?

**Ex 2 ★ (binomial).** An urn has 4 white and 6 black balls. We draw 3 balls **with replacement**. $X$ = number of white balls. (a) Identify the law of $X$. (b) $P(X=0)$, $P(X=2)$, $P(X\ge1)$. (c) $E(X)$, $V(X)$.

**Ex 3 ★ (counting: draws without replacement).** Same urn as Ex 2 (4 white, 6 black), but now we take 3 balls **at once** (without replacement). $X$ = number of white balls. (a) How many different draws are possible? (b) $P(X=0)$, $P(X=2)$, $P(X\ge1)$. (c) The law of $X$ and $E(X)$. Compare with Ex 2.

**Ex 4 ★ (a discrete law with a constant).** $X$ takes the values $0,1,2,3$ with $P(X=k)=c(k+1)$. (a) Find $c$. (b) $E(X)$, $V(X)$. (c) $F_X(1.5)$ and $P(X>1)$.

**Ex 5 ★ (total probability + Bayes).** Machine $M_1$ makes 70% of the parts, 2% of them defective; $M_2$ makes 30%, 5% defective. A part is picked at random. (a) $P(D)$ that it is defective. (b) It is defective: probability it comes from $M_2$?

**Ex 6 ★ (a density).** $f(x)=c\,x$ for $x\in[0,2]$, $0$ otherwise. (a) Find $c$. (b) $F_X$. (c) $P(X>1)$. (d) $E(X)$, $V(X)$.

**Ex 7 ★ (course applications, not solved in the slides).** (a) The duration $X$ (hours) of a phone call follows $\mathcal U[0,1]$. Probability that the call lasts at least 10 min; at most 45 min; between 20 and 40 min. (b) A component's lifetime (h) follows $\mathcal E(0.05)$. $P(X<100)$, $P(X>250)$, mean lifetime.

## Level 2 — Chapter 1, the usual laws

**Ex 8 ★★ (Poisson).** The number of e-mails received per hour is $X\sim\mathcal P(3)$. Compute $P(X=0)$, $P(X\le2)$, $P(X\ge1)$.

**Ex 9 ★★ (geometric).** A coin gives heads with probability $\frac13$. It is tossed until the first heads; $X$ = number of tosses. (a) $X(\Omega)$ and the law. (b) $P(X=3)$, $P(X>3)$. (c) $E(X)$, $V(X)$. (d) Now $Y$ = number of tosses until the **second** heads. Show that $P(Y=k)=(k-1)\left(\frac13\right)^2\left(\frac23\right)^{k-2}$ for $k\ge2$, and give $E(Y)$.

**Ex 10 ★★ (recurrence — asynchronous work Ex 2).** $X$ has values in $\mathbb N$ with $P(X=n)=\frac4nP(X=n-1)$ for $n\ge1$. (a) Law of $X$. (b) $F_X(2)$. (c) $E(X)$.

**Ex 11 ★★ (two components — course slides 47-48).** A component's lifetime (months) $X\sim\mathcal E(\lambda)$ with $P(X\ge1)=0.4$. (a) $\lambda$ and the density. (b) $P(X>2)$. (c) $P(X>5\,/\,X>3)$; what do you notice? (d) A device has two independent such components and breaks as soon as one fails; $T$ = its lifetime. Law of $T$, $P(T>3)$, $E(T)$.

**Ex 12 ★★ (simulation of an exponential).** $U\sim\mathcal U[0,1]$, $\lambda>0$, $Y=-\frac1\lambda\ln U$. Find $F_Y$ and recognize the law of $Y$.

**Ex 13 ★★ (law of a square).** $X\sim\mathcal U[-1,1]$, $Y=X^2$. Find $F_Y$, $f_Y$ and $E(Y)$.

**Ex 14 ★★ (normal law and the table).** A mark $X$ follows $\mathcal N(12,4)$ (mean $12$, **variance** $4$). Table: $\Pi(1)=0.8413$, $\Pi(1.5)=0.9332$, $\Pi(2)=0.9772$. (a) $P(X\le14)$. (b) $P(X>15)$. (c) $P(10\le X\le14)$. (d) $P(X<9)$. (e) Find $a$ such that $P(X\le a)=0.9772$.

## Level 3 — Chapter 2 (generating & characteristic functions)

**Ex 15 ★★ (PGF → law).** $G_X(z)=k(2+z)^2$. (a) $k$. (b) Law of $X$ (two methods). (c) $E(X)$, $V(X)$ from $G_X$. (d) Recognize the law.

**Ex 16 ★★ (law → PGF).** $P(X=k)=\left(\frac12\right)^{k+1}$, $k\in\mathbb N$. (a) Check it is a law. (b) $G_X$. (c) $E(X)$, $V(X)$.

**Ex 17 ★★ (sum).** $X\sim\mathcal P(2)$ and $Y\sim\mathcal P(3)$ are independent. Using PGFs find the law of $S=X+Y$ and $P(S=1)$.

**Ex 18 ★★ (CF → moments).** $X\sim\mathcal E(2)$. Compute $\Phi_X$ from the definition, then $E(X)$ and $V(X)$ from $\Phi_X$.

**Ex 19 ★★ (affine + sum, normal).** $X\sim\mathcal N(0,1)$, $Y=3X-1$. (a) $\Phi_Y$ and the law of $Y$. (b) $Z\sim\mathcal N(1,7)$ independent of $Y$: law of $Y+Z$.

**Ex 20 ★★ (inversion, Cauchy).** $\Phi_X(t)=e^{-3\lvert t\rvert}$. (a) Why does $X$ have a density? Compute it. (b) Does $X$ have a mean?

**Ex 21 ★★ (symmetry).** $f(x)=\frac34(1-x^2)$ on $[-1,1]$. (a) Check it is a density. (b) Without computing, why is $E(X)=0$ and $\Phi_X$ real? (c) $V(X)$.

## Level 4 — Chapter 3 (random vectors)

**Ex 22 ★★ (discrete table).** $P(X=0,Y=0)=0.1$, $P(X=0,Y=1)=0.2$, $P(X=1,Y=0)=0.3$, $P(X=1,Y=1)=a$. (a) $a$. (b) Marginals. (c) Independent? (d) $E$ vector, covariance matrix, $V(X+Y)$.

**Ex 23 ★★ (product density).** $f(x,y)=kxy$ on $[0,1]^2$. (a) $k$. (b) Marginals; independence. (c) $P(X\le Y)$. (d) $\mathrm{cov}(X,Y)$. (e) Joint CDF $F(x,y)=P(X\le x,Y\le y)$ for $(x,y)\in[0,1]^2$; check that $\frac{\partial^2F}{\partial x\,\partial y}=f$.

**Ex 24 ★★ (triangle).** $f(x,y)=2$ on $0<x<y<1$. (a) Marginals. (b) Independent? (c) Covariance matrix.

**Ex 25 ★★★ (Jacobian).** $X,Y$ i.i.d. $\mathcal E(1)$. $U=X+Y$, $V=\frac X{X+Y}$. (a) Joint density of $(U,V)$. (b) Laws of $U$ and $V$. (c) Are $U,V$ independent?

## Level 5 — Chapter 4 (Gaussian vectors)

**Ex 26 ★★ (building a Gaussian vector).** $Y,Z$ i.i.d. $\mathcal N(0,1)$, $X=(X_1,X_2)=(Y+2Z,\,2Y-Z)$. (a) Why is $X$ Gaussian? (b) $\Sigma$. (c) Are $X_1,X_2$ independent? (d) Density and CF of $X$.

**Ex 27 ★★★ (not a Gaussian vector).** $Z\sim\mathcal N(0,1)$, $X_2=Z$ if $\lvert Z\rvert\le1$ and $X_2=-Z$ if $\lvert Z\rvert>1$. (a) Show $X_2\sim\mathcal N(0,1)$. (b) Compute $P(Z+X_2=0)$. (c) Is $(Z,X_2)$ a Gaussian vector?

**Ex 28 ★★★ (independence by covariance).** $X=(X_1,X_2)$ centered Gaussian, $V(X_1)=1$, $V(X_2)=2$, $\mathrm{cov}(X_1,X_2)=\frac12$. (a) Find $a$ such that $X_1$ and $X_2-aX_1$ are independent. (b) Law of $X_2-aX_1$. (c) Does $X$ have a density?

**Ex 29 ★★★ (a Gaussian vector given by its density — exam type).** $(X,Y)$ has the density $f(x,y)=c\,\exp\left(-\frac12\left(2x^2-2xy+y^2\right)\right)$ on $\mathbb R^2$. (a) Show that $(X,Y)$ is a centered Gaussian vector: find $\Sigma^{-1}$, then $\Sigma$ and $c$. (b) Laws of $X$ and $Y$. Are they independent? (c) $V=Y-X$. Write $(X,V)=A\,(X,Y)$, find the law of $(X,V)$, and say whether $X$ and $V$ are independent. (d) The characteristic function of $(X,Y)$.

## Level 6 — Chapter 5 (convergence, LLN, CLT)

Table: $\Pi(1)=0.8413$, $\Pi(1.96)=0.975$, $\Pi(2)=0.9772$.

**Ex 30 ★ (Markov, Chebyshev).** $X\ge0$ with $E(X)=10$ and $V(X)=4$. Bound $P(X\ge20)$ (Markov), $P(\lvert X-10\rvert\ge5)$, and give a lower bound for $P(6<X<14)$.

**Ex 31 ★★ (in probability but not in $L^1$).** $P(X_n=n)=\frac1n$, $P(X_n=0)=1-\frac1n$. (a) Show $X_n\to0$ in probability. (b) Compute $E(X_n)$. Does $X_n\to0$ in $L^1$?

**Ex 32 ★★ (convergence in law with the CF).** (a) $X_n\sim\mathcal B(n,\frac\lambda n)$: show $X_n\to\mathcal P(\lambda)$ in law. (b) $Y_n\sim\mathcal N(\frac1n,1+\frac1n)$: show $Y_n\to\mathcal N(0,1)$ in law.

**Ex 33 ★★ (LLN, how many trials).** A fair die is thrown $n$ times; $\bar X_n$ = mean of the results. (a) $E(X_1)$, $V(X_1)$; what does $\bar X_n$ converge to? (b) With Chebyshev, find $n$ so that $P(\lvert\bar X_n-3.5\rvert\ge0.1)\le0.05$. (c) Same question with the CLT. Compare.

**Ex 34 ★★★ (CLT).** 100 bulbs, used one after the other, have i.i.d. lifetimes $\sim\mathcal E(\lambda)$ with mean 1000 h; $T$ = total lifetime. (a) $E(T)$, $V(T)$. (b) Approximate $P(T>110\,000)$. (c) A coin is tossed 400 times; approximate $P(\text{between 190 and 210 heads})$.

**From the teacher's own Chapter 5 material** (French slides and series n°5, 2020-21, found in the old students' Drive). The teacher's series 5 Ex 2 is Ex 32(a) above, done with $P(X_n=k)$ instead of the CF.

**Ex 35 ★★ (series 5, Ex 1).** For $n\ge1$, $f_n(x)=n^2x\,e^{-n^2x^2/2}$ for $x>0$ and $0$ otherwise. (a) Show that $f_n$ is a density. (b) $X_n$ has density $f_n$. Show that $X_n\to0$ in probability. (c) Compute $E(X_n^2)$ and deduce that $X_n\to0$ in $L^2$ (which gives (b) again).

**Ex 36 ★★★ (series 5, Ex 3 — also in the revision series 2021).** $X_1,\dots,X_n$ are i.i.d. with density $f_X(x)=\exp\left(-(x-a)-e^{-(x-a)}\right)$, $x\in\mathbb R$ ($a\ge0$ fixed). Let $Y_i=e^{-(X_i-a)}$. (a) Find the law of $Y_i$. (b) Study the convergence of $S_n=\frac1n\sum_{i=1}^nY_i$.

**Ex 37 ★★ (the slides' examples: why the modes are different).** (a) $X\sim\mathcal U[0,1]$; $Y_n=n$ if $X\le\frac1n$, $Y_n=0$ otherwise. Show $Y_n\to0$ almost surely, then in probability. Compute $E(Y_n)$: does $Y_n\to0$ in $L^1$? (b) $Z\sim\mathcal N(0,1)$, $W_n=(-1)^nZ$. Show $W_n\to Z$ in law but not in probability.

**Ex 38 ★★ (the slides' "Chinese problem", strong LLN).** At each birth, a boy has probability $\frac12$, independently. Every couple has children until the first boy, then stops. $X$ = number of children of a couple. (a) Law of $X$ and $E(X)$. (b) $N$ couples have $X_1,\dots,X_N$ children. Write the proportion $P_N$ of boys among all the children. (c) Limit of $P_N$ when $N\to\infty$?

<div class="pb"></div>

## Level 7 — exam level, Chapters 1–4 (full DS-style problems)

**Ex 39 ★★★ (Poisson thinning, ~10 pts).** The number of customers entering a shop in one hour is $N\sim\mathcal P(\lambda)$. Each customer buys something with probability $p$, independently ($q=1-p$). $X$ = number of buyers, $Y=N-X$.
1. For $n\in\mathbb N$, give $P(X=k\,/\,N=n)$ (discuss $k\le n$, $k>n$).
2. Deduce $P(X=k,N=n)$.
3. With the total probability formula, show $X\sim\mathcal P(\lambda p)$.
4. Compute $G_X$ and deduce $E(X)$ and $V(X)$.
5. Show that $X$ and $Y$ are independent.
6. Another way (course, Chapter 2): $X=\sum_{i=1}^{N}B_i$ with $B_i\sim\mathcal B(p)$ i.i.d. and independent of $N$. Use $G_X(z)=G_N\left(G_B(z)\right)$ to find $G_X$ again.

**Ex 40 ★★★ (density + CF, ~10 pts).** $f(x)=c\,e^{-2\lvert x\rvert}$, $x\in\mathbb R$.
1. Find $c$. 2. Sketch $f$; deduce $E(X)$. 3. Show $\Phi_X(t)=\frac{4}{4+t^2}$. 4. Deduce $V(X)$. 5. $Y=2X$: $\Phi_Y$, then the density of $Y$ (use $\int_{\mathbb R}\frac{e^{-ity}}{1+t^2}dt=\pi e^{-\lvert y\rvert}$). 6. $X_1,X_2$ independent copies of $X$: $\Phi_{X_1-X_2}$ and $V(X_1-X_2)$.

**Ex 41 ★★★ (random pair, ~10 pts).** $f(x,y)=k\,e^{-x}$ on $0<y<x$, $0$ elsewhere.
1. $k$. 2. Marginal densities; recognize them. 3. Independent? 4. $U=X-Y$, $V=Y$: density of $(U,V)$; laws of $U$, $V$; independent? 5. Covariance matrix of $(X,Y)$. 6. $P(X>2Y)$.

# Solutions (every step, written for a beginner)

**How to read these solutions.** Each solution has the same parts:

- **Tool**: the definition or formula used, written out in full, so you never have to look it up.
- **Steps**: one small move per line. No step is skipped, even the easy arithmetic.
- **Answer**: what to write as the final result on an exam paper.
- **Trap** (when there is one): the mistake students usually make.

If a step does not make sense, find the "Tool" in `2-summary.pdf` or `1-prerequisites-from-zero.pdf` and read it before going on.

## Level 1

### Ex 1 — events on a die

**Tool.**

- For equally likely outcomes: $P(A)=\dfrac{\text{number of outcomes in }A}{\text{number of all outcomes}}$.
- Union: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. We subtract $P(A\cap B)$ because the outcomes in both $A$ and $B$ were counted twice.
- Conditional probability: $P(A/B)=\dfrac{P(A\cap B)}{P(B)}$ = "probability of $A$ when we already know $B$ happened".
- Independence: $A$ and $B$ are independent $\iff P(A\cap B)=P(A)\,P(B)$.

**Steps.**

1. The sample space is $\Omega=\{1,2,3,4,5,6\}$: 6 equally likely outcomes.
2. Write the events as sets: $A=\{2,4,6\}$ (even), $B=\{4,5,6\}$ ($\ge4$).
3. $A\cap B$ = outcomes in both lists = $\{4,6\}$.
4. Count: $P(A)=\frac36=\frac12$, $P(B)=\frac36=\frac12$, $P(A\cap B)=\frac26=\frac13$.
5. Union: $P(A\cup B)=\frac12+\frac12-\frac13=1-\frac13=\frac23$.
   Check by counting: $A\cup B=\{2,4,5,6\}$, 4 outcomes, $\frac46=\frac23$ ✓.
6. Conditional: $P(A/B)=\dfrac{1/3}{1/2}=\frac13\times\frac21=\frac23$.
   Meaning: among $\{4,5,6\}$, two of the three are even.
7. Independence test: $P(A)P(B)=\frac12\times\frac12=\frac14$, but $P(A\cap B)=\frac13$. Since $\frac14\ne\frac13$, they are not independent.

> **Answer.** $P(A\cup B)=\frac23$, $P(A/B)=\frac23$. $A$ and $B$ are **not independent** (knowing $B$ changes the chance of $A$ from $\frac12$ to $\frac23$).

**Trap.** "Independent" is not the same as "disjoint". Disjoint means $A\cap B=\emptyset$. Independent means the product formula holds.

### Ex 2 — binomial law

**Tool.**

- **Binomial law** $\mathcal B(n,p)$: $X$ counts the successes in $n$ independent trials, each a success with the same probability $p$.
- $P(X=k)=C_n^k\,p^k(1-p)^{n-k}$ for $k=0,1,\dots,n$, where $C_n^k=\dfrac{n!}{k!\,(n-k)!}$ is the number of ways to choose which $k$ trials are the successes.
- $E(X)=np$ and $V(X)=np(1-p)$.

**Steps.**

1. One draw is the trial. "Success" = the ball is white. $p=\frac{4}{4+6}=\frac4{10}=0.4$.
2. The draws are **with replacement**: the urn is the same each time, so the draws are independent and $p$ stays $0.4$.
3. There are $n=3$ draws, and $X$ counts the white balls, i.e. the successes. So $X\sim\mathcal B(3,0.4)$ and $X$ takes the values $0,1,2,3$.
4. $P(X=0)$: $C_3^0=1$, so $P(X=0)=1\times0.4^0\times0.6^3=0.6\times0.6\times0.6=0.216$.
5. $P(X=2)$: $C_3^2=\frac{3!}{2!\,1!}=\frac{6}{2}=3$. So $P(X=2)=3\times0.4^2\times0.6^1=3\times0.16\times0.6=0.288$.
6. $P(X\ge1)$: "at least one" = everything except "none". So $P(X\ge1)=1-P(X=0)=1-0.216=0.784$.
7. $E(X)=np=3\times0.4=1.2$. $V(X)=np(1-p)=3\times0.4\times0.6=0.72$.

> **Answer.** $X\sim\mathcal B(3,\,0.4)$. $P(X=0)=0.216$, $P(X=2)=0.288$, $P(X\ge1)=0.784$, $E(X)=1.2$, $V(X)=0.72$.

**Trap.** Without replacement the draws are not independent and the law is not binomial (it is hypergeometric: see Ex 3).

### Ex 3 — draws without replacement (counting)

**Tool.**

- **Finite probability space with equally likely outcomes:** $P(A)=\dfrac{\text{number of favourable outcomes}}{\text{number of possible outcomes}}=\dfrac{\lvert A\rvert}{\lvert\Omega\rvert}$.
- Taking $k$ objects **at once** out of $n$ (order does not matter): $C_n^k=\dfrac{n!}{k!\,(n-k)!}$ ways.
- Choices made one after the other **multiply** (choose the white balls, then the black ones).

**Steps.**

1. (a) An outcome is a set of 3 balls out of 10, so $\lvert\Omega\rvert=C_{10}^3=\frac{10\times9\times8}{3\times2\times1}=120$. All 120 sets are equally likely.
2. (b) $\{X=0\}$: the 3 balls are all black, chosen among the 6 black ones: $C_6^3=\frac{6\times5\times4}{6}=20$ ways. $P(X=0)=\frac{20}{120}=\frac16\approx0.167$.
3. $\{X=2\}$: 2 white among 4 **and** 1 black among 6: $C_4^2\times C_6^1=6\times6=36$ ways. $P(X=2)=\frac{36}{120}=0.3$.
4. $P(X\ge1)=1-P(X=0)=1-\frac16=\frac56\approx0.833$.
5. (c) The same idea for every $k$: $P(X=k)=\dfrac{C_4^k\,C_6^{3-k}}{C_{10}^3}$ (the **hypergeometric** law).
   - $X=1$: $C_4^1C_6^2=4\times15=60$, so $\frac{60}{120}=0.5$.
   - $X=3$: $C_4^3C_6^0=4$, so $\frac4{120}\approx0.033$.
   - Check: $20+60+36+4=120$ ✓.
6. $E(X)=0\times\frac{20}{120}+1\times\frac{60}{120}+2\times\frac{36}{120}+3\times\frac4{120}=\frac{60+72+12}{120}=\frac{144}{120}=1.2$.
7. Compare with Ex 2 (with replacement, $\mathcal B(3,0.4)$): the mean is the same, $1.2$, but the probabilities differ ($P(X=0)=0.167$ here, $0.216$ there). Without replacement the draws are not independent, so the law is not binomial.

> **Answer.** $120$ draws; $P(X=0)=\frac16$, $P(X=2)=0.3$, $P(X\ge1)=\frac56$; law $\frac16,\frac12,\frac3{10},\frac1{30}$ on $\{0,1,2,3\}$ (hypergeometric); $E(X)=1.2$, as in Ex 2.

**Trap.** Count the same way on top and at the bottom. If you count ordered draws ($10\times9\times8=720$), the favourable cases must be ordered too. Mixing the two gives wrong answers.

### Ex 4 — find the constant of a discrete law

**Tool.**

- A list $P(X=k)$ is a probability law $\iff$ every $P(X=k)\ge0$ **and** $\sum_k P(X=k)=1$.
- $E(X)=\sum_k k\,P(X=k)$, $\;E(X^2)=\sum_k k^2P(X=k)$, $\;V(X)=E(X^2)-[E(X)]^2$ (König's formula).
- The CDF is $F_X(x)=P(X\le x)$.

**Steps.**

1. Write the 4 probabilities: $P(X=0)=c\cdot1$, $P(X=1)=c\cdot2$, $P(X=2)=c\cdot3$, $P(X=3)=c\cdot4$.
2. They must add up to 1: $c+2c+3c+4c=10c=1$, so $c=\frac1{10}$. With $c>0$ they are all $\ge0$ ✓.
3. The law is $P(X=0)=0.1$, $P(X=1)=0.2$, $P(X=2)=0.3$, $P(X=3)=0.4$. Check: $0.1+0.2+0.3+0.4=1$ ✓.
4. $E(X)=0\times0.1+1\times0.2+2\times0.3+3\times0.4=0+0.2+0.6+1.2=2$.
5. $E(X^2)=0^2\times0.1+1^2\times0.2+2^2\times0.3+3^2\times0.4=0+0.2+1.2+3.6=5$.
6. $V(X)=E(X^2)-[E(X)]^2=5-2^2=5-4=1$.
7. $F_X(1.5)=P(X\le1.5)$. The values $\le1.5$ are $0$ and $1$. So $F_X(1.5)=0.1+0.2=0.3$.
8. $P(X>1)$: the values $>1$ are $2$ and $3$, so $P(X>1)=0.3+0.4=0.7$. (Same as $1-P(X\le1)=1-0.3$.)

> **Answer.** $c=\frac1{10}$; $E(X)=2$, $V(X)=1$; $F_X(1.5)=0.3$, $P(X>1)=0.7$.

**Trap.** $V(X)=E(X^2)-E(X)^2$, not $E(X^2)-E(X)$. A variance can never be negative: if you find one, there is a mistake.

### Ex 5 — total probability and Bayes

**Tool.**

- **Complete system**: events $M_1,M_2$ that cannot happen together and of which one always happens.
- **Total probability formula**: $P(D)=P(D/M_1)P(M_1)+P(D/M_2)P(M_2)$.
- **Bayes' formula** (turns the condition around): $P(M_2/D)=\dfrac{P(D/M_2)\,P(M_2)}{P(D)}$.

**Steps.**

1. Translate the text. $M_1$ = "made by machine 1", $M_2$ = "made by machine 2", $D$ = "defective".
   - $P(M_1)=0.7$ and $P(M_2)=0.3$.
   - "2% of them defective" is about the parts **of $M_1$**, so it is conditional: $P(D/M_1)=0.02$. Likewise $P(D/M_2)=0.05$.
2. Every part comes from exactly one machine, so $\{M_1,M_2\}$ is a complete system.
3. Total probability:

   $$P(D)=0.02\times0.7+0.05\times0.3=0.014+0.015=0.029$$
4. Bayes:

   $$P(M_2/D)=\frac{P(D/M_2)P(M_2)}{P(D)}=\frac{0.05\times0.3}{0.029}=\frac{0.015}{0.029}=\frac{15}{29}\approx0.517$$

> **Answer.** (a) $P(D)=0.029$ (2.9% of all parts). (b) $P(M_2/D)=\frac{15}{29}\approx0.517$.

**Trap.** In Bayes, the numerator is one of the two terms you already added in step 3. Reuse it: here it is $0.015$.

### Ex 6 — a density with a constant

**Tool.**

- $f$ is a probability density $\iff f(x)\ge0$ for all $x$ **and** $\int_{-\infty}^{+\infty}f(x)\,dx=1$.
- CDF: $F_X(x)=\int_{-\infty}^xf(t)\,dt$, and $P(X>a)=1-F_X(a)$.
- $E(X)=\int x f(x)\,dx$, $\;E(X^2)=\int x^2f(x)\,dx$, $\;V(X)=E(X^2)-E(X)^2$.
- Antiderivative: $\int x^n\,dx=\frac{x^{n+1}}{n+1}$.

**Steps.**

1. $f(x)=cx$ on $[0,2]$. There $x\ge0$, so $f\ge0$ requires $c\ge0$.
2. $f$ is $0$ outside $[0,2]$, so the integral over $\mathbb R$ is the integral over $[0,2]$:

   $$\int_0^2cx\,dx=c\left[\frac{x^2}2\right]_0^2=c\left(\frac42-0\right)=2c$$
3. $2c=1$, so $c=\frac12$, and $f(x)=\frac x2$ on $[0,2]$.
4. CDF in three zones:
   - $x<0$: there is no density to the left of $x$, so $F(x)=0$.
   - $0\le x\le2$: $F(x)=\int_0^x\frac t2\,dt=\left[\frac{t^2}4\right]_0^x=\frac{x^2}4$.
   - $x>2$: all the mass is to the left of $x$, so $F(x)=1$.
   Check that the zones join: $F(0)=0$ and $F(2)=\frac44=1$ ✓.
5. $P(X>1)=1-F(1)=1-\frac14=\frac34$.
6. $E(X)=\int_0^2x\cdot\frac x2\,dx=\int_0^2\frac{x^2}2\,dx=\left[\frac{x^3}6\right]_0^2=\frac86=\frac43$.
7. $E(X^2)=\int_0^2x^2\cdot\frac x2\,dx=\int_0^2\frac{x^3}2\,dx=\left[\frac{x^4}8\right]_0^2=\frac{16}8=2$.
8. $V(X)=2-\left(\frac43\right)^2=2-\frac{16}9=\frac{18}9-\frac{16}9=\frac29$.

> **Answer.** $c=\frac12$. $F(x)=0$ for $x<0$, $\frac{x^2}4$ for $0\le x\le2$, $1$ for $x>2$. $P(X>1)=\frac34$, $E(X)=\frac43$, $V(X)=\frac29$.

### Ex 7 — uniform and exponential laws

**Tool.**

- **Uniform** $\mathcal U[a,b]$: density $\frac1{b-a}$ on $[a,b]$. For $[0,1]$: $F(x)=x$ on $[0,1]$, so $P(c\le X\le d)=d-c$.
- **Exponential** $\mathcal E(\lambda)$: density $\lambda e^{-\lambda x}$ for $x\ge0$, $F(x)=1-e^{-\lambda x}$, $P(X>x)=e^{-\lambda x}$, $E(X)=\frac1\lambda$.

**Steps (a).**

1. $X$ is in **hours**, so convert the minutes: $10\text{ min}=\frac{10}{60}=\frac16$ h, $45\text{ min}=\frac34$ h, $20\text{ min}=\frac13$ h, $40\text{ min}=\frac23$ h.
2. "At least 10 min": $P(X\ge\frac16)=1-F(\frac16)=1-\frac16=\frac56$.
3. "At most 45 min": $P(X\le\frac34)=F(\frac34)=\frac34$.
4. "Between 20 and 40 min": $P(\frac13\le X\le\frac23)=F(\frac23)-F(\frac13)=\frac23-\frac13=\frac13$.

**Steps (b).** Here $\lambda=0.05$.

1. $P(X<100)=F(100)=1-e^{-0.05\times100}=1-e^{-5}\approx1-0.0067=0.9933$.
2. $P(X>250)=e^{-0.05\times250}=e^{-12.5}\approx3.7\times10^{-6}$ (almost 0).
3. Mean lifetime: $E(X)=\frac1\lambda=\frac1{0.05}=20$ hours.

> **Answer.** (a) $\frac56$, $\frac34$, $\frac13$. (b) $\approx0.9933$, $\approx3.7\times10^{-6}$, $20$ h.

**Trap.** Mixing up minutes and hours. Always convert to the unit of $X$ first.

## Level 2

### Ex 8 — Poisson law

**Tool.** **Poisson** $\mathcal P(\lambda)$: $P(X=k)=e^{-\lambda}\dfrac{\lambda^k}{k!}$ for $k=0,1,2,\dots$; $E(X)=V(X)=\lambda$. Remember $0!=1$ and $\lambda^0=1$.

**Steps.** Here $\lambda=3$.

1. $P(X=0)=e^{-3}\frac{3^0}{0!}=e^{-3}\approx0.0498$.
2. $P(X=1)=e^{-3}\frac{3^1}{1!}=3e^{-3}$, and $P(X=2)=e^{-3}\frac{3^2}{2!}=\frac92e^{-3}=4.5e^{-3}$.
3. $P(X\le2)=P(X=0)+P(X=1)+P(X=2)=e^{-3}(1+3+4.5)=8.5e^{-3}\approx8.5\times0.0498\approx0.423$.
4. $P(X\ge1)=1-P(X=0)=1-e^{-3}\approx0.950$.

> **Answer.** $P(X=0)\approx0.0498$, $P(X\le2)\approx0.423$, $P(X\ge1)\approx0.950$.

### Ex 9 — geometric law

**Tool.**

- **Geometric** $\mathcal G(p)$: $X$ = number of the trial with the **first** success.
- $X(\Omega)=\{1,2,3,\dots\}$, $P(X=k)=(1-p)^{k-1}p$, $E(X)=\frac1p$, $V(X)=\frac{1-p}{p^2}$.

**Steps.**

1. Values: the first heads can come at toss 1, 2, 3, …, so $X(\Omega)=\mathbb N^*=\{1,2,3,\dots\}$.
2. $\{X=k\}$ means: tails at tosses $1,\dots,k-1$, then heads at toss $k$. The tosses are independent, so we multiply: $P(X=k)=\underbrace{\tfrac23\times\cdots\times\tfrac23}_{k-1\text{ times}}\times\tfrac13=\left(\tfrac23\right)^{k-1}\tfrac13$. This is $\mathcal G(\frac13)$.
3. $P(X=3)=\left(\frac23\right)^2\times\frac13=\frac49\times\frac13=\frac4{27}$.
4. $\{X>3\}$ = "no heads in the first 3 tosses" = 3 tails. So $P(X>3)=\left(\frac23\right)^3=\frac8{27}$.
5. $E(X)=\frac1{1/3}=3$. $V(X)=\dfrac{1-\frac13}{(\frac13)^2}=\dfrac{2/3}{1/9}=\frac23\times9=6$.
6. (d) $\{Y=k\}$ means: toss $k$ is heads, **and** among the first $k-1$ tosses there is exactly one heads. That one heads can be at any of the $k-1$ places.
7. Each such sequence has 2 heads and $k-2$ tails, so its probability is $\left(\frac13\right)^2\left(\frac23\right)^{k-2}$. There are $k-1$ of them, so $P(Y=k)=(k-1)\left(\frac13\right)^2\left(\frac23\right)^{k-2}$, for $k\ge2$ (you need at least 2 tosses).
8. $Y$ = (tosses until the 1st heads) + (tosses from there until the 2nd heads): two independent $\mathcal G(\frac13)$. So $E(Y)=3+3=6$.

> **Answer.** $X\sim\mathcal G(\frac13)$ on $\mathbb N^*$; $P(X=3)=\frac4{27}$, $P(X>3)=\frac8{27}$, $E(X)=3$, $V(X)=6$; $P(Y=k)=(k-1)\frac19\left(\frac23\right)^{k-2}$ for $k\ge2$, $E(Y)=6$.

**Trap.** $P(X>3)$ is not "1 minus $P(X=3)$". It is $1-P(X\le3)$, or more simply "the first 3 tosses all fail". In (d), do not forget the factor $k-1$: the first heads can be anywhere before toss $k$ (DS 2024-25 asked exactly this).

### Ex 10 — a law given by a recurrence

**Tool.** The exponential series: $\sum_{n=0}^{\infty}\dfrac{a^n}{n!}=e^a$ for every real $a$.

**Steps.**

1. Apply the rule for small $n$ to see the pattern:
   - $P(X=1)=\frac41P(X=0)$.
   - $P(X=2)=\frac42P(X=1)=\frac42\cdot\frac41P(X=0)=\frac{4^2}{2!}P(X=0)$.
   - $P(X=3)=\frac43P(X=2)=\frac{4^3}{3!}P(X=0)$.
2. In general, $P(X=n)=\dfrac{4^n}{n!}P(X=0)$ (also true for $n=0$, since $\frac{4^0}{0!}=1$).
3. The probabilities add up to 1: $\sum_{n\ge0}\frac{4^n}{n!}P(X=0)=P(X=0)\,e^4=1$, so $P(X=0)=e^{-4}$.
4. Hence $P(X=n)=e^{-4}\dfrac{4^n}{n!}$: this is exactly the Poisson formula with $\lambda=4$, so $X\sim\mathcal P(4)$.
5. $F_X(2)=P(X\le2)=e^{-4}\left(\frac{4^0}{0!}+\frac{4^1}{1!}+\frac{4^2}{2!}\right)=e^{-4}(1+4+8)=13e^{-4}\approx13\times0.0183\approx0.238$.
6. For a Poisson law, $E(X)=\lambda=4$.

> **Answer.** $X\sim\mathcal P(4)$; $F_X(2)=13e^{-4}\approx0.238$; $E(X)=4$.

### Ex 11 — exponential lifetime, two components

**Tool.**

- $X\sim\mathcal E(\lambda)$: $P(X>x)=P(X\ge x)=e^{-\lambda x}$ for $x\ge0$.
- Conditional probability: $P(A/B)=\frac{P(A\cap B)}{P(B)}$.
- The logarithm undoes the exponential: $e^{-\lambda}=a\iff-\lambda=\ln a$.

**Steps.**

1. (a) $P(X\ge1)=e^{-\lambda\times1}=0.4$. Take $\ln$: $-\lambda=\ln0.4$, so $\lambda=-\ln0.4=\ln\frac1{0.4}=\ln2.5\approx0.916$.
   Density: $f(x)=\lambda e^{-\lambda x}$ for $x\ge0$, $0$ for $x<0$.
2. (b) $P(X>2)=e^{-2\lambda}=\left(e^{-\lambda}\right)^2=0.4^2=0.16$. (Trick: reuse $e^{-\lambda}=0.4$ instead of computing with $0.916$.)
3. (c) If $X>5$ then also $X>3$, so $\{X>5\}\cap\{X>3\}=\{X>5\}$.
   $P(X>5\,/\,X>3)=\dfrac{P(X>5)}{P(X>3)}=\dfrac{e^{-5\lambda}}{e^{-3\lambda}}=e^{-5\lambda+3\lambda}=e^{-2\lambda}=0.16$.
4. What we notice: this equals $P(X>2)$. A component that has worked for 3 months has the same chance to last 2 more months as a new one. This is the **memoryless property** of the exponential law: $P(X>s+t\,/\,X>s)=P(X>t)$.
5. (d) The device breaks when the **first** component fails, so $T=\min(X_1,X_2)$.
6. "$T>t$" means "both components still work at time $t$": $\{T>t\}=\{X_1>t\}\cap\{X_2>t\}$.
7. They are independent, so $P(T>t)=P(X_1>t)\,P(X_2>t)=e^{-\lambda t}e^{-\lambda t}=e^{-2\lambda t}$ for $t\ge0$.
8. $e^{-2\lambda t}$ is $P(Y>t)$ for $Y\sim\mathcal E(2\lambda)$. So $T\sim\mathcal E(2\lambda)$.
9. $P(T>3)=e^{-6\lambda}=\left(e^{-\lambda}\right)^6=0.4^6\approx0.0041$. $E(T)=\frac1{2\lambda}\approx\frac1{1.833}\approx0.546$ month.

> **Answer.** $\lambda=\ln2.5\approx0.916$; $P(X>2)=0.16$; $P(X>5/X>3)=0.16$ (memoryless); $T\sim\mathcal E(2\lambda)$, $P(T>3)\approx0.0041$, $E(T)\approx0.546$ month.

### Ex 12 — simulating an exponential

**Tool.**

- **CDF method**: to find the law of $Y=g(U)$, compute $F_Y(y)=P(Y\le y)$, turn it into a condition on $U$, and use the law of $U$.
- For $U\sim\mathcal U[0,1]$: $P(U\ge a)=1-a$ for $a\in[0,1]$.
- Multiplying an inequality by a **negative** number flips it.

**Steps.**

1. Sign of $Y$: $U\in\,]0,1]$, so $\ln U\le0$, so $-\frac1\lambda\ln U\ge0$. Hence $Y\ge0$, and $F_Y(y)=0$ for $y<0$.
2. Let $y\ge0$. $F_Y(y)=P\left(-\frac1\lambda\ln U\le y\right)$.
3. Multiply by $-\lambda<0$, which flips the inequality: $=P(\ln U\ge-\lambda y)$.
4. Apply $\exp$, which is increasing, so the inequality keeps its direction: $=P(U\ge e^{-\lambda y})$.
5. $e^{-\lambda y}\in\,]0,1]$, so $P(U\ge e^{-\lambda y})=1-e^{-\lambda y}$.
6. So $F_Y(y)=1-e^{-\lambda y}$ for $y\ge0$ and $0$ for $y<0$: the CDF of $\mathcal E(\lambda)$.

> **Answer.** $Y\sim\mathcal E(\lambda)$. (This is how a computer produces exponential numbers from uniform ones.)

### Ex 13 — law of a square

**Tool.** CDF method as in Ex 12. Then the density is the derivative: $f_Y=F_Y'$. For $X\sim\mathcal U[-1,1]$: $P(c\le X\le d)=\frac{d-c}{2}$ when $-1\le c\le d\le1$.

**Steps.**

1. $X\in[-1,1]$, so $Y=X^2\in[0,1]$.
2. For $y<0$: $F_Y(y)=0$. For $y>1$: $F_Y(y)=1$.
3. For $0\le y\le1$: $X^2\le y\iff-\sqrt y\le X\le\sqrt y$. So $F_Y(y)=P(-\sqrt y\le X\le\sqrt y)=\dfrac{\sqrt y-(-\sqrt y)}2=\dfrac{2\sqrt y}2=\sqrt y$.
4. Derivative: $(\sqrt y)'=\frac1{2\sqrt y}$. So $f_Y(y)=\frac1{2\sqrt y}$ on $]0,1]$, and $0$ elsewhere.
5. $E(Y)=E(X^2)$. Since $E(X)=0$ (symmetric law), $E(X^2)=V(X)=\frac{(b-a)^2}{12}=\frac{(1-(-1))^2}{12}=\frac4{12}=\frac13$.
6. Check with the density: $\int_0^1y\cdot\frac1{2\sqrt y}\,dy=\int_0^1\frac{\sqrt y}2\,dy=\frac12\left[\frac{y^{3/2}}{3/2}\right]_0^1=\frac12\times\frac23=\frac13$ ✓.

> **Answer.** $F_Y(y)=\sqrt y$ on $[0,1]$; $f_Y(y)=\frac1{2\sqrt y}$ on $]0,1]$; $E(Y)=\frac13$.

### Ex 14 — the normal law and the table

**Tool.**

- If $X\sim\mathcal N(m,\sigma^2)$, then $Z=\dfrac{X-m}{\sigma}\sim\mathcal N(0,1)$ (**standardize**). $\Pi$ is the CDF of $\mathcal N(0,1)$: $P(Z\le z)=\Pi(z)$.
- Symmetry: $\Pi(-z)=1-\Pi(z)$. Also $P(Z>z)=1-\Pi(z)$ and $P(-z\le Z\le z)=2\Pi(z)-1$.
- For a continuous law, $<$ and $\le$ give the same probability.

**Steps.**

1. $\mathcal N(12,4)$: the **variance** is $4$, so $\sigma=\sqrt4=2$. Standardize: $Z=\frac{X-12}2\sim\mathcal N(0,1)$.
2. (a) $P(X\le14)=P\left(Z\le\frac{14-12}2\right)=P(Z\le1)=\Pi(1)=0.8413$.
3. (b) $P(X>15)=P\left(Z>\frac{15-12}2\right)=P(Z>1.5)=1-\Pi(1.5)=1-0.9332=0.0668$.
4. (c) $P(10\le X\le14)=P(-1\le Z\le1)=\Pi(1)-\Pi(-1)=2\Pi(1)-1=2\times0.8413-1=0.6826$.
5. (d) $P(X<9)=P\left(Z<\frac{9-12}2\right)=\Pi(-1.5)=1-\Pi(1.5)=0.0668$ (the table only has positive $z$: use the symmetry).
6. (e) $P(X\le a)=\Pi\left(\frac{a-12}2\right)=0.9772=\Pi(2)$, so $\frac{a-12}2=2$ and $a=16$.

> **Answer.** $0.8413$; $0.0668$; $0.6826$; $0.0668$; $a=16$.

**Trap.** In $\mathcal N(m,\sigma^2)$ the second number is the **variance**: divide by $\sigma=2$, not by $4$. (In this course $\mathcal N(12,4)$ means variance $4$; check how the statement writes it.)

## Level 3

### Ex 15 — from a PGF to the law

**Tool.**

- **PGF**: $G_X(z)=E(z^X)=\sum_kP(X=k)z^k$. So $P(X=k)$ is the coefficient of $z^k$, and also $P(X=k)=\dfrac{G^{(k)}(0)}{k!}$.
- $G_X(1)=\sum_kP(X=k)=1$.
- $E(X)=G'(1)$ and $V(X)=G''(1)+G'(1)-G'(1)^2$.

**Steps.**

1. (a) $G(1)=k(2+1)^2=9k=1$, so $k=\frac19$.
2. (b) Method 1 (expand): $(2+z)^2=4+4z+z^2$, so $G(z)=\frac49+\frac49z+\frac19z^2$. Read the coefficients: $P(X=0)=\frac49$, $P(X=1)=\frac49$, $P(X=2)=\frac19$. Check: $\frac{4+4+1}9=1$ ✓.
3. (b) Method 2 (derivatives):
   - $G(0)=\frac19\times4=\frac49$.
   - $G'(z)=\frac19\times2(2+z)=\frac29(2+z)$, so $G'(0)=\frac49=P(X=1)$.
   - $G''(z)=\frac29$, so $P(X=2)=\frac{G''(0)}{2!}=\frac{2/9}{2}=\frac19$.
4. (c) $G'(1)=\frac29\times3=\frac23$, so $E(X)=\frac23$. $G''(1)=\frac29$, so $V(X)=\frac29+\frac23-\left(\frac23\right)^2=\frac29+\frac69-\frac49=\frac49$.
5. (d) $\frac19(2+z)^2=\left(\frac{2+z}3\right)^2=\left(\frac23+\frac13z\right)^2$. The PGF of $\mathcal B(n,p)$ is $(1-p+pz)^n$. Here $n=2$ and $p=\frac13$.
   Check: $np=\frac23=E(X)$ ✓ and $np(1-p)=2\times\frac13\times\frac23=\frac49=V(X)$ ✓.

> **Answer.** $k=\frac19$; law $\frac49,\frac49,\frac19$ on $\{0,1,2\}$; $E=\frac23$, $V=\frac49$; $X\sim\mathcal B(2,\frac13)$.

### Ex 16 — from a law to its PGF

**Tool.** Geometric series: $\sum_{k=0}^{\infty}q^k=\dfrac1{1-q}$ when $\lvert q\rvert<1$. Derivative rule: $\left(\dfrac1{u}\right)'=-\dfrac{u'}{u^2}$.

**Steps.**

1. (a) Each $\left(\frac12\right)^{k+1}>0$. Sum: $\sum_{k\ge0}\left(\frac12\right)^{k+1}=\frac12\sum_{k\ge0}\left(\frac12\right)^k=\frac12\times\frac1{1-\frac12}=\frac12\times2=1$ ✓. So it is a law.
2. (b) $G(z)=\sum_{k\ge0}\left(\frac12\right)^{k+1}z^k=\frac12\sum_{k\ge0}\left(\frac z2\right)^k$. This is a geometric series with $q=\frac z2$, valid for $\lvert z\rvert<2$.
   So

   $$G(z)=\frac12\times\frac1{1-\frac z2}=\frac12\times\frac2{2-z}=\frac1{2-z}$$
3. Check: $G(1)=\frac1{2-1}=1$ ✓.
4. (c) $G(z)=(2-z)^{-1}$, so $G'(z)=-1\times(2-z)^{-2}\times(-1)=\dfrac1{(2-z)^2}$, and $G'(1)=1$. So $E(X)=1$.
5. $G''(z)=-2(2-z)^{-3}\times(-1)=\dfrac2{(2-z)^3}$, so $G''(1)=2$.
6. $V(X)=G''(1)+G'(1)-G'(1)^2=2+1-1=2$.

> **Answer.** $G_X(z)=\dfrac1{2-z}$; $E(X)=1$, $V(X)=2$.

**Trap.** When you differentiate $(2-z)^{-n}$, do not forget the factor $(-1)$ from the inside "$-z$" (chain rule).

### Ex 17 — sum of two independent Poissons

**Tool.**

- PGF of $\mathcal P(\lambda)$: $G(z)=e^{\lambda(z-1)}$.
- If $X$ and $Y$ are independent: $G_{X+Y}=G_X\times G_Y$.
- **Uniqueness**: two variables with the same PGF have the same law.

**Steps.**

1. $G_X(z)=e^{2(z-1)}$ and $G_Y(z)=e^{3(z-1)}$.
2. $X,Y$ are independent, so $G_S(z)=e^{2(z-1)}\times e^{3(z-1)}=e^{(2+3)(z-1)}=e^{5(z-1)}$ (using $e^ae^b=e^{a+b}$).
3. $e^{5(z-1)}$ is the PGF of $\mathcal P(5)$. By uniqueness, $S\sim\mathcal P(5)$.
4. $P(S=1)=e^{-5}\frac{5^1}{1!}=5e^{-5}\approx0.034$.

> **Answer.** $S\sim\mathcal P(5)$, $P(S=1)=5e^{-5}\approx0.034$.

### Ex 18 — characteristic function of an exponential

**Tool.**

- **CF**: $\Phi_X(t)=E(e^{itX})=\int e^{itx}f(x)\,dx$.
- Moments: $E(X)=\dfrac{\Phi'(0)}{i}$ and $E(X^2)=\dfrac{\Phi''(0)}{i^2}=-\Phi''(0)$.
- Algebra of $i$: $i^2=-1$ and $\frac1i=-i$.
- For a complex number $a$ with positive real part, $\int_0^\infty e^{-ax}dx=\frac1a$.

**Steps.**

1. $f(x)=2e^{-2x}$ for $x\ge0$, and $e^{itx}e^{-2x}=e^{(it-2)x}$. So

   $$\Phi(t)=\int_0^\infty e^{itx}\,2e^{-2x}\,dx=2\int_0^\infty e^{-(2-it)x}\,dx$$
2. Antiderivative: $\left[\dfrac{e^{-(2-it)x}}{-(2-it)}\right]_0^\infty$. At $\infty$: $\lvert e^{-(2-it)x}\rvert=e^{-2x}\to0$. At $0$: $e^0=1$.
   So the integral is $0-\dfrac{1}{-(2-it)}=\dfrac1{2-it}$, and $\Phi(t)=\dfrac2{2-it}$.
3. Check: $\Phi(0)=\frac22=1$ ✓ (always true for a CF).
4. Write $\Phi(t)=2(2-it)^{-1}$. Differentiate: $\Phi'(t)=2\times(-1)(2-it)^{-2}\times(-i)=\dfrac{2i}{(2-it)^2}$.
5. $\Phi'(0)=\frac{2i}{4}=\frac i2$. So $E(X)=\frac{\Phi'(0)}i=\frac12$.
6. $\Phi''(t)=2i\times(-2)(2-it)^{-3}\times(-i)=4i^2(2-it)^{-3}=\dfrac{-4}{(2-it)^3}$.
7. $\Phi''(0)=\frac{-4}{8}=-\frac12$. So $E(X^2)=-\Phi''(0)=\frac12$.
8. $V(X)=E(X^2)-E(X)^2=\frac12-\frac14=\frac14$.

> **Answer.** $\Phi_X(t)=\dfrac2{2-it}$, $E(X)=\frac12$, $V(X)=\frac14$. This matches the formulas $\frac1\lambda$ and $\frac1{\lambda^2}$ with $\lambda=2$ ✓.

### Ex 19 — affine change and sum of normals

**Tool.**

- CF of $\mathcal N(m,\sigma^2)$: $\Phi(t)=e^{imt-\frac{\sigma^2t^2}2}$. For $\mathcal N(0,1)$: $e^{-t^2/2}$.
- Affine change: $\Phi_{aX+b}(t)=e^{ibt}\,\Phi_X(at)$.
- Independent sum: $\Phi_{X+Y}=\Phi_X\Phi_Y$. Uniqueness: same CF $\Rightarrow$ same law.

**Steps.**

1. (a) $Y=3X-1$, so $a=3$ and $b=-1$. $\Phi_Y(t)=e^{-it}\,\Phi_X(3t)=e^{-it}e^{-\frac{(3t)^2}2}=e^{-it}e^{-\frac{9t^2}2}$.
2. Compare with $e^{imt-\frac{\sigma^2t^2}2}$: $m=-1$ and $\sigma^2=9$. So $Y\sim\mathcal N(-1,9)$.
   Check: $E(Y)=3E(X)-1=-1$ ✓, $V(Y)=9V(X)=9$ ✓.
3. (b) $\Phi_Z(t)=e^{it}e^{-\frac{7t^2}2}$ ($m=1$, $\sigma^2=7$).
4. $Y,Z$ independent: $\Phi_{Y+Z}(t)=e^{-it}e^{-\frac{9t^2}2}\times e^{it}e^{-\frac{7t^2}2}=e^{0}\,e^{-\frac{16t^2}2}$.
5. This is the CF of $\mathcal N(0,16)$.

> **Answer.** $Y\sim\mathcal N(-1,9)$; $Y+Z\sim\mathcal N(0,16)$. (Rule: for independent normals, add the means and add the variances.)

**Trap.** In $\mathcal N(m,\sigma^2)$ the second number is the **variance**. $\mathcal N(0,16)$ has standard deviation $4$.

### Ex 20 — inversion: the Cauchy law

**Tool.**

- **Inversion**: if $\int_{\mathbb R}\lvert\Phi(t)\rvert\,dt<\infty$, then $X$ has the density $f(x)=\dfrac1{2\pi}\int_{\mathbb R}e^{-itx}\Phi(t)\,dt$.
- $\lvert t\rvert=-t$ for $t<0$ and $\lvert t\rvert=t$ for $t\ge0$, so we split the integral at $0$.
- If $E(X)$ exists, $\Phi$ is differentiable at $0$.

**Steps.**

1. (a) $\int_{\mathbb R}e^{-3\lvert t\rvert}dt=2\int_0^\infty e^{-3t}dt=2\times\frac13=\frac23<\infty$. So the inversion formula applies, and $X$ has a density.
2. Split: $f(x)=\dfrac1{2\pi}\left[\int_{-\infty}^0e^{-itx}e^{3t}dt+\int_0^\infty e^{-itx}e^{-3t}dt\right]$.
3. First integral: $\int_{-\infty}^0e^{(3-ix)t}dt=\left[\frac{e^{(3-ix)t}}{3-ix}\right]_{-\infty}^0=\frac1{3-ix}-0$ (at $-\infty$, $\lvert e^{(3-ix)t}\rvert=e^{3t}\to0$).
4. Second integral: $\int_0^\infty e^{-(3+ix)t}dt=\frac1{3+ix}$ (same rule as in Ex 18).
5. Add the fractions (using $(ix)^2=-x^2$):

   $$\frac1{3-ix}+\frac1{3+ix}=\frac{(3+ix)+(3-ix)}{(3-ix)(3+ix)}=\frac6{9-(ix)^2}=\frac6{9+x^2}$$
6. $f(x)=\frac1{2\pi}\times\frac6{9+x^2}=\dfrac3{\pi(9+x^2)}$ (the Cauchy law with parameter 3).
7. (b) Near $t=0$: for $t>0$, $\Phi(t)=e^{-3t}$, with slope $-3$ at $0$. For $t<0$, $\Phi(t)=e^{3t}$, with slope $+3$. The two slopes differ, so the graph has a corner at $0$ and $\Phi$ is not differentiable there. Hence $X$ has **no mean**.
8. Direct check: $\int\lvert x\rvert\frac3{\pi(9+x^2)}dx=\frac3\pi\left[\ln(9+x^2)\right]_0^\infty=+\infty$.

> **Answer.** $f(x)=\dfrac3{\pi(9+x^2)}$ on $\mathbb R$; $E(X)$ does not exist.

### Ex 21 — symmetric density

**Tool.**

- If $f$ is **even** ($f(-x)=f(x)$), then $X$ and $-X$ have the same law. As a result $E(X)=0$ (when it exists) and $\Phi_X$ is real.
- The integral of an **odd** function over $[-a,a]$ is $0$.

**Steps.**

1. (a) On $[-1,1]$, $x^2\le1$, so $1-x^2\ge0$ and $f\ge0$.
   $\int_{-1}^1\frac34(1-x^2)dx=\frac34\left[x-\frac{x^3}3\right]_{-1}^1=\frac34\left[\left(1-\frac13\right)-\left(-1+\frac13\right)\right]=\frac34\times\frac43=1$ ✓.
2. (b) $f(-x)=\frac34(1-(-x)^2)=f(x)$, so $f$ is even. Then $xf(x)$ is odd, and $E(X)=\int_{-1}^1xf(x)dx=0$.
   For the CF: $\Phi(t)=\int\cos(tx)f(x)dx+i\int\sin(tx)f(x)dx$. Here $\sin(tx)f(x)$ is odd, so the second integral is $0$, and $\Phi$ is real.
3. (c) $E(X^2)=\frac34\int_{-1}^1(x^2-x^4)dx=\frac34\times2\left(\frac13-\frac15\right)=\frac32\times\frac2{15}=\frac15$.
4. $V(X)=E(X^2)-0^2=\frac15$.

> **Answer.** It is a density; $E(X)=0$ and $\Phi_X$ is real by symmetry; $V(X)=\frac15$.

## Level 4

### Ex 22 — a discrete pair from a table

**Tool.**

- Marginal: $P(X=x)=\sum_yP(X=x,Y=y)$ (add the row), and likewise for $Y$ (add the column).
- Independence $\iff P(X=x,Y=y)=P(X=x)P(Y=y)$ for **every** pair. One pair that fails is enough to say "not independent".
- $E(XY)=\sum x\,y\,P(X=x,Y=y)$, $\;\mathrm{cov}(X,Y)=E(XY)-E(X)E(Y)$.
- $V(X+Y)=V(X)+V(Y)+2\,\mathrm{cov}(X,Y)$.
- Covariance matrix: $\Sigma=\begin{pmatrix}V(X)&\mathrm{cov}\\\mathrm{cov}&V(Y)\end{pmatrix}$.

**Steps.**

1. (a) The 4 probabilities add up to 1: $0.1+0.2+0.3+a=1$, so $a=0.4$.
2. (b) Marginals:
   - $P(X=0)=0.1+0.2=0.3$ and $P(X=1)=0.3+0.4=0.7$.
   - $P(Y=0)=0.1+0.3=0.4$ and $P(Y=1)=0.2+0.4=0.6$.
3. (c) Test one cell: $P(X=0,Y=0)=0.1$, but $P(X=0)P(Y=0)=0.3\times0.4=0.12$. They differ, so $X$ and $Y$ are **not independent**.
4. (d) $X$ takes the values 0 and 1, so $X^2=X$:
   - $E(X)=0.7$, $E(X^2)=0.7$, $V(X)=0.7-0.49=0.21$.
   - $E(Y)=0.6$, $V(Y)=0.6-0.36=0.24$.
5. $XY=1$ only when $X=1$ and $Y=1$, and $0$ otherwise. So $E(XY)=1\times0.4=0.4$.
6. $\mathrm{cov}(X,Y)=0.4-0.7\times0.6=0.4-0.42=-0.02$.
7. $V(X+Y)=0.21+0.24+2(-0.02)=0.41$.

> **Answer.** $a=0.4$; not independent; $E=(0.7,\,0.6)$; $\Sigma=\begin{pmatrix}0.21&-0.02\\-0.02&0.24\end{pmatrix}$; $V(X+Y)=0.41$.

### Ex 23 — density $kxy$ on the square

**Tool.**

- Joint density: $f\ge0$ and $\iint f\,dx\,dy=1$.
- Marginals: $f_X(x)=\int f(x,y)\,dy$ and $f_Y(y)=\int f(x,y)\,dx$.
- Independent $\iff f(x,y)=f_X(x)f_Y(y)$ for all $x,y$.
- $P((X,Y)\in D)=\iint_Df(x,y)\,dx\,dy$.
- Independent $\Rightarrow\mathrm{cov}=0$.

**Steps.**

1. (a) A product separates into two simple integrals: $\iint_{[0,1]^2}kxy=k\int_0^1x\,dx\int_0^1y\,dy=k\times\frac12\times\frac12=\frac k4=1$, so $k=4$.
2. (b) $f_X(x)=\int_0^14xy\,dy=4x\left[\frac{y^2}2\right]_0^1=2x$ for $x\in[0,1]$. By symmetry, $f_Y(y)=2y$ for $y\in[0,1]$.
3. $f_X(x)f_Y(y)=2x\times2y=4xy=f(x,y)$ on the square (and both sides are $0$ outside). So $X$ and $Y$ are independent.
4. (c) $D=\{x\le y\}$ inside the square: for each $y\in[0,1]$, $x$ goes from $0$ to $y$.
   $P(X\le Y)=\int_0^1\left(\int_0^y4xy\,dx\right)dy=\int_0^14y\frac{y^2}2\,dy=\int_0^12y^3dy=\left[\frac{y^4}2\right]_0^1=\frac12$.
   (Short argument: $X$ and $Y$ have the same law and are independent, so $X\le Y$ and $Y\le X$ are equally likely: $\frac12$ each.)
5. (d) Independent, so $\mathrm{cov}(X,Y)=0$.
6. (e) For $(x,y)\in[0,1]^2$: $F(x,y)=\int_0^x\int_0^y4st\,dt\,ds=4\cdot\frac{x^2}2\cdot\frac{y^2}2=x^2y^2$. (Outside the square: $F=0$ if $x<0$ or $y<0$; replace $x$ by $1$ if $x>1$, and $y$ by $1$ if $y>1$.)
7. $\frac{\partial F}{\partial x}=2xy^2$, then $\frac{\partial^2F}{\partial y\,\partial x}=4xy=f(x,y)$ ✓. Also $F(x,y)=x^2\cdot y^2=F_X(x)F_Y(y)$: the CDF factorizes too, which is another proof of independence.

> **Answer.** $k=4$; $f_X(x)=2x$, $f_Y(y)=2y$; independent; $P(X\le Y)=\frac12$; $\mathrm{cov}=0$; $F(x,y)=x^2y^2$ on the square.

### Ex 24 — uniform density on a triangle

**Tool.** Same as Ex 23. **Read the bounds from the domain:** for $0<x<y<1$, when $x$ is fixed, $y$ goes from $x$ to $1$; when $y$ is fixed, $x$ goes from $0$ to $y$.

**Steps.**

1. (a) $f_X(x)=\int_x^12\,dy=2(1-x)$ for $0<x<1$.
2. $f_Y(y)=\int_0^y2\,dx=2y$ for $0<y<1$.
3. (b) At $(x,y)=(0.5,\,0.2)$: $f=0$, because $x<y$ fails. But $f_X(0.5)f_Y(0.2)=1\times0.4=0.4\ne0$. So $f\ne f_Xf_Y$: **not independent**.
   (Rule: if the domain is not a rectangle, the variables are never independent.)
4. (c) Moments of $X$:
   - $E(X)=\int_0^12x(1-x)dx=2\left(\frac12-\frac13\right)=\frac13$.
   - $E(X^2)=\int_0^12x^2(1-x)dx=2\left(\frac13-\frac14\right)=\frac16$.
   - $V(X)=\frac16-\frac19=\frac3{18}-\frac2{18}=\frac1{18}$.
5. Moments of $Y$:
   - $E(Y)=\int_0^12y^2dy=\frac23$.
   - $E(Y^2)=\int_0^12y^3dy=\frac12$.
   - $V(Y)=\frac12-\frac49=\frac1{18}$.
6. $E(XY)=\int_0^1\left(\int_0^y2xy\,dx\right)dy=\int_0^12y\frac{y^2}2\,dy=\int_0^1y^3dy=\frac14$.
7. $\mathrm{cov}(X,Y)=\frac14-\frac13\times\frac23=\frac14-\frac29=\frac9{36}-\frac8{36}=\frac1{36}$.

> **Answer.** $f_X(x)=2(1-x)$, $f_Y(y)=2y$; not independent; $\Sigma=\begin{pmatrix}\frac1{18}&\frac1{36}\\\frac1{36}&\frac1{18}\end{pmatrix}$.

### Ex 25 — change of variables (Jacobian)

**Tool. Method in 5 steps.** To get the density of $(U,V)=g(X,Y)$:

1. Write the joint density of $(X,Y)$.
2. Solve for $x,y$ in terms of $u,v$ (the inverse map).
3. Compute the Jacobian $J=\det\begin{pmatrix}\frac{\partial x}{\partial u}&\frac{\partial x}{\partial v}\\\frac{\partial y}{\partial u}&\frac{\partial y}{\partial v}\end{pmatrix}$.
4. Find the new domain.
5. $f_{(U,V)}(u,v)=f_{(X,Y)}(x(u,v),y(u,v))\times\lvert J\rvert$ on the new domain.

**Steps.**

1. $X,Y$ are independent $\mathcal E(1)$, so $f_{(X,Y)}(x,y)=e^{-x}e^{-y}=e^{-(x+y)}$ for $x>0$, $y>0$.
2. Inverse map: $u=x+y$ and $v=\frac x{x+y}=\frac xu$, so $x=uv$, then $y=u-x=u-uv=u(1-v)$.
3. Partial derivatives: $\frac{\partial x}{\partial u}=v$, $\frac{\partial x}{\partial v}=u$, $\frac{\partial y}{\partial u}=1-v$, $\frac{\partial y}{\partial v}=-u$.
   $J=v(-u)-u(1-v)=-uv-u+uv=-u$, so $\lvert J\rvert=u$.
4. Domain: we need $x>0$ and $y>0$, so $u>0$ (a sum of positives) and $0<v<1$ (a positive part of a positive total).
5. $x+y=u$, so $f_{(U,V)}(u,v)=e^{-u}\times u$ for $u>0$ and $0<v<1$.
6. (b) $f_U(u)=\int_0^1ue^{-u}dv=ue^{-u}$ for $u>0$ (the Gamma$(2,1)$ law).
   $f_V(v)=\int_0^\infty ue^{-u}du=1$ for $0<v<1$ (integrate by parts, or use $\int_0^\infty ue^{-u}du=E(\mathcal E(1))=1$). So $V\sim\mathcal U[0,1]$.
7. (c) $f_U(u)\times f_V(v)=ue^{-u}\times1=f_{(U,V)}(u,v)$, and the domain $]0,\infty[\times]0,1[$ is a rectangle. So $U$ and $V$ are independent.

> **Answer.** $f_{(U,V)}(u,v)=ue^{-u}$ on $u>0,\ 0<v<1$; $U\sim$ Gamma$(2,1)$, $V\sim\mathcal U[0,1]$; independent.

**Trap.** Forgetting the absolute value of $J$, or forgetting to give the new domain.

## Level 5

### Ex 26 — building a Gaussian vector

**Tool.**

- If $(Y,Z)$ is a Gaussian vector and $X=AW$ with $W=(Y,Z)^t$, then $X$ is Gaussian with covariance $A\Sigma_WA^t$.
- Bilinearity of the covariance: $\mathrm{cov}(aY+bZ,\,cY+dZ)=ac\,V(Y)+bd\,V(Z)+(ad+bc)\mathrm{cov}(Y,Z)$.
- For a **Gaussian vector only**: $\mathrm{cov}=0\iff$ independent.
- Density of $\mathcal N_2(m,\Sigma)$: $f(x)=\dfrac1{2\pi\sqrt{\det\Sigma}}\exp\left(-\frac12(x-m)^t\Sigma^{-1}(x-m)\right)$. CF: $\varphi(u)=\exp\left(iu^tm-\frac12u^t\Sigma u\right)$.

**Steps.**

1. (a) $Y,Z$ are independent normals, so $(Y,Z)$ is a Gaussian vector. $X=AW$ with $A=\begin{pmatrix}1&2\\2&-1\end{pmatrix}$, a linear map, so $X$ is a Gaussian vector.
2. (b) Here $V(Y)=V(Z)=1$ and $\mathrm{cov}(Y,Z)=0$:
   - $V(X_1)=V(Y+2Z)=1+4=5$.
   - $V(X_2)=V(2Y-Z)=4+1=5$.
   - $\mathrm{cov}(X_1,X_2)=1\cdot2\cdot V(Y)+2\cdot(-1)\cdot V(Z)=2-2=0$.
   So

   $$\Sigma=\begin{pmatrix}5&0\\0&5\end{pmatrix}\qquad\text{check: }AA^t=\begin{pmatrix}1+4&2-2\\2-2&4+1\end{pmatrix}\ ✓$$
3. (c) $X$ is a Gaussian vector and $\mathrm{cov}(X_1,X_2)=0$, so $X_1$ and $X_2$ are independent.
4. (d) $m=0$ (centered, since $Y$ and $Z$ are). $\det\Sigma=25$ and $\Sigma^{-1}=\frac15I_2$. So

   $$f(x_1,x_2)=\frac1{2\pi\times5}\exp\left(-\frac12\cdot\frac{x_1^2+x_2^2}5\right)=\frac1{10\pi}\,e^{-\frac{x_1^2+x_2^2}{10}}$$
5. $\varphi_X(u)=\exp\left(-\frac12(5u_1^2+5u_2^2)\right)=e^{-\frac52(u_1^2+u_2^2)}$.

> **Answer.** $X$ is Gaussian, $\Sigma=5I_2$, $X_1$ and $X_2$ are independent $\mathcal N(0,5)$; $f=\frac1{10\pi}e^{-(x_1^2+x_2^2)/10}$; $\varphi=e^{-\frac52(u_1^2+u_2^2)}$.

### Ex 27 — two normals that are not a Gaussian vector

**Tool.**

- $(X_1,X_2)$ is a Gaussian vector $\iff$ **every** combination $aX_1+bX_2$ is normal (or constant).
- A normal variable with variance $>0$ has $P(=\text{any single value})=0$.

**Steps.**

1. (a) Split according to $\lvert Z\rvert$: $P(X_2\le x)=P(Z\le x,\ \lvert Z\rvert\le1)+P(-Z\le x,\ \lvert Z\rvert>1)$.
2. $-Z$ has the same law as $Z$ (the normal law is symmetric), and $\lvert-Z\rvert=\lvert Z\rvert$. So $P(-Z\le x,\ \lvert Z\rvert>1)=P(Z\le x,\ \lvert Z\rvert>1)$.
3. Add the two pieces: $P(X_2\le x)=P(Z\le x)$ for every $x$. So $X_2\sim\mathcal N(0,1)$.
4. (b) If $\lvert Z\rvert\le1$: $Z+X_2=2Z$. If $\lvert Z\rvert>1$: $Z+X_2=Z-Z=0$.
5. So $Z+X_2=0$ when $\lvert Z\rvert>1$ (or when $Z=0$, probability $0$): $P(Z+X_2=0)=P(\lvert Z\rvert>1)=2(1-\Pi(1))=2(1-0.8413)\approx0.317$.
6. (c) If $(Z,X_2)$ were a Gaussian vector, $Z+X_2$ would be normal. It is not constant (it equals $2Z$ part of the time), so it would have a variance $>0$, and then $P(Z+X_2=0)$ would be $0$. But it is $0.317$, a contradiction.

> **Answer.** $X_2\sim\mathcal N(0,1)$; $P(Z+X_2=0)\approx0.317$; $(Z,X_2)$ is **not** a Gaussian vector, even though each component is $\mathcal N(0,1)$.

**Lesson.** "Each component is normal" is not enough for a Gaussian vector.

### Ex 28 — making two components independent

**Tool.** As in Ex 26: a linear image of a Gaussian vector is Gaussian; for Gaussian vectors, $\mathrm{cov}=0\iff$ independent. Also $V(aX+bY)=a^2V(X)+b^2V(Y)+2ab\,\mathrm{cov}(X,Y)$.

**Steps.**

1. (a) $(X_1,\ X_2-aX_1)$ is a linear image of $X$, so it is a Gaussian vector. Hence independent $\iff$ covariance $0$.
2. $\mathrm{cov}(X_1,X_2-aX_1)=\mathrm{cov}(X_1,X_2)-a\,V(X_1)=\frac12-a$. This is $0\iff a=\frac12$.
3. (b) $X_2-\frac12X_1$ is a combination of a Gaussian vector, so it is normal. Its mean is $0-0=0$.
4. Its variance: $V(X_2)+\frac14V(X_1)-2\times\frac12\,\mathrm{cov}(X_1,X_2)=2+\frac14-\frac12=\frac74$.
5. (c) $\Sigma=\begin{pmatrix}1&\frac12\\\frac12&2\end{pmatrix}$, $\det\Sigma=1\times2-\frac12\times\frac12=\frac74\ne0$. So $X$ has a density.

> **Answer.** $a=\frac12$; $X_2-\frac12X_1\sim\mathcal N(0,\frac74)$; yes, $\det\Sigma=\frac74\ne0$.

### Ex 29 — a Gaussian vector given by its density

**Tool.**

- A centered Gaussian vector with invertible $\Sigma$ has the density $f(x)=\dfrac1{2\pi\sqrt{\det\Sigma}}\exp\left(-\frac12\,x^T\Sigma^{-1}x\right)$ in dimension 2.
- **Reading $\Sigma^{-1}$ from the exponent:** $ax^2+2bxy+cy^2=(x\ y)\begin{pmatrix}a&b\\b&c\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}$. The $xy$ coefficient is split in **two halves**.
- Inverse of a $2\times2$ matrix: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.
- Linear image: if $X\sim\mathcal N(0,\Sigma)$ then $AX\sim\mathcal N(0,A\Sigma A^T)$. For a Gaussian vector, cov $=0\iff$ independent.
- CF of $\mathcal N(0,\Sigma)$: $\varphi(u)=\exp\left(-\frac12u^T\Sigma u\right)$.

**Steps.**

1. (a) Write the exponent as a quadratic form: $2x^2-2xy+y^2=(x\ y)\,M\begin{pmatrix}x\\y\end{pmatrix}$ with $M=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$ (the $-2xy$ is split into $-1$ and $-1$).
2. $M$ is symmetric and $\det M=2\times1-(-1)(-1)=1>0$, with $2>0$: it is positive definite. So $f$ has the form of a centered Gaussian density with $\Sigma^{-1}=M$.
3. $\Sigma=M^{-1}=\frac11\begin{pmatrix}1&1\\1&2\end{pmatrix}=\begin{pmatrix}1&1\\1&2\end{pmatrix}$. Check: $M\Sigma=\begin{pmatrix}2-1&2-2\\-1+1&-1+2\end{pmatrix}=I$ ✓.
4. $\det\Sigma=1\times2-1\times1=1$, so $c=\dfrac1{2\pi\sqrt1}=\dfrac1{2\pi}$.
5. (b) Read the diagonal of $\Sigma$: $X\sim\mathcal N(0,1)$ and $Y\sim\mathcal N(0,2)$ (the components of a Gaussian vector are normal).
6. $\mathrm{cov}(X,Y)=1\ne0$, so $X$ and $Y$ are **not** independent.
7. (c) $X=1\cdot X+0\cdot Y$ and $V=-1\cdot X+1\cdot Y$, so $\begin{pmatrix}X\\V\end{pmatrix}=A\begin{pmatrix}X\\Y\end{pmatrix}$ with $A=\begin{pmatrix}1&0\\-1&1\end{pmatrix}$. It is a linear image, so $(X,V)$ is a centered Gaussian vector.
8. Its covariance matrix is $A\Sigma A^T$. First $A\Sigma=\begin{pmatrix}1&1\\-1+1&-1+2\end{pmatrix}=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Then $A\Sigma A^T=\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}1&-1\\0&1\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}$.
9. So $(X,V)\sim\mathcal N(0,I_2)$: $\mathrm{cov}(X,V)=0$, and for a Gaussian vector this means $X$ and $V$ are **independent**, both $\mathcal N(0,1)$.
10. (d) $u^T\Sigma u=u_1^2+2u_1u_2+2u_2^2$, so $\varphi_{(X,Y)}(u_1,u_2)=\exp\left(-\frac12\left(u_1^2+2u_1u_2+2u_2^2\right)\right)$.

> **Answer.** $\Sigma^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$, $\Sigma=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, $c=\frac1{2\pi}$; $X\sim\mathcal N(0,1)$, $Y\sim\mathcal N(0,2)$, not independent; $(X,Y-X)\sim\mathcal N(0,I_2)$, independent; $\varphi=e^{-\frac12(u_1^2+2u_1u_2+2u_2^2)}$.

**Trap.** The exponent gives $\Sigma^{-1}$, **not** $\Sigma$: invert before reading variances. And split the $xy$ coefficient in two ($-2xy\to-1,-1$), otherwise $\Sigma$ is wrong.

## Level 6 — Chapter 5

### Ex 30 — Markov and Chebyshev

**Tool.**

- **Markov** (for $X\ge0$, $a>0$): $P(X\ge a)\le\dfrac{E(X)}a$.
- **Bienaymé–Chebyshev** ($\varepsilon>0$): $P(\lvert X-E(X)\rvert\ge\varepsilon)\le\dfrac{V(X)}{\varepsilon^2}$.
- These give **bounds** (guarantees), not exact values.

**Steps.**

1. Markov with $a=20$: $P(X\ge20)\le\frac{10}{20}=\frac12$.
2. Chebyshev with $\varepsilon=5$: $P(\lvert X-10\rvert\ge5)\le\frac4{5^2}=\frac4{25}=0.16$.
3. Rewrite the interval around the mean: $6<X<14\iff-4<X-10<4\iff\lvert X-10\rvert<4$.
4. The complement: $P(\lvert X-10\rvert<4)=1-P(\lvert X-10\rvert\ge4)\ge1-\frac4{4^2}=1-\frac14=0.75$.

> **Answer.** $P(X\ge20)\le0.5$; $P(\lvert X-10\rvert\ge5)\le0.16$; $P(6<X<14)\ge0.75$.

**Trap.** Chebyshev needs an interval **centered on the mean**. Rewrite it as $\lvert X-m\rvert<\varepsilon$ first.

### Ex 31 — in probability but not in $L^1$

**Tool.**

- $X_n\to X$ **in probability** $\iff$ for every $\varepsilon>0$, $P(\lvert X_n-X\rvert>\varepsilon)\to0$.
- $X_n\to X$ **in $L^1$** $\iff E\lvert X_n-X\rvert\to0$.

**Steps.**

1. (a) Fix $\varepsilon>0$. $X_n$ only takes the values $0$ and $n$. For $n>\varepsilon$, $\lvert X_n\rvert>\varepsilon$ happens only when $X_n=n$.
2. So $P(\lvert X_n-0\rvert>\varepsilon)=P(X_n=n)=\frac1n\to0$. Hence $X_n\to0$ in probability.
3. (b) $E(X_n)=0\times\left(1-\frac1n\right)+n\times\frac1n=1$.
4. $X_n\ge0$, so $E\lvert X_n-0\rvert=E(X_n)=1$, which does not tend to $0$. So there is **no** convergence in $L^1$.

> **Answer.** $X_n\to0$ in probability, but not in $L^1$ ($E(X_n)=1$ for all $n$). Convergence in probability does **not** imply convergence in $L^p$.

### Ex 32 — convergence in law with the CF

**Tool.**

- **Lévy's theorem**: if $\Phi_{X_n}(t)\to\Phi_X(t)$ for every $t$, then $X_n\to X$ in law.
- Limit: $\left(1+\frac an\right)^n\to e^a$ (also for complex $a$).
- CF of $\mathcal B(n,p)$: $(1-p+pe^{it})^n$. CF of $\mathcal P(\lambda)$: $e^{\lambda(e^{it}-1)}$.

**Steps (a).**

1. $p=\frac\lambda n$: $\Phi_{X_n}(t)=\left(1-\frac\lambda n+\frac\lambda ne^{it}\right)^n$.
2. Factor: $1-\frac\lambda n+\frac\lambda ne^{it}=1+\frac{\lambda(e^{it}-1)}n$.
3. With $a=\lambda(e^{it}-1)$: $\left(1+\frac an\right)^n\to e^{a}=e^{\lambda(e^{it}-1)}$.
4. This is the CF of $\mathcal P(\lambda)$. By Lévy, $X_n\to\mathcal P(\lambda)$ in law.

**Steps (b).**

1. $\Phi_{Y_n}(t)=e^{i\frac1nt}\,e^{-\frac{(1+\frac1n)t^2}{2}}$.
2. As $n\to\infty$: $\frac1n\to0$, so $e^{it/n}\to e^0=1$ and $e^{-(1+\frac1n)t^2/2}\to e^{-t^2/2}$.
3. Limit $e^{-t^2/2}$ = CF of $\mathcal N(0,1)$. So $Y_n\to\mathcal N(0,1)$ in law.

> **Answer.** Both convergences hold, by Lévy's theorem.

### Ex 33 — how many die throws (LLN, Chebyshev, CLT)

**Tool.**

- For $\bar X_n=\frac1n(X_1+\dots+X_n)$ with i.i.d. $X_i$: $E(\bar X_n)=m$ and $V(\bar X_n)=\frac{\sigma^2}n$.
- **LLN**: $\bar X_n\to m$.
- **CLT**: $\bar X_n\approx\mathcal N\left(m,\frac{\sigma^2}n\right)$, i.e. $\dfrac{\bar X_n-m}{\sigma/\sqrt n}\approx\mathcal N(0,1)$.
- $P(\lvert Z\rvert\ge c)=2(1-\Pi(c))$, and $P(\lvert Z\rvert\ge1.96)=0.05$.

**Steps.**

1. (a) $E(X_1)=\frac{1+2+3+4+5+6}6=\frac{21}6=3.5$.
2. $E(X_1^2)=\frac{1+4+9+16+25+36}6=\frac{91}6$. $V(X_1)=\frac{91}6-3.5^2=\frac{91}6-\frac{49}4=\frac{182-147}{12}=\frac{35}{12}\approx2.917$.
3. By the LLN, $\bar X_n\to3.5$ (in probability and almost surely).
4. (b) Chebyshev on $\bar X_n$: $P(\lvert\bar X_n-3.5\rvert\ge0.1)\le\dfrac{V(\bar X_n)}{0.1^2}=\dfrac{35/12}{0.01\,n}\approx\dfrac{291.7}n$.
5. We want this bound $\le0.05$: $\frac{291.7}n\le0.05\iff n\ge\frac{291.7}{0.05}\approx5833.3$, so $n\ge5834$.
6. (c) CLT: $\sigma=\sqrt{35/12}\approx1.708$, so $P(\lvert\bar X_n-3.5\rvert\ge0.1)\approx P\left(\lvert Z\rvert\ge\dfrac{0.1}{1.708/\sqrt n}\right)=P\left(\lvert Z\rvert\ge\dfrac{0.1\sqrt n}{1.708}\right)$.
7. This is $\le0.05$ when $\frac{0.1\sqrt n}{1.708}\ge1.96$:

   $$\sqrt n\ge\frac{1.96\times1.708}{0.1}\approx33.47\quad\Longrightarrow\quad n\ge33.47^2\approx1120.4\quad\Longrightarrow\quad n\ge1121$$
8. Compare: Chebyshev asks for about 5 times more throws. It is a guaranteed bound that is true for every law, so it is pessimistic. The CLT is an approximation, but a much more realistic one.

> **Answer.** $m=3.5$, $\sigma^2=\frac{35}{12}$, $\bar X_n\to3.5$. Chebyshev: $n\ge5834$. CLT: $n\ge1121$.

### Ex 34 — the central limit theorem

**Tool.**

- For a sum $S$ of $n$ i.i.d. variables with mean $m$ and variance $\sigma^2$: $E(S)=nm$ and $V(S)=n\sigma^2$.
- **CLT**: $\dfrac{S-nm}{\sigma\sqrt n}\approx\mathcal N(0,1)$.
- **Standardizing**: $P(S>a)\approx P\left(Z>\frac{a-E(S)}{\sigma_S}\right)=1-\Pi\left(\frac{a-E(S)}{\sigma_S}\right)$.

**Steps.**

1. (a) One bulb: $E=\frac1\lambda=1000$, so $V=\frac1{\lambda^2}=1000^2=10^6$.
2. $T$ is the sum of 100 lifetimes: $E(T)=100\times1000=100\,000$ and $V(T)=100\times10^6=10^8$, so $\sigma_T=\sqrt{10^8}=10\,000$.
3. (b) Standardize:

   $$P(T>110\,000)\approx P\left(Z>\frac{110\,000-100\,000}{10\,000}\right)=P(Z>1)=1-\Pi(1)=1-0.8413=0.1587$$
4. (c) $S$ = number of heads in 400 tosses: $S\sim\mathcal B(400,\frac12)$. $E(S)=200$, $V(S)=400\times\frac12\times\frac12=100$, $\sigma=10$.
5. $P(190\le S\le210)=P(\lvert S-200\rvert\le10)\approx P\left(\lvert Z\rvert\le\frac{10}{10}\right)=P(\lvert Z\rvert\le1)$.
6. $P(\lvert Z\rvert\le1)=\Pi(1)-\Pi(-1)=\Pi(1)-(1-\Pi(1))=2\Pi(1)-1=2\times0.8413-1=0.6826$.
7. With the continuity correction (better for a discrete $S$): use $189.5$ and $210.5$, i.e. $P(\lvert Z\rvert\le1.05)=2\Pi(1.05)-1=2\times0.8531-1\approx0.706$.

> **Answer.** $E(T)=100\,000$, $V(T)=10^8$; $P(T>110\,000)\approx0.1587$; $P(190\le S\le210)\approx0.683$ ($\approx0.706$ with the continuity correction).

**Trap.** Divide by the **standard deviation** $\sigma_T$, not by the variance.


### Ex 35 — a density that piles up at 0

**Tool.**

- A density: $f\ge0$ and $\int f=1$.
- **Spot the derivative**: $\frac{d}{dx}\left(-e^{-n^2x^2/2}\right)=n^2x\,e^{-n^2x^2/2}$ (chain rule), so $-e^{-n^2x^2/2}$ is a primitive of $f_n$.
- To show $X_n\to0$ in probability: compute $P(\lvert X_n\rvert>\varepsilon)$ and show it tends to $0$.

**Steps.**

1. (a) For $x>0$, $n^2>0$, $x>0$ and $e^{\dots}>0$, so $f_n(x)\ge0$; for $x\le0$, $f_n(x)=0$. So $f_n\ge0$.
2. With the primitive:

   $$\int_0^{+\infty}n^2x\,e^{-n^2x^2/2}dx=\left[-e^{-n^2x^2/2}\right]_0^{+\infty}=0-(-e^0)=1$$
3. So $f_n$ is a density.
4. (b) Fix $\varepsilon>0$. $X_n>0$, so $\lvert X_n\rvert>\varepsilon$ just means $X_n>\varepsilon$ (the part $X_n<-\varepsilon$ has probability $0$).
5. Integrate the density from $\varepsilon$ to $+\infty$:

   $$P(X_n>\varepsilon)=\left[-e^{-n^2x^2/2}\right]_\varepsilon^{+\infty}=0+e^{-n^2\varepsilon^2/2}=e^{-n^2\varepsilon^2/2}$$
6. When $n\to\infty$, $n^2\varepsilon^2/2\to+\infty$, so $e^{-n^2\varepsilon^2/2}\to0$.
7. This holds for every $\varepsilon>0$, which is the definition of $X_n\to0$ in probability.
8. (c) $E(X_n^2)=\int_0^{+\infty}x^2\cdot n^2x\,e^{-n^2x^2/2}dx$. Substitute $u=\frac{n^2x^2}2$: $du=n^2x\,dx$ and $x^2=\frac{2u}{n^2}$.
9. So $E(X_n^2)=\int_0^{+\infty}\frac{2u}{n^2}e^{-u}du=\frac2{n^2}\int_0^{+\infty}ue^{-u}du=\frac2{n^2}\times1=\frac2{n^2}$.
10. $E\left(\lvert X_n-0\rvert^2\right)=\frac2{n^2}\to0$: this is the definition of $X_n\to0$ in $L^2$.
11. $L^2$ convergence implies convergence in probability (Chebyshev/Markov: $P(\lvert X_n\rvert>\varepsilon)\le\frac{E(X_n^2)}{\varepsilon^2}=\frac2{n^2\varepsilon^2}\to0$). This proves (b) a second way.

> **Answer.** $\int f_n=1$; $P(\lvert X_n\rvert>\varepsilon)=e^{-n^2\varepsilon^2/2}\to0$, so $X_n\to0$ in probability; $E(X_n^2)=\frac2{n^2}\to0$, so also in $L^2$.

**Trap.** Write the definition first ("for all $\varepsilon>0$, $P(\lvert X_n-0\rvert>\varepsilon)\to0$"), then compute: the definition alone earns points.

### Ex 36 — the Gumbel exercise (LLN and CLT)

**Tool.**

- **Law of $Y=g(X)$ by the CDF** (Method B): $F_Y(y)=P(g(X)\le y)$, solve for $X$, then derive.
- **LLN**: the mean of i.i.d. variables tends to their expectation.
- **CLT**: $\dfrac{S_n-E(S_n)}{\sigma_{S_n}}\to\mathcal N(0,1)$ in law.

**Steps.**

1. (a) $Y=e^{-(X-a)}>0$, so $F_Y(y)=0$ for $y\le0$.
2. For $y>0$, take $\ln$ (increasing) and then multiply by $-1$ (this flips the inequality):

   $$F_Y(y)=P\left(e^{-(X-a)}\le y\right)=P\left(-(X-a)\le\ln y\right)=P(X\ge a-\ln y)=1-F_X(a-\ln y)$$
3. Derive with the chain rule; the derivative of $a-\ln y$ is $-\frac1y$:

   $$f_Y(y)=-f_X(a-\ln y)\times\left(-\frac1y\right)=\frac1y\,f_X(a-\ln y)$$
4. Compute $f_X(a-\ln y)$: here $x-a=-\ln y$, so $-(x-a)=\ln y$ and $e^{-(x-a)}=e^{\ln y}=y$:

   $$f_X(a-\ln y)=\exp(\ln y-y)=e^{\ln y}e^{-y}=y\,e^{-y}$$
5. So $f_Y(y)=\frac1y\times y\,e^{-y}=e^{-y}$ for $y>0$: this is $\mathcal E(1)$. Then $E(Y_i)=1$ and $V(Y_i)=1$.
6. (b) The $Y_i$ are i.i.d. (functions of the independent $X_i$). $E(S_n)=\frac1n\times n\times1=1$ and $V(S_n)=\frac1{n^2}\times n\times1=\frac1n$.
7. **LLN**: $S_n\to1$ in probability (and almost surely).
8. **CLT**: $\dfrac{S_n-1}{1/\sqrt n}=\sqrt n\,(S_n-1)\to\mathcal N(0,1)$ in law. For large $n$ this means $S_n\approx\mathcal N\left(1,\frac1n\right)$.

> **Answer.** $Y_i\sim\mathcal E(1)$. $S_n\to1$ (LLN), and $\sqrt n\,(S_n-1)\to\mathcal N(0,1)$ in law (CLT).

**Trap.** The official corrections write "$S_n\to\mathcal N(1,\frac1{\sqrt n})$ in law". That is wrong: a limit cannot contain $n$. Write the two correct statements of step 7 and step 8.

### Ex 37 — why the modes of convergence are different

**Tool.**

- **Almost surely**: for (almost) every fixed outcome $\omega$, the ordinary sequence of numbers $Y_n(\omega)$ tends to the limit.
- a.s. ⇒ in probability ⇒ in law; $L^1$ means $E\lvert Y_n-Y\rvert\to0$.
- **CF of $-Z$**: $\Phi_{-Z}(t)=\Phi_Z(-t)$.

**Steps.**

1. (a) Fix an outcome $\omega$ with $X(\omega)>0$, say $X(\omega)=0.03$.
2. As soon as $n>\frac1{0.03}$ (so $n\ge34$), $\frac1n<0.03=X(\omega)$, so $Y_n(\omega)=0$. The sequence $Y_n(\omega)$ is $0$ from some rank on, so it tends to $0$.
3. This works for every $\omega$ with $X(\omega)>0$, and $P(X>0)=1$. So $Y_n\to0$ almost surely, hence in probability.
4. $Y_n$ takes only the values $n$ and $0$:

   $$E(Y_n)=n\times P\left(X\le\tfrac1n\right)+0=n\times\frac1n=1$$
5. $E\lvert Y_n-0\rvert=1$ does not tend to $0$: **no** convergence in $L^1$.
6. (b) $\Phi_{W_n}(t)=E\left(e^{it(-1)^nZ}\right)=\Phi_Z\left((-1)^nt\right)=e^{-((-1)^nt)^2/2}=e^{-t^2/2}$, because $((-1)^n)^2=1$.
7. So every $W_n$ has the law $\mathcal N(0,1)$, the same as $Z$: $W_n\to Z$ in law.
8. For **odd** $n$, $W_n-Z=-Z-Z=-2Z$. Then

   $$P(\lvert W_n-Z\rvert>\varepsilon)=P(2\lvert Z\rvert>\varepsilon)=P\left(\lvert Z\rvert>\tfrac\varepsilon2\right)=2\left(1-\Pi\left(\tfrac\varepsilon2\right)\right)$$
9. That number does not depend on $n$ and is $>0$ (for $\varepsilon=1$: $2(1-0.6915)=0.617$). It does not tend to $0$: **no** convergence in probability.

> **Answer.** (a) $Y_n\to0$ a.s. and in probability, but $E(Y_n)=1$: not in $L^1$. (b) $W_n\sim\mathcal N(0,1)$ for all $n$, so in law yes; in probability no.

**Trap.** "In law" only compares the **laws** (the histograms), not the values: $W_n$ and $Z$ have the same law but are far apart half of the time.

### Ex 38 — the Chinese problem

**Tool.**

- **Geometric law** $\mathcal G(p)$: rank of the first success, $P(X=k)=(1-p)^{k-1}p$, $E(X)=\frac1p$.
- **Strong LLN**: $\bar X_N\to E(X)$ almost surely.
- If $\bar X_N\to m$ and $h$ is continuous at $m$, then $h(\bar X_N)\to h(m)$.

**Steps.**

1. (a) $X=k$ means $k-1$ girls, then a boy: $P(X=k)=\left(\frac12\right)^{k-1}\times\frac12=2^{-k}$, $k\ge1$.
2. So $X\sim\mathcal G(\frac12)$ and $E(X)=\frac1{1/2}=2$.
3. (b) Total number of children: $X_1+\dots+X_N$. Each couple stops at its first boy, so each couple has exactly **one** boy: $N$ boys in total.

   $$P_N=\frac{N}{X_1+\dots+X_N}=\frac1{\bar X_N}\quad\text{with }\bar X_N=\frac{X_1+\dots+X_N}N$$
4. (c) Strong LLN: $\bar X_N\to E(X)=2$ almost surely.
5. $h(x)=\frac1x$ is continuous at $2$, so $P_N=h(\bar X_N)\to h(2)=\frac12$ almost surely.
6. Comment: the "stop at the first boy" rule does **not** change the proportion of boys. It stays $\frac12$.

> **Answer.** $X\sim\mathcal G(\frac12)$, $E(X)=2$; $P_N=\frac N{X_1+\dots+X_N}\to\frac12$ almost surely.

## Level 7 — exam level (Chapters 1–4)

### Ex 39 — Poisson thinning

**Tool.**

- Conditional binomial: given $N=n$, the buyers are the successes in $n$ Bernoulli$(p)$ trials.
- $P(A\cap B)=P(A/B)P(B)$.
- Total probability over the complete system $\{N=n\}_{n\ge0}$: $P(X=k)=\sum_nP(X=k,N=n)$.
- $\sum_{m\ge0}\frac{a^m}{m!}=e^a$.

**Steps.**

1. **Q1.** Given $N=n$, there are $n$ customers, and each buys with probability $p$, independently. So $X$ given $N=n$ is $\mathcal B(n,p)$:
   - $P(X=k\,/\,N=n)=C_n^kp^kq^{n-k}$ if $0\le k\le n$;
   - $P(X=k\,/\,N=n)=0$ if $k>n$ (more buyers than customers is impossible).
2. **Q2.** $P(X=k,N=n)=P(X=k/N=n)\,P(N=n)=C_n^kp^kq^{n-k}\times e^{-\lambda}\frac{\lambda^n}{n!}$ for $n\ge k$.
   Replace $C_n^k=\frac{n!}{k!(n-k)!}$; the $n!$ cancels:

   $$P(X=k,N=n)=\frac{e^{-\lambda}\lambda^np^kq^{n-k}}{k!\,(n-k)!}\quad(n\ge k),\qquad 0\quad(n<k)$$
3. **Q3.** Total probability (only $n\ge k$ contributes):

   $$P(X=k)=\sum_{n\ge k}\frac{e^{-\lambda}\lambda^np^kq^{n-k}}{k!\,(n-k)!}$$
4. Split $\lambda^n=\lambda^k\lambda^{n-k}$ and take out of the sum everything that does not depend on $n$:

   $$P(X=k)=\frac{e^{-\lambda}(\lambda p)^k}{k!}\sum_{n\ge k}\frac{(\lambda q)^{n-k}}{(n-k)!}$$
5. Substitute $m=n-k$ ($m$ goes from $0$ to $\infty$): $\sum_{m\ge0}\frac{(\lambda q)^m}{m!}=e^{\lambda q}$.
6. $e^{-\lambda}e^{\lambda q}=e^{-\lambda(1-q)}=e^{-\lambda p}$. So

   $$P(X=k)=e^{-\lambda p}\frac{(\lambda p)^k}{k!}\quad\Longrightarrow\quad X\sim\mathcal P(\lambda p)$$
7. **Q4.** $G_X(z)=\sum_ke^{-\lambda p}\frac{(\lambda p)^k}{k!}z^k=e^{-\lambda p}\sum_k\frac{(\lambda pz)^k}{k!}=e^{-\lambda p}e^{\lambda pz}=e^{\lambda p(z-1)}$.
8. $G'(z)=\lambda p\,e^{\lambda p(z-1)}$, so $G'(1)=\lambda p$. $G''(z)=(\lambda p)^2e^{\lambda p(z-1)}$, so $G''(1)=(\lambda p)^2$.
9. $E(X)=\lambda p$. $V(X)=(\lambda p)^2+\lambda p-(\lambda p)^2=\lambda p$.
10. **Q5.** $\{X=k,\ Y=m\}=\{X=k,\ N=k+m\}$, because $Y=N-X$. By Q2 with $n=k+m$:

    $$P(X=k,Y=m)=\frac{e^{-\lambda}\lambda^{k+m}p^kq^m}{k!\,m!}$$
11. Write $e^{-\lambda}=e^{-\lambda p}e^{-\lambda q}$ (since $p+q=1$) and $\lambda^{k+m}=\lambda^k\lambda^m$:

    $$P(X=k,Y=m)=\left[e^{-\lambda p}\frac{(\lambda p)^k}{k!}\right]\times\left[e^{-\lambda q}\frac{(\lambda q)^m}{m!}\right]$$
12. The same computation as Q3, with $p$ and $q$ swapped, gives $Y\sim\mathcal P(\lambda q)$. So the product is $P(X=k)\,P(Y=m)$ for all $k,m$: $X$ and $Y$ are independent.
13. **Q6.** $G_B(z)=E(z^{B})=q+pz$ (Bernoulli) and $G_N(s)=e^{\lambda(s-1)}$ (Poisson).
14. $G_X(z)=G_N\left(G_B(z)\right)=e^{\lambda(q+pz-1)}$. Since $q-1=-p$: $q+pz-1=pz-p=p(z-1)$, so $G_X(z)=e^{\lambda p(z-1)}$: the same as Q4, in two lines.

> **Answer.** $X\sim\mathcal P(\lambda p)$, $Y\sim\mathcal P(\lambda q)$, $G_X(z)=e^{\lambda p(z-1)}$ (also from $G_N(G_B(z))$), $E(X)=V(X)=\lambda p$, and $X,Y$ are independent.

### Ex 40 — the Laplace density and its CF

**Tool.** Same as Ex 18 and 18, plus $\Phi_{aX}(t)=\Phi_X(at)$ and, for independent variables, $\Phi_{X_1-X_2}(t)=\Phi_{X_1}(t)\Phi_{X_2}(-t)$.

**Steps.**

1. **Q1.** $e^{-2\lvert x\rvert}$ is even, so $\int_{\mathbb R}ce^{-2\lvert x\rvert}dx=2c\int_0^\infty e^{-2x}dx=2c\times\frac12=c$. So $c=1$.
2. **Q2.** Sketch: a "tent" with a sharp peak of height $1$ at $x=0$, decreasing exponentially on both sides towards $0$, symmetric about the vertical axis.
   $f$ is even and $\int\lvert x\rvert e^{-2\lvert x\rvert}dx<\infty$ (the exponential decays faster than $\lvert x\rvert$ grows), so $E(X)$ exists, and $E(X)=0$ (odd integrand).
3. **Q3.** Split at $0$: $\Phi(t)=\int_{-\infty}^0e^{itx}e^{2x}dx+\int_0^\infty e^{itx}e^{-2x}dx=\int_{-\infty}^0e^{(2+it)x}dx+\int_0^\infty e^{-(2-it)x}dx$.
4. As in Ex 20: the first integral is $\frac1{2+it}$ and the second is $\frac1{2-it}$.
5. Same denominator:

   $$\Phi(t)=\frac{(2-it)+(2+it)}{(2+it)(2-it)}=\frac4{4-(it)^2}=\frac4{4+t^2}$$
6. **Q4.** $\Phi(t)=4(4+t^2)^{-1}$:
   - $\Phi'(t)=4\times(-1)(4+t^2)^{-2}\times2t=-8t(4+t^2)^{-2}$, so $\Phi'(0)=0$ and $E(X)=0$ ✓.
   - $\Phi''(t)=-8(4+t^2)^{-2}+(-8t)(-2)(4+t^2)^{-3}(2t)=-8(4+t^2)^{-2}+32t^2(4+t^2)^{-3}$.
   - $\Phi''(0)=-\frac8{16}+0=-\frac12$.
   - $E(X^2)=-\Phi''(0)=\frac12$, so $V(X)=\frac12-0^2=\frac12$.
7. **Q5.** $\Phi_Y(t)=\Phi_X(2t)=\dfrac4{4+4t^2}=\dfrac1{1+t^2}$.
8. $\int\frac{dt}{1+t^2}=\pi<\infty$, so $Y$ has a density, by inversion: $f_Y(y)=\frac1{2\pi}\int\frac{e^{-ity}}{1+t^2}dt=\frac1{2\pi}\times\pi e^{-\lvert y\rvert}=\frac12e^{-\lvert y\rvert}$.
9. **Q6.** $\Phi_{X_1-X_2}(t)=\Phi(t)\,\Phi(-t)=\Phi(t)^2=\left(\dfrac4{4+t^2}\right)^2$ ($\Phi$ is even).
10. For independent variables, $V(X_1-X_2)=V(X_1)+(-1)^2V(X_2)=\frac12+\frac12=1$.

> **Answer.** $c=1$; $E(X)=0$; $\Phi_X=\frac4{4+t^2}$; $V(X)=\frac12$; $f_Y(y)=\frac12e^{-\lvert y\rvert}$; $\Phi_{X_1-X_2}=\left(\frac4{4+t^2}\right)^2$; $V(X_1-X_2)=1$.

**Trap.** $V(X_1-X_2)$ is $V(X_1)+V(X_2)$, **plus**, not minus.

### Ex 41 — a pair on $0<y<x$

**Tool.** Ex 23–23 (marginals, independence, Jacobian), plus $\int_0^\infty xe^{-x}dx=1$ (the mean of $\mathcal E(1)$).

**Steps.**

1. **Q1.** For fixed $x>0$, $y$ goes from $0$ to $x$: $\int_0^\infty\left(\int_0^xke^{-x}dy\right)dx=\int_0^\infty kxe^{-x}dx=k\times1$. So $k=1$.
2. **Q2.** $f_X(x)=\int_0^xe^{-x}dy=xe^{-x}$ for $x>0$ (the Gamma$(2,1)$ law).
3. For fixed $y>0$, $x$ goes from $y$ to $\infty$: $f_Y(y)=\int_y^\infty e^{-x}dx=\left[-e^{-x}\right]_y^\infty=e^{-y}$ for $y>0$. So $Y\sim\mathcal E(1)$.
4. **Q3.** The domain $0<y<x$ is a triangle, not a rectangle. For example at $(1,2)$: $f=0$, but $f_X(1)f_Y(2)=e^{-1}e^{-2}\ne0$. **Not independent.**
5. **Q4.** Inverse map: $v=y$ and $u=x-y$, so $y=v$ and $x=u+v$.
   $J=\det\begin{pmatrix}\partial x/\partial u&\partial x/\partial v\\\partial y/\partial u&\partial y/\partial v\end{pmatrix}=\det\begin{pmatrix}1&1\\0&1\end{pmatrix}=1$.
6. New domain: $y>0\iff v>0$, and $y<x\iff v<u+v\iff u>0$.
7. $f_{(U,V)}(u,v)=e^{-x}\times\lvert J\rvert=e^{-(u+v)}=e^{-u}\times e^{-v}$ for $u>0,\ v>0$.
8. The density is a product on a rectangle, so $U\sim\mathcal E(1)$, $V\sim\mathcal E(1)$, and they are independent.
9. **Q5.** $X=U+V$ and $Y=V$, with $U,V$ independent and $V(\mathcal E(1))=1$:
   - $V(X)=V(U)+V(V)=2$.
   - $V(Y)=1$.
   - $\mathrm{cov}(X,Y)=\mathrm{cov}(U+V,V)=\mathrm{cov}(U,V)+V(V)=0+1=1$.
10. **Q6.** $X>2Y\iff U+V>2V\iff U>V$. $U$ and $V$ are independent with the same continuous law, so $P(U>V)=\frac12$.

> **Answer.** $k=1$; $f_X=xe^{-x}$, $Y\sim\mathcal E(1)$; not independent; $U,V$ independent $\mathcal E(1)$; $\Sigma=\begin{pmatrix}2&1\\1&1\end{pmatrix}$; $P(X>2Y)=\frac12$.
