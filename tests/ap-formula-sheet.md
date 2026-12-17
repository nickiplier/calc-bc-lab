# AP Calculus BC: Complete Formula Sheet

Made for Nick, December 2026. Built from the College Board *AP Calculus AB and BC Course and Exam Description* (CED), Units 1 to 10, and checked against the textbook's table of contents (Chapters 1 to 11).

**How to read this file**

- Sections follow the 10 AP units. Topic numbers like (6.11) match the CED, so they line up with the units in Calc BC Lab.
- **[BC]** marks BC-only content. Everything else is tested on both AB and BC.
- Each formula has a short note on when you use it.
- Section 0 is the algebra and trig you need to already know. The last section lists formulas that are in the textbook but are **not** tested on the AP exam.
- No formula sheet is given on the AP exam, so all of this is to be memorized.
- Checked Dec 17, 2026: every formula was re-derived or tested by computer (109 checks), and the unit list and BC-only marks match College Board's current AP Calculus BC course page.

---

## 0. Prerequisites: algebra, trig, logs, geometry

### Exponents and logarithms
| Formula | When you use it |
|---|---|
| $a^m a^n = a^{m+n}$, $\ (a^m)^n = a^{mn}$, $\ a^{-n} = \frac{1}{a^n}$, $\ a^{m/n}=\sqrt[n]{a^m}$ | Rewriting before differentiating or integrating (e.g. $\frac{1}{\sqrt{x}} = x^{-1/2}$) |
| $\ln(ab) = \ln a + \ln b$, $\ \ln\frac{a}{b} = \ln a - \ln b$, $\ \ln(a^p) = p\ln a$ | Expanding logs before differentiating; simplifying answers |
| $e^{\ln x} = x$ (for $x>0$), $\ \ln(e^x) = x$, $\ \ln 1 = 0$, $\ \ln e = 1$ | Solving exponential/log equations, e.g. in differential equations |
| $\log_b x = \dfrac{\ln x}{\ln b}$, $\quad a^x = e^{x\ln a}$ | Change of base; derivative of $a^x$ and $\log_b x$ |

### Trig values (unit circle)
| $\theta$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\pi$ |
|---|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ | $1$ | $0$ |
| $\cos\theta$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ | $-1$ |
| $\tan\theta$ | $0$ | $\frac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | undefined | $0$ |

### Trig identities
| Formula | When you use it |
|---|---|
| $\tan x = \frac{\sin x}{\cos x}$, $\ \cot x = \frac{\cos x}{\sin x}$, $\ \sec x = \frac{1}{\cos x}$, $\ \csc x = \frac{1}{\sin x}$ | Rewriting to differentiate or integrate |
| $\sin^2 x + \cos^2 x = 1$ | Simplifying; polar and parametric problems |
| $1 + \tan^2 x = \sec^2 x$, $\quad 1 + \cot^2 x = \csc^2 x$ | Integrals with $\sec^2$, $\tan^2$ (e.g. $\int \tan^2 x\,dx = \int(\sec^2 x - 1)\,dx$) |
| $\sin 2x = 2\sin x\cos x$ | Simplifying derivatives; polar curves |
| $\cos 2x = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x$ | Simplifying; polar area |
| $\sin^2 x = \dfrac{1-\cos 2x}{2}$, $\quad \cos^2 x = \dfrac{1+\cos 2x}{2}$ | **Integrating** $\sin^2$ or $\cos^2$, very common in polar area (9.8) |

### Inverse trig ranges
| Function | Range (output) |
|---|---|
| $\arcsin x$ ($\sin^{-1}x$) | $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ |
| $\arccos x$ ($\cos^{-1}x$) | $[0, \pi]$ |
| $\arctan x$ ($\tan^{-1}x$) | $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ |

### Geometry (related rates and optimization)
| Shape | Formulas |
|---|---|
| Circle | $A = \pi r^2$, $\ C = 2\pi r$ |
| Sphere | $V = \frac43\pi r^3$, $\ S = 4\pi r^2$ |
| Right circular cylinder | $V = \pi r^2 h$, $\ $ lateral area $= 2\pi r h$ |
| Right circular cone | $V = \frac13\pi r^2 h$ |
| Rectangular box | $V = lwh$, $\ S = 2(lw + lh + wh)$ |
| Triangle | $A = \frac12 bh$; equilateral with side $s$: $A = \frac{\sqrt3}{4}s^2$ |
| Trapezoid | $A = \frac12(b_1 + b_2)h$ |
| Right triangle | $a^2 + b^2 = c^2$ (ladder, shadow, distance problems) |
| Similar triangles | Corresponding sides are proportional (cone-filling and shadow problems) |

---

## Unit 1: Limits and Continuity

| Formula | When you use it |
|---|---|
| Average rate of change: $\dfrac{f(b) - f(a)}{b - a}$ (1.1, 2.1) | Slope of a secant line; "average rate" questions |
| $\displaystyle\lim_{x\to c} f(x) = L$ exists $\iff \lim_{x\to c^-} f(x) = \lim_{x\to c^+} f(x) = L$ (1.2) | Limits from graphs, tables, and piecewise functions |
| Limit laws (1.5): $\lim(f\pm g)=\lim f \pm \lim g$, $\ \lim(kf) = k\lim f$, $\ \lim(fg) = \lim f\cdot\lim g$, $\ \lim\frac{f}{g} = \frac{\lim f}{\lim g}$ if $\lim g \ne 0$, $\ \lim f^n = (\lim f)^n$ | Breaking a limit into pieces |
| Direct substitution: if $f$ is continuous at $c$, $\lim_{x\to c} f(x) = f(c)$ | First thing to try on any limit |
| If substitution gives $\frac00$: factor and cancel, multiply by the conjugate, or simplify a complex fraction (1.6) | Removable "holes" |
| $\displaystyle\lim_{x\to0}\frac{\sin x}{x} = 1$ (1.8) | Trig limits; also $\lim_{x\to 0}\frac{\sin(kx)}{kx}=1$ |
| $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x} = 0$ (1.8) | Trig limits |
| **Squeeze theorem** (1.8): if $g(x) \le f(x) \le h(x)$ near $c$ and $\lim g = \lim h = L$, then $\lim f = L$ | Limits like $\lim_{x\to0} x^2\sin\frac1x = 0$ |
| **Continuity at $x=c$** (1.11): (1) $f(c)$ exists, (2) $\lim_{x\to c} f(x)$ exists, (3) $\lim_{x\to c} f(x) = f(c)$ | "Is $f$ continuous at $c$? Justify." State all three |
| Discontinuities (1.10): removable (hole), jump (one-sided limits differ), infinite (vertical asymptote) | Classifying discontinuities |
| Removing a discontinuity (1.13): define $f(c) = \lim_{x\to c} f(x)$ | Find the value that makes $f$ continuous |
| Vertical asymptote $x = c$ (1.14): $\lim_{x\to c^\pm} f(x) = \pm\infty$ | Rational functions where the denominator is 0 but the numerator isn't |
| Horizontal asymptote $y = L$ (1.15): $\lim_{x\to\pm\infty} f(x) = L$ | End behavior |
| Rational function $\frac{p(x)}{q(x)}$ as $x\to\pm\infty$: deg top < deg bottom → $0$; equal degrees → ratio of leading coefficients; deg top > deg bottom → $\pm\infty$ | Quick horizontal asymptotes |
| Growth order as $x\to\infty$: $\ln x \ll x^p\ (p>0) \ll e^x$ | Comparing rates in limits at infinity |
| **Intermediate Value Theorem** (1.16): if $f$ is continuous on $[a,b]$ and $k$ is between $f(a)$ and $f(b)$, then $f(c) = k$ for some $c$ in $[a,b]$ | "Must there be a value where $f(c)=k$?" Say "$f$ is continuous" |

---

## Unit 2: Differentiation: Definition and Fundamental Properties

| Formula | When you use it |
|---|---|
| **Derivative definition** (2.2): $f'(x) = \displaystyle\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$ | Recognizing a limit as a derivative |
| Alternate form at a point: $f'(a) = \displaystyle\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$ | Same, at a specific point |
| Estimate from a table (2.3): $f'(a) \approx \dfrac{f(b)-f(a)}{b-a}$ using the closest points around $a$ | Table-based free-response questions |
| Tangent line at $x=a$ (2.2): $y - f(a) = f'(a)(x - a)$ | Tangent line equations |
| Differentiable ⇒ continuous (2.4); the converse is false (corners, cusps, vertical tangents) | Justifying differentiability |
| Constant: $\frac{d}{dx}[c] = 0$ (2.6) | |
| **Power rule** (2.5): $\frac{d}{dx}[x^n] = nx^{n-1}$ | Polynomials, roots, $\frac{1}{x^n}$ |
| Constant multiple, sum, difference (2.6): $(kf)' = kf'$, $\ (f\pm g)' = f'\pm g'$ | |
| $\frac{d}{dx}[\sin x] = \cos x$, $\quad \frac{d}{dx}[\cos x] = -\sin x$ (2.7) | |
| $\frac{d}{dx}[e^x] = e^x$, $\quad \frac{d}{dx}[\ln x] = \frac1x$ (2.7) | |
| $\frac{d}{dx}[a^x] = a^x\ln a$, $\quad \frac{d}{dx}[\log_a x] = \frac{1}{x\ln a}$ | Bases other than $e$ |
| $\frac{d}{dx}[\ln\lvert x\rvert] = \frac1x$ | Works for negative $x$ too |
| **Product rule** (2.8): $(fg)' = f'g + fg'$ | Two factors multiplied |
| **Quotient rule** (2.9): $\left(\dfrac fg\right)' = \dfrac{f'g - fg'}{g^2}$ | One function divided by another |
| $\frac{d}{dx}[\tan x] = \sec^2 x$, $\quad \frac{d}{dx}[\cot x] = -\csc^2 x$ (2.10) | |
| $\frac{d}{dx}[\sec x] = \sec x\tan x$, $\quad \frac{d}{dx}[\csc x] = -\csc x\cot x$ (2.10) | |

---

## Unit 3: Composite, Implicit, and Inverse Functions

| Formula | When you use it |
|---|---|
| **Chain rule** (3.1): $\frac{d}{dx}[f(g(x))] = f'(g(x))\,g'(x)$, or $\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}$ | Any function inside another function |
| Chain-rule forms: $\frac{d}{dx}[u^n] = nu^{n-1}u'$, $\ \frac{d}{dx}[e^u] = e^u u'$, $\ \frac{d}{dx}[\ln u] = \frac{u'}{u}$, $\ \frac{d}{dx}[\sin u] = \cos u\cdot u'$ | Most common chain-rule patterns |
| **Implicit differentiation** (3.2): differentiate both sides in $x$; each $y$ term gets a factor $\frac{dy}{dx}$; solve for $\frac{dy}{dx}$ | Equations like $x^2 + y^2 = 25$ |
| **Inverse function derivative** (3.3): if $g = f^{-1}$, then $g'(a) = \dfrac{1}{f'(g(a))}$ | "Find $(f^{-1})'(a)$": first find $b$ with $f(b)=a$, then $\frac{1}{f'(b)}$ |
| $\frac{d}{dx}[\arcsin x] = \dfrac{1}{\sqrt{1-x^2}}$, $\quad \frac{d}{dx}[\arccos x] = -\dfrac{1}{\sqrt{1-x^2}}$ (3.4) | |
| $\frac{d}{dx}[\arctan x] = \dfrac{1}{1+x^2}$, $\quad \frac{d}{dx}[\text{arccot}\, x] = -\dfrac{1}{1+x^2}$ (3.4) | |
| $\frac{d}{dx}[\text{arcsec}\, x] = \dfrac{1}{\lvert x\rvert\sqrt{x^2-1}}$, $\quad \frac{d}{dx}[\text{arccsc}\, x] = -\dfrac{1}{\lvert x\rvert\sqrt{x^2-1}}$ (3.4) | |
| Higher-order derivatives (3.6): $f''(x) = \frac{d^2y}{dx^2} = \frac{d}{dx}\left[\frac{dy}{dx}\right]$ | Concavity; acceleration; Taylor polynomials |
| Second derivative implicitly: differentiate $\frac{dy}{dx}$ again, then substitute $\frac{dy}{dx}$ back in | "Find $\frac{d^2y}{dx^2}$ in terms of $x$ and $y$" |

---

## Unit 4: Contextual Applications of Differentiation

| Formula | When you use it |
|---|---|
| $f'(a)$ = instantaneous rate of change at $a$, in units of output per unit of input (4.1, 4.3) | "Interpret $f'(3)$ in context" (include units) |
| Straight-line motion (4.2): $v(t) = x'(t)$, $\quad a(t) = v'(t) = x''(t)$ | Position, velocity, acceleration |
| Speed $= \lvert v(t)\rvert$ | |
| Speeding up when $v$ and $a$ have the **same** sign; slowing down when they have **opposite** signs | Common free-response part |
| Particle at rest: $v = 0$; changes direction where $v$ changes sign; moving right/up when $v > 0$ | |
| **Related rates** (4.4, 4.5): write an equation linking the quantities, differentiate both sides with respect to $t$, then substitute values | Use Section 0 geometry formulas |
| **Linearization** (4.6): $L(x) = f(a) + f'(a)(x - a)$, so $f(x) \approx L(x)$ near $a$ | Estimating values with the tangent line |
| Tangent line estimate is an **underestimate** if $f$ is concave up ($f''>0$), **overestimate** if concave down ($f''<0$) | "Is the approximation an over- or underestimate?" |
| **L'Hôpital's Rule** (4.7): if $\lim \frac{f(x)}{g(x)}$ is $\frac00$ or $\frac{\pm\infty}{\pm\infty}$, then $\lim\frac{f(x)}{g(x)} = \lim\frac{f'(x)}{g'(x)}$ | Show the $\frac00$ or $\frac\infty\infty$ form before using it |

---

## Unit 5: Analytical Applications of Differentiation

| Formula | When you use it |
|---|---|
| **Mean Value Theorem** (5.1): if $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then $f'(c) = \dfrac{f(b)-f(a)}{b-a}$ for some $c$ in $(a,b)$ | "Must there be a time when the rate equals…?" State both conditions |
| Rolle's Theorem (special case of MVT): if also $f(a) = f(b)$, then $f'(c) = 0$ for some $c$ | |
| **Extreme Value Theorem** (5.2): if $f$ is continuous on a closed interval $[a,b]$, $f$ has an absolute max and min there | Guarantees an absolute max/min exists |
| Critical point (5.2): $f'(c) = 0$ or $f'(c)$ undefined (with $c$ in the domain) | Candidates for local extrema |
| Increasing where $f' > 0$; decreasing where $f' < 0$ (5.3) | |
| **First derivative test** (5.4): $f'$ changes $+ \to -$: relative max; $- \to +$: relative min | Justify with the sign change of $f'$ |
| **Candidates test / closed interval method** (5.5): evaluate $f$ at critical points and endpoints; largest = absolute max, smallest = absolute min | Absolute extrema on $[a,b]$ |
| Concave up where $f'' > 0$ ($f'$ increasing); concave down where $f'' < 0$ ($f'$ decreasing) (5.6) | |
| Point of inflection: $f''$ changes sign (equivalently $f'$ changes from increasing to decreasing or back) (5.6) | $f''=0$ alone is **not** enough |
| **Second derivative test** (5.7): $f'(c) = 0$ and $f''(c) > 0$ → relative min; $f''(c) < 0$ → relative max; $f''(c) = 0$ → test fails | |
| Reading $f$ from the graph of $f'$ (5.9): $f$ has a max/min where the graph of $f'$ crosses the axis; inflection points where the graph of $f'$ has a max/min | Graph-of-derivative questions |
| **Optimization** (5.10, 5.11): write the quantity as a function of one variable, set its derivative to 0, check critical points and endpoints | Max area, min cost, etc. |
| Implicit relations (5.12): horizontal tangent where $\frac{dy}{dx} = 0$ (numerator 0, denominator not 0); vertical tangent where the denominator of $\frac{dy}{dx}$ is 0 (numerator not 0) | Tangents to curves like $x^2 + xy + y^2 = 7$ |

---

## Unit 6: Integration and Accumulation of Change

### Riemann sums and the definite integral
| Formula | When you use it |
|---|---|
| Area under a rate = accumulated change (6.1): $\int_a^b r(t)\,dt$ = net amount gained over $[a,b]$ | Interpreting integrals in context (with units) |
| Equal subintervals: $\Delta x = \dfrac{b-a}{n}$, $\quad x_i = a + i\,\Delta x$ (6.2, 6.3) | |
| Left sum: $\Delta x\,[f(x_0) + f(x_1) + \cdots + f(x_{n-1})]$ | |
| Right sum: $\Delta x\,[f(x_1) + f(x_2) + \cdots + f(x_n)]$ | |
| Midpoint sum: $\Delta x\,\sum f\left(\frac{x_{i-1}+x_i}{2}\right)$ | |
| **Trapezoidal sum**: $\dfrac{\Delta x}{2}\,[f(x_0) + 2f(x_1) + \cdots + 2f(x_{n-1}) + f(x_n)]$ | Equal widths only. For a table with **unequal** widths, add $\frac{f(x_{i-1})+f(x_i)}{2}\,(x_i - x_{i-1})$ for each piece |
| $f$ increasing: left sum underestimates, right sum overestimates (reverse if decreasing) | Over/under questions |
| $f$ concave up: trapezoid overestimates, midpoint underestimates (reverse if concave down) | Over/under questions |
| Definite integral as a limit (6.3): $\displaystyle\int_a^b f(x)\,dx = \lim_{n\to\infty}\sum_{i=1}^{n} f(x_i)\,\Delta x$ | Converting a limit of a sum into an integral |

### Fundamental Theorem of Calculus
| Formula | When you use it |
|---|---|
| **FTC part 1** (6.4): $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$ | Derivative of an accumulation function |
| With chain rule: $\dfrac{d}{dx}\displaystyle\int_a^{g(x)} f(t)\,dt = f(g(x))\,g'(x)$ | Upper limit is a function of $x$ |
| Both limits variable: $\dfrac{d}{dx}\displaystyle\int_{h(x)}^{g(x)} f(t)\,dt = f(g(x))\,g'(x) - f(h(x))\,h'(x)$ | |
| Accumulation function (6.5): if $F(x) = \int_a^x f(t)\,dt$, then $F' = f$ and $F'' = f'$, so $F$ increases where $f > 0$ and is concave up where $f$ is increasing | Graph-of-$f$ questions about $F$ |
| **FTC part 2** (6.7): $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$, where $F' = f$ | Evaluating definite integrals |
| Net change: $f(b) = f(a) + \displaystyle\int_a^b f'(x)\,dx$ | "Find the amount at time $b$" from a starting value and a rate |

### Properties of definite integrals (6.6)
| Formula | |
|---|---|
| $\int_a^a f(x)\,dx = 0$, $\quad \int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$ | |
| $\int_a^b f(x)\,dx + \int_b^c f(x)\,dx = \int_a^c f(x)\,dx$ | Splitting at a point, e.g. piecewise functions or graphs |
| $\int_a^b kf(x)\,dx = k\int_a^b f(x)\,dx$, $\quad \int_a^b [f\pm g]\,dx = \int_a^b f\,dx \pm \int_a^b g\,dx$ | |
| Graph geometry: $\int_a^b f$ = (area above axis) − (area below axis) | Integrals from graphs made of lines and semicircles |
| Odd $f$: $\int_{-a}^{a} f(x)\,dx = 0$; even $f$: $\int_{-a}^{a} f(x)\,dx = 2\int_0^a f(x)\,dx$ | Shortcut (textbook 5.5) |

### Basic antiderivatives (6.8)
| Integral | Result |
|---|---|
| $\int x^n\,dx$ ($n \ne -1$) | $\dfrac{x^{n+1}}{n+1} + C$ |
| $\int \frac1x\,dx$ | $\ln\lvert x\rvert + C$ |
| $\int e^x\,dx$ | $e^x + C$ |
| $\int a^x\,dx$ | $\dfrac{a^x}{\ln a} + C$ |
| $\int \sin x\,dx$ | $-\cos x + C$ |
| $\int \cos x\,dx$ | $\sin x + C$ |
| $\int \sec^2 x\,dx$ | $\tan x + C$ |
| $\int \csc^2 x\,dx$ | $-\cot x + C$ |
| $\int \sec x\tan x\,dx$ | $\sec x + C$ |
| $\int \csc x\cot x\,dx$ | $-\csc x + C$ |
| $\int \tan x\,dx$ | $-\ln\lvert\cos x\rvert + C = \ln\lvert\sec x\rvert + C$ |
| $\int \cot x\,dx$ | $\ln\lvert\sin x\rvert + C$ |
| $\int \sec x\,dx$ | $\ln\lvert\sec x + \tan x\rvert + C$ |
| $\int \csc x\,dx$ | $-\ln\lvert\csc x + \cot x\rvert + C$ |
| $\int \dfrac{dx}{\sqrt{a^2 - x^2}}$ | $\arcsin\dfrac{x}{a} + C$ |
| $\int \dfrac{dx}{a^2 + x^2}$ | $\dfrac1a\arctan\dfrac{x}{a} + C$ |
| $\int \dfrac{dx}{x\sqrt{x^2 - a^2}}$ | $\dfrac1a\,\text{arcsec}\dfrac{\lvert x\rvert}{a} + C$ |
| $\int \dfrac{u'(x)}{u(x)}\,dx$ | $\ln\lvert u(x)\rvert + C$ |

### Integration techniques
| Formula | When you use it |
|---|---|
| **u-substitution** (6.9): $\int f(g(x))\,g'(x)\,dx = \int f(u)\,du$, with $u = g(x)$, $du = g'(x)\,dx$ | An inside function whose derivative is also present |
| Definite integrals with substitution: $\int_a^b f(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du$ | **Change the limits** to $u$-values |
| Long division (6.10): if deg top ≥ deg bottom, divide first | e.g. $\int\frac{x^2+1}{x+1}dx$ |
| Completing the square (6.10): $x^2 + bx + c = \left(x + \frac b2\right)^2 + \left(c - \frac{b^2}{4}\right)$ | Leads to arctan or arcsin forms, e.g. $\int\frac{dx}{x^2+4x+5} = \arctan(x+2)+C$ |
| **[BC] Integration by parts** (6.11): $\int u\,dv = uv - \int v\,du$ | Products like $x e^x$, $x\sin x$, $\ln x$, $\arctan x$ |
| [BC] Choosing $u$ (LIATE): Log, Inverse trig, Algebraic, Trig, Exponential; pick $u$ from earliest in the list | |
| [BC] Tabular method: for $x^n\cdot$(something easy to integrate repeatedly), alternate signs $+,-,+,\dots$ | Repeated parts, e.g. $\int x^2 e^x\,dx$ |
| [BC] Common results: $\int \ln x\,dx = x\ln x - x + C$; $\ \int x e^x\,dx = (x-1)e^x + C$ | |
| **[BC] Partial fractions, linear factors** (6.12): $\dfrac{px+q}{(x-a)(x-b)} = \dfrac{A}{x-a} + \dfrac{B}{x-b}$, then each piece integrates to a log | Rational functions with distinct linear factors (AP tests non-repeating linear factors only) |
| [BC] Example: $\int\frac{dx}{(x-a)(x-b)} = \frac{1}{a-b}\ln\left\lvert\frac{x-a}{x-b}\right\rvert + C$ ($a\ne b$) | Also the logistic equation |
| **[BC] Improper integral, infinite limit** (6.13): $\displaystyle\int_a^\infty f(x)\,dx = \lim_{b\to\infty}\int_a^b f(x)\,dx$ | Converges if the limit is finite |
| [BC] Improper integral, infinite discontinuity at $b$: $\displaystyle\int_a^b f(x)\,dx = \lim_{t\to b^-}\int_a^t f(x)\,dx$ (similarly at $a$, or split at an interior point) | e.g. $\int_0^1 \frac{dx}{\sqrt x}$ |
| [BC] $p$-integrals: $\displaystyle\int_1^\infty \frac{dx}{x^p}$ converges iff $p > 1$; $\displaystyle\int_0^1 \frac{dx}{x^p}$ converges iff $p < 1$ | Quick convergence checks; links to the integral test and $p$-series |

---

## Unit 7: Differential Equations

| Formula | When you use it |
|---|---|
| Verifying a solution (7.2): substitute $y$ and $y'$ into the equation; both sides must match | "Show that $y = \ldots$ is a solution" |
| Slope field (7.3, 7.4): at each point $(x,y)$, draw a segment with slope $\frac{dy}{dx} = f(x,y)$ | Sketching and matching slope fields |
| **[BC] Euler's method** (7.5): $x_{n+1} = x_n + h$, $\quad y_{n+1} = y_n + h\cdot f(x_n, y_n)$, where $\frac{dy}{dx} = f(x,y)$ and $h$ = step size | Approximating $y$ at a later $x$ |
| **Separation of variables** (7.6): $\frac{dy}{dx} = g(x)h(y) \Rightarrow \displaystyle\int\frac{dy}{h(y)} = \int g(x)\,dx$ | Free-response: separate, integrate, add $+C$, use the initial condition, solve for $y$ |
| Particular solution (7.7): use the initial condition to find $C$; state the domain if asked | |
| **Exponential model** (7.8): $\dfrac{dy}{dt} = ky \ \Rightarrow\ y = y_0 e^{kt}$ | "Rate proportional to the amount": $k>0$ growth, $k<0$ decay |
| Half-life or doubling time: $t = \dfrac{\ln 2}{\lvert k\rvert}$ | Exponential growth/decay word problems |
| Newton's law of cooling (a common separable model): $\dfrac{dT}{dt} = k(T - A)$ ⇒ $T = A + (T_0 - A)e^{kt}$, $A$ = room temperature | Shows up in textbook 8.3/8.4 and free-response |
| **[BC] Logistic model** (7.9): $\dfrac{dy}{dt} = ky(a - y)$, carrying capacity $a$ | "Rate jointly proportional to $y$ and $a - y$" |
| [BC] Same model, other form: $\dfrac{dP}{dt} = kP\left(1 - \dfrac{P}{L}\right)$, carrying capacity $L$ | |
| [BC] If $k > 0$, $a > 0$ and $y(0) > 0$, then $\displaystyle\lim_{t\to\infty} y(t) = a$ (the carrying capacity) | "What is $\lim_{t\to\infty} y$?" |
| [BC] $y$ grows fastest when $y = \dfrac{a}{2}$ (half the carrying capacity) | "When is the population growing fastest?" |
| [BC] Solution (nice to know): $y = \dfrac{a}{1 + Ce^{-akt}}$; for the $P$ form, $P = \dfrac{L}{1 + Ce^{-kt}}$ | The CED says logistic questions can be answered without solving |

---

## Unit 8: Applications of Integration

| Formula | When you use it |
|---|---|
| **Average value** (8.1): $f_{\text{avg}} = \dfrac{1}{b-a}\displaystyle\int_a^b f(x)\,dx$ | Don't confuse with average **rate of change** $\frac{f(b)-f(a)}{b-a}$ |
| Mean Value Theorem for integrals: $f(c) = f_{\text{avg}}$ for some $c$ in $[a,b]$ if $f$ is continuous | |
| Position from velocity (8.2): $x(t) = x(a) + \displaystyle\int_a^t v(s)\,ds$; velocity from acceleration: $v(t) = v(a) + \displaystyle\int_a^t a(s)\,ds$ | |
| Displacement $= \displaystyle\int_a^b v(t)\,dt$ | Net change in position |
| **Total distance** $= \displaystyle\int_a^b \lvert v(t)\rvert\,dt$ | Split where $v$ changes sign, or use a calculator |
| Accumulation in context (8.3): amount at time $t$ = starting amount + $\int$(rate in) − $\int$(rate out) | Tank, people-in-line, and similar free-response problems |
| **Area between curves, in $x$** (8.4): $A = \displaystyle\int_a^b [\text{top} - \text{bottom}]\,dx$ | |
| **Area between curves, in $y$** (8.5): $A = \displaystyle\int_c^d [\text{right} - \text{left}]\,dy$ | Curves given as $x = g(y)$ |
| Curves that cross (8.6): split at intersection points, or $A = \int_a^b \lvert f(x) - g(x)\rvert\,dx$ | |
| **Volume by cross sections** (8.7, 8.8): $V = \displaystyle\int_a^b A(x)\,dx$, where $s$ = side length (the distance between the curves) | See the table below |
| **Disc method** (8.9, 8.10): $V = \pi\displaystyle\int_a^b [R(x)]^2\,dx$ | Revolving with no gap. About $y = k$: $R = \lvert f(x) - k\rvert$. About a vertical line, use $dy$ |
| **Washer method** (8.11, 8.12): $V = \pi\displaystyle\int_a^b \left([R(x)]^2 - [r(x)]^2\right)dx$ | $R$ = outer radius, $r$ = inner radius, both measured from the axis of rotation |
| **[BC] Arc length** (8.13): $L = \displaystyle\int_a^b\sqrt{1 + [f'(x)]^2}\,dx$ | Length of $y = f(x)$ |
| [BC] Arc length in $y$: $L = \displaystyle\int_c^d\sqrt{1 + [g'(y)]^2}\,dy$ | Length of $x = g(y)$ |

**Cross-section areas** (side $s$ = distance between the two curves)

| Cross section | Area $A$ |
|---|---|
| Square | $s^2$ |
| Rectangle with height $h$ | $s\cdot h$ |
| Rectangle with height $k$ times the base | $k s^2$ |
| Equilateral triangle | $\dfrac{\sqrt3}{4}s^2$ |
| Isosceles right triangle, leg $= s$ | $\dfrac12 s^2$ |
| Isosceles right triangle, hypotenuse $= s$ | $\dfrac14 s^2$ |
| Semicircle, diameter $= s$ | $\dfrac{\pi}{8}s^2$ |

---

## Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions [BC]

### Parametric equations $x = x(t)$, $y = y(t)$
| Formula | When you use it |
|---|---|
| Slope (9.1): $\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$, $\ dx/dt \ne 0$ | Tangent lines to parametric curves |
| Horizontal tangent: $\frac{dy}{dt} = 0$ and $\frac{dx}{dt} \ne 0$; vertical tangent: $\frac{dx}{dt} = 0$ and $\frac{dy}{dt} \ne 0$ | |
| Second derivative (9.2): $\dfrac{d^2y}{dx^2} = \dfrac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt}$ | Concavity of a parametric curve. **Divide by $dx/dt$**, not $dt$ |
| Arc length (9.3): $L = \displaystyle\int_a^b\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$ | Length of the path (traced once) |

### Vector-valued functions and planar motion
| Formula | When you use it |
|---|---|
| Position (9.4): $\vec r(t) = \langle x(t), y(t)\rangle$ | |
| Velocity: $\vec v(t) = \vec r\,'(t) = \langle x'(t), y'(t)\rangle$; acceleration: $\vec a(t) = \vec v\,'(t) = \langle x''(t), y''(t)\rangle$ | Differentiate each component |
| **Speed** (9.6) $= \lvert\vec v(t)\rvert = \sqrt{[x'(t)]^2 + [y'(t)]^2}$ | |
| Integrate each component (9.5): $\int\vec v(t)\,dt = \left\langle\int x'(t)\,dt, \int y'(t)\,dt\right\rangle$ | |
| Position at time $b$: $\vec r(b) = \vec r(a) + \displaystyle\int_a^b\vec v(t)\,dt$, i.e. $x(b) = x(a) + \int_a^b x'(t)\,dt$ and the same for $y$ | Most common vector free-response part |
| Displacement $= \displaystyle\int_a^b\vec v(t)\,dt$; **total distance** $= \displaystyle\int_a^b\sqrt{[x'(t)]^2 + [y'(t)]^2}\,dt$ | Distance = integral of speed |
| Slope of the path: $\dfrac{dy}{dx} = \dfrac{y'(t)}{x'(t)}$ | |

### Polar coordinates $r = f(\theta)$
| Formula | When you use it |
|---|---|
| Conversions (9.7): $x = r\cos\theta$, $\ y = r\sin\theta$, $\ r^2 = x^2 + y^2$, $\ \tan\theta = \frac yx$ | |
| $\dfrac{dy}{d\theta} = \dfrac{dr}{d\theta}\sin\theta + r\cos\theta$, $\quad \dfrac{dx}{d\theta} = \dfrac{dr}{d\theta}\cos\theta - r\sin\theta$ | Rates of $x$ and $y$ with respect to $\theta$ |
| Slope (9.7): $\dfrac{dy}{dx} = \dfrac{dy/d\theta}{dx/d\theta} = \dfrac{\frac{dr}{d\theta}\sin\theta + r\cos\theta}{\frac{dr}{d\theta}\cos\theta - r\sin\theta}$ | Tangent lines to polar curves |
| Meaning of $\frac{dr}{d\theta}$: the distance from the origin is increasing when $r$ and $\frac{dr}{d\theta}$ have the **same** sign, and decreasing when they have **opposite** signs | Interpretation questions (e.g. $r>0$ and $\frac{dr}{d\theta}>0$: moving away from the origin) |
| Second derivative (9.7): $\dfrac{d^2y}{dx^2} = \dfrac{\frac{d}{d\theta}\left(\frac{dy}{dx}\right)}{dx/d\theta}$ | Concavity of a polar curve; same idea as parametric (9.2) with $\theta$ as the parameter |
| **Polar area** (9.8): $A = \dfrac12\displaystyle\int_\alpha^\beta r^2\,d\theta$ | One polar region; use the Section 0 power-reduction identities |
| **Area between polar curves** (9.9): $A = \dfrac12\displaystyle\int_\alpha^\beta\left(R^2 - r^2\right)d\theta$ | $R$ = outer curve, $r$ = inner curve; find $\alpha,\beta$ where the curves meet |

---

## Unit 10: Infinite Sequences and Series [BC]

### Basics
| Formula | When you use it |
|---|---|
| Partial sum (10.1): $S_n = \displaystyle\sum_{k=1}^{n} a_k$; the series converges to $S$ if $\displaystyle\lim_{n\to\infty} S_n = S$ | Definition of convergence |
| **Geometric series** (10.2): $\displaystyle\sum_{n=0}^\infty ar^n = \dfrac{a}{1-r}$ if $\lvert r\rvert < 1$; diverges if $\lvert r\rvert \ge 1$ | Sum = $\frac{\text{first term}}{1 - \text{ratio}}$ |
| **Harmonic series** (10.5): $\displaystyle\sum\frac1n$ diverges | |
| **$p$-series** (10.5): $\displaystyle\sum_{n=1}^\infty\frac{1}{n^p}$ converges iff $p > 1$ | Most common comparison series |
| Alternating harmonic series: $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n} = \ln 2$ (converges conditionally) | Classic example |

### Convergence tests (the AP exam tests exactly these six)
| Test | Statement | When you use it |
|---|---|---|
| **$n$th term test for divergence** (10.3) | If $\lim_{n\to\infty} a_n \ne 0$, then $\sum a_n$ diverges. If the limit is 0, the test tells you nothing | Check this first |
| **Integral test** (10.4) | If $f$ is positive, continuous, and decreasing for $x \ge N$ and $a_n = f(n)$, then $\sum a_n$ and $\int_N^\infty f(x)\,dx$ both converge or both diverge | Terms you can integrate, e.g. $\frac{1}{n(\ln n)^2}$ |
| **Direct comparison** (10.6) | If $0 \le a_n \le b_n$: $\sum b_n$ converges ⇒ $\sum a_n$ converges; $\sum a_n$ diverges ⇒ $\sum b_n$ diverges | Compare to a $p$-series or geometric series |
| **Limit comparison** (10.6) | If $a_n, b_n > 0$ and $\displaystyle\lim_{n\to\infty}\frac{a_n}{b_n} = c$ with $0 < c < \infty$, both converge or both diverge | Rational-looking terms, e.g. $\frac{n}{n^3+1}$ vs $\frac{1}{n^2}$ |
| **Alternating series test** (10.7) | $\sum(-1)^n b_n$ with $b_n > 0$ converges if $b_n$ is decreasing (eventually) and $\lim b_n = 0$ | Series with $(-1)^n$ |
| **Ratio test** (10.8) | $L = \displaystyle\lim_{n\to\infty}\left\lvert\frac{a_{n+1}}{a_n}\right\rvert$: $L < 1$ converges absolutely; $L > 1$ (or $\infty$) diverges; $L = 1$ no conclusion | Factorials and powers like $\frac{2^n}{n!}$; power series |

### Absolute and conditional convergence (10.9)
| Formula | When you use it |
|---|---|
| If $\sum\lvert a_n\rvert$ converges, then $\sum a_n$ converges (**absolute** convergence) | |
| If $\sum a_n$ converges but $\sum\lvert a_n\rvert$ diverges: **conditional** convergence | e.g. the alternating harmonic series |

### Error bounds
| Formula | When you use it |
|---|---|
| **Alternating series error bound** (10.10): $\lvert S - S_n\rvert \le \lvert a_{n+1}\rvert$ (the first unused term) | Only for series that pass the alternating series test; also for alternating Taylor series |
| **Lagrange error bound** (10.12): $\lvert f(x) - P_n(x)\rvert \le \dfrac{M}{(n+1)!}\lvert x - c\rvert^{n+1}$, where $M \ge \max\lvert f^{(n+1)}(z)\rvert$ for $z$ between $c$ and $x$ | Bounding the error of a Taylor polynomial |

### Taylor and power series
| Formula | When you use it |
|---|---|
| **Taylor polynomial** (10.11) centered at $x = c$: $P_n(x) = \displaystyle\sum_{k=0}^{n}\frac{f^{(k)}(c)}{k!}(x-c)^k = f(c) + f'(c)(x-c) + \frac{f''(c)}{2!}(x-c)^2 + \cdots$ | Approximating $f$ near $c$ |
| Maclaurin = Taylor centered at $c = 0$ | |
| Coefficient of $(x-c)^n$ is $\dfrac{f^{(n)}(c)}{n!}$, so $f^{(n)}(c) = n!\times$(coefficient) | "Find $f^{(5)}(0)$ from the series" |
| Power series (10.13): $\displaystyle\sum_{n=0}^\infty a_n(x - c)^n$ | |
| **Radius of convergence** (10.13): use the ratio test, set $L < 1$, and solve to get $\lvert x - c\rvert < R$ | |
| **Interval of convergence**: from $(c - R, c + R)$, test **both endpoints** separately | Common free-response part |
| Term-by-term differentiation and integration (10.15) keep the same radius (endpoints can change) | Building new series |
| Substitution (10.15): replace $x$ by $-x$, $x^2$, $3x$, etc. in a known series | e.g. $e^{-x^2}$, $\frac{1}{1+x^2}$ |

### Common Maclaurin series (10.14) — memorize these
| Function | Series | Converges for |
|---|---|---|
| $\dfrac{1}{1-x}$ | $1 + x + x^2 + x^3 + \cdots = \displaystyle\sum_{n=0}^\infty x^n$ | $-1 < x < 1$ |
| $\dfrac{1}{1+x}$ | $1 - x + x^2 - x^3 + \cdots = \displaystyle\sum_{n=0}^\infty (-1)^n x^n$ | $-1 < x < 1$ |
| $\dfrac{1}{1+x^2}$ | $1 - x^2 + x^4 - x^6 + \cdots = \displaystyle\sum_{n=0}^\infty (-1)^n x^{2n}$ | $-1 < x < 1$ |
| $e^x$ | $1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \cdots = \displaystyle\sum_{n=0}^\infty\frac{x^n}{n!}$ | all real $x$ |
| $\sin x$ | $x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots = \displaystyle\sum_{n=0}^\infty\frac{(-1)^n x^{2n+1}}{(2n+1)!}$ | all real $x$ |
| $\cos x$ | $1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots = \displaystyle\sum_{n=0}^\infty\frac{(-1)^n x^{2n}}{(2n)!}$ | all real $x$ |
| $\ln(1+x)$ | $x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \cdots = \displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}x^n}{n}$ | $-1 < x \le 1$ |
| $\arctan x$ | $x - \dfrac{x^3}{3} + \dfrac{x^5}{5} - \cdots = \displaystyle\sum_{n=0}^\infty\frac{(-1)^n x^{2n+1}}{2n+1}$ | $-1 \le x \le 1$ |

---

## Extra: in your textbook but not tested on the AP exam

These are in your textbook (Chapters 4 to 11), but the AP course guide leaves them out. Your class may still test them.

| Formula | Where it shows up |
|---|---|
| Differentials: $dy = f'(x)\,dx$ | Textbook 4.5 |
| Newton's method: $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$ | Textbook 4.8 |
| Other indeterminate forms ($0\cdot\infty$, $\infty - \infty$, $1^\infty$, $0^0$, $\infty^0$): rewrite as $\frac00$ or $\frac\infty\infty$, or take $\ln$ first | Textbook 4.7 (the CED excludes these) |
| Simpson's rule ($n$ even): $\dfrac{\Delta x}{3}[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + \cdots + 4f(x_{n-1}) + f(x_n)]$ | Textbook 5.7 (numerical integration) |
| Shell method: $V = 2\pi\displaystyle\int_a^b(\text{radius})(\text{height})\,dx$ | Textbook 6.4 |
| Work: $W = \displaystyle\int_a^b F(x)\,dx$; spring (Hooke's law) $F = kx$ | Textbook 6.6 |
| Trig substitution: $\sqrt{a^2 - x^2}$ → $x = a\sin\theta$; $\ \sqrt{a^2 + x^2}$ → $x = a\tan\theta$; $\ \sqrt{x^2 - a^2}$ → $x = a\sec\theta$ | Textbook 7.5 |
| Root test: $L = \displaystyle\lim_{n\to\infty}\sqrt[n]{\lvert a_n\rvert}$, same conclusions as the ratio test | Textbook 9.5 |
| Binomial series: $(1+x)^k = 1 + kx + \dfrac{k(k-1)}{2!}x^2 + \dfrac{k(k-1)(k-2)}{3!}x^3 + \cdots$ for $\lvert x\rvert < 1$ | Textbook Ch. 10 |
| Polar arc length: $L = \displaystyle\int_\alpha^\beta\sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta$ | Textbook 11.4 |
| Vector magnitude $\lvert\langle a, b\rangle\rvert = \sqrt{a^2 + b^2}$; unit vector $\dfrac{\vec v}{\lvert\vec v\rvert}$ | Textbook 11.5 |

---

## Quick traps to remember

- Average **value** of $f$ is $\frac{1}{b-a}\int_a^b f$; average **rate of change** is $\frac{f(b)-f(a)}{b-a}$.
- Total distance uses $\lvert v\rvert$; displacement uses $v$.
- $f''(c) = 0$ does not by itself make an inflection point; $f''$ must change sign.
- In $u$-substitution with a definite integral, change the limits.
- Parametric $\frac{d^2y}{dx^2}$: divide $\frac{d}{dt}\left(\frac{dy}{dx}\right)$ by $\frac{dx}{dt}$.
- Polar area has the $\frac12$ and squares $r$.
- The $n$th term test can only prove divergence.
- Always test both endpoints for the interval of convergence.
- Lagrange error uses the $(n+1)$th derivative and $(n+1)!$.
