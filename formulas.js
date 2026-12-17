/* Formula bank additions and categories for Calc BC Lab.
   FORM_MORE: new cards, numbered after the original 72 (first line = c72). Append only: never reorder or remove lines.
   WHY_MORE / WHY_LINK_MORE: "Why?" text and lesson links for the new cards.
   FORM_CATS: display groups per unit, in class order. "id || title || textbook sections || card ids in display order". */
window.FORM_MORE = String.raw`
1a :: One-sided limits and the two-sided limit :: $\lim_{x\to a}f(x)=L$ exactly when $\lim_{x\to a^-}f(x)=L$ and $\lim_{x\to a^+}f(x)=L$
1b :: Limit laws :: If $\lim f=A$ and $\lim g=B$: $\lim(f\pm g)=A\pm B$, $\;\lim fg=AB$, $\;\lim\frac fg=\frac AB$ (if $B\ne0$), $\;\lim kf=kA$, $\;\lim f^n=A^n$
1b :: Squeeze Theorem :: If $g(x)\le f(x)\le h(x)$ near $a$ and $\lim_{x\to a}g(x)=\lim_{x\to a}h(x)=L$, then $\lim_{x\to a}f(x)=L$
1c :: Types of discontinuity :: Removable (a hole: the limit exists but isn't $f(a)$); jump (the one-sided limits differ); infinite (a vertical asymptote)
1d :: Vertical asymptote $x=a$ :: $\lim_{x\to a^-}f(x)$ or $\lim_{x\to a^+}f(x)$ is $\infty$ or $-\infty$
1d :: Horizontal asymptote $y=L$ :: $\lim_{x\to\infty}f(x)=L$ or $\lim_{x\to-\infty}f(x)=L$
2a :: Average rate of change of $f$ on $[a,b]$ :: $\dfrac{f(b)-f(a)}{b-a}$, the slope of the secant line
2a :: Alternative form of $f'(a)$ :: $\displaystyle f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$
2b :: Differentiable and continuous :: Differentiable at $a$ $\Rightarrow$ continuous at $a$. Not the reverse: $|x|$ is continuous at $0$ but has a corner there
2c :: Power rule :: $\frac{d}{dx}x^n=nx^{n-1}$ for any real $n$
2c :: Constant, constant multiple and sum rules :: $\frac{d}{dx}c=0$, $\;(kf)'=kf'$, $\;(f\pm g)'=f'\pm g'$
2d :: $\frac{d}{dx}\sin x$ :: $\cos x$
2d :: $\frac{d}{dx}\cos x$ :: $-\sin x$
2d :: $\frac{d}{dx}e^x$ :: $e^x$
3b :: Implicit differentiation :: Differentiate both sides with respect to $x$, writing $\frac{d}{dx}[g(y)]=g'(y)\frac{dy}{dx}$; then solve for $\frac{dy}{dx}$
3c :: $\frac{d}{dx}\operatorname{arccot}x$ :: $\displaystyle-\frac{1}{1+x^2}$
3c :: $\frac{d}{dx}\operatorname{arcsec}x$ :: $\displaystyle\frac{1}{|x|\sqrt{x^2-1}}$
3c :: $\frac{d}{dx}\operatorname{arccsc}x$ :: $\displaystyle-\frac{1}{|x|\sqrt{x^2-1}}$
3d :: Second derivative :: $f''(x)=\frac{d}{dx}f'(x)$, also written $\frac{d^2y}{dx^2}$. With implicit differentiation, substitute $\frac{dy}{dx}$ back in
4a :: Units of $f'(x)$ :: (units of $f$) per (unit of $x$), for example liters per minute
4b :: Speed :: $|v(t)|$
4b :: Direction of motion :: Moving right (or up) when $v(t)>0$, left when $v(t)<0$; it changes direction where $v$ changes sign
4c :: Related rates, step by step :: Write an equation linking the quantities, differentiate both sides with respect to $t$ (chain rule), then substitute the known values
4d :: Is the tangent-line estimate too big or too small? :: Overestimate where $f$ is concave down ($f''<0$); underestimate where $f$ is concave up ($f''>0$)
5b :: Critical point :: $x=c$ in the domain where $f'(c)=0$ or $f'(c)$ doesn't exist
5b :: Increasing/decreasing test :: $f'>0$ on an interval $\Rightarrow$ $f$ is increasing there; $f'<0\Rightarrow f$ is decreasing
5b :: First derivative test (relative min) :: $f'$ changes from negative to positive at $c$
5c :: Concavity test :: $f''>0\Rightarrow$ concave up ($f'$ increasing); $f''<0\Rightarrow$ concave down ($f'$ decreasing)
5d :: Candidates test (absolute extrema on $[a,b]$) :: Evaluate $f$ at the critical points in $(a,b)$ and at $a$ and $b$. The largest value is the absolute max; the smallest is the absolute min
6a :: Left Riemann sum :: $\Delta x\,[f(x_0)+f(x_1)+\dots+f(x_{n-1})]$, with $\Delta x=\frac{b-a}{n}$
6a :: Right Riemann sum :: $\Delta x\,[f(x_1)+f(x_2)+\dots+f(x_n)]$
6a :: Midpoint Riemann sum :: $\Delta x\,[f(m_1)+f(m_2)+\dots+f(m_n)]$, where $m_i$ is the middle of the $i$th piece
6a :: Trapezoidal sum, $n$ equal pieces :: $\dfrac{\Delta x}{2}\,[f(x_0)+2f(x_1)+\dots+2f(x_{n-1})+f(x_n)]$
6a :: Over- or underestimate? :: Left and right sums: if $f$ is increasing, left is under and right is over (swap if decreasing). Trapezoid: concave up $\Rightarrow$ over; concave down $\Rightarrow$ under. Midpoint: the reverse (concave up $\Rightarrow$ under)
6b :: Definite integral as a limit :: $\displaystyle\int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^nf(x_i^*)\,\Delta x$
6b :: Zero width and reversed limits :: $\int_a^af(x)\,dx=0$, $\;\int_b^af(x)\,dx=-\int_a^bf(x)\,dx$
6b :: Adding intervals :: $\int_a^bf(x)\,dx+\int_b^cf(x)\,dx=\int_a^cf(x)\,dx$
6b :: Sums and constant multiples :: $\int_a^b[kf(x)+g(x)]\,dx=k\int_a^bf(x)\,dx+\int_a^bg(x)\,dx$
6b :: Fundamental Theorem, part 1 :: $\displaystyle\frac{d}{dx}\int_a^xf(t)\,dt=f(x)$ for continuous $f$
6c :: Power rule for integrals :: $\int x^n\,dx=\dfrac{x^{n+1}}{n+1}+C$ for $n\ne-1$
6c :: $\int e^x\,dx$ :: $e^x+C$
6c :: $\int\cos x\,dx$ :: $\sin x+C$
6c :: $\int\sin x\,dx$ :: $-\cos x+C$
6c :: $\int\csc^2x\,dx$ :: $-\cot x+C$
6c :: $\int\csc x\cot x\,dx$ :: $-\csc x+C$
6c :: $\int\frac{dx}{x\sqrt{x^2-1}}$ :: $\operatorname{arcsec}|x|+C$
6d :: $\int\frac{dx}{\sqrt{a^2-x^2}}$ $(a>0)$ :: $\arcsin\dfrac xa+C$
6d :: $\int\frac{dx}{a^2+x^2}$ $(a>0)$ :: $\dfrac1a\arctan\dfrac xa+C$
6d :: $u$-substitution :: If $u=g(x)$ and $du=g'(x)\,dx$: $\int f(g(x))\,g'(x)\,dx=\int f(u)\,du$
6d :: Substitution with limits :: $\displaystyle\int_a^bf(g(x))\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$
6d :: $\int\frac{f'(x)}{f(x)}\,dx$ :: $\ln|f(x)|+C$
6d :: $\int\tan x\,dx$ :: $-\ln|\cos x|+C$
6d :: $\int\cot x\,dx$ :: $\ln|\sin x|+C$
6e :: Integration by parts with limits :: $\displaystyle\int_a^bu\,dv=\Big[uv\Big]_a^b-\int_a^bv\,du$
6f :: Partial fractions (two different linear factors) :: $\dfrac{px+q}{(x-a)(x-b)}=\dfrac{A}{x-a}+\dfrac{B}{x-b}$. Find $A$ and $B$ by clearing denominators, then plugging in $x=a$ and $x=b$
6f :: $\int\frac{A}{x-a}\,dx$ :: $A\ln|x-a|+C$
6f :: When to divide first :: If the top's degree is at least the bottom's, use long division: $\frac ND=Q+\frac RD$, with the degree of $R$ less than the degree of $D$
6f :: Completing the square :: $x^2+bx+c=\left(x+\frac b2\right)^2+\left(c-\frac{b^2}{4}\right)$; then aim for $\int\frac{du}{u^2+k^2}=\frac1k\arctan\frac uk+C$
6g :: Blow-up at an endpoint :: If $f$ blows up at $x=a$: $\displaystyle\int_a^cf(x)\,dx=\lim_{t\to a^+}\int_t^cf(x)\,dx$
6g :: $p$-integral $\int_1^\infty\frac{dx}{x^p}$ :: Converges to $\frac{1}{p-1}$ if $p>1$; diverges if $p\le1$
7a :: Verifying a solution :: Substitute $y$ and $\frac{dy}{dx}$ into the equation. It's a solution if both sides agree for every $x$ (and it meets any initial condition)
7a :: Slope field :: At each point $(x,y)$, draw a short segment whose slope is $\frac{dy}{dx}$ computed from the equation
7a :: Equilibrium solution :: A constant solution $y=c$: the value where $\frac{dy}{dx}=0$ for every $x$
7d :: Exponential model in words :: $\frac{dy}{dt}=ky$: the rate of change is proportional to the amount. $k>0$ is growth, $k<0$ is decay
8b :: Position from velocity :: $x(t)=x(a)+\int_a^tv(s)\,ds$
8b :: Amount from a rate :: Amount at time $t$ = amount at time $a$ + $\int_a^t$(rate in $-$ rate out)$\,ds$
8c :: Area with respect to $y$ :: $\int_c^d(\text{right}-\text{left})\,dy$
8c :: Curves that cross :: Split at the crossing points, or use $\int_a^b|f(x)-g(x)|\,dx$
8d :: Rotating about another line :: Measure $R$ and $r$ from the axis of rotation. About $y=k$: $R=|f(x)-k|$
8d :: Disk method about the $y$-axis :: $V=\pi\int_c^d[R(y)]^2\,dy$
9b :: Velocity and acceleration vectors :: $\vec v(t)=\langle x'(t),y'(t)\rangle$, $\;\vec a(t)=\langle x''(t),y''(t)\rangle$
9b :: Position from velocity (vectors) :: $\langle x(b),y(b)\rangle=\left\langle x(a)+\int_a^bx'(t)\,dt,\;y(a)+\int_a^by'(t)\,dt\right\rangle$
9c :: Rectangular to polar :: $r^2=x^2+y^2$, $\;\tan\theta=\frac yx$
9d :: Area between two polar curves :: $\dfrac12\displaystyle\int_\alpha^\beta\left(R^2-r^2\right)d\theta$ (outer curve $R$, inner curve $r$)
9c :: $\frac{dx}{d\theta}$ and $\frac{dy}{d\theta}$ for $r=f(\theta)$ :: $\frac{dx}{d\theta}=f'(\theta)\cos\theta-f(\theta)\sin\theta$, $\;\frac{dy}{d\theta}=f'(\theta)\sin\theta+f(\theta)\cos\theta$
10a :: Convergence of a series :: $\sum a_n$ converges to $S$ if its partial sums $S_n=a_1+\dots+a_n$ approach $S$
10b :: Integral test :: If $f$ is positive, continuous and decreasing for $x\ge N$ with $f(n)=a_n$, then $\sum a_n$ and $\int_N^\infty f(x)\,dx$ both converge or both diverge
10c :: Direct comparison test :: If $0\le a_n\le b_n$: $\sum b_n$ converges $\Rightarrow\sum a_n$ converges; $\sum a_n$ diverges $\Rightarrow\sum b_n$ diverges
10c :: Limit comparison test :: If $a_n,b_n>0$ and $\lim\frac{a_n}{b_n}=c$ with $0<c<\infty$, the two series both converge or both diverge
10e :: Absolute convergence implies convergence :: If $\sum|a_n|$ converges, then $\sum a_n$ converges
10f :: Taylor polynomial of degree $n$ about $x=a$ :: $P_n(x)=\displaystyle\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k$
10g :: Radius and interval of convergence :: Use the ratio test to get $|x-a|<R$; then test each endpoint separately
10h :: Building new series :: Substitute into a known series, or differentiate or integrate term by term. The radius stays the same; the endpoints may change
6a :: Limit of a Riemann sum as an integral :: $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}f\!\left(a+k\,\Delta x\right)\Delta x=\int_a^bf(x)\,dx$, with $\Delta x=\frac{b-a}{n}$
6b :: Reading $g(x)=\int_a^xf(t)\,dt$ from the graph of $f$ :: $g'=f$ and $g''=f'$: $g$ increases where $f>0$, has a max where $f$ changes from $+$ to $-$, is concave up where $f$ increases, has an inflection point where $f$ turns around
6b :: Integral across a hole or a jump :: A hole adds no area. At a jump at $c$, split: $\int_a^bf(x)\,dx=\int_a^cf(x)\,dx+\int_c^bf(x)\,dx$
1b :: Direct substitution :: If $f$ is continuous at $c$, then $\lim_{x\to c}f(x)=f(c)$. Always try plugging in first
1b :: Limits that start as $\frac00$ :: Factor and cancel, multiply by the conjugate, or simplify the complex fraction. Then plug in again
1b :: $\displaystyle\lim_{x\to0}\frac{\sin kx}{kx}$ :: $1$, so $\displaystyle\lim_{x\to0}\frac{\sin kx}{x}=k$
1c :: Removing a discontinuity :: If $\lim_{x\to c}f(x)=L$ exists, define (or redefine) $f(c)=L$. Then $f$ is continuous at $c$
1d :: Growth order as $x\to\infty$ :: $\ln x\ll x^p\ (p>0)\ll e^x$. For example, $\displaystyle\lim_{x\to\infty}\frac{\ln x}{x^p}=0$ and $\displaystyle\lim_{x\to\infty}\frac{x^p}{e^x}=0$
2a :: Estimating $f'(a)$ from a table :: Use the slope between the two table values closest to $a$, one on each side: $f'(a)\approx\dfrac{f(b)-f(c)}{b-c}$ with $c<a<b$
2d :: $\frac{d}{dx}\ln|x|$ :: $\frac1x$ for every $x\ne0$
3a :: Chain rule patterns :: $\frac{d}{dx}u^n=nu^{n-1}u'$, $\;\frac{d}{dx}e^u=e^u\,u'$, $\;\frac{d}{dx}\ln u=\frac{u'}{u}$, $\;\frac{d}{dx}\sin u=\cos u\cdot u'$
3b :: Horizontal and vertical tangents of a curve :: Write $\frac{dy}{dx}=\frac ND$. Horizontal tangent: $N=0$ and $D\ne0$. Vertical tangent: $D=0$ and $N\ne0$. The point must be on the curve
5a :: Rolle's Theorem :: $f$ continuous on $[a,b]$, differentiable on $(a,b)$, and $f(a)=f(b)$ $\Rightarrow$ $f'(c)=0$ for some $c$ in $(a,b)$
5d :: Optimization, step by step :: Write the quantity as a function of one variable (use the constraint), find where its derivative is $0$ or undefined, then compare those values with the endpoints
5e :: Reading $f$ from the graph of $f'$ :: $f$ increases where the graph of $f'$ is above the axis. $f$ has a max where $f'$ crosses from above to below, a min where it crosses from below to above, and an inflection point where $f'$ has a max or min
6b :: FTC with both limits variable :: $\displaystyle\frac{d}{dx}\int_{h(x)}^{g(x)}f(t)\,dt=f(g(x))\,g'(x)-f(h(x))\,h'(x)$
6b :: Integral from a graph :: $\int_a^bf(x)\,dx$ = (area above the $x$-axis) $-$ (area below it). Find the areas with triangles, rectangles and circles
6b :: Odd and even functions on $[-a,a]$ :: Odd ($f(-x)=-f(x)$): $\displaystyle\int_{-a}^af(x)\,dx=0$. Even ($f(-x)=f(x)$): $\displaystyle\int_{-a}^af(x)\,dx=2\int_0^af(x)\,dx$
6d :: $\int\frac{dx}{x\sqrt{x^2-a^2}}$ $(a>0)$ :: $\dfrac1a\operatorname{arcsec}\dfrac{|x|}{a}+C$
6d :: $\int\sec x\,dx$ :: $\ln|\sec x+\tan x|+C$
6d :: $\int\csc x\,dx$ :: $-\ln|\csc x+\cot x|+C$
6e :: Choosing $u$ in integration by parts (LIATE) :: Pick $u$ from the first type in this list: Logs, Inverse trig, Algebraic (powers of $x$), Trig, Exponentials. The rest is $dv$
6e :: Tabular method :: For $\int x^n\,g(x)\,dx$: differentiate $x^n$ down to $0$, integrate $g$ the same number of times, then multiply along the diagonals with signs $+,-,+,\dots$
6e :: $\int\ln x\,dx$ and $\int xe^x\,dx$ :: $x\ln x-x+C$ and $(x-1)e^x+C$
6f :: $\int\frac{dx}{(x-a)(x-b)}$ $(a\ne b)$ :: $\dfrac{1}{a-b}\ln\left|\dfrac{x-a}{x-b}\right|+C$
6g :: $p$-integral $\int_0^1\frac{dx}{x^p}$ :: Converges to $\frac{1}{1-p}$ if $p<1$; diverges if $p\ge1$
7d :: Half-life and doubling time :: For $y=y_0e^{kt}$: the time to double ($k>0$) or to halve ($k<0$) is $t=\dfrac{\ln2}{|k|}$
7d :: Newton's law of cooling :: $\dfrac{dT}{dt}=k(T-A)\ \Rightarrow\ T=A+(T_0-A)e^{kt}$, where $A$ is the room temperature and $k<0$
7d :: Logistic equation, other form :: $\dfrac{dy}{dt}=ky(a-y)$ with $k>0$: if $y(0)>0$, then $y\to a$ (the carrying capacity), and $y$ grows fastest when $y=\frac a2$
7d :: Solution of the logistic equation :: If $\frac{dy}{dt}=ky(a-y)$, then $ {y=\dfrac{a}{1+Ce^{-akt}}}$. In the other form, if $\frac{dP}{dt}=kP\left(1-\frac PL\right)$, then $ {P=\dfrac{L}{1+Ce^{-kt}}}$
8a :: Mean Value Theorem for integrals :: If $f$ is continuous on $[a,b]$, then $f(c)=\dfrac{1}{b-a}\displaystyle\int_a^bf(x)\,dx$ for some $c$ in $[a,b]$
8b :: Velocity from acceleration :: $v(t)=v(a)+\displaystyle\int_a^ta(s)\,ds$
8d :: Cross-section areas (side $s$ = distance between the curves) :: Square $s^2$; rectangle of height $h$: $sh$; rectangle with height $k$ times the base: $ks^2$; equilateral triangle $\frac{\sqrt3}4s^2$; isosceles right triangle with leg $s$: $\frac12s^2$, with hypotenuse $s$: $\frac14s^2$; semicircle with diameter $s$: $\frac\pi8s^2$
8e :: Arc length of $x=g(y)$ :: $\displaystyle\int_c^d\sqrt{1+[g'(y)]^2}\,dy$
9a :: Horizontal and vertical tangents (parametric) :: Horizontal: $\frac{dy}{dt}=0$ and $\frac{dx}{dt}\ne0$. Vertical: $\frac{dx}{dt}=0$ and $\frac{dy}{dt}\ne0$
9c :: What the sign of $\frac{dr}{d\theta}$ says :: If $r$ and $\frac{dr}{d\theta}$ have the same sign, the point moves away from the origin. Opposite signs: it moves toward the origin
9c :: Polar $\frac{d^2y}{dx^2}$ :: $\dfrac{\frac{d}{d\theta}\left(\frac{dy}{dx}\right)}{dx/d\theta}$
10d :: Alternating harmonic series :: $1-\frac12+\frac13-\frac14+\cdots=\ln2$. It converges, but only conditionally
10f :: Derivatives from a Taylor series :: If the coefficient of $(x-c)^n$ is $a_n$, then $f^{(n)}(c)=n!\,a_n$
10h :: Maclaurin series for $\frac{1}{1+x}$ :: $1-x+x^2-x^3+\cdots$ for $|x|<1$
10h :: Maclaurin series for $\frac{1}{1+x^2}$ :: $1-x^2+x^4-x^6+\cdots$ for $|x|<1$
10h :: Maclaurin series for $\arctan x$ :: $x-\dfrac{x^3}{3}+\dfrac{x^5}{5}-\cdots$ for $-1\le x\le1$
2c :: Exponent rules :: $a^ma^n=a^{m+n}$, $\;(a^m)^n=a^{mn}$, $\;a^{-n}=\frac1{a^n}$, $\;a^{m/n}=\sqrt[n]{a^m}$
2d :: Log rules :: $\ln(ab)=\ln a+\ln b$, $\;\ln\frac ab=\ln a-\ln b$, $\;\ln a^p=p\ln a$ (for $a,b>0$)
2d :: $e$ and $\ln$ undo each other :: $e^{\ln x}=x$ for $x>0$, $\;\ln e^x=x$, $\;\ln1=0$, $\;\ln e=1$
2f :: Change of base :: $\log_bx=\dfrac{\ln x}{\ln b}$, $\;a^x=e^{x\ln a}$
1b :: Unit-circle values :: At $0,\frac\pi6,\frac\pi4,\frac\pi3,\frac\pi2$: $\sin$ is $0,\frac12,\frac{\sqrt2}2,\frac{\sqrt3}2,1$ and $\cos$ is the same list backward. $\tan\frac\pi6=\frac{\sqrt3}3$, $\tan\frac\pi4=1$, $\tan\frac\pi3=\sqrt3$. $\sin\pi=0$, $\cos\pi=-1$
2f :: Quotient and reciprocal identities :: $\tan x=\frac{\sin x}{\cos x}$, $\;\cot x=\frac{\cos x}{\sin x}$, $\;\sec x=\frac1{\cos x}$, $\;\csc x=\frac1{\sin x}$
2f :: Pythagorean identities :: $\sin^2x+\cos^2x=1$, $\;1+\tan^2x=\sec^2x$, $\;1+\cot^2x=\csc^2x$
9c :: Double-angle identities :: $\sin2x=2\sin x\cos x$, $\;\cos2x=\cos^2x-\sin^2x=2\cos^2x-1=1-2\sin^2x$
6d :: Power-reduction identities :: $\sin^2x=\dfrac{1-\cos2x}{2}$, $\;\cos^2x=\dfrac{1+\cos2x}{2}$
3c :: Ranges of the inverse trig functions :: $\arcsin x$ is in $\left[-\frac\pi2,\frac\pi2\right]$; $\;\arccos x$ is in $[0,\pi]$; $\;\arctan x$ is in $\left(-\frac\pi2,\frac\pi2\right)$
4c :: Area and volume formulas :: Circle $A=\pi r^2$, $C=2\pi r$. Sphere $V=\frac43\pi r^3$, $S=4\pi r^2$. Cylinder $V=\pi r^2h$, side area $2\pi rh$. Cone $V=\frac13\pi r^2h$. Box $V=lwh$, $S=2(lw+lh+wh)$
4c :: Triangles and trapezoids :: Triangle $A=\frac12bh$; equilateral triangle with side $s$: $A=\frac{\sqrt3}4s^2$; trapezoid $A=\frac12(b_1+b_2)h$
4c :: Right and similar triangles :: $a^2+b^2=c^2$. In similar triangles, matching sides have the same ratio
4d :: Differentials :: $dy=f'(x)\,dx$: a small change $dx$ in $x$ changes $y$ by about $dy$
9b :: Length of a vector :: $|\langle a,b\rangle|=\sqrt{a^2+b^2}$. Unit vector in the direction of $\vec v$: $\dfrac{\vec v}{|\vec v|}$
4e :: Other indeterminate forms :: $0\cdot\infty$ and $\infty-\infty$: rewrite as one fraction. $1^\infty$, $0^0$, $\infty^0$: take $\ln$ first, then use L'Hôpital. Example: $\lim_{n\to\infty}\left(1+\frac1n\right)^n=e$
10g :: Power series centered at $x=c$ :: $\displaystyle\sum_{n=0}^\infty a_n(x-c)^n=a_0+a_1(x-c)+a_2(x-c)^2+\cdots$
`;
window.WHY_MORE = String.raw`
c72 :: "The limit is $L$" means the outputs close in on $L$ from both sides. If the left side heads to one value and the right side to another, there's no single target, so the two-sided limit doesn't exist.
c73 :: If $f$ is close to $A$ and $g$ is close to $B$, then $f+g$ is close to $A+B$, $fg$ is close to $AB$, and so on. Closeness carries through ordinary arithmetic, as long as you never divide by something heading to $0$.
c74 :: $f$ is trapped between two functions that close in on the same value. There's no room left for $f$ to go anywhere else.
c75 :: Each type breaks a different continuity condition: a hole has a limit but the wrong (or no) value; a jump has no two-sided limit; an asymptote has outputs that run off to infinity.
c76 :: Near $x=a$ the outputs grow without bound, so the graph shoots up or down along the line $x=a$ and never settles.
c77 :: Far to the right (or left) the outputs settle on $L$, so the graph flattens out along the line $y=L$.
c78 :: It's rise over run between the two endpoints: the total change in $f$ divided by the change in $x$. That's exactly the slope of the line through the two points.
c79 :: Same idea as the $h$ form: the slope from $(a,f(a))$ to a nearby point $(x,f(x))$. Here the nearby point is called $x$ instead of $a+h$, and you let $x\to a$.
c80 :: $f(a+h)-f(a)=\frac{f(a+h)-f(a)}{h}\cdot h\to f'(a)\cdot0=0$, so $f(a+h)\to f(a)$: that's continuity. The reverse fails at corners and cusps, where the graph is unbroken but has no single tangent slope.
c81 :: For a whole number $n$, expand $(x+h)^n=x^n+nx^{n-1}h+(\text{terms with }h^2)$. Subtract $x^n$, divide by $h$, let $h\to0$: only $nx^{n-1}$ survives. It also holds for other powers (shown with logs or implicit differentiation).
c82 :: A constant's graph is flat, so its slope is $0$. Stretching a graph by $k$ stretches every slope by $k$. And the change in $f+g$ is the change in $f$ plus the change in $g$, so the slopes add.
c83 :: On the unit circle, $\sin x$ is the height. As the angle grows, the height changes at the rate $\cos x$: fastest at $x=0$, zero at the top. The limit proof uses $\frac{\sin h}{h}\to1$ and $\frac{1-\cos h}{h}\to0$.
c84 :: $\cos x$ is the horizontal coordinate on the unit circle. As the angle grows past $0$, it starts to shrink, at the rate $\sin x$. Hence the minus sign.
c85 :: $e$ is the base chosen so that the slope of $b^x$ at $x=0$ is exactly $1$. Since $\frac{e^{x+h}-e^x}{h}=e^x\cdot\frac{e^h-1}{h}\to e^x\cdot1$, the slope everywhere equals the height.
c86 :: $y$ is secretly a function of $x$. So differentiating anything with $y$ in it needs the chain rule: the derivative of $y^3$ is $3y^2\frac{dy}{dx}$, not just $3y^2$.
c87 :: $\operatorname{arccot}x=\frac\pi2-\arctan x$, and the constant $\frac\pi2$ has derivative $0$. So the derivative is the negative of $\arctan$'s.
c88 :: Let $y=\operatorname{arcsec}x$, so $\sec y=x$. Differentiate: $\sec y\tan y\,\frac{dy}{dx}=1$. Then $\sec y=x$ and $|\tan y|=\sqrt{x^2-1}$, which gives $\frac{1}{|x|\sqrt{x^2-1}}$.
c89 :: $\operatorname{arccsc}x=\frac\pi2-\operatorname{arcsec}x$, so its derivative is the negative of $\operatorname{arcsec}$'s.
c90 :: The second derivative is the rate of change of the slope. In implicit problems, $\frac{dy}{dx}$ still contains $y$; differentiate it again (quotient rule) and replace the $\frac{dy}{dx}$ that appears with what you found the first time.
c91 :: $f'(x)$ is a ratio of a tiny change in $f$ to a tiny change in $x$, so its units are a ratio too.
c92 :: Velocity has a sign for direction; speed is how fast regardless of direction, so it's the size of the velocity.
c93 :: $v=x'$ is the slope of the position graph. Positive slope means position is increasing (moving right); negative means decreasing. The particle turns around only where $v$ switches sign.
c94 :: Every quantity changes with time, so differentiating the equation that links them with respect to $t$ links their rates (chain rule). Plug in numbers only after differentiating, or the changing quantities turn into constants.
c95 :: The tangent line hugs the curve near $a$. If the curve bends down (concave down), it falls below its tangent, so the tangent overestimates. If it bends up, the tangent sits below the curve and underestimates.
c96 :: Smooth peaks and valleys have flat tangents ($f'=0$), and sharp ones have no tangent ($f'$ undefined). So relative extremes can only happen at these points.
c97 :: By the Mean Value Theorem, $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$ for some $c$. If $f'>0$ everywhere, the right side is positive whenever $x_2>x_1$, so $f$ goes up.
c98 :: Negative then positive slope means falling, then rising. The point where it switches is the bottom of a valley.
c99 :: $f''$ is the slope of $f'$. If $f''>0$, the slopes increase, so the graph keeps turning upward like a cup.
c100 :: By the Extreme Value Theorem, a continuous $f$ on $[a,b]$ has an absolute max and min. Each one happens either at an endpoint or at a relative extreme inside, which must be a critical point. So checking that short list is enough.
c101 :: Each rectangle uses the height at its left edge. There are $n$ pieces, starting at $x_0=a$ and stopping just before $x_n=b$.
c102 :: Each rectangle uses the height at its right edge, so the list starts at $x_1$ and ends at $x_n=b$.
c103 :: Using the middle height lets each rectangle's overshoot on one side roughly cancel its undershoot on the other, so midpoint sums are usually closer than left or right sums.
c104 :: Add up the single trapezoids $\frac{\Delta x}{2}[f(x_{i-1})+f(x_i)]$. Every inside point is the right end of one trapezoid and the left end of the next, so it's counted twice. That's the $2$s.
c105 :: For increasing $f$, the left edge is the lowest point of each piece, so each rectangle fits under the curve. For trapezoids, the slanted top is a chord: above the curve when it's concave up, below when it's concave down.
c106 :: Riemann sums get closer to the true signed area as the pieces get thinner. The integral is defined as the number they close in on, no matter which sample points $x_i^*$ you use.
c107 :: An interval with no width has no area. Going from $b$ back to $a$ makes every $\Delta x$ negative, which flips the sign of the whole sum.
c108 :: The region from $a$ to $c$ is the region from $a$ to $b$ followed by the region from $b$ to $c$. Their areas add.
c109 :: In a Riemann sum, $\sum[kf+g]\Delta x=k\sum f\Delta x+\sum g\Delta x$. Taking the limit keeps that split.
c110 :: Move the right edge from $x$ to $x+h$. The new sliver is almost a rectangle of height $f(x)$ and width $h$, so the area grows at rate $f(x)$.
c111 :: Differentiate the answer: $\frac{d}{dx}\frac{x^{n+1}}{n+1}=\frac{(n+1)x^n}{n+1}=x^n$. At $n=-1$ you'd divide by $0$, which is why $\ln|x|$ takes over there.
c112 :: $e^x$ is its own derivative, so it's also its own antiderivative.
c113 :: $\frac{d}{dx}\sin x=\cos x$, read backwards.
c114 :: $\frac{d}{dx}(-\cos x)=-(-\sin x)=\sin x$. The minus sign is there to cancel the minus in the derivative of $\cos x$.
c115 :: $\frac{d}{dx}\cot x=-\csc^2x$, so $\frac{d}{dx}(-\cot x)=\csc^2x$.
c116 :: $\frac{d}{dx}\csc x=-\csc x\cot x$, so $\frac{d}{dx}(-\csc x)=\csc x\cot x$.
c117 :: $\frac{d}{dx}\operatorname{arcsec}x=\frac{1}{|x|\sqrt{x^2-1}}$. Using $|x|$ inside the arcsec makes the formula work for negative $x$ too.
c118 :: Substitute $x=au$, so $dx=a\,du$ and $\sqrt{a^2-x^2}=a\sqrt{1-u^2}$. The $a$s cancel, leaving $\int\frac{du}{\sqrt{1-u^2}}=\arcsin u$.
c119 :: Substitute $x=au$, so $dx=a\,du$ and $a^2+x^2=a^2(1+u^2)$. You get $\frac1a\int\frac{du}{1+u^2}=\frac1a\arctan u$.
c120 :: It's the chain rule read backwards: $\frac{d}{dx}F(g(x))=f(g(x))\,g'(x)$ when $F'=f$. Writing $u=g(x)$ is bookkeeping for spotting that pattern.
c121 :: By FTC part 2, the left side is $F(g(b))-F(g(a))$, and so is the right side. Changing the limits just saves converting back to $x$.
c122 :: Use $u=f(x)$, $du=f'(x)\,dx$: it becomes $\int\frac{du}{u}=\ln|u|+C$.
c123 :: Write $\tan x=\frac{\sin x}{\cos x}$. The top is minus the derivative of the bottom, so with $u=\cos x$ it's $-\int\frac{du}{u}=-\ln|\cos x|+C$.
c124 :: Write $\cot x=\frac{\cos x}{\sin x}$. The top is the derivative of the bottom, so it's $\ln|\sin x|+C$.
c125 :: The product rule gives $\int_a^b(uv)'\,dx=\int_a^bu'v\,dx+\int_a^buv'\,dx$, and by FTC part 2 the left side is $\big[uv\big]_a^b$. Rearrange.
c126 :: Adding $\frac{A}{x-a}+\frac{B}{x-b}$ over the common denominator gives $\frac{A(x-b)+B(x-a)}{(x-a)(x-b)}$. Matching the tops gives the equation for $A$ and $B$; plugging in $x=a$ wipes out the $B$ term, and $x=b$ wipes out the $A$ term.
c127 :: Use $u=x-a$, $du=dx$: $A\int\frac{du}{u}=A\ln|u|+C$.
c128 :: Partial fractions only works when the top's degree is lower. Division peels off the polynomial part $Q$, which you can integrate directly, and leaves a proper fraction.
c129 :: Expand $\left(x+\frac b2\right)^2=x^2+bx+\frac{b^2}{4}$, so you need to add $c-\frac{b^2}{4}$ to get back the original. When that constant is positive, the bottom has the arctan form $u^2+k^2$.
c130 :: You can't use the value at the blow-up point, so integrate up to a safe point $t$ and let $t$ slide toward $a$. If those areas level off, that's the value.
c131 :: For $p\ne1$: $\int_1^bx^{-p}\,dx=\frac{b^{1-p}-1}{1-p}$. If $p>1$, $b^{1-p}\to0$ and the answer is $\frac{1}{p-1}$. If $p<1$, $b^{1-p}\to\infty$. For $p=1$ it's $\ln b\to\infty$.
c132 :: A differential equation is a claim about $y$ and its derivative. Plugging in tests the claim directly.
c133 :: The equation tells you the slope at every point without solving it. Drawing those slopes shows the shape of every solution at once.
c134 :: If $\frac{dy}{dx}=0$ whenever $y=c$, a solution that starts at $c$ never moves: a horizontal line in the slope field.
c135 :: "Proportional to the amount" means more stuff changes faster: money with interest, bacteria, radioactive material. The only functions whose derivative is a constant times themselves are $y=y_0e^{kt}$.
c136 :: By FTC part 2, $\int_a^tv(s)\,ds=x(t)-x(a)$: the integral is the change in position. Add it to where you started.
c137 :: The integral of the net rate is the net change. Add that change to the starting amount.
c138 :: Slice horizontally: each thin strip has length right $-$ left and thickness $dy$. Use this when the curves are easier to write as $x$ in terms of $y$.
c139 :: Top minus bottom must be positive. Where the curves cross, which one is on top switches, so split there or use the absolute value.
c140 :: Each slice spins into a disk or washer around the axis, so its radius is the distance to that axis, not to the $x$-axis.
c141 :: Same slicing idea, but the slices are horizontal (thickness $dy$) and the radius is a horizontal distance $R(y)$.
c142 :: Each coordinate moves on its own, so the velocity has the rate of change of each coordinate as its components. Acceleration is the rate of change of velocity, component by component.
c143 :: It's position from velocity (FTC part 2) done separately for $x$ and for $y$.
c144 :: $r$ is the distance from the origin, so Pythagoras gives $r^2=x^2+y^2$. The angle's tangent is rise over run, $\frac yx$.
c145 :: Take the area out to the outer curve and subtract the area out to the inner curve, both as wedges from the origin.
c146 :: $x=f(\theta)\cos\theta$ and $y=f(\theta)\sin\theta$ are products, so differentiate each with the product rule.
c147 :: An infinite sum is defined by its partial sums: add more and more terms and see whether the totals settle on one number.
c148 :: The terms are the heights of rectangles of width $1$ that fit just above or just below the curve $y=f(x)$. So the sum and the area under the curve are within a fixed amount of each other: both finite or both infinite.
c149 :: Positive terms only add up. If the bigger series has a finite total, the smaller can't exceed it. If the smaller one is already infinite, the bigger one is too.
c150 :: If $\frac{a_n}{b_n}\to c$, then eventually $a_n$ is between $\frac c2b_n$ and $2cb_n$. So the two series are compared both ways, and they behave the same.
c151 :: Signs can only help: some negative terms cancel part of the total. If even the all-positive version $\sum|a_n|$ is finite, the original must converge.
c152 :: Match the function's value and first $n$ derivatives at $x=a$. Differentiating $(x-a)^k$ $k$ times gives $k!$, which is why each coefficient is divided by $k!$.
c153 :: The ratio test gives a limit that depends on $|x-a|$; it's less than $1$ exactly inside a radius. At the endpoints that limit is exactly $1$, so the test can't decide and you check them another way.
c154 :: A known series is just an equation between functions. Replace $x$ by something, or differentiate or integrate both sides, and you get a new true equation. Those operations don't change where the terms shrink fast enough, so the radius stays.
c155 :: The sum is a right Riemann sum: $\Delta x$ is the width, $a+k\Delta x$ is the right edge of piece $k$, and the last edge is $a+n\Delta x=b$. Riemann sums of a continuous function go to the integral as the widths go to $0$.
c156 :: FTC part 1 gives $g'=f$. Differentiate again: $g''=f'$. Then the Unit 5 rules for $g$ (sign of $g'$, slope of $g'$) become rules about the graph of $f$.
c157 :: Changing $f$ at one point changes only one term of a Riemann sum, and that term is a height times $\Delta x\to0$. So a hole changes nothing, and at a jump each side is a normal integral.
c158 :: Continuous means the graph has no break at $c$, so the value the graph heads to is the value that is there.
c159 :: $\frac00$ only says \"more work needed\". Away from $x=c$ the new form is the same function, and the limit never uses $x=c$ itself, so the limit doesn't change.
c160 :: Put $u=kx$. As $x\to0$, $u\to0$ too, so this is $\lim_{u\to0}\frac{\sin u}{u}=1$. Then $\frac{\sin kx}{x}=k\cdot\frac{\sin kx}{kx}\to k$.
c161 :: A hole is the only kind of break where the limit exists. Filling the hole with the limit value makes all three continuity conditions true.
c162 :: Each time $x$ doubles, $\ln x$ only adds $\ln2$, a power $x^p$ is multiplied by $2^p$, and $e^x$ is squared. So the exponential wins, and the log loses.
c163 :: The derivative is a slope. With only a table you can't take a limit, so you use the best secant slope the data gives: the one across $a$ with the shortest run.
c164 :: For $x>0$ it is $\ln x$. For $x<0$ it is $\ln(-x)$, and the chain rule gives $\frac{1}{-x}\cdot(-1)=\frac1x$. Same answer on both sides.
c165 :: Each one is \"derivative of the outside, with the inside left alone, times the derivative of the inside\". Learning these four saves time on the exam.
c166 :: A horizontal line has slope $0$, so the top of the fraction is $0$. A vertical line has no slope, so the bottom is $0$. If both are $0$, the test tells you nothing.
c167 :: It is the Mean Value Theorem when the two ends are at the same height: the secant line is flat, so some tangent line is flat too.
c168 :: The biggest or smallest value on an interval can only be at a critical point or at an end. So checking those few numbers is enough.
c169 :: The height of the $f'$ graph is the slope of $f$. Where $f'$ turns around, the slope of $f$ stops growing and starts shrinking (or the reverse), so the concavity changes.
c170 :: Split at a constant: $\int_{h(x)}^{g(x)}=\int_a^{g(x)}-\int_a^{h(x)}$. Use FTC part 1 with the chain rule on each piece.
c171 :: Each thin slice adds height $\times$ width. Where the graph is below the axis the height is negative, so that area counts as negative.
c172 :: An odd graph has the same area below the axis on one side as above it on the other, so they cancel. An even graph is the same on both sides, so you get twice one side.
c173 :: Put $x=au$. Then $\frac{dx}{x\sqrt{x^2-a^2}}=\frac1a\cdot\frac{du}{u\sqrt{u^2-1}}$, which is $\frac1a\operatorname{arcsec}|u|$. With $a=1$ this is the card $\int\frac{dx}{x\sqrt{x^2-1}}$.
c174 :: Multiply by $\frac{\sec x+\tan x}{\sec x+\tan x}$. The top becomes $\sec^2x+\sec x\tan x$, which is the derivative of the bottom. So it is $\int\frac{u'}{u}\,dx=\ln|u|$.
c175 :: Same trick as $\int\sec x$: multiply by $\frac{\csc x+\cot x}{\csc x+\cot x}$. The top is now minus the derivative of the bottom, which gives the minus sign.
c176 :: You want $u$ to get simpler when you differentiate it, and $dv$ to be easy to integrate. Logs and inverse trig are hard to integrate but easy to differentiate, so they go first.
c177 :: It is integration by parts done again and again, written in a table. Each new row is the next use of parts, and its sign flips each time.
c178 :: Both are one step of parts. For $\ln x$: $u=\ln x$, $dv=dx$. For $xe^x$: $u=x$, $dv=e^x\,dx$. Check by differentiating the answer.
c179 :: Partial fractions: $\frac{1}{(x-a)(x-b)}=\frac{1}{a-b}\left(\frac{1}{x-a}-\frac{1}{x-b}\right)$. Integrate each piece to a log, then combine the two logs.
c180 :: It is the opposite of $\int_1^\infty$. Near $0$, a small power like $x^{-1/2}$ blows up slowly enough to have finite area, but $\frac1x$ and bigger powers don't.
c181 :: Set $e^{kt}=2$ (or $\frac12$) and take $\ln$ of both sides. The answer doesn't depend on $y_0$: every doubling takes the same time.
c182 :: The difference $T-A$ shrinks at a rate proportional to itself, so it decays exponentially. The temperature heads to the room temperature $A$.
c183 :: This is the card $\frac{dP}{dt}=kP\left(1-\frac PL\right)$ written another way, with $a=L$. Its $k$ is a different number: $k_{\text{this card}}\cdot a=k_{\text{other card}}$.
c184 :: Separate and use partial fractions. You rarely need it on the AP exam: the limit and the fastest growth come straight from the equation.
c185 :: The average value is between the smallest and largest values of $f$. A continuous function hits every value in between (IVT), so it hits the average too.
c186 :: Acceleration is the rate of change of velocity. Start value plus the total change (the integral of the rate) gives the new value.
c187 :: These are ordinary area formulas written with $s$. For the semicircle the radius is $\frac s2$, so the area is $\frac12\pi\left(\frac s2\right)^2=\frac\pi8s^2$.
c188 :: The same Pythagorean idea as for $y=f(x)$, with the roles of $x$ and $y$ swapped: a tiny piece has length $\sqrt{dy^2+dx^2}$.
c189 :: The slope is $\frac{dy/dt}{dx/dt}$. A zero top gives slope $0$; a zero bottom gives no slope (a vertical line). If both are $0$, look closer.
c190 :: The distance from the origin is $|r|$. When $r>0$, $|r|$ grows if $r$ grows. When $r<0$, $|r|$ grows if $r$ shrinks.
c191 :: A polar curve is a parametric curve with $\theta$ as the parameter, so it is the same rule as parametric $\frac{d^2y}{dx^2}$: divide by $\frac{dx}{d\theta}$.
c192 :: It passes the alternating series test, but $\sum\frac1n$ diverges, so the convergence is conditional. Putting $x=1$ in the series for $\ln(1+x)$ gives $\ln2$.
c193 :: The Taylor coefficient is $a_n=\frac{f^{(n)}(c)}{n!}$. Multiply both sides by $n!$.
c194 :: Put $-x$ in place of $x$ in $\frac{1}{1-x}=1+x+x^2+\cdots$.
c195 :: Put $-x^2$ in place of $x$ in $\frac{1}{1-x}=1+x+x^2+\cdots$.
c196 :: $\arctan x=\int_0^x\frac{dt}{1+t^2}$. Integrate the series for $\frac{1}{1+t^2}$ term by term. Both endpoints pass the alternating series test.
c197 :: Rewrite roots and fractions as powers before you use the power rule. For example, $\frac{1}{\sqrt x}=x^{-1/2}$.
c198 :: A log turns multiplying into adding. Expanding a log before you differentiate makes the derivative much easier.
c199 :: $\ln x$ is the power you put on $e$ to get $x$. So putting that power on $e$ gives $x$ back.
c200 :: Every log and every exponential can be written with $\ln$ and $e$. That is where the $\ln a$ in $\frac{d}{dx}a^x=a^x\ln a$ comes from.
c201 :: They come from two triangles: half a square (sides $1,1,\sqrt2$) and half an equilateral triangle (sides $1,\sqrt3,2$). You need them without a calculator.
c202 :: Every trig function is built from $\sin$ and $\cos$. Rewriting in $\sin$ and $\cos$ is often the first step to a derivative or an integral.
c203 :: The first is the Pythagorean theorem on the unit circle. Divide it by $\cos^2x$ or by $\sin^2x$ to get the other two. Example: $\int\tan^2x\,dx=\int(\sec^2x-1)\,dx$.
c204 :: They come from the sum formulas with both angles equal. The three forms of $\cos2x$ use $\sin^2x+\cos^2x=1$.
c205 :: Solve the double-angle forms of $\cos2x$ for $\sin^2x$ and $\cos^2x$. This turns $\sin^2x$ and $\cos^2x$ into first powers of $\cos2x$, which you can integrate with a simple substitution. Example: $\int\sin^2x\,dx=\frac x2-\frac{\sin2x}{4}+C$. You use it a lot in polar area.
c206 :: $\sin$, $\cos$ and $\tan$ repeat, so each inverse picks one piece where the function goes up or down only once. These are those pieces.
c207 :: Related rates and optimization problems start from one of these. They are not given on the AP exam, so learn them.
c208 :: The equilateral triangle has height $\frac{\sqrt3}{2}s$ (Pythagorean theorem on half of it), so its area is $\frac12\cdot s\cdot\frac{\sqrt3}2s$.
c209 :: Ladder and distance problems use the Pythagorean theorem. Shadow and cone-filling problems use similar triangles to write one length in terms of another.
c210 :: This is the tangent line in other words. Not tested by itself, but the $du=g'(x)\,dx$ in $u$-substitution and the $dy$, $dx$ in separation of variables are differentials.
c211 :: The Pythagorean theorem on the vector's two parts. Speed is the length of the velocity vector, so this is how you find speed.
c212 :: L'Hôpital only works on $\frac00$ and $\frac\infty\infty$, so you first turn the limit into one of those. Not on the AP exam by itself, but it explains limits you meet in series, like $\left(1+\frac1n\right)^n\to e$.
c213 :: It is a polynomial that never ends. A Taylor series is a power series whose coefficients are $a_n=\frac{f^{(n)}(c)}{n!}$. It may converge for some $x$ and not others: see radius and interval of convergence.
`;
window.WHY_LINK_MORE = {
  c72:'1:1a:pf-onesided',c73:'1:1b:pf-laws',c74:'1:thm-1',c75:'1:1c:pf-types',c76:'1:1d:pf-vasym',c77:'1:der-1',
  c78:'2:2a:pf-def',c79:'2:2a:pf-def',c80:'2:thm-0',c81:'2:der-0',c82:'2:der-0',c83:'2:der-3',c84:'2:der-3',c85:'2:der-4',
  c86:'3:3b:pf-imp',c87:'3:der-2',c88:'3:der-2',c89:'3:der-2',c90:'3:3d:pf-high',
  c91:'4:4a:pf-ctx',c92:'4:4b:pf-pva',c93:'4:4b:pf-pva',c94:'4:der-1',c95:'4:der-0',
  c96:'5:thm-2',c97:'5:thm-2',c98:'5:thm-2',c99:'5:der-0',c100:'5:thm-0',
  c101:'6:6a:pf-sums',c102:'6:6a:pf-sums',c103:'6:6a:pf-sums',c104:'6:6a:pf-trap',c105:'6:6a:pf-over',
  c106:'6:6b:pf-def',c107:'6:6b:pf-props',c108:'6:6b:pf-props',c109:'6:6b:pf-props',c110:'6:thm-0',
  c111:'6:6c:pf-power',c112:'6:6c:pf-exp',c113:'6:6c:pf-trig',c114:'6:6c:pf-trig',c115:'6:6c:pf-trig',c116:'6:6c:pf-trig',c117:'6:6c:pf-invtrig',
  c118:'6:6d:pf-aform',c119:'6:6d:pf-aform',c120:'6:der-1',c121:'6:6d:pf-subdef',c122:'6:6d:pf-logderiv',c123:'6:6d:pf-logderiv',c124:'6:6d:pf-logderiv',
  c125:'6:6e:pf-ibpdef',c126:'6:6f:pf-pf',c127:'6:6f:pf-pf',c128:'6:6f:pf-div',c129:'6:6f:pf-sq',c130:'6:6g:pf-impdef',c131:'6:6g:pf-pint',
  c132:'7:7a:pf-verify',c133:'7:7a:pf-field',c134:'7:7a:pf-field',c135:'7:der-1',
  c136:'8:8b:pf-motion',c137:'8:8b:pf-rate',c138:'8:8c:pf-area',c139:'8:8c:pf-cross',c140:'8:8d:pf-axis',c141:'8:8d:pf-axis',
  c142:'9:9b:pf-vec',c143:'9:9b:pf-vec',c144:'9:9c:pf-polar',c145:'9:9d:pf-polar2',c146:'9:9c:pf-polslope',
  c147:'10:10a:pf-conv',c148:'10:thm-2',c149:'10:thm-3',c150:'10:thm-3',c151:'10:10e:pf-abs',c152:'10:der-0',c153:'10:10g:pf-roc',c154:'10:10h:pf-build',
  c155:'6:6a:pf-rlim',c156:'6:6b:pf-accum',c157:'6:6b:pf-jump',
  c158:'1:1b:pf-laws',c159:'1:1b:pf-alg',c160:'1:1b:der-0',c161:'1:1c:pf-fix',c162:'1:1d:pf-growth',c163:'2:2a:pf-est',c164:'2:2d:pf-ln',c165:'3:3a:pf-layers',c166:'3:3b:pf-imp',c167:'5:thm-1',c168:'5:5d:pf-opt',c169:'5:5e:pf-read',c170:'6:6b:thm-0',c171:'6:6b:pf-def',c172:'6:6b:pf-props',c173:'6:6d:pf-aform',c174:'6:6d:pf-logderiv',c175:'6:6d:pf-logderiv',c176:'6:6e:der-0',c177:'6:6e:der-0',c178:'6:6e:der-0',c179:'6:6f:pf-pf',c180:'6:6g:pf-pint',c181:'7:der-1',c182:'7:7d:pf-cool',c183:'7:7d:der-2',c184:'7:7d:der-2',c185:'8:thm-0',c186:'8:8b:pf-motion',c187:'8:der-1',c188:'8:der-2',c189:'9:der-0',c190:'9:9c:pf-drdt',c191:'9:9c:pf-polslope',c192:'10:thm-4',c193:'10:der-0',c194:'10:10h:pf-build',c195:'10:10h:pf-build',c196:'10:10h:pf-build',c197:'2:der-0',c198:'2:2d:pf-ln',c199:'2:2d:pf-ln',c200:'2:2f:pf-base',c201:'1:1b:der-0',c202:'2:2f:pf-trig',c203:'2:2f:pf-trig',c204:'9:9c:pf-polar',c205:'6:6d',c206:'3:der-2',c207:'4:4c:pf-plan',c208:'4:4c:pf-plan',c209:'4:4c:pf-plan',c210:'4:der-0',c211:'9:9b:pf-vec',c212:'4:4e:pf-again',c213:'10:10g:pf-roc'
};
window.FORM_CATS = String.raw`
1-lim || What a limit means || 2.1, 2.2 || c72
1-rules || Limit rules || 2.3 || c73 c74 c158 c159
1-trig || Special trig limits || 2.3, 3.5 || c1 c2 c160
1-cont || Continuity || 2.6 || c0 c75 c161
1-asym || Asymptotes and limits at infinity || 2.4, 2.5 || c76 c77 c4 c162
1-ivt || Intermediate Value Theorem || 2.6 || c3
1-rev || Review: unit-circle values || precalculus || c201
2-def || Definition of the derivative || 3.1 || c78 c5 c79 c163
2-diff || Differentiability and continuity || 3.2 || c80
2-basic || Basic rules: power, constant, sum || 3.3 || c81 c82
2-sce || Derivatives of sin, cos, eˣ and ln x || 3.3, 3.5, 3.9 || c83 c84 c85 c13 c164
2-pq || Product and quotient rules || 3.4 || c6 c7
2-trig || Derivatives of tan, sec, csc and cot || 3.5 || c8 c9 c10 c11
2-exp || Exponentials and logs with any base || 3.9 || c12 c14
2-rev || Review: exponents, logs and trig identities || precalculus || c197 c198 c199 c200 c202 c203
3-chain || Chain rule || 3.7 || c15 c165
3-imp || Implicit differentiation || 3.8 || c86 c166
3-inv || Inverse functions || 3.10 || c16
3-invtrig || Inverse trig derivatives || 3.10 || c17 c18 c19 c87 c88 c89 c206
3-high || Higher-order derivatives || 3.3 || c90
4-ctx || Rates in context || 3.6 || c91
4-motion || Straight-line motion || 3.6 || c23 c92 c93 c22
4-rr || Related rates || 3.11 || c94
4-rev || Review: geometry for related rates || precalculus || c207 c208 c209
4-lin || Linearization || 4.5 || c20 c95 c210
4-lh || L'Hôpital's Rule || 4.7 || c21 c212
5-thm || Mean Value and Extreme Value Theorems || 4.6, 4.1 || c24 c25 c167
5-inc || Increasing, decreasing and the first derivative test || 4.2 || c96 c97 c26 c98
5-conc || Concavity and the second derivative test || 4.2, 4.3 || c99 c27 c28
5-abs || Absolute extrema and optimization || 4.1, 4.4 || c100 c168
5-graphs || Connecting the graphs of f, f′ and f″ || 4.3 || c169
6-sum || Riemann and trapezoidal sums || 5.2, 5.7 || c101 c102 c103 c38 c104 c105 c155
6-def || Definite integrals and their properties || 5.3, 5.5 || c106 c107 c108 c109 c157 c171 c172
6-ftc || Fundamental Theorem of Calculus || 5.4 || c110 c30 c29 c156 c170
6-basic || Basic antiderivatives: powers, exponentials, logs || 5.1 || c111 c31 c112 c36
6-trig || Trig integrals || 5.1 || c113 c114 c32 c115 c33 c116
6-invtrig || Integrals that give inverse trig functions || 5.1, 5.6 || c35 c34 c117 c118 c119 c173
6-sub || Substitution || 5.6, 7.1 || c120 c121 c122 c123 c124 c174 c175 c205
6-ibp || Integration by parts || 7.2 || c37 c125 c176 c177 c178
6-pf || Partial fractions, long division, completing the square || 7.3, 7.1 || c126 c127 c128 c129 c179
6-imp || Improper integrals || 7.4 || c39 c130 c131 c180
7-sf || Slope fields and verifying solutions || 8.1, 8.2 || c132 c133 c134
7-euler || Euler's method || 8.2 || c43
7-sep || Separation of variables || 8.3 || c40
7-models || Exponential and logistic models || 8.3, 8.4 || c135 c41 c42 c181 c182 c183 c184
8-avg || Average value || 5.5 || c44 c185
8-motion || Motion and accumulation || 6.1 || c136 c50 c137 c186
8-area || Area between curves || 6.2 || c45 c138 c139
8-vol || Volumes: disks, washers, cross-sections || 6.3 || c48 c46 c141 c47 c140 c187
8-arc || Arc length || 6.5 || c49 c188
9-par || Parametric derivatives || 11.1, 11.2 || c51 c52 c189
9-vec || Parametric arc length and vector motion || 11.2, 11.6, 11.7 || c142 c53 c54 c143 c211
9-polar || Polar coordinates and slopes || 11.3, 11.4 || c55 c144 c57 c146 c190 c191 c204
9-parea || Polar area || 11.4 || c56 c145
10-geo || Geometric series and the nth term test || 9.3, 9.4 || c147 c58 c59
10-int || Integral test and p-series || 9.4 || c148 c60
10-comp || Comparison tests || 9.5 || c149 c150
10-alt || Alternating series || 9.6 || c61 c62 c192
10-ratio || Ratio test; absolute vs conditional convergence || 9.5, 9.6 || c63 c64 c151
10-taylor || Taylor polynomials and error || 10.1 || c152 c65 c66 c193
10-roc || Radius and interval of convergence || 10.2 || c213 c153
10-mac || Known Maclaurin series || 10.3, 10.4 || c67 c68 c69 c70 c71 c154 c194 c195 c196
`;
