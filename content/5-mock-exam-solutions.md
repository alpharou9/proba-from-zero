# Probability I — mock final exam: solution and marking

**How to use this.** Mark yourself honestly with the points in brackets. Each question shows the **tool** it uses, then **every step**, then the **answer** to write.

If you score below 10/20, redo the matching parts of the summary and the exercise sheet, then try the mock again 3 days later.

## Exercise 1 — discrete law and generating function (4 pts)

### Q1 (0.5) — find $c$

**Tool.** A list of probabilities is a law $\iff$ all are $\ge0$ and they add up to 1. The exam gives $\sum_{k\ge1}kx^k=\dfrac{x}{(1-x)^2}$ for $\lvert x\rvert<1$.

1. We need $\sum_{k\ge1}c\,k\left(\frac12\right)^k=1$.
2. Use the given formula with $x=\frac12$:

   $$\sum_{k\ge1}k\left(\tfrac12\right)^k=\frac{1/2}{(1-1/2)^2}=\frac{1/2}{1/4}=2$$

3. So $2c=1$ and $c=\frac12$. With $c>0$, all the terms are $\ge0$.

> **Answer.** $c=\frac12$, so $P(X=k)=\frac12\,k\left(\frac12\right)^k=k\left(\frac12\right)^{k+1}$ for $k\ge1$.

### Q2 (0.5) — first probabilities

1. $P(X=1)=1\times\left(\frac12\right)^2=\frac14$.
2. $P(X=2)=2\times\left(\frac12\right)^3=\frac28=\frac14$.
3. $X\ge1$ always, so "$X\ge2$" is everything except "$X=1$": $P(X\ge2)=1-\frac14=\frac34$.

> **Answer.** $P(X=1)=\frac14$, $P(X=2)=\frac14$, $P(X\ge2)=\frac34$.

### Q3 (1) — the generating function

**Tool.** $G_X(z)=E(z^X)=\sum_kP(X=k)\,z^k$.

1. $G_X(z)=\sum_{k\ge1}k\left(\frac12\right)^{k+1}z^k$.
2. Take out one $\frac12$ and group $\left(\frac12\right)^kz^k=\left(\frac z2\right)^k$:

   $$G_X(z)=\frac12\sum_{k\ge1}k\left(\frac z2\right)^k$$

3. Use the given formula with $x=\frac z2$ (valid for $\lvert z\rvert<2$):

   $$G_X(z)=\frac12\cdot\frac{z/2}{(1-z/2)^2}$$

4. Simplify: $1-\frac z2=\frac{2-z}2$, so $(1-\frac z2)^2=\frac{(2-z)^2}4$. Then

   $$G_X(z)=\frac12\cdot\frac z2\cdot\frac4{(2-z)^2}=\frac{z}{(2-z)^2}$$

5. Check: $G_X(1)=\frac1{1^2}=1$ ✓.

> **Answer.** $G_X(z)=\dfrac{z}{(2-z)^2}$ for $\lvert z\rvert<2$.

### Q4 (1.25) — mean and variance

**Tool.** $E(X)=G'(1)$ and $V(X)=G''(1)+G'(1)-G'(1)^2$. Quotient rule: $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$.

1. $u=z$, $v=(2-z)^2$, so $u'=1$ and $v'=2(2-z)\times(-1)=-2(2-z)$.
2. Then

   $$G'(z)=\frac{(2-z)^2+2z(2-z)}{(2-z)^4}$$

3. Divide the top and bottom by $(2-z)$:

   $$G'(z)=\frac{(2-z)+2z}{(2-z)^3}=\frac{2+z}{(2-z)^3}$$

4. $G'(1)=\frac{3}{1}=3$, so $E(X)=3$.
5. Again with the quotient rule: $u=2+z$, $v=(2-z)^3$, $u'=1$, $v'=-3(2-z)^2$:

   $$G''(z)=\frac{(2-z)^3+3(2+z)(2-z)^2}{(2-z)^6}=\frac{(2-z)+3(2+z)}{(2-z)^4}=\frac{8+2z}{(2-z)^4}$$

6. $G''(1)=\frac{10}{1}=10$.
7. $V(X)=10+3-3^2=4$.

> **Answer.** $E(X)=3$, $V(X)=4$.

### Q5 (0.75) — waiting for the second heads

**Tool.** To show that two variables have the same law: same set of values and same $P(=\text{each value})$.

1. $T$ = number of tosses until the 2nd heads. At least 2 tosses are needed, so $T\in\{2,3,4,\dots\}$.
2. $\{T=m\}$ means:
   - toss $m$ is heads (the 2nd heads),
   - among the first $m-1$ tosses there is **exactly one** heads.
3. "Exactly one heads in $m-1$ tosses" is $\mathcal B(m-1,\frac12)$ at the value 1: $C_{m-1}^1\left(\frac12\right)^1\left(\frac12\right)^{m-2}=(m-1)\left(\frac12\right)^{m-1}$.
4. Multiply by $\frac12$ for the last toss (independence):

   $$P(T=m)=(m-1)\left(\tfrac12\right)^{m},\qquad m\ge2$$

5. $X+1$ also takes the values $2,3,4,\dots$, and $P(X+1=m)=P(X=m-1)=(m-1)\left(\frac12\right)^{(m-1)+1}=(m-1)\left(\frac12\right)^m$.
6. Same values, same probabilities, so the laws are the same.
7. Check: $E(T)=E(X)+1=4$. This makes sense: one heads takes 2 tosses on average, so two take 4.

> **Answer.** $P(T=m)=P(X+1=m)=(m-1)\left(\frac12\right)^m$ for all $m\ge2$, so $T$ and $X+1$ have the same law.

## Exercise 2 — density and characteristic function (5 pts)

### Q1 (0.75) — find $c$, sketch

**Tool.** $f\ge0$ and $\int f=1$. For an even function, $\int_{-1}^1=2\int_0^1$.

1. On $[-1,1]$, $1-\lvert x\rvert\ge0$, so $f\ge0$ requires $c\ge0$.
2. $1-\lvert x\rvert$ is even, so

   $$\int_{-1}^1c(1-\lvert x\rvert)\,dx=2c\int_0^1(1-x)\,dx=2c\left[x-\frac{x^2}2\right]_0^1=2c\cdot\frac12=c$$

3. So $c=1$.
4. Sketch: a **triangle** with vertices $(-1,0)$, $(0,1)$, $(1,0)$; $f=0$ outside $[-1,1]$.

> **Answer.** $c=1$; the graph is a triangle of height 1 on $[-1,1]$.

### Q2 (0.5) — $E(X)$ without computing

1. $f(-x)=1-\lvert-x\rvert=f(x)$: $f$ is even, so the law is symmetric about 0.
2. $X$ is bounded ($\lvert X\rvert\le1$), so $E(X)$ exists.
3. $xf(x)$ is odd, so its integral over $[-1,1]$ is 0.

> **Answer.** $E(X)=0$, by symmetry.

### Q3 (1.25) — CDF and $P(\lvert X\rvert>\frac12)$

**Tool.** $F(x)=\int_{-\infty}^xf(t)\,dt$. Split into zones where $f$ has one formula: for $t\le0$, $f(t)=1+t$; for $t\ge0$, $f(t)=1-t$.

1. $x<-1$: $F(x)=0$.
2. $-1\le x\le0$:

   $$F(x)=\int_{-1}^x(1+t)\,dt=\left[\frac{(1+t)^2}2\right]_{-1}^x=\frac{(1+x)^2}2$$

3. $0\le x\le1$: up to 0 we already have $F(0)=\frac12$, so

   $$F(x)=\frac12+\int_0^x(1-t)\,dt=\frac12+\left[-\frac{(1-t)^2}2\right]_0^x=1-\frac{(1-x)^2}2$$

4. $x>1$: $F(x)=1$.
5. $\lvert X\rvert>\frac12$ means $X<-\frac12$ or $X>\frac12$:

   $$P\left(\lvert X\rvert>\tfrac12\right)=F\left(-\tfrac12\right)+1-F\left(\tfrac12\right)=\frac{(1/2)^2}2+\frac{(1/2)^2}2=\frac18+\frac18=\frac14$$

> **Answer.** $F=0$; $\frac{(1+x)^2}2$; $1-\frac{(1-x)^2}2$; $1$ on the four zones. $P(\lvert X\rvert>\frac12)=\frac14$.

### Q4 (0.5) — $V(X)$

1. $E(X^2)=2\int_0^1x^2(1-x)\,dx=2\left[\frac{x^3}3-\frac{x^4}4\right]_0^1=2\left(\frac13-\frac14\right)=\frac2{12}=\frac16$.
2. $V(X)=E(X^2)-E(X)^2=\frac16-0=\frac16$.

> **Answer.** $V(X)=\frac16$.

### Q5 (1.25) — the characteristic function

**Tool.** $\Phi(t)=\int e^{itx}f(x)\,dx$ and $e^{itx}=\cos(tx)+i\sin(tx)$. If $f$ is even, the $\sin$ part vanishes. Integration by parts: $\int_a^buv'=[uv]_a^b-\int_a^bu'v$.

1. $f$ is even, so $\int\sin(tx)f(x)\,dx=0$ (odd integrand). Hence

   $$\Phi(t)=\int_{-1}^1(1-\lvert x\rvert)\cos(tx)\,dx=2\int_0^1(1-x)\cos(tx)\,dx$$

2. By parts with $u=1-x$, $v'=\cos(tx)$, so $u'=-1$ and $v=\frac{\sin(tx)}t$ (for $t\ne0$):

   $$\int_0^1(1-x)\cos(tx)\,dx=\left[(1-x)\frac{\sin(tx)}t\right]_0^1+\frac1t\int_0^1\sin(tx)\,dx$$

3. The bracket is $0$: at $x=1$, $1-x=0$; at $x=0$, $\sin0=0$.
4. $\int_0^1\sin(tx)\,dx=\left[-\frac{\cos(tx)}t\right]_0^1=\frac{1-\cos t}{t}$.
5. Put it together: $\Phi(t)=2\times\frac1t\times\frac{1-\cos t}t=\dfrac{2(1-\cos t)}{t^2}$.
6. For $t=0$: $\Phi(0)=E(e^0)=1$ (true for every CF).

> **Answer.** $\Phi_X(t)=\dfrac{2(1-\cos t)}{t^2}$ for $t\ne0$, and $\Phi_X(0)=1$.

### Q6 (0.5) — $U_1+U_2$ has the law of $X$

**Tool.** Independent: $\Phi_{U_1+U_2}=\Phi_{U_1}\Phi_{U_2}$. Uniqueness: same CF $\Rightarrow$ same law. $\sin a=\frac{e^{ia}-e^{-ia}}{2i}$.

1. The density of $U_1$ is $1$ on $[-\frac12,\frac12]$, so

   $$\Phi_{U_1}(t)=\int_{-1/2}^{1/2}e^{itx}\,dx=\frac{e^{it/2}-e^{-it/2}}{it}=\frac{2\sin(t/2)}t$$

2. Independent, same law: $\Phi_{U_1+U_2}(t)=\left(\frac{2\sin(t/2)}t\right)^2=\frac{4\sin^2(t/2)}{t^2}$.
3. With $1-\cos t=2\sin^2\frac t2$: $\frac{4\sin^2(t/2)}{t^2}=\frac{2(1-\cos t)}{t^2}=\Phi_X(t)$.
4. By uniqueness of the CF, $U_1+U_2$ has the same law as $X$.
5. Check: $V(U_1)+V(U_2)=\frac1{12}+\frac1{12}=\frac16=V(X)$ ✓.

> **Answer.** $\Phi_{U_1}(t)=\frac{2\sin(t/2)}t$, and $\Phi_{U_1+U_2}=\Phi_X$, so they have the same law.

### Q7 (0.25) — CF of $Y=2X+1$

**Tool.** $\Phi_{aX+b}(t)=e^{ibt}\Phi_X(at)$.

1. $a=2$, $b=1$: $\Phi_Y(t)=e^{it}\,\Phi_X(2t)=e^{it}\,\frac{2(1-\cos2t)}{(2t)^2}$.

> **Answer.** $\Phi_Y(t)=e^{it}\,\dfrac{1-\cos2t}{2t^2}$ for $t\ne0$, and $\Phi_Y(0)=1$.

## Exercise 3 — random pair (4 pts)

### Q1 (0.5) — find $k$

1. $\iint_{[0,1]^2}(x+y)\,dx\,dy=\iint x+\iint y$.
2. $\iint x\,dx\,dy=\int_0^1x\,dx\times\int_0^1dy=\frac12\times1=\frac12$, and likewise $\iint y=\frac12$.
3. So $k\left(\frac12+\frac12\right)=k=1$.

> **Answer.** $k=1$.

### Q2 (1) — marginals and independence

1. $f_X(x)=\int_0^1(x+y)\,dy=\left[xy+\frac{y^2}2\right]_0^1=x+\frac12$ for $x\in[0,1]$.
2. Same computation with the roles swapped: $f_Y(y)=y+\frac12$ for $y\in[0,1]$.
3. At $(0,0)$: $f(0,0)=0$, but $f_X(0)f_Y(0)=\frac12\times\frac12=\frac14\ne0$. So $f\ne f_Xf_Y$.

> **Answer.** $f_X(x)=x+\frac12$, $f_Y(y)=y+\frac12$ on $[0,1]$; $X$ and $Y$ are **not independent**.

### Q3 (1.25) — moments and covariance matrix

1. $E(X)=\int_0^1x\left(x+\frac12\right)dx=\int_0^1\left(x^2+\frac x2\right)dx=\frac13+\frac14=\frac7{12}$.
2. $E(X^2)=\int_0^1\left(x^3+\frac{x^2}2\right)dx=\frac14+\frac16=\frac5{12}$.
3. $V(X)=\frac5{12}-\left(\frac7{12}\right)^2=\frac{60}{144}-\frac{49}{144}=\frac{11}{144}$. By symmetry, $E(Y)=\frac7{12}$ and $V(Y)=\frac{11}{144}$.
4. $E(XY)=\iint xy(x+y)\,dx\,dy=\iint x^2y+\iint xy^2$:

   $$E(XY)=\int_0^1x^2dx\int_0^1y\,dy+\int_0^1x\,dx\int_0^1y^2dy=\frac13\cdot\frac12+\frac12\cdot\frac13=\frac13$$

5. $\mathrm{cov}(X,Y)=\frac13-\frac7{12}\cdot\frac7{12}=\frac{48}{144}-\frac{49}{144}=-\frac1{144}$.

> **Answer.** $E(X)=\frac7{12}$, $V(X)=\frac{11}{144}$, $\mathrm{cov}(X,Y)=-\frac1{144}$, $\;\Sigma=\dfrac1{144}\begin{pmatrix}11&-1\\-1&11\end{pmatrix}$.

### Q4 (0.5) — $V(X+Y)$

1. $V(X+Y)=V(X)+V(Y)+2\,\mathrm{cov}(X,Y)=\frac{11}{144}+\frac{11}{144}-\frac2{144}=\frac{20}{144}=\frac5{36}$.

> **Answer.** $V(X+Y)=\frac5{36}$.

### Q5 (0.75) — $P(X+Y\le1)$

**Tool.** $P((X,Y)\in D)=\iint_Df$. Draw $D$ first.

1. Inside the square, $D=\{x+y\le1\}$ is the triangle with vertices $(0,0)$, $(1,0)$, $(0,1)$. For fixed $x\in[0,1]$, $y$ goes from $0$ to $1-x$.
2. Inner integral:

   $$\int_0^{1-x}(x+y)\,dy=x(1-x)+\frac{(1-x)^2}2=(1-x)\left(x+\frac{1-x}2\right)=\frac{(1-x)(1+x)}2=\frac{1-x^2}2$$

3. Outer integral: $\int_0^1\frac{1-x^2}2\,dx=\frac12\left(1-\frac13\right)=\frac13$.

> **Answer.** $P(X+Y\le1)=\frac13$.

## Exercise 4 — Gaussian vector (4 pts)

### Q1 (1.25) — density

**Tool.** If $\det\Sigma\ne0$, then $f(x)=\dfrac{1}{2\pi\sqrt{\det\Sigma}}\exp\left(-\frac12(x-m)^t\Sigma^{-1}(x-m)\right)$. For a $2\times2$ matrix: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.

1. $\det\Sigma=2\times2-1\times1=3\ne0$, so the density exists.
2. $\Sigma^{-1}=\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$.
3. Write $a=x_1-1$ and $b=x_2+1$ (that is, $x-m$). Then

   $$(a\ \ b)\,\Sigma^{-1}\binom ab=\frac13\left(2a^2-2ab+2b^2\right)$$

4. Multiply by $-\frac12$: $-\frac13(a^2-ab+b^2)$.

> **Answer.** $f(x_1,x_2)=\dfrac1{2\pi\sqrt3}\exp\left(-\dfrac13\left[(x_1-1)^2-(x_1-1)(x_2+1)+(x_2+1)^2\right]\right)$.

### Q2 (0.5) — characteristic function

**Tool.** $\varphi_X(u)=\exp\left(i\,u^tm-\frac12u^t\Sigma u\right)$.

1. $u^tm=u_1\times1+u_2\times(-1)=u_1-u_2$.
2. $u^t\Sigma u=2u_1^2+2u_1u_2+2u_2^2$, so $\frac12u^t\Sigma u=u_1^2+u_1u_2+u_2^2$.

> **Answer.** $\varphi_X(u)=\exp\left(i(u_1-u_2)-(u_1^2+u_1u_2+u_2^2)\right)$.

### Q3 (1.25) — $Y=(X_1+X_2,\ X_1-X_2)$

**Tool.** A linear image $AX$ of a Gaussian vector is Gaussian, with mean $Am$ and covariance $A\Sigma A^t$.

1. $Y=AX$ with $A=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, so $Y$ is a Gaussian vector.
2. Mean: $E(Y_1)=1+(-1)=0$ and $E(Y_2)=1-(-1)=2$.
3. Variances and covariance, with $V(X_1)=V(X_2)=2$ and $\mathrm{cov}(X_1,X_2)=1$:
   - $V(Y_1)=V(X_1)+V(X_2)+2\,\mathrm{cov}=2+2+2=6$.
   - $V(Y_2)=V(X_1)+V(X_2)-2\,\mathrm{cov}=2+2-2=2$.
   - $\mathrm{cov}(Y_1,Y_2)=\mathrm{cov}(X_1+X_2,X_1-X_2)=V(X_1)-V(X_2)=0$.

> **Answer.** $Y$ is Gaussian with mean $\binom02$ and covariance matrix $\begin{pmatrix}6&0\\0&2\end{pmatrix}$.

### Q4 (1) — independence, laws, $P(Y_2>2)$

1. $Y$ is a **Gaussian vector** and $\mathrm{cov}(Y_1,Y_2)=0$, so $Y_1$ and $Y_2$ are independent. (This shortcut is valid **only** for Gaussian vectors.)
2. $Y_1\sim\mathcal N(0,6)$ and $Y_2\sim\mathcal N(2,2)$.
3. $P(Y_2>2)=P\left(\frac{Y_2-2}{\sqrt2}>0\right)=P(Z>0)=\frac12$: the normal law is symmetric about its mean, and $2$ is the mean.

> **Answer.** Independent; $Y_1\sim\mathcal N(0,6)$, $Y_2\sim\mathcal N(2,2)$; $P(Y_2>2)=\frac12$.

## Exercise 5 — convergence, LLN, CLT (3 pts)

### Q1 (0.5) — law of $S$

1. There are $n=400$ visitors, each buys with the same $p=0.2$, independently, and $S$ counts the buyers. So $S\sim\mathcal B(400,\,0.2)$.
2. $E(S)=np=400\times0.2=80$ and $V(S)=np(1-p)=400\times0.2\times0.8=64$ (so $\sigma=8$).

> **Answer.** $S\sim\mathcal B(400,0.2)$, $E(S)=80$, $V(S)=64$.

### Q2 (0.75) — Chebyshev bound

**Tool.** $P(\lvert S-E(S)\rvert\ge\varepsilon)\le\dfrac{V(S)}{\varepsilon^2}$.

1. Center the interval on the mean 80: $64<S<96\iff-16<S-80<16\iff\lvert S-80\rvert<16$.
2. Chebyshev with $\varepsilon=16$: $P(\lvert S-80\rvert\ge16)\le\frac{64}{256}=0.25$.
3. Take the complement: $P(\lvert S-80\rvert<16)\ge1-0.25=0.75$.

> **Answer.** $P(64<S<96)\ge0.75$.

### Q3 (1) — CLT approximation

**Tool.** $S$ is a sum of 400 i.i.d. Bernoulli variables, so by the CLT $\dfrac{S-E(S)}{\sigma}\approx\mathcal N(0,1)$. Also $P(\lvert Z\rvert<c)=2\Pi(c)-1$.

1. Standardize: $\lvert S-80\rvert<16\iff\left\lvert\frac{S-80}8\right\rvert<2$.
2. Then

   $$P(\lvert S-80\rvert<16)\approx P(\lvert Z\rvert<2)=2\Pi(2)-1=2\times0.9772-1=0.9544$$

3. Compare: Chebyshev only **guarantees** at least $0.75$ (true for every law, but rough). The CLT gives the realistic value, about $0.95$.

> **Answer.** $P(64<S<96)\approx0.954$. That is much more than the $0.75$ bound, and both are consistent. (This is without continuity correction, as in the course; the exact binomial value is about $0.948$.)

### Q4 (0.75) — $F_n\to0.2$ in probability

**Tool.** Convergence in probability: $P(\lvert F_n-0.2\rvert\ge\varepsilon)\to0$ for every $\varepsilon>0$. Chebyshev gives this when the variance $\to0$.

1. $S_n\sim\mathcal B(n,0.2)$, so $E(F_n)=\frac{E(S_n)}n=\frac{0.2n}n=0.2$.
2. $V(F_n)=\frac{V(S_n)}{n^2}=\frac{n\times0.2\times0.8}{n^2}=\frac{0.16}n$.
3. Chebyshev: for every $\varepsilon>0$,

   $$P(\lvert F_n-0.2\rvert\ge\varepsilon)\le\frac{0.16}{n\varepsilon^2}\xrightarrow[n\to\infty]{}0$$

4. That is the definition of convergence in probability.

> **Answer.** $F_n\to0.2$ in probability (this is the weak law of large numbers).

---

**Where each exercise comes from:** Ex 1 = patterns 1 and 3; Ex 2 = patterns 2, 4, 5, 7, 9; Ex 3 = F2; Ex 4 = F4; Ex 5 = F5 (see `4-exam-patterns.pdf`).
