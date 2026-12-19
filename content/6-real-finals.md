<style>ol ul{list-style:none;padding-left:1.1em}</style>

# Probability I — the 5 real ESPRIT finals, translated into English

These are faithful translations of the original French final exams (from an old students' Google Drive). The questions, numbers and points are unchanged. Notes in *[square brackets, italics]* are the translator's: they fix typos in the original papers.

**How to use them.**

- Sit each paper in **1 h 30**, closed book, without your summary and **without a calculator** (the 2018 papers say: no documents, no calculator). Then correct it with `6-real-finals-solutions.pdf` (every step written out).
- Order: **January 2021** first (the most recent), then March 2019, then the three 2018 papers.
- Next to each exercise, the pattern it belongs to (see `4-exam-patterns.pdf`).

| Paper | Exercises | Patterns |
|---|---|---|
| January 2021 (4 INFINI / DS) | 4 | Gaussian vector · random pair + change of variables · binomial + PGF · Chapter 5 (CLT) |
| March 2019 | 3 | exponential + CLT · discrete pair · discrete laws + Bayes |
| 8 January 2018 (4 INFINI) | 2 | pair, $\lvert Y\rvert$, density of a sum, normal table · pair on $0<x<y$, conditional density |
| 3 January 2018 (4 DS) | 2 | Gaussian vector · Chapter 5 (Chebyshev) |
| 25 June 2018 (4 DS, resit) | 3 | law of $X^2$ · pair, density of $X+Y$ · Chapter 5 (min of uniforms) |

<div class="pb"></div>

## Final exam — 16 January 2021

**ESPRIT · Main session · Semester 1 · Class: 4 INFINI · Probability · 2 pages · 11:00 · Duration: 1 h 30.**
*Note: the quality of the writing and the clarity of the results will be taken into account.*

### Exercise 1 (5 pts)

Let $X=(X_1,X_2)$ be a centered Gaussian vector such that $E(X_1^2)=4$ and $E(X_2^2)=1$. We assume that the random variables $2X_1+X_2$ and $X_1-3X_2$ are independent.

1. (1.5 pt) Determine the covariance matrix of the vector $X$.
2. (1.5 pt) Show that $X$ has a density $f_X$, then give its expression.
3. Let $Y=(X_1+X_2,\ 2X_1-X_2)$.
   - (a) (0.5 pt) Write $Y$ in matrix form ($Y=A\times X$, where $A$ is a matrix to be determined).
   - (b) (1.5 pt) Deduce the law of $Y$.

### Exercise 2 (7 pts)

Consider the random pair $(X,Y)$ with joint density

$$f_{(X,Y)}(x,y)=\begin{cases}4e^{-2y} & \text{if } 0<x<y,\\ 0 & \text{otherwise.}\end{cases}$$

1. (2 pts) Compute the marginal densities $f_X$ and $f_Y$ of $X$ and of $Y$.
2. (0.5 pt) Are $X$ and $Y$ independent?
3. Let $U=X$ and $V=Y-X$.
   - (a) (1.5 pt) Show that the joint CDF of the pair $(U,V)$ is: for all $u>0$, $v>0$, $F_{(U,V)}(u,v)=(1-e^{-2u})(1-e^{-2v})$.
   - (b) (1 pt) Deduce the joint density $f_{(U,V)}$ of the pair $(U,V)$.
4. (2 pts) Find the density $f_{(U,V)}$ again, this time with the change-of-variables formula.

### Exercise 3 (5 pts)

A man goes to work, 5 km away. He rides a bike at a constant speed of 30 km/h. On the way he meets 5 traffic lights that are not synchronized. For each light, the probability that it is green is $\frac34$. A green light does not slow him down, but a red light makes him lose one minute.

1. (1 pt) Let $N$ be the number of red lights he meets. Show that $N$ follows the binomial law with parameters $n=5$ and $p=\frac14$.
2. (1 pt) Compute the generating function $G_N$ of the law $\mathcal B(5,\frac14)$.
3. Let $T$ be the time in minutes he takes to get to work. We assume $T=N+10$.
   - (a) (1 pt) Determine the probability law of $T$.
   - (b) (1 pt) Determine the generating function of $T$.
4. (1 pt) Determine the mean duration of the trip.

### Exercise 4 (3 pts)

Let $(X_n)_{n\ge1}$ be a sequence of independent random variables, all with the Poisson law of parameter 1. Recall that the characteristic function of $X\sim\mathcal P(\lambda)$, $\lambda>0$, is: for all $t\in\mathbb R$, $\Phi_X(t)=\exp\left(\lambda(e^{it}-1)\right)$. Let $S_n=\sum_{k=1}^nX_k$.

1. (1.5 pt) Show that $S_n$ follows the Poisson law with parameter $n$.
2. (1.5 pt) Show that $\left(\frac{S_n-n}{\sqrt n}\right)_{n\ge1}$ converges in law to a random variable that you will identify.

*Good luck.*

<div class="pb"></div>

## Final exam — March 2019

*(No header on the paper; the date comes from the title of its correction.)*

### Exercise 1

Let $X$ be the waiting time, in minutes, of a customer at a supermarket checkout. We assume that $X$ follows the exponential law with parameter $\lambda>0$, with CDF

$$F(t)=P(X\le t)=\begin{cases}1-\exp(-\lambda t) & \text{if } t>0;\\ 0 & \text{if } t\le0.\end{cases}$$

1. Determine the density $f(t)$ of $X$.
2. Show that the expectation of $X$ is $E(X)=\frac1\lambda$ and its variance is $V(X)=\frac1{\lambda^2}$.
3. Show that $P(X>t)=\exp(-\lambda t)$ for all $t>0$.
4. Show that, for all $s>0$ and $t>0$: $P(X>s+t\mid X>t)=P(X>s)$.
5. Given that $P(X\le\log 2)=P(X>\log 2)$, deduce the value of $\lambda$. Keep this value for the rest of the exercise.
6. A customer has already waited more than 10 minutes at a checkout. Find the probability that their wait does not exceed 15 minutes.
7. Let $(X_n)_{n\ge1}$ be a sequence of independent random variables with the same law as $X$, and $\bar X_n:=\frac1n\sum_{i=1}^nX_i$ (the empirical mean of the waiting times of $n$ customers). Using the central limit theorem, find the smallest integer $n$ such that

$$P\left(\lvert\bar X_n-1\rvert\le0.01\right)\ge95\%.$$

### Exercise 2

Let $p\in\mathbb R$, and let $X\in\{0,1\}$ and $Y\in\{0,1\}$ be two random variables such that

$$P\big((X,Y)=(0,0)\big)=\tfrac16+p;\quad P\big((X,Y)=(1,0)\big)=\tfrac13-p;\quad P\big((X,Y)=(0,1)\big)=\tfrac12-p;\quad P\big((X,Y)=(1,1)\big)=p.$$

1. Show that, for $p\in[0,\frac13]$, these values really are the joint law of a pair of random variables $(X,Y)$.
2. Determine the marginal laws of $X$ and of $Y$.
3. Compute the expectations and variances of $X$ and of $Y$.
4. Compute the covariance $\mathrm{Cov}(X,Y)$.
5. Find the value of $p$ for which $X$ and $Y$ are independent.

### Exercise 3

A guard must open a door in the dark with $n$ keys, only one of which is the right one. Let $X$ be the number of tries needed to find the right key.

1. First assume the guard tries the keys one by one, never using the same key twice.
   - (a) Show that, for all $k\in\{1,\dots,n\}$, $P(X=k)=\frac1n$.
   - (b) Compute the expectation $E(X)$.
2. When the guard is drunk, he mixes all the keys before each try.
   - (a) Show that, for all $k\in\mathbb N^*$, $P(X=k)=\left(1-\frac1n\right)^{k-1}\frac1n$.
   - (b) Compute $E(X)$ in this case.
3. - (a) The guard is drunk one day out of three. One day, it took $X=n$ tries to find the right key. Find the probability that the guard was drunk that day.
   - (b) Compute the limit of this probability as $n$ tends to infinity.

<div class="pb"></div>

## Final exam — 8 January 2018 (4 INFINI)

**ESPRIT · Main session · Semester 1 · Class: 4 INFINI · Probability · 2 pages · 13:30 · Duration: 1 h 30 · No documents, no calculator, no internet.**

### Exercise 1

**Part 1.** Consider a pair of real random variables $(X,Y)$ with joint density

$$f_{X,Y}(x,y)=\begin{cases}\dfrac1{2\sqrt{2\pi}}\exp\left(-\frac12(x-2)^2\right) & \text{if } x\in\mathbb R \text{ and } -1<y<1;\\ 0 & \text{otherwise.}\end{cases}$$

1. Check that $f_{X,Y}$ is a joint probability density.
2. Determine the density $f_X$ of $X$. Deduce the law of $X$.
3. Determine the density $f_Y$ of $Y$. Deduce the law of $Y$.
4. Are $X$ and $Y$ independent?

**Part 2.** Let $Z=\lvert Y\rvert$.

1. Determine the CDF $F_Z$ of $Z$.
2. Determine the density $f_Z$ of $Z$. Deduce that $Z$ follows the uniform law on $[0,1[$.
3. Let $Z_1$ and $Z_2$ be two independent random variables with the same density as $Z$. Determine the density $f_{Z_1+Z_2}(t)$ of $Z_1+Z_2$.

**Part 3.** Let $F_{\mathcal N(0,1)}$ be the CDF of the standard normal law $\mathcal N(0,1)$.

1. Write the CDF $F_X$ of $X$ in terms of $F_{\mathcal N(0,1)}$.
2. Show that $P(1<X<2)=F_{\mathcal N(0,1)}(1)-\frac12$.
3. Give an approximate value, to $10^{-4}$, of the integral

$$\int_1^2\exp\left(-\tfrac12(x^2-4x)\right)dx.$$

(Given: $F_{\mathcal N(0,1)}(1)=0.8413$, $\sqrt{2\pi}=2.5066$ and $e^2=7.3891$.)

### Exercise 2

Let $(X,Y)$ be a pair of real random variables with density

$$f(x,y)=\begin{cases}k\,e^{-y} & \text{if } 0<x<y;\\ 0 & \text{otherwise.}\end{cases}$$

1. Determine the constant $k$.
2. Compute the marginal densities of $X$ and of $Y$.
3. Are $X$ and $Y$ independent?
4. Determine the conditional density of $X$ given $Y=y$.
5. Determine $E(X\mid Y=y)$ for $y>0$, then deduce the random variable $E(X\mid Y)$.
6. Let $U=Y-X$ and $V=X$.
   - (a) Determine the marginal densities of $U$ and of $V$.
   - (b) Are $U$ and $V$ independent?
7. Determine the covariance matrix of $(X,Y)$.

<div class="pb"></div>

## Final exam — 3 January 2018 (4 DS)

**ESPRIT · Main session · Semester 1 · Class: 4 DS · Probability 1 · 1 page · 13:30 · Duration: 1 h 30 · No documents, no calculator, no internet.** *(The header says 1 page, but the file has a second page: it holds question 3(b) and the hints below.)*

### Exercise 1

Let $(X,Y)$ be a Gaussian vector with density

$$f(x,y)=\frac1{2\pi\sqrt{1-\rho^2}}\exp\left\{-\frac1{2(1-\rho^2)}\left(x^2-2\rho xy+y^2\right)\right\},\quad(x,y)\in\mathbb R^2,$$

where $\rho\in\,]-1,1[$.

1. - (a) Check that for all $(a,b)\in\mathbb R^2$: $a^2-2\rho ab+b^2=(a-\rho b)^2+(1-\rho^2)b^2$.
   - (b) Determine the marginal densities of $X$ and of $Y$. Deduce their laws.
   - (c) Are $X$ and $Y$ independent?

**From now on, assume $\rho=0$.**

2. - (a) Compute the characteristic function $\Phi_{X+Y}(t)=E\left(e^{it(X+Y)}\right)$, $t\in\mathbb R$.
   - (b) Deduce the law of $X+Y$.
3. Let $U=X$ and $V=X+Y$.
   - (a) Show that $(U,V)$ is a Gaussian vector and give its covariance matrix.
   - (b) Determine the density of the vector $(U,V)$.

### Exercise 2

Let $(X_i)_{i\in\mathbb N^*}$ be a sequence of independent Bernoulli random variables, all with parameter $p$. Let $Y_n=X_n\cdot X_{n-1}$, $n\in\mathbb N^*$.

1. Find the law of $Y_n$.
2. Compute $E(Y_n)$ and $\mathrm{Var}(Y_n)$.
3. Let $S_n=\frac1n\sum_{i=1}^nY_i$.
   - (a) Compute $E(S_n)$ and $\mathrm{Var}(S_n)$. (Hint: notice that $Y_{i+1}$ and $Y_i$ are dependent, whereas $Y_{i+2}$ and $Y_i$ are independent.)
   - (b) Use the Bienaymé–Chebyshev inequality to show that $S_n$ converges in probability to $p^2$.

**Hints printed on the paper** (a short answer key):

1. $P(Y_n=1)=P(X_n=1,X_{n-1}=1)=p^2$; $P(Y_n=0)=P(X_n=0,X_{n-1}=1)+P(X_n=1,X_{n-1}=0)+P(X_n=0,X_{n-1}=0)=1-p^2$. *[The paper writes $P(Y_n=1)$ twice; the second one is $P(Y_n=0)$.]* Hence $E(Y_n)=p^2$ and $V(Y_n)=p^2(1-p^2)$.
2. $E(S_n)=p^2$; $V(S_n)=\frac1{n^2}\left(\sum_iV(Y_i)+\sum_i\sum_{j\ne i}\mathrm{cov}(Y_i,Y_j)\right)$. With $Y_i=X_iX_{i-1}$, $Y_{i+1}=X_{i+1}X_i$, $Y_{i+2}=X_{i+2}X_{i+1}$: $Y_{i+1}$ and $Y_i$ are **dependent** *[the paper says "independent" here by mistake]*, while $Y_{i+2}$ and $Y_i$ are independent, so $\mathrm{cov}(Y_{i+1},Y_i)\ne0$ and $\mathrm{cov}(Y_{i+2},Y_i)=0$. Then $V(S_n)=\frac1{n^2}\left(np^2(1-p^2)+2\sum_i\mathrm{cov}(Y_i,Y_{i+1})\right)$, with $\mathrm{cov}(Y_i,Y_{i+1})=E(X_i^2X_{i-1}X_{i+1})-p^4=p^3(1-p)$, so $V(S_n)\le\frac kn$. *[The paper writes $V(S_n)=\frac kn$; it is only a bound, since there are $n-1$ neighbouring pairs, not $n$.]*
3. By Bienaymé–Chebyshev, $0\le P(\lvert S_n-p^2\rvert\ge\varepsilon)\le\frac k{n\varepsilon^2}$, so $S_n$ converges in probability to $p^2$.

<div class="pb"></div>

## Final exam — 25 June 2018 (4 DS), resit session

**ESPRIT · Resit session (*rattrapage*) · Semester 1 · Class: 4 DS · Probability 1 · 1 page · 12:30 · Duration: 1 h 30 · No documents; calculator allowed; no internet.**

### Exercise 1

Let $X$ be a continuous real random variable with density

$$f(x)=\begin{cases}x\,e^{-x^2/2} & \text{if } x\ge0,\\ 0 & \text{otherwise.}\end{cases}$$

1. Check that $f$ is a probability density.
2. Determine the law of $Y=X^2$.
3. Compute $E(X)$ and $V(X)$.

### Exercise 2

Let $(X,Y)$ be a pair of real random variables with density

$$f(x,y)=C\,xy\,\exp\left(-\frac{x^2+y^2}4\right)\mathbf 1_{\mathbb R_+}(x)\,\mathbf 1_{\mathbb R_+}(y).$$

1. Determine the constant $C$.
2. Determine the marginal laws of $X$ and of $Y$.
3. Are $X$ and $Y$ independent?
4. Compute the CDFs of $X$ and of $Y$.
5. Determine the density of the random variable $Z=X+Y$.
6. Compute $\mathrm{cov}(X,Y)$.

### Exercise 3

Let $U$ be a random variable with the uniform law on $[0,1]$.

1. Compute the CDF $F_U$ of $U$.
2. Let $(U_n)_{n\in\mathbb N}$ be a sequence of independent random variables with the same law as $U$. Let $Z_n=\min(U_1,\dots,U_n)$.
   - (a) Check that for all $0<\varepsilon\le1$: $P(Z_n>\varepsilon)=(1-F_U(\varepsilon))^n$.
   - (b) Study the convergence in probability of $Z_n$.
   - (c) Compute $P\left(\lvert\min_{1\le i\le n}U_i\rvert>\varepsilon\right)$.
