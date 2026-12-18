# Probability I — mock final exam

**Duration: 1 h 30. Documents not allowed. Calculator allowed. 20 points.**
Justify every answer. Questions build on each other: if you cannot do one, assume its result and go on.
*Built in the style of the DS 2021-25 papers and extended to Chapters 3–5. Its structure matches the real final of January 2021 (Gaussian vector, random pair, discrete law + PGF, a short Chapter 5 exercise). After this mock, sit the real finals (`6-real-finals.pdf`).*

## Exercise 1 — discrete law and generating function (4 pts)

Let $X$ be a random variable with values in $\mathbb N^*=\{1,2,3,\dots\}$ and $P(X=k)=c\,k\left(\frac12\right)^k$, $k\ge1$.

1. Using $\sum_{k\ge1}kx^k=\dfrac{x}{(1-x)^2}$ for $\lvert x\rvert<1$, show that $c=\frac12$. (0.5)
2. Compute $P(X=1)$, $P(X=2)$ and $P(X\ge2)$. (0.5)
3. Show that the generating function of $X$ is $G_X(z)=\dfrac{z}{(2-z)^2}$. (1)
4. Deduce $E(X)$ and $V(X)$. (1.25)
5. A fair coin is tossed until the **second** heads; $T$ = number of tosses. Show that $T$ and $X+1$ have the same law. (0.75)

## Exercise 2 — density and characteristic function (5 pts)

Let $f(x)=c\,(1-\lvert x\rvert)$ if $\lvert x\rvert\le1$, and $f(x)=0$ otherwise.

1. Find $c$ so that $f$ is a probability density. Sketch $f$. (0.75)
2. Without computing an integral, give $E(X)$. Justify. (0.5)
3. Compute the CDF $F_X$ and $P\left(\lvert X\rvert>\frac12\right)$. (1.25)
4. Compute $V(X)$. (0.5)
5. Show that $\Phi_X(t)=\dfrac{2(1-\cos t)}{t^2}$ for $t\ne0$, and $\Phi_X(0)=1$. (1.25)
6. Let $U_1,U_2$ be independent with law $\mathcal U\left[-\frac12,\frac12\right]$. Compute $\Phi_{U_1}$, then show that $U_1+U_2$ has the same law as $X$. (Recall $1-\cos t=2\sin^2\frac t2$.) (0.5)
7. Give the characteristic function of $Y=2X+1$. (0.25)

## Exercise 3 — random pair (4 pts)

Let $(X,Y)$ have the density $f(x,y)=k(x+y)$ on $[0,1]^2$, and $0$ elsewhere.

1. Find $k$. (0.5)
2. Compute the marginal densities $f_X$ and $f_Y$. Are $X$ and $Y$ independent? (1)
3. Compute $E(X)$, $V(X)$ and $\mathrm{cov}(X,Y)$. Give the covariance matrix of $(X,Y)$. (1.25)
4. Compute $V(X+Y)$. (0.5)
5. Compute $P(X+Y\le1)$. (0.75)

## Exercise 4 — Gaussian vector (4 pts)

Let $X=(X_1,X_2)\sim\mathcal N_2(m,\Sigma)$ with $m=\begin{pmatrix}1\\-1\end{pmatrix}$ and $\Sigma=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.

1. Does $X$ have a density? If yes, write it. (1.25)
2. Write the characteristic function of $X$. (0.5)
3. Let $Y_1=X_1+X_2$ and $Y_2=X_1-X_2$. Show that $Y=(Y_1,Y_2)$ is a Gaussian vector, and give its mean and covariance matrix. (1.25)
4. Are $Y_1$ and $Y_2$ independent? Give the law of each. Compute $P(Y_2>2)$. (1)

## Exercise 5 — convergence, LLN, CLT (3 pts)

Each visitor of a website buys something with probability $p=0.2$, independently of the others. Over one day, $n=400$ visitors come; $S$ = number of buyers.

1. Give the law of $S$, $E(S)$ and $V(S)$. (0.5)
2. With the Bienaymé–Chebyshev inequality, give a lower bound for $P(64<S<96)$. (0.75)
3. With the central limit theorem, approximate $P(64<S<96)$ ($\Pi(2)=0.9772$). Compare with question 2. (1)
4. For $n$ visitors, let $F_n=\frac{S_n}n$. Show that $F_n\to0.2$ in probability. (0.75)
