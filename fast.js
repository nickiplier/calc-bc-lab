/* Fast routes for Calc BC Lab: one shared list of shortcuts. Each shortcut is written once here and used everywhere:
   the "Best first step" drills in Find my gaps, "How did you solve it?" after Check, the Fast route box in solutions,
   method patterns, search, and method gaps on the roadmap.
   "### <id>" starts a shortcut. Shortcut ids are saved in progress: never rename one, only add new ones at the end.
   name: short name                     topic: topic id                 rule: link target of its rule box
   what: what it is                     why: why it works (optional)    spot: how to spot when it applies
   slow: the slow way people often take fast: the fast route in general
   how: fast choice || slow choice || other choice     (the "How did you solve it?" choices, in this order)
   pattern: the sentence shown when the slow way shows up 2 or more times
   prob: problem id || the fast route on this problem || the slow way on this problem   (problem ids never change)
   drill: question || choices    Each choice is: text ~~ feedback. Start the text with * for the fast first step,
          with ~ for a first step that works but is slow. Other choices are first steps that don't work. */
window.FAST_SRC = String.raw`
### ftc1
name: FTC 1 + chain rule
topic: 6b
rule: 6:6b:thm-0
what: To differentiate an integral with $x$ in the upper limit, put the upper limit into the integrand and multiply by the derivative of the upper limit: $\dfrac{d}{dx}\displaystyle\int_a^{g(x)}f(t)\,dt=f\big(g(x)\big)\,g'(x)$. You never need an antiderivative of $f$.
why: The area grows at the rate (height at the moving edge) × (speed of the edge). That is FTC part 1 with the chain rule.
spot: You see $\dfrac{d}{dx}$ (or $F'$, or a critical point of $F$) of an integral, and $x$ is in a limit. Often the integrand has no easy antiderivative, like $\sqrt{1+t^3}$ or $e^{t^2}$.
slow: Find an antiderivative $F$ of $f$, write $F\big(g(x)\big)-F(a)$, then differentiate. That's two extra steps, and often there is no nice $F$, so this way gets stuck.
fast: Height at the moving edge times the speed of the edge: $f\big(g(x)\big)\cdot g'(x)$. A constant lower limit adds nothing. If both limits move, it's (top term) $-$ (bottom term).
how: I put the limit into the integrand and multiplied by its derivative || I found an antiderivative first, then differentiated || Another way
pattern: You often look for an antiderivative when FTC 1 + the chain rule is faster. When you see $\frac{d}{dx}$ of an integral with $x$ in a limit, write $f\big(g(x)\big)\,g'(x)$ right away.
prob: p19 || $\sqrt{1+(x^2)^3}\cdot2x=2x\sqrt{1+x^6}$. One line. || Look for an antiderivative of $\sqrt{1+t^3}$. There is no nice one, so this way gets stuck.
prob: p114 || Top term minus bottom term: $F'(x)=\sqrt{1+(2x)^3}\cdot2-\sqrt{1+\sin^3x}\cdot\cos x$, so $F'(0)=2-1=1$. || Look for an antiderivative of $\sqrt{1+t^3}$ first. There is no nice one, so this way gets stuck.
prob: p139 || $g'(x)=x^2+1$, so $g'(2)=5$. || Integrate first: $g(x)=\frac{x^3}{3}+x$. Then differentiate back to $x^2+1$ and put in $2$. Same answer, two extra steps.
prob: p117 || $g'(x)=(x^2-4)e^{-x}$ right away, so the only critical point in $(0,5)$ is $x=2$. (You still need parts for the value $g(2)$.) || Do parts twice to find a formula for $g(x)$ first, then differentiate it to find the critical point.
drill: Find $\dfrac{d}{dx}\displaystyle\int_2^{x^3}\cos\left(t^2\right)dt$. What is your first step? || *Write $\cos\big((x^3)^2\big)\cdot3x^2$ right away. ~~ Yes: FTC 1 with the chain rule. Put $x^3$ into the integrand and multiply by $\frac{d}{dx}x^3=3x^2$. The answer is $3x^2\cos\left(x^6\right)$. || ~Find an antiderivative of $\cos\left(t^2\right)$, put in the limits, then differentiate. ~~ That's the slow way, and here it gets stuck: $\cos\left(t^2\right)$ has no antiderivative you can write with basic functions. || Differentiate the integrand: $-2t\sin\left(t^2\right)$. ~~ That's the slope of the height. FTC 1 says the rate of change of the area is the height itself. || Write $\cos\left(x^2\right)$. ~~ The limit is $x^3$, not $x$. Put $x^3$ in, and multiply by $3x^2$.
drill: $h(x)=\displaystyle\int_x^5e^{t^2}\,dt$. What is your first step to find $h'(x)$? || *Flip the limits: $h(x)=-\displaystyle\int_5^xe^{t^2}\,dt$, so $h'(x)=-e^{x^2}$. ~~ Yes: $x$ is the lower limit, so flip the limits and change the sign, then use FTC 1. || ~Find an antiderivative of $e^{t^2}$, put in the limits, then differentiate. ~~ That's the slow way, and here it gets stuck: $e^{t^2}$ has no antiderivative you can write with basic functions. || Write $h'(x)=e^{x^2}$. ~~ $x$ is the lower limit, so there is a minus sign: $h'(x)=-e^{x^2}$. || Write $h'(x)=e^{25}-e^{x^2}$. ~~ That puts both limits into the integrand. FTC 1 is about the moving limit only.
drill: Find $\dfrac{d}{dx}\displaystyle\int_0^{x^2}(3t+1)\,dt$. What is your first step? || *Write $\left(3x^2+1\right)\cdot2x$ right away. ~~ Yes: FTC 1 with the chain rule. It equals $6x^3+2x$. || ~Integrate first: $\left[\frac32t^2+t\right]_0^{x^2}=\frac32x^4+x^2$, then differentiate. ~~ That works and gives $6x^3+2x$ too, but it takes two extra steps. FTC 1 skips them. || Write $3x^2+1$. ~~ That forgets the chain rule factor: the limit is $x^2$, so multiply by $2x$. || Write $3$. ~~ That differentiates the integrand. FTC 1 gives the integrand itself at the moving limit.

### sym
name: Odd and even symmetry
topic: 6b
rule: 6:6b:pf-def
what: On an interval centered at $0$, from $-a$ to $a$: if $f$ is odd ($f(-x)=-f(x)$), then $\displaystyle\int_{-a}^af(x)\,dx=0$. If $f$ is even ($f(-x)=f(x)$), then $\displaystyle\int_{-a}^af(x)\,dx=2\int_0^af(x)\,dx$.
why: The integral is signed area. For an odd $f$, the region on $[-a,0]$ is the region on $[0,a]$ turned upside down, so the two signed areas cancel. For an even $f$, the two halves are mirror images with the same area.
spot: The limits are opposites, like $-2$ and $2$. Then test $f(-x)$. Odd powers of $x$, $\sin x$ and $\tan x$ are odd, and so is an odd function times an even one (like $x^3\cos x$). Split off any part that is not odd, like a constant.
slow: Find an antiderivative (sometimes integration by parts two or three times), then put in both limits.
fast: Split the integrand into its odd part and the rest. The odd part gives $0$. Work out only the rest.
how: I used symmetry: the odd part gives 0 || I found an antiderivative and put in the limits || Another way
pattern: You often find an antiderivative when symmetry is faster. When the limits are $-a$ and $a$, check $f(-x)$ first.
prob: p125 || $x^3\cos x$ is odd, so its integral on $[-2,2]$ is $0$. Only $\displaystyle\int_{-2}^23\,dx=12$ is left. || Integration by parts three times on $x^3\cos x$, then put in $\pm2$. Long, and easy to slip.
drill: $\displaystyle\int_{-3}^{3}x^5\cos x\,dx$. What is your first step? || *Check $f(-x)$: $(-x)^5\cos(-x)=-x^5\cos x$. So $f$ is odd, and the integral is $0$. ~~ Yes: the limits are opposites and $f$ is odd, so the signed areas cancel. || ~Integration by parts, five times, then put in $3$ and $-3$. ~~ That works, but it's long and easy to slip. Symmetry gives $0$ in one line. || Let $u=x^6$. ~~ Then $du=6x^5\,dx$, but $\cos x$ is left over and is not a function of $u$. || Say it's $0$ because the limits are opposites. ~~ The answer is $0$ here, but the reason is not enough: $f$ must be odd. For example, $\int_{-1}^1x^2\,dx=\frac23$.
drill: $\displaystyle\int_{-1}^{1}\left(x^3+x^2\right)dx$. What is your first step? || *Split it: $\displaystyle\int_{-1}^1x^3\,dx=0$ (odd) and $\displaystyle\int_{-1}^1x^2\,dx=2\int_0^1x^2\,dx=\frac23$. ~~ Yes: the odd part gives $0$ and the even part doubles. The answer is $\frac23$. || ~Find the antiderivative $\frac{x^4}{4}+\frac{x^3}{3}$, then put in $1$ and $-1$. ~~ That works and gives $\frac23$ too, but there's more sign arithmetic. || Say the whole integral is $0$, because the limits are opposites. ~~ $x^2$ is even, not odd. Only the $x^3$ part cancels. || Double it: $2\displaystyle\int_0^1\left(x^3+x^2\right)dx$. ~~ Doubling works only for an even function, and $x^3$ is odd. This gives $\frac76$, not $\frac23$.
drill: $\displaystyle\int_{-\pi}^{\pi}(\sin x+2)\,dx$. What is your first step? || *$\sin x$ is odd, so that part is $0$. The $2$ gives a rectangle: $2\cdot2\pi=4\pi$. ~~ Yes: the answer is $4\pi$. || ~Find the antiderivative $-\cos x+2x$, then put in $\pi$ and $-\pi$. ~~ That works and gives $(1+2\pi)-(1-2\pi)=4\pi$, but symmetry is faster. || Say it's $0$, because $\sin x$ is odd. ~~ The $+2$ is not odd. Only the $\sin x$ part cancels. || Let $u=\sin x$. ~~ There is no $\cos x\,dx$ in the integrand to make $du$.

### ulim
name: u-substitution with changed limits
topic: 6d
rule: 6:6d:pf-subdef
what: In a definite integral, when you substitute $u=g(x)$, change the limits too: $\displaystyle\int_a^bf\big(g(x)\big)\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$. Then finish in $u$. You never go back to $x$.
spot: A definite integral with an inside function and its derivative (up to a constant factor) both in the integrand.
slow: Find the antiderivative in $u$, put $x$ back in, and use the old limits. It works, but it adds a step and a chance to slip. (Keeping the old limits while you work in $u$ is not slow. It's wrong.)
fast: Right after you choose $u$, write the new limits $u=g(a)$ and $u=g(b)$. Then finish with $u$ only.
how: I changed the limits to u-values and finished in u || I went back to x and used the old limits || Another way
pattern: You often go back to $x$ after a substitution. In a definite integral, change the limits to $u$-values right away and finish in $u$.
prob: p74 || $u=1+x^2$ goes from $1$ to $2$: $\frac12\displaystyle\int_1^2u^3\,du=\frac12\cdot\frac{2^4-1^4}{4}=\frac{15}{8}$. || Find $\frac18\left(1+x^2\right)^4$, then put in $x=1$ and $x=0$: $\frac18(16-1)=\frac{15}{8}$. Same answer, more to carry.
prob: p118 || $u=x^2$ goes from $1$ to $4$: $\frac12\displaystyle\int_1^4f'(u)\,du=\frac12\big[f(4)-f(1)\big]=\frac92$. || Find the antiderivative $\frac12f\left(x^2\right)$, then put in $x=2$ and $x=1$. It works, but it's easy to read $f(2)$ from the table by mistake.
prob: p119 || $u=2x$ goes from $0$ to $2$: $\frac12\displaystyle\int_0^2f(u)\,du=\frac12\cdot6=3$. || Use an antiderivative $F$ of $f$: $\frac12F(2x)$ from $x=0$ to $x=1$ gives $\frac12\big[F(2)-F(0)\big]$. Then you still have to see that this is $\frac12\int_0^2f$.
prob: p133 || $u=\sqrt x$ goes from $1$ to $2$: $2\displaystyle\int_1^2e^u\,du=2\left(e^2-e\right)$. || Find $2e^{\sqrt x}$, then put in $x=4$ and $x=1$: $2e^2-2e$. Same answer, one more step.
drill: $\displaystyle\int_0^2x\,e^{x^2}\,dx$. You chose $u=x^2$. What is your next step? || *Change the limits now: $u$ goes from $0$ to $4$, so it's $\frac12\displaystyle\int_0^4e^u\,du$. ~~ Yes: then it's $\frac12\left(e^4-1\right)$, and you never go back to $x$. || ~Find $\frac12e^{x^2}$ first, then put in $x=2$ and $x=0$. ~~ That works, but it's one more step. Changing the limits lets you finish in $u$. || Write $\frac12\displaystyle\int_0^2e^u\,du$. ~~ Those are the old $x$-limits. When $x=2$, $u=4$. || Write $\displaystyle\int_0^4e^u\,du$. ~~ The $\frac12$ is missing: $du=2x\,dx$, so $x\,dx=\frac12du$.
drill: $\displaystyle\int_0^{\pi/2}\sin^3x\cos x\,dx$. What is your first step? || *Let $u=\sin x$. Then $u$ goes from $0$ to $1$: $\displaystyle\int_0^1u^3\,du$. ~~ Yes: the answer is $\frac14$. || ~Let $u=\sin x$, find $\frac{\sin^4x}{4}$, then put in $\frac\pi2$ and $0$. ~~ That works and gives $\frac14$, but changing the limits is one step shorter. || Let $u=\sin x$ and write $\displaystyle\int_0^{\pi/2}u^3\,du$. ~~ The limits are still $x$-values. When $x=\frac\pi2$, $u=1$. || Write $\displaystyle\int_0^1u^3\cos x\,du$. ~~ The $\cos x\,dx$ became $du$, so the $\cos x$ is used up.
drill: $\displaystyle\int_1^e\frac{(\ln x)^2}{x}\,dx$. What is your first step? || *Let $u=\ln x$. Then $u$ goes from $0$ to $1$: $\displaystyle\int_0^1u^2\,du=\frac13$. ~~ Yes: $\ln1=0$ and $\ln e=1$. || ~Let $u=\ln x$, find $\frac{(\ln x)^3}{3}$, then put in $e$ and $1$. ~~ That works and gives $\frac13$, but there's one more step. || Let $u=\ln x$ and write $\displaystyle\int_1^eu^2\,du$. ~~ Those are the old $x$-limits. The new limits are $\ln1=0$ and $\ln e=1$. || Rewrite $\frac{(\ln x)^2}{x}$ as $\frac{2\ln x}{x}$. ~~ $(\ln x)^2$ is not $\ln\left(x^2\right)=2\ln x$.

### known
name: Known areas and properties
topic: 6b
rule: 6:6b:pf-props
what: Before you look for an antiderivative, ask if you already know the answer: the area of a shape (rectangle, triangle, trapezoid, part of a circle), the net change of a rate ($\int_a^bf'(x)\,dx=f(b)-f(a)$, [[FTC part 2|6:6b:thm-1]]), or given integrals that you combine with the properties.
why: The definite integral is signed area, so a known area is the answer. Net change is FTC part 2. The properties (adding intervals, sums and constant multiples) let you build a new integral from given ones.
spot: The integrand is a constant, a line, $|x-c|$ or $\sqrt{r^2-x^2}$ (part of a circle); the integrand is a derivative $f'$; or the question gives values of integrals instead of a formula.
slow: Look for an antiderivative anyway: a trig substitution for $\sqrt{4-x^2}$, or rebuilding $f$ from the data. Sometimes there is no formula to integrate at all, so this way gets stuck.
fast: Draw it or name it: the area of the shape, $f(b)-f(a)$, or the given integrals combined with adding intervals and constant multiples.
how: I used a known area, the net change, or the given integrals || I looked for an antiderivative and computed it || Another way
pattern: You often compute an antiderivative when a known area or a property is faster. Before integrating, ask: is this a shape, a net change, or a mix of given integrals?
prob: p138 || $y=\sqrt{4-x^2}$ is the top half of a circle with radius $2$: the area is $\frac12\pi(2)^2=2\pi$. || A trig substitution $x=2\sin\theta$ (not on the AP exam) and a long computation.
prob: p107 || Net change: $\displaystyle\int_1^3f'(x)\,dx=f(3)-f(1)=10-4=6$. || Try to find a formula for $f$ from two values. There isn't one, so this way gets stuck.
prob: p113 || Adding intervals: $\displaystyle\int_0^3f=7-2=5$, then $2(5)+3=13$. || Look for a formula for $f$. There is none. Only the given integrals work.
prob: p137 || Two shapes: a triangle on $[0,2]$ with area $\frac12\cdot2\cdot2=2$, and a trapezoid on $[2,4]$ with heights $3$ and $1$, so its area is $\frac{3+1}{2}\cdot2=4$. Total: $6$. || Integrate each piece: $\left[\frac{x^2}{2}\right]_0^2+\left[5x-\frac{x^2}{2}\right]_2^4=2+(12-8)=6$. Same answer, more arithmetic.
prob: p128 || Net change: $f(2)=f(0)+\displaystyle\int_0^2\sqrt{1+x^3}\,dx=1+3.241=4.241$, with the calculator for the integral. || Look for a formula for $f$ with an antiderivative of $\sqrt{1+x^3}$. There is no nice one, so this way gets stuck.
drill: $\displaystyle\int_0^6|x-3|\,dx$. What is your first step? || *Draw it: two triangles, each with area $\frac12\cdot3\cdot3=\frac92$. Total: $9$. ~~ Yes: the graph is a V with its tip at $x=3$. || ~Split at $3$ and integrate $3-x$ on $[0,3]$ and $x-3$ on $[3,6]$. ~~ That works and gives $\frac92+\frac92=9$, but the picture is faster. || Use the antiderivative $\frac{(x-3)^2}{2}$. ~~ Its derivative is $x-3$, not $|x-3|$. It gives $0$, which is wrong. || Say it's $0$, because the two parts cancel. ~~ $|x-3|\ge0$, so no part is below the axis. Nothing cancels.
drill: $\displaystyle\int_0^3\sqrt{9-x^2}\,dx$. What is your first step? || *See a quarter of a circle with radius $3$: $\frac14\pi(3)^2=\frac{9\pi}{4}$. ~~ Yes: $y=\sqrt{9-x^2}$ is the top half of a circle, and $[0,3]$ is its right half. || ~Use the trig substitution $x=3\sin\theta$. ~~ That works, but it's long, and it's not on the AP exam. The picture gives $\frac{9\pi}{4}$ at once. || Use the antiderivative $\frac23\left(9-x^2\right)^{3/2}$. ~~ Check by differentiating: you get $-2x\sqrt{9-x^2}$, not $\sqrt{9-x^2}$. || Take half a circle: $\frac{9\pi}{2}$. ~~ From $0$ to $3$ is only the right half of the top half: a quarter of the circle.
drill: $g$ is differentiable, $g(2)=5$ and $g(7)=1$. What is $\displaystyle\int_2^7g'(x)\,dx$? Choose your first step. || *Net change: $g(7)-g(2)=1-5=-4$. ~~ Yes: the integral of a rate is the net change (FTC part 2). || ~Find a formula for $g$ first, then integrate $g'$. ~~ There is no formula, so this way gets stuck. The net change needs only the two values. || Write $g(2)-g(7)=4$. ~~ The order is (end) $-$ (start): $g(7)-g(2)$. || Write $\dfrac{g(7)-g(2)}{7-2}$. ~~ That's the average rate of change, not the net change.
`;
