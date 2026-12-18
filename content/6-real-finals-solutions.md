# Probability I — the 5 real finals: step-by-step solutions

Solutions to the papers in `6-real-finals.pdf`. **Sit each paper first (1 h 30, no notes, no calculator), then correct yourself here.** Every answer was checked numerically. Where an official correction exists and is wrong, the trap says so.

**How to read.** Each question has the same parts:

- **Tool.** The definitions and formulas you need.
- **Steps.** Every calculation, one idea per line.
- **Answer.** The result to write on your paper.
- **Trap.** A classic mistake (sometimes).

<div class="pb"></div>

# 1. Final exam — 16 January 2021

## Exercise 1 — Gaussian vector (5 pts)

### Q1 (1.5 pt) — the covariance matrix

**Tool.**

- Covariance matrix of $X=(X_1,X_2)$: $\Sigma=\begin{pmatrix}V(X_1)&\mathrm{cov}(X_1,X_2)\\\mathrm{cov}(X_1,X_2)&V(X_2)\end{pmatrix}$.
- Centered ($E X_i=0$) ⇒ $V(X_i)=E(X_i^2)$.
- **Bilinearity**: $\mathrm{cov}(aX_1+bX_2,\ cX_1+dX_2)=ac\,V(X_1)+(ad+bc)\,\mathrm{cov}(X_1,X_2)+bd\,V(X_2)$.
- Independent ⇒ covariance $=0$.

**Steps.**

1. Centered, so $V(X_1)=E(X_1^2)=4$ and $V(X_2)=E(X_2^2)=1$. Call $c=\mathrm{cov}(X_1,X_2)$, the unknown.
2. $2X_1+X_2$ and $X_1-3X_2$ are independent, so their covariance is $0$. Here $a=2,b=1,c'=1,d=-3$:

   $$\mathrm{cov}(2X_1+X_2,\,X_1-3X_2)=2\cdot1\cdot V(X_1)+(2\cdot(-3)+1\cdot1)\,c+1\cdot(-3)\,V(X_2)=8-5c-3=5-5c$$
3. $5-5c=0$ gives $c=1$.

> **Answer.** $\Sigma=\begin{pmatrix}4&1\\1&1\end{pmatrix}$.

### Q2 (1.5 pt) — the density

**Tool.**

- A Gaussian vector $\mathcal N_2(m,\Sigma)$ has a density iff $\det\Sigma\ne0$, and then

  $$f_X(x)=\frac1{2\pi\sqrt{\det\Sigma}}\exp\left(-\frac12(x-m)^t\,\Sigma^{-1}(x-m)\right)$$
- $2\times2$ inverse: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.

**Steps.**

1. $\det\Sigma=4\times1-1\times1=3\ne0$, so $X$ has a density.
2. $\Sigma^{-1}=\frac13\begin{pmatrix}1&-1\\-1&4\end{pmatrix}$.
3. $m=0$. The quadratic form, with $x=(x_1,x_2)$:

   $$x^t\Sigma^{-1}x=\frac13\left(x_1^2-2x_1x_2+4x_2^2\right)$$
4. Put it in the formula, with $\sqrt{\det\Sigma}=\sqrt3$.

> **Answer.** $f_X(x_1,x_2)=\dfrac1{2\pi\sqrt3}\exp\left(-\dfrac{x_1^2-2x_1x_2+4x_2^2}6\right)$ for all $(x_1,x_2)\in\mathbb R^2$.

**Trap.** The official correction has a sign error and forgets the $x_2^2$ term. Expanded, the exponent is $-\frac{x_1^2}6+\frac{x_1x_2}3-\frac{2x_2^2}3$.

### Q3 (2 pts) — the law of $Y=AX$

**Tool.**

- If $X\sim\mathcal N_d(m,\Sigma)$ then $AX\sim\mathcal N(Am,\ A\Sigma A^t)$: a linear image of a Gaussian vector is Gaussian.

**Steps.**

1. (a) Read the coefficients row by row: $Y_1=1\cdot X_1+1\cdot X_2$ and $Y_2=2X_1-1\cdot X_2$.

   $$Y=AX,\qquad A=\begin{pmatrix}1&1\\2&-1\end{pmatrix}$$
2. (b) Mean: $A\times0=0$.
3. $A\Sigma=\begin{pmatrix}1&1\\2&-1\end{pmatrix}\begin{pmatrix}4&1\\1&1\end{pmatrix}=\begin{pmatrix}5&2\\7&1\end{pmatrix}$.
4. $A\Sigma A^t=\begin{pmatrix}5&2\\7&1\end{pmatrix}\begin{pmatrix}1&2\\1&-1\end{pmatrix}=\begin{pmatrix}5+2&10-2\\7+1&14-1\end{pmatrix}=\begin{pmatrix}7&8\\8&13\end{pmatrix}$.

> **Answer.** $Y\sim\mathcal N_2\left(0,\begin{pmatrix}7&8\\8&13\end{pmatrix}\right)$.

**Trap.** Write the reason "a linear transform of a Gaussian vector is Gaussian": that sentence is part of the points.

## Exercise 2 — random pair, change of variables (7 pts)

### Q1 (2 pts) — marginal densities

**Tool.**

- $f_X(x)=\int f(x,y)\,dy$, $f_Y(y)=\int f(x,y)\,dx$.
- On the triangle $0<x<y$: for a fixed $x$, $y$ runs from $x$ to $+\infty$; for a fixed $y$, $x$ runs from $0$ to $y$. **Draw the triangle.**

**Steps.**

1. For $x>0$:

   $$f_X(x)=\int_x^{+\infty}4e^{-2y}dy=4\left[-\frac{e^{-2y}}2\right]_x^{+\infty}=4\times\frac{e^{-2x}}2=2e^{-2x}$$
2. For $x\le0$, $f_X(x)=0$. So $X\sim\mathcal E(2)$.
3. For $y>0$, $4e^{-2y}$ does not depend on $x$:

   $$f_Y(y)=\int_0^y4e^{-2y}dx=4e^{-2y}\times y=4y\,e^{-2y}$$
4. For $y\le0$, $f_Y(y)=0$.

> **Answer.** $f_X(x)=2e^{-2x}\mathbf 1_{x>0}$ ($\mathcal E(2)$); $f_Y(y)=4ye^{-2y}\mathbf 1_{y>0}$.

### Q2 (0.5 pt) — independence

**Steps.**

1. Take a point with $x>y>0$, e.g. $(2,1)$: $f(2,1)=0$, but $f_X(2)f_Y(1)=2e^{-4}\times4e^{-2}>0$.
2. So $f\ne f_Xf_Y$.

> **Answer.** No: $f(x,y)\ne f_X(x)f_Y(y)$ (for example at $(2,1)$). A domain like $0<x<y$ that is not a rectangle always gives dependence.

### Q3 (2.5 pts) — joint CDF of $U=X$, $V=Y-X$, then the density

**Tool.**

- $F_{(U,V)}(u,v)=P(U\le u,\ V\le v)$: translate into a region of $(x,y)$ and integrate $f$ on it.
- $f_{(U,V)}=\dfrac{\partial^2F_{(U,V)}}{\partial u\,\partial v}$.

**Steps.**

1. (a) Fix $u>0$, $v>0$. $\{U\le u,\ V\le v\}=\{X\le u,\ Y-X\le v\}=\{X\le u,\ Y\le X+v\}$.
2. Intersect with the domain $0<x<y$: $x$ goes from $0$ to $u$, and for each $x$, $y$ goes from $x$ to $x+v$:

   $$F(u,v)=\int_0^u\left(\int_x^{x+v}4e^{-2y}dy\right)dx$$
3. Inner integral: $4\left[-\frac{e^{-2y}}2\right]_x^{x+v}=2\left(e^{-2x}-e^{-2x-2v}\right)=2e^{-2x}\left(1-e^{-2v}\right)$.
4. Outer integral ($1-e^{-2v}$ is a constant in $x$):

   $$F(u,v)=(1-e^{-2v})\int_0^u2e^{-2x}dx=(1-e^{-2v})\left[-e^{-2x}\right]_0^u=(1-e^{-2v})(1-e^{-2u})$$
5. (b) Derive in $u$: $\frac{\partial F}{\partial u}=2e^{-2u}(1-e^{-2v})$. Then in $v$: $\frac{\partial^2F}{\partial u\partial v}=2e^{-2u}\times2e^{-2v}$.

> **Answer.** $F_{(U,V)}(u,v)=(1-e^{-2u})(1-e^{-2v})$ and $f_{(U,V)}(u,v)=4e^{-2(u+v)}$ for $u>0,v>0$ ($0$ otherwise).

### Q4 (2 pts) — the same density by the change of variables

**Tool.**

- Method E: (1) write $(x,y)$ in terms of $(u,v)$; (2) Jacobian $J=\det\begin{pmatrix}\partial x/\partial u&\partial x/\partial v\\\partial y/\partial u&\partial y/\partial v\end{pmatrix}$; (3) $f_{(U,V)}(u,v)=f_{(X,Y)}(x(u,v),y(u,v))\,\lvert J\rvert$; (4) translate the domain.

**Steps.**

1. Inverse: $u=x$ and $v=y-x$ give $x=u$, $y=u+v$.
2. $J=\det\begin{pmatrix}1&0\\1&1\end{pmatrix}=1$, so $\lvert J\rvert=1$.
3. Domain: $0<x<y$ becomes $0<u<u+v$, i.e. $u>0$ and $v>0$.
4. $f_{(U,V)}(u,v)=4e^{-2(u+v)}\times1$ on $u>0,v>0$.
5. Bonus: $4e^{-2(u+v)}=2e^{-2u}\times2e^{-2v}$, so $U$ and $V$ are independent, both $\mathcal E(2)$.

> **Answer.** $f_{(U,V)}(u,v)=4e^{-2(u+v)}\mathbf 1_{u>0}\mathbf 1_{v>0}$, the same as Q3.

## Exercise 3 — traffic lights (5 pts)

### Q1 (1 pt) — $N\sim\mathcal B(5,\frac14)$

**Steps.**

1. Each light is red with probability $1-\frac34=\frac14$. Let $R_i=1$ if light $i$ is red, $0$ otherwise: $R_i\sim\mathcal B(\frac14)$.
2. The lights are not synchronized, so the $R_i$ are independent.
3. $N=R_1+\dots+R_5$ is a sum of 5 independent Bernoulli($\frac14$).

> **Answer.** $N\sim\mathcal B(5,\frac14)$: $P(N=k)=\binom5k\left(\frac14\right)^k\left(\frac34\right)^{5-k}$, $k=0,\dots,5$.

### Q2 (1 pt) — the generating function

**Tool.** $G_N(z)=E(z^N)=\sum_kP(N=k)z^k$; binomial theorem $\sum_k\binom nk a^kb^{n-k}=(a+b)^n$.

**Steps.**

1. $G_N(z)=\sum_{k=0}^5\binom5k\left(\frac z4\right)^k\left(\frac34\right)^{5-k}$. The sum starts at $k=0$.
2. Binomial theorem with $a=\frac z4$, $b=\frac34$.

> **Answer.** $G_N(z)=\left(\dfrac{3+z}4\right)^5$.

### Q3 (2 pts) — the law and the generating function of $T=N+10$

**Steps.**

1. Why 10: 5 km at 30 km/h takes $\frac5{30}$ h $=10$ min, plus 1 min per red light.
2. (a) $T$ takes the values $10,\dots,15$, and $P(T=k)=P(N=k-10)$:

   $$P(T=k)=\binom5{k-10}\left(\frac14\right)^{k-10}\left(\frac34\right)^{15-k},\quad k=10,\dots,15$$
3. (b) $G_T(z)=E(z^{N+10})=E(z^{10}z^N)=z^{10}G_N(z)$.

> **Answer.** $P(T=k)$ as above; $G_T(z)=z^{10}\left(\frac{3+z}4\right)^5$.

**Trap.** The official correction's second method writes $(\frac14)^{15-k}$: it is $(\frac34)^{15-k}$.

### Q4 (1 pt) — mean duration

**Steps.**

1. $E(N)=np=5\times\frac14=\frac54$.
2. $E(T)=E(N)+10=\frac54+10=\frac{45}4$. (Check: $G_T'(1)=10+5\times\frac14=11.25$.)

> **Answer.** $E(T)=\frac{45}4=11.25$ minutes.

## Exercise 4 — Poisson sum and CLT (3 pts)

### Q1 (1.5 pt) — $S_n\sim\mathcal P(n)$

**Tool.** Independent ⇒ $\Phi_{X+Y}=\Phi_X\Phi_Y$; the CF determines the law.

**Steps.**

1. $\Phi_{S_n}(t)=\prod_{k=1}^n\Phi_{X_k}(t)=\left(e^{e^{it}-1}\right)^n=e^{n(e^{it}-1)}$.
2. This is the CF of $\mathcal P(\lambda)$ with $\lambda=n$.

> **Answer.** $S_n\sim\mathcal P(n)$.

### Q2 (1.5 pt) — the limit in law of $\frac{S_n-n}{\sqrt n}$

**Tool.**

- $\Phi_{aX+b}(t)=e^{ibt}\Phi_X(at)$.
- $e^h=1+h+\frac{h^2}2+o(h^2)$ when $h\to0$.
- Lévy: if $\Phi_{Z_n}(t)\to\Phi_Z(t)$ for all $t$, then $Z_n\to Z$ in law.

**Steps.**

1. $Z_n=\frac1{\sqrt n}S_n-\sqrt n$, so $a=\frac1{\sqrt n}$, $b=-\sqrt n$:

   $$\Phi_{Z_n}(t)=e^{-it\sqrt n}\,\Phi_{S_n}\!\left(\tfrac t{\sqrt n}\right)=\exp\left(-it\sqrt n+n\left(e^{it/\sqrt n}-1\right)\right)$$
2. With $h=\frac{it}{\sqrt n}\to0$: $e^{it/\sqrt n}-1=\frac{it}{\sqrt n}-\frac{t^2}{2n}+o(\frac1n)$.
3. Multiply by $n$: $n(e^{it/\sqrt n}-1)=it\sqrt n-\frac{t^2}2+o(1)$.
4. The exponent becomes $-it\sqrt n+it\sqrt n-\frac{t^2}2+o(1)\to-\frac{t^2}2$.
5. $\Phi_{Z_n}(t)\to e^{-t^2/2}$, the CF of $\mathcal N(0,1)$.
6. Quicker, also accepted: the $X_k$ are i.i.d. with $m=1$ and $\sigma^2=1$, so the CLT gives $\frac{S_n-n\cdot1}{1\cdot\sqrt n}\to\mathcal N(0,1)$.

> **Answer.** $\dfrac{S_n-n}{\sqrt n}\to\mathcal N(0,1)$ in law.

**Trap.** Do not write "$S_n\to\mathcal N(n,n)$": a limit cannot depend on $n$. You may say "for large $n$, $S_n\approx\mathcal N(n,n)$".

<div class="pb"></div>

# 2. Final exam — March 2019

## Exercise 1 — waiting time at a checkout

### Q1 — the density

**Steps.**

1. $f=F'$. For $t>0$: $f(t)=\frac d{dt}\left(1-e^{-\lambda t}\right)=\lambda e^{-\lambda t}$. For $t\le0$, $F=0$ so $f=0$.

> **Answer.** $f(t)=\lambda e^{-\lambda t}$ for $t>0$, $0$ otherwise.

### Q2 — $E(X)=\frac1\lambda$ and $V(X)=\frac1{\lambda^2}$

**Tool.** Integration by parts: $\int_0^\infty u\,v'=[uv]_0^\infty-\int_0^\infty u'v$; $t^ke^{-\lambda t}\to0$ at $+\infty$.

**Steps.**

1. $E(X)=\int_0^\infty t\,\lambda e^{-\lambda t}dt$. Take $u=t$, $v=-e^{-\lambda t}$:

   $$E(X)=\left[-te^{-\lambda t}\right]_0^\infty+\int_0^\infty e^{-\lambda t}dt=0+\frac1\lambda$$
2. $E(X^2)=\int_0^\infty t^2\lambda e^{-\lambda t}dt$. Take $u=t^2$, $v=-e^{-\lambda t}$:

   $$E(X^2)=\left[-t^2e^{-\lambda t}\right]_0^\infty+\int_0^\infty2te^{-\lambda t}dt=0+\frac2\lambda\int_0^\infty t\,\lambda e^{-\lambda t}dt=\frac2\lambda\times\frac1\lambda=\frac2{\lambda^2}$$
3. $V(X)=E(X^2)-E(X)^2=\frac2{\lambda^2}-\frac1{\lambda^2}=\frac1{\lambda^2}$.

> **Answer.** $E(X)=\frac1\lambda$, $V(X)=\frac1{\lambda^2}$.

### Q3 and Q4 — $P(X>t)$ and the memoryless property

**Steps.**

1. $P(X>t)=1-F(t)=1-(1-e^{-\lambda t})=e^{-\lambda t}$.
2. Definition of conditional probability: $P(X>s+t\mid X>t)=\dfrac{P(X>s+t\ \text{and}\ X>t)}{P(X>t)}$.
3. $X>s+t$ already implies $X>t$ (because $s>0$), so the "and" is just $X>s+t$:

   $$P(X>s+t\mid X>t)=\frac{e^{-\lambda(s+t)}}{e^{-\lambda t}}=e^{-\lambda s}=P(X>s)$$

> **Answer.** $P(X>t)=e^{-\lambda t}$, and $P(X>s+t\mid X>t)=P(X>s)$: the exponential law has no memory.

### Q5 — find $\lambda$

**Steps.**

1. $P(X\le\log2)=1-e^{-\lambda\log2}$ and $P(X>\log2)=e^{-\lambda\log2}$.
2. Equal ⇒ $1-e^{-\lambda\log2}=e^{-\lambda\log2}$ ⇒ $e^{-\lambda\log2}=\frac12$.
3. $e^{-\lambda\log2}=2^{-\lambda}$, and $2^{-\lambda}=\frac12=2^{-1}$ ⇒ $\lambda=1$.

> **Answer.** $\lambda=1$ ($\log2$ is the median). From now on $X\sim\mathcal E(1)$, $E(X)=V(X)=1$.

### Q6 — waited more than 10 minutes

**Steps.**

1. We want $P(X\le15\mid X>10)=1-P(X>15\mid X>10)$.
2. Memoryless with $t=10$, $s=5$: $P(X>15\mid X>10)=P(X>5)=e^{-5}$.

> **Answer.** $1-e^{-5}\approx0.9933$.

### Q7 — smallest $n$ (CLT)

**Tool.** CLT: $\bar X_n\approx\mathcal N\left(m,\frac{\sigma^2}n\right)$, so $\frac{\bar X_n-m}{\sigma/\sqrt n}\approx Z\sim\mathcal N(0,1)$; $P(\lvert Z\rvert\le a)=2\Pi(a)-1$; $\Pi(1.96)=0.975$.

**Steps.**

1. $m=1$, $\sigma=1$: $\frac{\bar X_n-1}{1/\sqrt n}=\sqrt n(\bar X_n-1)\approx Z$.
2. $\lvert\bar X_n-1\rvert\le0.01\iff\sqrt n\,\lvert\bar X_n-1\rvert\le0.01\sqrt n$, so

   $$P(\lvert\bar X_n-1\rvert\le0.01)\approx P(\lvert Z\rvert\le0.01\sqrt n)=2\Pi(0.01\sqrt n)-1$$
3. $2\Pi(0.01\sqrt n)-1\ge0.95\iff\Pi(0.01\sqrt n)\ge0.975\iff0.01\sqrt n\ge1.96$.
4. $\sqrt n\ge196\iff n\ge196^2=38\,416$.

> **Answer.** $n=38\,416$.

## Exercise 2 — a discrete pair with a parameter $p$

### Q1 — it is a joint law for $p\in[0,\frac13]$

**Tool.** A joint law: every probability is in $[0,1]$ and they sum to $1$.

**Steps.**

1. Non-negative: $\frac16+p\ge0$ ($p\ge-\frac16$), $\frac13-p\ge0$ ($p\le\frac13$), $\frac12-p\ge0$ ($p\le\frac12$), $p\ge0$. All four hold exactly when $0\le p\le\frac13$.
2. Then each value is also $\le1$ (the largest is $\frac16+\frac13=\frac12$).
3. Sum: $\frac16+\frac13+\frac12+(p-p-p+p)=1$.

> **Answer.** For $p\in[0,\frac13]$ the four numbers are in $[0,1]$ and sum to $1$: it is a joint law.

### Q2 and Q3 — marginals, expectations, variances

**Steps.**

1. Sum over $y$: $P(X=0)=(\frac16+p)+(\frac12-p)=\frac23$, $P(X=1)=(\frac13-p)+p=\frac13$.
2. Sum over $x$: $P(Y=0)=(\frac16+p)+(\frac13-p)=\frac12$, $P(Y=1)=(\frac12-p)+p=\frac12$.
3. $X\sim\mathcal B(\frac13)$: $E(X)=\frac13$, $V(X)=\frac13\cdot\frac23=\frac29$.
4. $Y\sim\mathcal B(\frac12)$: $E(Y)=\frac12$, $V(Y)=\frac12\cdot\frac12=\frac14$.

> **Answer.** $X\sim\mathcal B(\frac13)$, $E=\frac13$, $V=\frac29$; $Y\sim\mathcal B(\frac12)$, $E=\frac12$, $V=\frac14$. The marginals do not depend on $p$.

### Q4 and Q5 — covariance and independence

**Steps.**

1. $XY$ is $1$ only when $X=1$ and $Y=1$: $E(XY)=P(X=1,Y=1)=p$.
2. $\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)=p-\frac13\cdot\frac12=p-\frac16$.
3. Independent ⇒ $\mathrm{Cov}=0$ ⇒ $p=\frac16$.
4. Check that $p=\frac16$ really works, cell by cell ($P(X=x,Y=y)=P(X=x)P(Y=y)$): $(0,0)$: $\frac13=\frac23\cdot\frac12$ ✓; $(1,0)$: $\frac16=\frac13\cdot\frac12$ ✓; $(0,1)$: $\frac13$ ✓; $(1,1)$: $\frac16$ ✓.

> **Answer.** $\mathrm{Cov}(X,Y)=p-\frac16$; $X$ and $Y$ are independent iff $p=\frac16$.

**Trap.** In general, covariance $0$ does **not** imply independence: that is why step 4 checks all four cells.

## Exercise 3 — the guard and the keys

### Q1 — trying the keys without repeating

**Steps.**

1. (a) $X=k$: the first $k-1$ keys are wrong, the $k$-th is right. Multiply the conditional probabilities:

   $$P(X=k)=\frac{n-1}n\times\frac{n-2}{n-1}\times\dots\times\frac{n-k+1}{n-k+2}\times\frac1{n-k+1}=\frac1n$$
2. Everything cancels except the first denominator $n$.
3. (b) $X$ is uniform on $\{1,\dots,n\}$:

   $$E(X)=\sum_{k=1}^nk\cdot\frac1n=\frac1n\cdot\frac{n(n+1)}2=\frac{n+1}2$$

> **Answer.** $P(X=k)=\frac1n$; $E(X)=\frac{n+1}2$.

### Q2 — the drunk guard

**Steps.**

1. (a) He mixes all keys before each try, so each try succeeds with probability $\frac1n$, independently of the others.
2. $X=k$: $k-1$ failures, then a success: $P(X=k)=\left(1-\frac1n\right)^{k-1}\frac1n$. This is $\mathcal G(\frac1n)$.
3. (b) $E(X)=\frac1p=n$.

> **Answer.** $X\sim\mathcal G(\frac1n)$, $E(X)=n$.

### Q3 — Bayes: was he drunk?

**Tool.** Bayes with $D$ = "drunk": $P(D\mid A)=\dfrac{P(A\mid D)P(D)}{P(A\mid D)P(D)+P(A\mid\bar D)P(\bar D)}$; $\left(1-\frac1n\right)^{n}\to e^{-1}$.

**Steps.**

1. $P(D)=\frac13$, $P(\bar D)=\frac23$. $A=\{X=n\}$.
2. $P(A\mid D)=\left(1-\frac1n\right)^{n-1}\frac1n$ (Q2) and $P(A\mid\bar D)=\frac1n$ (Q1).
3. Bayes, then simplify by $\frac1{3n}$:

   $$P(D\mid X=n)=\frac{\frac13\left(1-\frac1n\right)^{n-1}\frac1n}{\frac13\left(1-\frac1n\right)^{n-1}\frac1n+\frac23\cdot\frac1n}=\frac{\left(1-\frac1n\right)^{n-1}}{\left(1-\frac1n\right)^{n-1}+2}$$
4. (b) $\ln\left(1-\frac1n\right)^{n-1}=(n-1)\ln\left(1-\frac1n\right)\approx(n-1)\left(-\frac1n\right)\to-1$, so $\left(1-\frac1n\right)^{n-1}\to e^{-1}$.
5. Limit: $\dfrac{e^{-1}}{e^{-1}+2}=\dfrac1{1+2e}$ (multiply top and bottom by $e$).

> **Answer.** $P(D\mid X=n)=\dfrac{(1-\frac1n)^{n-1}}{(1-\frac1n)^{n-1}+2}\to\dfrac1{1+2e}\approx0.155$.

<div class="pb"></div>

# 3. Final exam — 8 January 2018 (4 INFINI)

## Exercise 1 — normal × uniform pair, $\lvert Y\rvert$, density of a sum

### Part 1 — joint density, marginals, independence

**Tool.**

- The $\mathcal N(m,1)$ density $\frac1{\sqrt{2\pi}}e^{-(x-m)^2/2}$ integrates to $1$ over $\mathbb R$.
- Independent ⇔ $f(x,y)=f_X(x)f_Y(y)$ for all $(x,y)$.

**Steps.**

1. $f\ge0$. Write $f(x,y)=\frac12\times\frac1{\sqrt{2\pi}}e^{-(x-2)^2/2}$ on $\mathbb R\times]-1,1[$:

   $$\iint f=\int_{-1}^1\frac12\,dy\times\int_{\mathbb R}\frac1{\sqrt{2\pi}}e^{-(x-2)^2/2}dx=1\times1=1$$
2. $f_X(x)=\int_{-1}^1f\,dy=2\times\frac1{2\sqrt{2\pi}}e^{-(x-2)^2/2}=\frac1{\sqrt{2\pi}}e^{-(x-2)^2/2}$: $X\sim\mathcal N(2,1)$.
3. For $-1<y<1$: $f_Y(y)=\frac12\int_{\mathbb R}\frac1{\sqrt{2\pi}}e^{-(x-2)^2/2}dx=\frac12$; otherwise $0$: $Y\sim\mathcal U(]-1,1[)$.
4. $f_X(x)f_Y(y)=\frac1{2\sqrt{2\pi}}e^{-(x-2)^2/2}$ when $-1<y<1$, and $0$ otherwise: exactly $f$.

> **Answer.** $X\sim\mathcal N(2,1)$, $Y\sim\mathcal U(]-1,1[)$, and $X$, $Y$ are independent.

### Part 2 — $Z=\lvert Y\rvert$ and the density of $Z_1+Z_2$

**Tool.**

- Method B: $F_Z(z)=P(\lvert Y\rvert\le z)=P(-z\le Y\le z)$.
- Convolution: $f_{Z_1+Z_2}(t)=\int f_{Z_1}(x)f_{Z_2}(t-x)\,dx$.

**Steps.**

1. $Z\ge0$ and $Z<1$. For $z<0$: $F_Z(z)=0$. For $z\ge1$: $F_Z(z)=1$.
2. For $0\le z<1$: $F_Z(z)=P(-z\le Y\le z)=\frac{2z}2=z$ (length of the interval $\times$ density $\frac12$).
3. $f_Z=F_Z'=1$ on $[0,1[$, $0$ elsewhere: $Z\sim\mathcal U([0,1[)$.
4. $f_{Z_1}(x)f_{Z_2}(t-x)$ equals $1$ when $0\le x<1$ **and** $0\le t-x<1$, i.e. $t-1<x\le t$; otherwise $0$. So $f_{Z_1+Z_2}(t)$ = length of $[\max(0,t-1),\ \min(1,t)]$.
5. For $0\le t\le1$: from $0$ to $t$, length $t$. For $1\le t\le2$: from $t-1$ to $1$, length $2-t$. Otherwise $0$.

> **Answer.** $F_Z(z)=z$ on $[0,1[$, $Z\sim\mathcal U([0,1[)$; $f_{Z_1+Z_2}(t)=t$ on $[0,1]$, $2-t$ on $[1,2]$, $0$ otherwise (a triangle).

### Part 3 — normal table and a Gaussian integral

**Tool.**

- $X\sim\mathcal N(m,1)$ ⇒ $X-m\sim\mathcal N(0,1)$, so $F_X(x)=F_{\mathcal N(0,1)}(x-m)$.
- $\Pi(0)=\frac12$, $\Pi(-a)=1-\Pi(a)$ ($\Pi=F_{\mathcal N(0,1)}$).
- Complete the square: $x^2-4x=(x-2)^2-4$.

**Steps.**

1. $F_X(x)=P(X-2\le x-2)=\Pi(x-2)$.
2. $P(1<X<2)=F_X(2)-F_X(1)=\Pi(0)-\Pi(-1)=\frac12-(1-\Pi(1))=\Pi(1)-\frac12$.
3. Integral: $-\frac12(x^2-4x)=-\frac12(x-2)^2+2$, so $\exp\left(-\frac12(x^2-4x)\right)=e^2\,e^{-(x-2)^2/2}$.
4. Make the $\mathcal N(2,1)$ density appear:

   $$\int_1^2e^{-\frac12(x^2-4x)}dx=e^2\sqrt{2\pi}\int_1^2\frac{e^{-(x-2)^2/2}}{\sqrt{2\pi}}dx=e^2\sqrt{2\pi}\,P(1<X<2)$$
5. Numbers: $7.3891\times2.5066\times(0.8413-0.5)=18.5215\times0.3413\approx6.3214$.

> **Answer.** $F_X(x)=\Pi(x-2)$; $P(1<X<2)=\Pi(1)-\frac12=0.3413$; integral $\approx6.3214$.

## Exercise 2 — $k\,e^{-y}$ on $0<x<y$

### Q1 to Q3 — $k$, marginals, independence

**Steps.**

1. $\int_0^\infty\left(\int_0^yk\,e^{-y}dx\right)dy=k\int_0^\infty y\,e^{-y}dy=k\times1$ (the integral is $E$ of an $\mathcal E(1)$, i.e. $1$). So $k=1$.
2. $f_X(x)=\int_x^\infty e^{-y}dy=e^{-x}$ for $x>0$: $X\sim\mathcal E(1)$.
3. $f_Y(y)=\int_0^ye^{-y}dx=y\,e^{-y}$ for $y>0$.
4. Not independent: the domain is a triangle; e.g. $f(2,1)=0\ne f_X(2)f_Y(1)$.

> **Answer.** $k=1$; $f_X(x)=e^{-x}\mathbf 1_{x>0}$; $f_Y(y)=ye^{-y}\mathbf 1_{y>0}$; not independent.

### Q4 and Q5 — conditional density and $E(X\mid Y)$ (EXTRA: not in this year's Blackboard course)

**Tool.**

- $f_{X\mid Y=y}(x)=\dfrac{f(x,y)}{f_Y(y)}$ for $f_Y(y)>0$.
- $E(X\mid Y=y)=\int x\,f_{X\mid Y=y}(x)\,dx=\varphi(y)$, then $E(X\mid Y)=\varphi(Y)$.

**Steps.**

1. For $y>0$ and $0<x<y$: $f_{X\mid Y=y}(x)=\dfrac{e^{-y}}{y\,e^{-y}}=\dfrac1y$; $0$ otherwise. So given $Y=y$, $X\sim\mathcal U(]0,y[)$.
2. $E(X\mid Y=y)=\int_0^yx\cdot\frac1y\,dx=\frac1y\cdot\frac{y^2}2=\frac y2$.
3. Replace $y$ by $Y$.

> **Answer.** $f_{X\mid Y=y}(x)=\frac1y\mathbf 1_{0<x<y}$; $E(X\mid Y=y)=\frac y2$; $E(X\mid Y)=\frac Y2$. (Check: $E(\frac Y2)=\frac22=1=E(X)$.)

### Q6 — $U=Y-X$, $V=X$

**Steps.**

1. Inverse: $x=v$, $y=u+v$.
2. $J=\det\begin{pmatrix}\partial x/\partial u&\partial x/\partial v\\\partial y/\partial u&\partial y/\partial v\end{pmatrix}=\det\begin{pmatrix}0&1\\1&1\end{pmatrix}=-1$, so $\lvert J\rvert=1$.
3. Domain: $0<x<y$ becomes $0<v<u+v$, i.e. $v>0$, $u>0$.
4. $f_{(U,V)}(u,v)=e^{-(u+v)}\times1=e^{-u}\times e^{-v}$ on $u>0,v>0$.
5. (a) Marginals: $f_U(u)=e^{-u}$, $f_V(v)=e^{-v}$ (both $\mathcal E(1)$). (b) The joint density is the product: independent.

> **Answer.** $U\sim\mathcal E(1)$, $V\sim\mathcal E(1)$, independent.

**Trap.** Take the **absolute value** of $J$: here $J=-1$ but you multiply by $1$.

### Q7 — covariance matrix of $(X,Y)$

**Steps.**

1. Use Q6: $X=V$ and $Y=U+V$ with $U,V$ independent $\mathcal E(1)$ (mean $1$, variance $1$).
2. $V(X)=V(V)=1$.
3. $V(Y)=V(U)+V(V)=2$ (independent).
4. $\mathrm{cov}(X,Y)=\mathrm{cov}(V,U+V)=\mathrm{cov}(V,U)+V(V)=0+1=1$.
5. Direct check: $E(XY)=\int_0^\infty ye^{-y}\left(\int_0^yx\,dx\right)dy=\int_0^\infty\frac{y^3}2e^{-y}dy=\frac{3!}2=3$, and $E(X)E(Y)=1\times2$, so $\mathrm{cov}=1$.

> **Answer.** $\Sigma_{(X,Y)}=\begin{pmatrix}1&1\\1&2\end{pmatrix}$.

<div class="pb"></div>

# 4. Final exam — 3 January 2018 (4 DS)

## Exercise 1 — Gaussian vector with correlation $\rho$

### Q1 — the identity, marginals, independence

**Tool.**

- Gaussian integral: $\int_{\mathbb R}e^{-(x-m)^2/(2s^2)}dx=s\sqrt{2\pi}$.

**Steps.**

1. (a) Expand: $(a-\rho b)^2+(1-\rho^2)b^2=a^2-2\rho ab+\rho^2b^2+b^2-\rho^2b^2=a^2-2\rho ab+b^2$.
2. (b) With $a=x$, $b=y$, the exponent splits:

   $$-\frac{x^2-2\rho xy+y^2}{2(1-\rho^2)}=-\frac{(x-\rho y)^2}{2(1-\rho^2)}-\frac{y^2}2$$
3. Integrate in $x$; the first term is a Gaussian in $x$ with $m=\rho y$, $s^2=1-\rho^2$:

   $$f_Y(y)=\frac{e^{-y^2/2}}{2\pi\sqrt{1-\rho^2}}\int_{\mathbb R}e^{-\frac{(x-\rho y)^2}{2(1-\rho^2)}}dx=\frac{e^{-y^2/2}}{2\pi\sqrt{1-\rho^2}}\times\sqrt{1-\rho^2}\sqrt{2\pi}=\frac1{\sqrt{2\pi}}e^{-y^2/2}$$
4. The density is symmetric in $x$ and $y$, so the same computation gives $f_X$.
5. (c) $f_X(x)f_Y(y)=\frac1{2\pi}e^{-(x^2+y^2)/2}$. It equals $f$ for all $(x,y)$ only if $\rho=0$ (otherwise the $xy$ term and the factor $\sqrt{1-\rho^2}$ remain). Here $\mathrm{cov}(X,Y)=\rho$, and for a Gaussian vector, independent ⇔ cov $=0$.

> **Answer.** $X\sim\mathcal N(0,1)$, $Y\sim\mathcal N(0,1)$; independent iff $\rho=0$.

### Q2 ($\rho=0$) — the CF and the law of $X+Y$

**Steps.**

1. $\rho=0$: $X$, $Y$ independent $\mathcal N(0,1)$.
2. $\Phi_{X+Y}(t)=\Phi_X(t)\Phi_Y(t)=e^{-t^2/2}e^{-t^2/2}=e^{-t^2}$.
3. $e^{-t^2}=e^{-\sigma^2t^2/2}$ with $\sigma^2=2$.

> **Answer.** $\Phi_{X+Y}(t)=e^{-t^2}$; $X+Y\sim\mathcal N(0,2)$.

### Q3 — $(U,V)=(X,X+Y)$

**Steps.**

1. $\begin{pmatrix}U\\V\end{pmatrix}=A\begin{pmatrix}X\\Y\end{pmatrix}$ with $A=\begin{pmatrix}1&0\\1&1\end{pmatrix}$. $(X,Y)$ is Gaussian, so $(U,V)$ is Gaussian (linear image).
2. $(X,Y)\sim\mathcal N_2(0,I_2)$, so $\Sigma_{(U,V)}=AI_2A^t=AA^t=\begin{pmatrix}1&0\\1&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&1\\1&2\end{pmatrix}$.
3. (b) $\det=1$, inverse $\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$. Quadratic form: $2u^2-2uv+v^2$.
4. Check by the Jacobian: $x=u$, $y=v-u$, $\lvert J\rvert=1$, $f=\frac1{2\pi}e^{-(u^2+(v-u)^2)/2}=\frac1{2\pi}e^{-(2u^2-2uv+v^2)/2}$ ✓.

> **Answer.** $(U,V)\sim\mathcal N_2\left(0,\begin{pmatrix}1&1\\1&2\end{pmatrix}\right)$, $f_{(U,V)}(u,v)=\dfrac1{2\pi}\exp\left(-\dfrac{2u^2-2uv+v^2}2\right)$.

## Exercise 2 — $Y_n=X_nX_{n-1}$ and Chebyshev

### Q1 and Q2 — law, $E$, $V$ of $Y_n$

**Steps.**

1. $Y_n\in\{0,1\}$, and $Y_n=1$ iff $X_n=1$ and $X_{n-1}=1$: $P(Y_n=1)=p\cdot p=p^2$ (independence).
2. So $Y_n\sim\mathcal B(p^2)$: $E(Y_n)=p^2$, $V(Y_n)=p^2(1-p^2)$.

> **Answer.** $Y_n\sim\mathcal B(p^2)$, $E=p^2$, $V=p^2(1-p^2)$.

### Q3 — $E(S_n)$, $V(S_n)$, then convergence in probability

**Tool.**

- $V\left(\sum Y_i\right)=\sum V(Y_i)+2\sum_{i<j}\mathrm{cov}(Y_i,Y_j)$.
- Chebyshev: $P(\lvert S-ES\rvert\ge\varepsilon)\le\frac{V(S)}{\varepsilon^2}$.

**Steps.**

1. $E(S_n)=\frac1n\times n\times p^2=p^2$.
2. $Y_i$ and $Y_j$ with $\lvert i-j\rvert\ge2$ use different $X$'s: independent, covariance $0$.
3. Neighbours share one $X$: $Y_iY_{i+1}=X_{i-1}X_i^2X_{i+1}=X_{i-1}X_iX_{i+1}$ (because $X_i^2=X_i$ for a 0/1 variable). So

   $$\mathrm{cov}(Y_i,Y_{i+1})=E(X_{i-1}X_iX_{i+1})-p^2\cdot p^2=p^3-p^4$$
4. There are $n-1$ neighbouring pairs among $Y_1,\dots,Y_n$:

   $$V(S_n)=\frac1{n^2}\left[n\,p^2(1-p^2)+2(n-1)(p^3-p^4)\right]\le\frac kn,\quad k=p^2(1-p^2)+2(p^3-p^4)$$
5. Chebyshev: $P(\lvert S_n-p^2\rvert\ge\varepsilon)\le\dfrac{V(S_n)}{\varepsilon^2}\le\dfrac k{n\varepsilon^2}\to0$.

> **Answer.** $E(S_n)=p^2$, $V(S_n)\le\frac kn\to0$, so $S_n\to p^2$ in probability.

**Trap.** Do not use $V(\sum)=\sum V$ here: the $Y_i$ are **not** independent. The hints on the paper also say "independent" where they mean "dependent".

<div class="pb"></div>

# 5. Final exam — 25 June 2018 (4 DS, resit)

## Exercise 1 — the density $x\,e^{-x^2/2}$

### Q1 and Q2 — density, law of $Y=X^2$

**Steps.**

1. $f\ge0$, and $-e^{-x^2/2}$ is a primitive of $xe^{-x^2/2}$: $\int_0^\infty xe^{-x^2/2}dx=\left[-e^{-x^2/2}\right]_0^\infty=1$.
2. $Y=X^2\ge0$, so $F_Y(y)=0$ for $y\le0$.
3. For $y>0$, $X\ge0$, so $X^2\le y\iff X\le\sqrt y$:

   $$F_Y(y)=\int_0^{\sqrt y}xe^{-x^2/2}dx=\left[-e^{-x^2/2}\right]_0^{\sqrt y}=1-e^{-y/2}$$
4. This is the CDF of $\mathcal E(\frac12)$.

> **Answer.** $f$ is a density; $Y=X^2\sim\mathcal E(\frac12)$, $f_Y(y)=\frac12e^{-y/2}$ for $y>0$.

### Q3 — $E(X)$ and $V(X)$

**Tool.** $\int_{-\infty}^{+\infty}x^2e^{-x^2/2}dx=\sqrt{2\pi}$ (it is $\sqrt{2\pi}\,E(Z^2)$ with $Z\sim\mathcal N(0,1)$); the integrand is even, so $\int_0^\infty=\frac{\sqrt{2\pi}}2$.

**Steps.**

1. $E(X)=\int_0^\infty x\cdot xe^{-x^2/2}dx=\frac{\sqrt{2\pi}}2=\sqrt{\frac\pi2}\approx1.2533$.
2. $E(X^2)=E(Y)=\frac1{1/2}=2$ (from Q2).
3. $V(X)=2-\frac\pi2\approx0.429$.

> **Answer.** $E(X)=\sqrt{\pi/2}$, $V(X)=2-\frac\pi2$.

## Exercise 2 — $C\,xy\,e^{-(x^2+y^2)/4}$ on $\mathbb R_+^2$

### Q1 to Q4 — $C$, marginals, independence, CDFs

**Steps.**

1. $-2e^{-x^2/4}$ is a primitive of $xe^{-x^2/4}$, so $\int_0^\infty xe^{-x^2/4}dx=\left[-2e^{-x^2/4}\right]_0^\infty=2$.
2. The density splits: $\iint f=C\times2\times2=4C=1$, so $C=\frac14$.
3. $f_X(x)=\frac14xe^{-x^2/4}\int_0^\infty ye^{-y^2/4}dy=\frac x2e^{-x^2/4}$ for $x\ge0$. Same for $Y$.
4. $f_X(x)f_Y(y)=\frac{xy}4e^{-(x^2+y^2)/4}=f(x,y)$: independent.
5. For $x\ge0$: $F_X(x)=\int_0^x\frac t2e^{-t^2/4}dt=\left[-e^{-t^2/4}\right]_0^x=1-e^{-x^2/4}$; $F_X(x)=0$ for $x<0$. Same for $Y$.

> **Answer.** $C=\frac14$; $f_X(x)=\frac x2e^{-x^2/4}\mathbf 1_{x\ge0}$ (same for $Y$); independent; $F_X(x)=1-e^{-x^2/4}$ for $x\ge0$.

### Q5 — density of $Z=X+Y$

**Tool.** Convolution: $f_Z(z)=\int_0^zf_X(x)f_Y(z-x)\,dx$ for $z\ge0$ (both variables are $\ge0$, so $0\le x\le z$).

**Steps.**

1. Set up the integral (this is the main point the exam rewards):

   $$f_Z(z)=\int_0^z\frac{x(z-x)}4\,e^{-\frac{x^2+(z-x)^2}4}dx$$
2. Complete the square: $x^2+(z-x)^2=2\left(x-\frac z2\right)^2+\frac{z^2}2$. So the exponential is $e^{-z^2/8}\,e^{-(x-z/2)^2/2}$.
3. Substitute $u=x-\frac z2$, $u\in[-\frac z2,\frac z2]$: $x(z-x)=\left(\frac z2+u\right)\left(\frac z2-u\right)=\frac{z^2}4-u^2$.

   $$f_Z(z)=\frac14e^{-z^2/8}\int_{-z/2}^{z/2}\left(\frac{z^2}4-u^2\right)e^{-u^2/2}du$$
4. With $a=\frac z2$: $\int_{-a}^ae^{-u^2/2}du=\sqrt{2\pi}\,(2\Pi(a)-1)$, and by parts $\int_{-a}^au^2e^{-u^2/2}du=-2ae^{-a^2/2}+\sqrt{2\pi}\,(2\Pi(a)-1)$.
5. Put together ($a^2-1=\frac{z^2}4-1$, $2a=z$):

   $$f_Z(z)=\frac14e^{-z^2/8}\left[\left(\frac{z^2}4-1\right)\sqrt{2\pi}\left(2\Pi\!\left(\tfrac z2\right)-1\right)+z\,e^{-z^2/8}\right],\quad z\ge0$$

> **Answer.** $f_Z(z)$ as above for $z\ge0$, $0$ for $z<0$. (Checked numerically: it integrates to $1$ and its mean is $2\sqrt\pi=E(X)+E(Y)$.)

**Trap.** There is no answer without $\Pi$ here. If you get stuck after step 1, the set-up with the right bounds $0\le x\le z$ already earns most of the points.

### Q6 — covariance

**Steps.**

1. $X$ and $Y$ are independent (Q3), so $\mathrm{cov}(X,Y)=0$.

> **Answer.** $\mathrm{cov}(X,Y)=0$.

## Exercise 3 — minimum of uniforms

**Tool.**

- $\min(U_1,\dots,U_n)>\varepsilon$ ⇔ **every** $U_i>\varepsilon$.
- Convergence in probability to $0$: $P(\lvert Z_n\rvert>\varepsilon)\to0$ for every $\varepsilon>0$.

**Steps.**

1. $F_U(u)=0$ for $u<0$, $u$ for $0\le u\le1$, $1$ for $u>1$.
2. (a) Independence: $P(Z_n>\varepsilon)=P(U_1>\varepsilon)\cdots P(U_n>\varepsilon)=(1-F_U(\varepsilon))^n=(1-\varepsilon)^n$.
3. (b) $Z_n\ge0$, so $\lvert Z_n-0\rvert>\varepsilon\iff Z_n>\varepsilon$. For $0<\varepsilon<1$: $(1-\varepsilon)^n\to0$ because $0\le1-\varepsilon<1$. For $\varepsilon\ge1$ the probability is already $0$.
4. (c) The $U_i$ are $\ge0$, so $\lvert\min U_i\rvert=\min U_i=Z_n$: same as (a).

> **Answer.** $F_U(u)=u$ on $[0,1]$; $P(Z_n>\varepsilon)=(1-\varepsilon)^n\to0$, so $Z_n\to0$ in probability; (c) $=(1-\varepsilon)^n$.
