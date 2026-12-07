/* Lesson content for Calc BC Lab. One "## n Title" block per unit.
   Keys: q, core, viz, cap, thm (then says/why/proof/break/exam), der (then steps), link, myth (wrong || why it feels right || why it's wrong), check (question || explanation).
   A ¶ splits paragraphs or steps. */
window.LESSON_SRC = String.raw`
## 1 Limits and Continuity
q: How can you talk about where a function is "heading" at a point where you can't plug in? The speed at one instant, for example, looks like $\frac{0\text{ distance}}{0\text{ time}}$.
core: Calculus is built on one move: when you can't compute something directly at a point, look at what happens near it and see which value the outputs close in on. That target is the limit. It ignores what happens exactly at the point. The function could be undefined there, or have some other value. ¶ Continuity is the common case where nothing surprising happens: the value the function heads toward is exactly the value it has. Over an interval where it is continuous, the graph has no holes, jumps or blow-ups. You can draw it without lifting your pencil. ¶ Why it matters: every big idea later in the course is a limit. The derivative (Unit 2), the integral (Unit 6) and an infinite series (Unit 10) are all defined as limits. Limits are the language; the rest of the course is written in it.
viz: limit
cap: $f(x)=\frac{x^3-27}{x-3}$ has a hole at $x=3$, so you can't plug in. Shrink $h$ (or press Play) and watch the outputs on both sides close in on $27$. That's the limit, even though $f(3)$ doesn't exist.
viz: ivt
cap: Drag the line $y=k$ (or use the slider). For every $k$ in the shaded band between $f(a)$ and $f(b)$, the graph has to cross it: the green dots are the $c$ values with $f(c)=k$. Now put a jump in $f$ and find a $k$ that's never hit.
thm: Intermediate Value Theorem (IVT)
says: If you travel continuously from one height to another, you pass through every height in between. Formally: if $f$ is continuous on $[a,b]$ and $k$ is between $f(a)$ and $f(b)$, then $f(c)=k$ for at least one $c$ in $[a,b]$.
why: Picture the graph starting below the line $y=k$ and ending above it. To get from one side to the other without lifting your pencil, the graph has to cross the line. The only way to avoid crossing is to jump, and continuity forbids jumping.
proof: Say $f(a)<k<f(b)$. Let $c$ be the right-hand edge of the set of points in $[a,b]$ where $f(x)<k$ (its least upper bound). If $f(c)<k$, continuity keeps $f$ below $k$ a little to the right of $c$, so $c$ wasn't the edge. If $f(c)>k$, continuity keeps $f$ above $k$ a little to the left of $c$, so the edge would be further left. The only option left is $f(c)=k$. The full proof rests on the completeness of the real numbers: the number line has no gaps.
break: Continuity missing: $f(x)=-1$ for $x<0$ and $f(x)=1$ for $x\ge0$, on $[-1,1]$. It goes from $-1$ to $1$ but never equals $0$. It jumps over it.
break: Continuity missing at one point inside: $f(x)=\frac1x$ on $[-1,1]$ (with any value at $0$) has $f(-1)=-1$ and $f(1)=1$, but never equals $0$. The blow-up at $x=0$ lets it skip.
exam: Usually a table of values plus "explain why there must be a $c$ with $f(c)=k$." Full credit needs both: $f$ is continuous on $[a,b]$ (often because it's differentiable), and $k$ is between $f(a)$ and $f(b)$. Also used to show that a zero exists, such as a time when $v(t)=0$.
thm: Squeeze Theorem
says: If a function is trapped between two others that both head to the same value, it has to head there too.
why: If $g(x)\le f(x)\le h(x)$ near $a$, and both walls close in on $L$, the gap between the walls shrinks to nothing, and $f$ is stuck in the gap.
proof: Choose any tolerance around $L$. Close enough to $a$, both $g(x)$ and $h(x)$ are inside it. Since $f(x)$ lies between them, it's inside too, which is exactly what $\lim f(x)=L$ means. ¶ The famous use: on the unit circle, a small triangle, a sector and a bigger triangle give $\cos x\le\frac{\sin x}{x}\le1$ for small $x\neq0$. Both walls go to $1$, so $\lim_{x\to0}\frac{\sin x}{x}=1$.
break: Walls heading to different values: $-1\le\sin\frac1x\le1$, but the walls stay at $-1$ and $1$, so nothing is forced. In fact $\lim_{x\to0}\sin\frac1x$ doesn't exist; it oscillates faster and faster.
exam: Mostly appears through its result, $\lim_{x\to0}\frac{\sin x}{x}=1$. Occasionally a multiple-choice question gives $g\le f\le h$ with matching limits and asks for $\lim f$.
der: Why $\lim_{x\to0}\frac{1-\cos x}{x}=0$
steps: Multiply top and bottom by $1+\cos x$: $\frac{1-\cos x}{x}\cdot\frac{1+\cos x}{1+\cos x}=\frac{1-\cos^2x}{x(1+\cos x)}=\frac{\sin x}{x}\cdot\frac{\sin x}{1+\cos x}$. ¶ As $x\to0$, the first factor goes to $1$ (Squeeze Theorem) and the second to $\frac02=0$. The product goes to $0$. ¶ These two trig limits are exactly what Unit 2 uses to prove $\frac{d}{dx}\sin x=\cos x$.
der: Limits at infinity: why only leading terms matter
steps: Divide every term by the highest power in the denominator. For $\frac{3x^2-5x}{7-2x^2}$, divide by $x^2$: $\frac{3-\frac5x}{\frac{7}{x^2}-2}$. ¶ As $x\to\infty$, every term with $x$ in a denominator vanishes, leaving $\frac{3}{-2}$. ¶ Far out, the biggest power overwhelms everything else. That's the whole reason behind the "compare degrees" rule.
link: Ahead to Unit 2: the derivative is the limit of a $\frac00$ expression, $\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$. It's the same kind of hole you learned to handle here.
link: Ahead to Unit 5: the IVT's sibling, the Extreme Value Theorem, also needs continuity on a closed interval, and the Mean Value Theorem is built on top of it.
link: Ahead to Units 6 and 10: an integral is a limit of sums, and an infinite series is a limit of partial sums. Same idea, different settings.
myth: "If plugging in gives $\frac00$, the limit doesn't exist." || Division by zero is forbidden, so $\frac00$ looks like a dead end. || $\frac00$ means top and bottom are both shrinking, and the answer depends on how fast each one shrinks. $\frac{x^2}{x}\to0$, $\frac{x}{x}\to1$ and $\frac{x^3-27}{x-3}\to27$ all start as $\frac00$. It's a signal to simplify, not an answer.
myth: "The limit is just the function's value at that point." || For most functions you meet, they are equal, so you've seen them match over and over. || That match is exactly what continuity means, and it's a special property. The limit only looks at neighbors of $a$. $f(a)$ can be missing, or different, and the limit doesn't care.
myth: "Continuous means you can draw the whole graph without lifting your pencil." || It's the picture everyone is taught. || Continuity is checked at a point or on an interval. $\frac1x$ is continuous at every point of its domain, yet you can't draw it in one stroke, because $0$ isn't in the domain. Always ask: continuous where?
check: Can $\lim_{x\to2}f(x)$ exist if $f(2)$ is undefined? || Yes. The limit only uses values near $2$, never at $2$. $\frac{x^2-4}{x-2}$ is undefined at $2$, but its limit there is $4$.
check: $f$ is continuous on $[0,5]$ with $f(0)=3$ and $f(5)=-1$. Must $f$ have a zero? Must it equal $4$ somewhere? || It must have a zero: $0$ is between $3$ and $-1$, so IVT applies. It doesn't have to equal $4$: $4$ isn't between the endpoint values, so IVT says nothing. The graph might rise to $4$ in the middle, or might not.
check: Why is "differentiable on $[a,b]$" good enough to apply the IVT? || Differentiable implies continuous (proved in Unit 2), and continuity is all the IVT needs.
check: The left and right limits of $f$ at $3$ are both $5$, but $f(3)=7$. Is $f$ continuous at $3$? || No. The limit exists and equals $5$, but the actual value is $7$. Continuity needs the limit to equal the value. This is a removable discontinuity: redefine $f(3)=5$ and it's fixed.

## 2 Differentiation: Definition and Basic Rules
q: Speed is distance over time. But at a single instant no time passes and no distance is covered. How can something have a speed "right now"? More generally: how steep is a curve at one point?
core: Between two points, the average rate of change is easy: rise over run, the slope of the secant line through them. To get the rate at one point, slide the second point closer and closer. The secant lines settle onto one line, the tangent line, and its slope is the derivative. ¶ So the derivative is a limit (Unit 1) of average rates: $f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$. Another way to see it: zoom in on a smooth curve and it starts to look straight. The derivative is the slope of that straight-looking piece. ¶ Each rule in this unit (power, product, quotient, trig, exponential) is derived once from this definition. After that, the rules are shortcuts so you never have to compute the limit again.
viz: secant
cap: Drag $h$ toward $0$ (or press Play). The secant through $(a,f(a))$ and $(a+h,f(a+h))$ swings onto the tangent line, and its slope closes in on $f'(a)$. Move $a$ to try another point.
thm: Differentiable implies continuous
says: If a function has a well-defined slope at a point, it can't have a hole or a jump there.
why: At a jump, secant slopes from one side blow up (a finite rise over a run shrinking to zero), so no single slope can exist.
proof: Write $f(a+h)-f(a)=\frac{f(a+h)-f(a)}{h}\cdot h$. As $h\to0$, the fraction goes to $f'(a)$, a finite number, and $h$ goes to $0$. So the product goes to $f'(a)\cdot0=0$. That means $f(a+h)\to f(a)$, which is continuity.
break: The reverse is false: $f(x)=|x|$ is continuous at $0$ but has a corner. Secant slopes are $-1$ from the left and $+1$ from the right, so there's no single derivative. A function can also be continuous without being differentiable at a cusp ($x^{2/3}$) or at a vertical tangent ($\sqrt[3]{x}$).
exam: Piecewise functions in multiple choice: check continuity first (do the pieces meet?), then check that the slopes from the left and right match. A function that isn't continuous at a point is automatically not differentiable there.
der: The power rule, $\frac{d}{dx}x^n=nx^{n-1}$
steps: Expand: $(x+h)^n=x^n+nx^{n-1}h+(\text{terms with }h^2\text{ or higher})$. ¶ So $\frac{(x+h)^n-x^n}{h}=nx^{n-1}+(\text{terms that still contain }h)$. ¶ Let $h\to0$: only $nx^{n-1}$ survives. ¶ Picture for $x^2$: a square of side $x$ grows by two thin strips of area $xh$ (plus a tiny corner, $h^2$). So its area grows at rate $2x$.
der: The product rule
steps: Think of $f(x)g(x)$ as the area of a rectangle with sides $f$ and $g$. Nudge $x$: the sides grow by $\Delta f$ and $\Delta g$. ¶ New area minus old area is $f\,\Delta g+g\,\Delta f+\Delta f\,\Delta g$: two strips plus a tiny corner. ¶ Divide by $\Delta x$ and let $\Delta x\to0$. The strips give $fg'+gf'$. The corner gives $\frac{\Delta f}{\Delta x}\cdot\Delta g\to f'\cdot0=0$. So $(fg)'=f'g+fg'$.
der: The quotient rule
steps: Let $q=\frac fg$, so $f=qg$. ¶ Product rule: $f'=q'g+qg'$. ¶ Solve for $q'$: $q'=\frac{f'-qg'}{g}=\frac{f'-\frac fg g'}{g}=\frac{f'g-fg'}{g^2}$. If you remember the product rule, you can always rebuild this one.
der: $\frac{d}{dx}\sin x=\cos x$
steps: Use the angle-sum identity: $\frac{\sin(x+h)-\sin x}{h}=\frac{\sin x\cos h+\cos x\sin h-\sin x}{h}=\cos x\cdot\frac{\sin h}{h}-\sin x\cdot\frac{1-\cos h}{h}$. ¶ The two Unit 1 limits give $\frac{\sin h}{h}\to1$ and $\frac{1-\cos h}{h}\to0$, leaving $\cos x$. ¶ Then $\tan$, $\sec$, $\csc$ and $\cot$ follow from the quotient rule. For example, $\frac{d}{dx}\frac{\sin x}{\cos x}=\frac{\cos^2x+\sin^2x}{\cos^2x}=\sec^2x$.
der: Why $e^x$ is its own derivative
steps: For $f(x)=a^x$: $\frac{a^{x+h}-a^x}{h}=a^x\cdot\frac{a^h-1}{h}$. ¶ So the derivative of any exponential is the function itself times a constant, $\lim_{h\to0}\frac{a^h-1}{h}$, which depends only on the base. ¶ The number $e\approx2.718$ is defined as the base where that constant is exactly $1$. For any other base the constant turns out to be $\ln a$, which gives $\frac{d}{dx}a^x=a^x\ln a$.
link: Back to Unit 1: the derivative is a limit of a $\frac00$ form, and the trig derivatives rest on the two special trig limits.
link: Ahead to Unit 3: the chain rule handles functions inside functions, and it's how we'll get $\frac{d}{dx}\ln x=\frac1x$.
link: Ahead to Unit 6: integration runs differentiation backwards, so every derivative rule here becomes an antiderivative rule there. The product rule becomes integration by parts.
myth: "The derivative of $fg$ is $f'g'$." || The derivative of a sum is the sum of the derivatives, so it seems products should work the same way. || Try $x\cdot x$: $f'g'=1\cdot1=1$, but $\frac{d}{dx}x^2=2x$. The rectangle picture shows why: when both sides grow, the area gains a strip along each side.
myth: "A tangent line touches the curve at only one point." || That's true for circles, where the idea first comes from. || A tangent line is about matching the slope locally, not about touching once. The tangent to $y=x^3$ at $x=1$ crosses the curve again at $x=-2$, and the tangent line to a line is the line itself.
myth: "If a function is continuous, it's differentiable." || Most functions you graph are both. || Corners, cusps and vertical tangents are continuous but have no single slope. $|x|$ at $0$ is the classic example.
check: The secant slope of some $f$ between $x=1$ and $x=1.001$ is $4.003$. What is $f'(1)$ probably close to, and why isn't the secant slope exactly the derivative? || About $4$. The secant still uses a tiny but nonzero run, so it's an average over $[1,1.001]$. The derivative is the limit as that run shrinks to $0$.
check: What does $\lim_{h\to0}\frac{(2+h)^3-8}{h}$ represent? Answer without expanding. || The derivative of $x^3$ at $x=2$, which is $3(2)^2=12$. Recognizing a derivative definition in disguise is a standard AP skill.
check: A function has a sharp corner at $x=1$. Can it be continuous there? Differentiable? || Continuous, yes (like $|x-1|$). Differentiable, no: the slopes from the left and right disagree.
check: In words, why is the derivative of a constant $0$? || A constant never changes, so its rate of change is $0$. Its graph is a horizontal line, with slope $0$.

## 3 Composite, Implicit and Inverse Functions
q: Rates multiply in chains. If a gear turns 3 times as fast as a crank, and a wheel turns 2 times as fast as the gear, the wheel turns 6 times as fast as the crank. How do you find the rate of a function built from other functions, or of a curve that isn't even a function?
core: Most functions are compositions. $\sin(3x)$ is "$\sin$ of something", where the something is $3x$. The chain rule says the rates multiply: how fast the outside changes per unit of inside, times how fast the inside changes per unit of $x$. In Leibniz notation, $\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$. It looks like fractions canceling, which makes a good memory aid. ¶ Implicit differentiation is the chain rule used on curves like $x^2+y^2=25$, where $y$ is tied to $x$ without being solved for. Treat $y$ as some function of $x$: every time you differentiate a $y$, the chain rule attaches a $\frac{dy}{dx}$. ¶ Inverse functions undo each other, so their graphs are mirror images across $y=x$. Mirroring swaps rise and run, so slopes become reciprocals.
viz: chain
cap: A tiny interval around $x$ is stretched by $g(x)=x^2$ into an interval around $u$, then stretched again by $f(u)=\sin u$ into an interval around $y$. The total stretch $\frac{dy}{dx}$ is the product of the two stretches. That's the chain rule.
thm: Derivative of an inverse function
says: If $g$ is the inverse of $f$, the slope of $g$ at a point is $1$ divided by the slope of $f$ at the matching point.
why: Reflecting a graph across $y=x$ swaps $x$ and $y$, so a tangent with slope $\frac{\text{rise}}{\text{run}}$ becomes one with slope $\frac{\text{run}}{\text{rise}}$. "Matching point" matters: the point $(a,b)$ on $g$ is the point $(b,a)$ on $f$.
proof: Start from $f(g(x))=x$, which is what "inverse" means. Differentiate both sides with the chain rule: $f'(g(x))\cdot g'(x)=1$. Solve: $g'(x)=\frac{1}{f'(g(x))}$.
break: $f'$ can't be $0$ at the matching point. $f(x)=x^3$ has $f'(0)=0$ (a horizontal tangent), so its inverse $\sqrt[3]{x}$ has a vertical tangent at $0$ and no derivative there.
break: $f$ has to be one-to-one to have an inverse. $x^2$ on all real numbers has none; you restrict it to $x\ge0$ to get $\sqrt x$.
exam: A table gives values of $f$ and $f'$, and you're asked for $(f^{-1})'(k)$. First find the $x$ with $f(x)=k$, then take $\frac{1}{f'(x)}$. Using $f'(k)$ is the classic wrong answer.
der: Why the chain rule works
steps: Let $u=g(x)$ and $y=f(u)$. A small change $\Delta x$ causes a change $\Delta u$, which causes a change $\Delta y$. ¶ Write $\frac{\Delta y}{\Delta x}=\frac{\Delta y}{\Delta u}\cdot\frac{\Delta u}{\Delta x}$. That's ordinary algebra as long as $\Delta u\neq0$. ¶ As $\Delta x\to0$, $\Delta u\to0$ too (because $g$ is continuous). The first factor goes to $f'(u)$ and the second to $g'(x)$. So $\frac{dy}{dx}=f'(g(x))\,g'(x)$. A fully careful proof also handles the case $\Delta u=0$, but this is the idea.
der: $\frac{d}{dx}\ln x=\frac1x$
steps: $y=\ln x$ means $e^y=x$. ¶ Differentiate both sides with respect to $x$ (implicitly): $e^y\frac{dy}{dx}=1$. ¶ So $\frac{dy}{dx}=\frac{1}{e^y}=\frac1x$. ¶ The others follow: $\log_ax=\frac{\ln x}{\ln a}$ gives $\frac{1}{x\ln a}$, and $a^x=e^{x\ln a}$ gives $a^x\ln a$ by the chain rule.
der: $\frac{d}{dx}\arctan x=\frac{1}{1+x^2}$
steps: $y=\arctan x$ means $\tan y=x$. ¶ Differentiate: $\sec^2y\cdot\frac{dy}{dx}=1$, so $\frac{dy}{dx}=\frac{1}{\sec^2y}$. ¶ Use $\sec^2y=1+\tan^2y=1+x^2$ to get $\frac{1}{1+x^2}$. ¶ Same method for $\arcsin$: $\sin y=x$, so $\cos y\cdot y'=1$ and $y'=\frac{1}{\cos y}=\frac{1}{\sqrt{1-x^2}}$.
link: Back to Unit 2: implicit differentiation is the Unit 2 rules plus the chain rule on every $y$.
link: Ahead to Unit 4: related rates is the chain rule with time as the inside variable: $\frac{dA}{dt}=\frac{dA}{dr}\cdot\frac{dr}{dt}$.
link: Ahead to Unit 6: $u$-substitution is the chain rule run backwards, and the inverse trig derivatives become integrals like $\int\frac{dx}{1+x^2}=\arctan x+C$.
link: Ahead to Unit 9: the parametric slope $\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$ is the chain rule rearranged.
myth: "$\frac{d}{dx}\sin(3x)=\cos(3x)$." || You know the derivative of $\sin$ is $\cos$, and the inside seems to just come along for the ride. || The inside changes 3 times as fast as $x$, so the output changes 3 times as fast too: $3\cos(3x)$. Squeezing a graph horizontally by a factor of 3 makes it 3 times steeper.
myth: "In implicit differentiation, $\frac{d}{dx}y^2=2y$." || That's what you'd do with $x^2$. || $y$ depends on $x$, so $y^2$ is a composition. Chain rule: $2y\cdot\frac{dy}{dx}$. Only $x$ skips the extra factor, because $\frac{dx}{dx}=1$.
myth: "$f^{-1}(x)$ means $\frac{1}{f(x)}$." || A $-1$ exponent means reciprocal everywhere else. || For functions, $f^{-1}$ is the undo function. $\sin^{-1}x$ is $\arcsin x$, not $\csc x$. Mixing these up is also why people get $(f^{-1})'$ wrong.
check: Why does $\frac{d}{dx}e^{5x}$ have a $5$ in front, but $\frac{d}{dx}e^{x+5}$ doesn't? || The inside $5x$ changes at rate $5$. The inside $x+5$ changes at rate $1$: adding a constant shifts the graph sideways without steepening it.
check: On the circle $x^2+y^2=25$, implicit differentiation gives $\frac{dy}{dx}=-\frac xy$. What does it say at $(0,5)$ and at $(5,0)$? || At $(0,5)$ the slope is $0$: the flat top of the circle. At $(5,0)$ you'd divide by zero: a vertical tangent at the right edge. The formula captures the geometry.
check: $f(2)=7$ and $f'(2)=4$. What is the slope of $f^{-1}$ at $x=7$? Why not at $x=2$? || $\frac14$. The point $(2,7)$ on $f$ becomes $(7,2)$ on $f^{-1}$, so the inverse's slope at $x=7$ is the reciprocal of $f$'s slope at $x=2$.
check: Why does differentiating a $y$-term attach $\frac{dy}{dx}$, while $x$-terms don't get anything extra? || $y$ is a function of $x$, so the chain rule applies to it. The derivative of $x$ with respect to itself is $1$, so the extra factor is invisible.

## 4 Contextual Applications of Differentiation
q: Now that we can measure an instantaneous rate, what does it mean in the real world, and how can one known rate tell you another? If a balloon's radius grows at 2 cm/s, how fast is its volume growing?
core: A derivative is always a rate with units: output units per input unit. If $V(t)$ is gallons and $t$ is minutes, $V'(3)=-4$ says "at minute 3, the volume is decreasing at 4 gallons per minute." Interpretation questions are all about saying that sentence carefully. ¶ Related rates: quantities linked by an equation have rates that are linked too. Differentiate the equation with respect to time (chain rule on everything) and you get an equation connecting the rates. ¶ Linearization: near a point, a smooth curve is almost its tangent line, so the tangent line gives quick, good estimates. ¶ L'Hôpital's Rule: when a limit is $\frac00$, top and bottom are both near zero, and each is approximately its tangent line. So their ratio is approximately the ratio of their slopes.
viz: ladder
cap: A 10 ft ladder slides down a wall while its base moves away at a steady 1 ft/s. The base moves at constant speed, but the top speeds up as it falls. $x^2+y^2=100$ links the positions, so $2x\frac{dx}{dt}+2y\frac{dy}{dt}=0$ links the speeds.
thm: L'Hôpital's Rule
says: If $\frac{f(x)}{g(x)}$ approaches $\frac00$ (or $\frac\infty\infty$), you can replace it with $\frac{f'(x)}{g'(x)}$ and take that limit instead, as long as that new limit exists.
why: Near $x=a$, when $f(a)=g(a)=0$, each function is approximately its tangent line: $f(x)\approx f'(a)(x-a)$ and $g(x)\approx g'(a)(x-a)$. Divide, and the $(x-a)$ factors cancel, leaving $\frac{f'(a)}{g'(a)}$. In words: when two quantities race to zero together, their ratio is decided by their speeds.
proof: Simple case ($f(a)=g(a)=0$, continuous derivatives, $g'(a)\neq0$): $\frac{f(x)}{g(x)}=\frac{f(x)-f(a)}{g(x)-g(a)}=\frac{\frac{f(x)-f(a)}{x-a}}{\frac{g(x)-g(a)}{x-a}}$. As $x\to a$, the top goes to $f'(a)$ and the bottom to $g'(a)$. The general version uses a two-function form of the Mean Value Theorem (Unit 5).
break: The limit has to be $\frac00$ or $\frac\infty\infty$. $\lim_{x\to0}\frac{x+1}{x+2}=\frac12$ by plugging in, but applying L'Hôpital anyway gives $\frac11=1$. Wrong.
break: The new limit has to exist. $\lim_{x\to\infty}\frac{x+\sin x}{x}=1$, but L'Hôpital gives $\frac{1+\cos x}{1}$, which oscillates forever. The rule can't be used here, even though the original limit exists.
exam: Write the $\frac00$ or $\frac\infty\infty$ check down; on FRQs you lose the point without it. Often the functions are given only by a table or graph, and you have to show $f(a)=g(a)=0$ from that information.
der: The tangent-line approximation
steps: The tangent line at $x=a$ passes through $(a,f(a))$ with slope $f'(a)$. Point-slope form: $y-f(a)=f'(a)(x-a)$, so $L(x)=f(a)+f'(a)(x-a)$. ¶ In words: start at the known value, then add (rate) $\times$ (how far you moved). ¶ It overestimates where the curve is concave down (the curve bends below its tangent) and underestimates where it's concave up. That's a favorite AP question.
der: Related rates is the chain rule in time
steps: For a sphere, $V=\frac43\pi r^3$, and $r$ changes over time. ¶ Differentiate both sides with respect to $t$: $\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}$. ¶ The factor $4\pi r^2$ (the surface area) converts the radius's speed into the volume's speed. Only now do you plug in the instant's numbers: with $r=5$ and $\frac{dr}{dt}=2$, $\frac{dV}{dt}=200\pi$ cm³/s.
link: Back to Unit 3: related rates is the chain rule with time as the inner variable.
link: Ahead to Unit 5: concavity tells you whether a tangent-line estimate is too high or too low.
link: Ahead to Unit 7: Euler's method is linearization repeated step after step.
link: Ahead to Unit 10: the tangent line is the degree-1 Taylor polynomial. Taylor polynomials are "better tangent lines" that also match curvature and more.
myth: "Negative acceleration means slowing down." || In everyday speech, "decelerating" means slowing down. || Speed is the size of velocity. If velocity is $-10$ and acceleration is $-2$, velocity becomes $-12$: you're speeding up in the negative direction. Speeding up means $v$ and $a$ have the same sign.
myth: "In related rates, plug the numbers in right away to simplify." || Fewer letters feels easier. || If you substitute $r=5$ before differentiating, $r$ becomes a constant and its derivative becomes $0$. You've frozen the very thing that's changing. Differentiate first, substitute second.
myth: "L'Hôpital means using the quotient rule." || It's a fraction, and the quotient rule is for fractions. || L'Hôpital differentiates top and bottom separately. The quotient rule finds the derivative of the whole fraction, which answers a different question.
check: $T(t)$ is temperature in °F and $t$ is in hours. What does $T'(2)=-3$ mean, as a full sentence? || At $t=2$ hours, the temperature is decreasing at 3 °F per hour. A full answer names the time, the direction, the amount and the units.
check: A curve is concave up near $x=4$. Is the tangent-line estimate of $f(4.1)$ too high or too low? Why? || Too low. A concave-up curve bends upward away from its tangent line, so the line lies below the curve.
check: Why is using L'Hôpital to prove $\lim_{x\to0}\frac{\sin x}{x}=1$ circular? || L'Hôpital needs $\frac{d}{dx}\sin x=\cos x$, but that derivative was proved using $\lim\frac{\sin x}{x}=1$. Using it to compute the limit is fine; using it as a proof is circular.
check: A particle has $v(3)=-5$ and $a(3)=2$. Is it speeding up or slowing down at $t=3$? || Slowing down. Velocity and acceleration have opposite signs, so velocity is moving toward zero.

## 5 Analytical Applications of Differentiation
q: If you know a function's rate of change everywhere, what can you conclude about the function itself: where it peaks, where it bottoms out, where it bends? And can you guarantee that an average rate is actually reached at some instant?
core: The derivative is a report on the function. Where $f'>0$, $f$ rises; where $f'<0$, it falls. Peaks and valleys can only happen where the slope is $0$ or undefined. Those are the critical points: candidates, not guarantees. ¶ The second derivative reports how the slope itself changes. $f''>0$ means the slope is increasing, so the graph bends up like a cup. $f''<0$ means it bends down like a cap. An inflection point is where the bending switches. ¶ The Mean Value Theorem connects average and instant: if you drove 120 miles in 2 hours, at some instant your speedometer read exactly 60 mph. This theorem is what makes "positive derivative means increasing" actually true.
viz: mvt
cap: Slide $c$ along the curve. When the tangent at $c$ is parallel to the secant across $[a,b]$, it turns green. That $c$ is the point the Mean Value Theorem guarantees (here there are two).
thm: Extreme Value Theorem (EVT)
says: A continuous function on a closed interval has a highest point and a lowest point. It can't creep toward a maximum without ever reaching it.
why: On a closed interval, the graph is one unbroken piece with both endpoints included. It can't escape to infinity (that needs a break), and it can't approach a top value that sits at a missing point (no points are missing).
proof: The full proof needs the completeness of the real numbers, which is beyond AP. The idea: continuity on a closed interval keeps $f$ bounded. Its smallest upper bound $M$ is approached by values $f(x_n)$. Those $x_n$ pile up near some point $c$, which is in the interval because the interval is closed. Continuity then gives $f(c)=M$.
break: Not closed: $f(x)=x$ on $(0,1)$ gets as close to $1$ as you like but never reaches it, so it has no maximum.
break: Not continuous: on $[0,1]$, let $f(x)=x$ for $x<1$ and $f(1)=0$. Values creep toward $1$, but the top point is missing, so there's no maximum. $\frac1x$ on $[-1,1]$ (with $f(0)=0$) fails even worse: it shoots to infinity.
exam: This is why the candidates test works. With continuity on a closed interval, an absolute max and min exist, and they must be at critical points or endpoints. FRQs ask you to justify an absolute extremum by comparing $f$ at those candidates.
thm: Mean Value Theorem (MVT)
says: Somewhere between $a$ and $b$, the instantaneous rate equals the average rate. Formally: if $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then $f'(c)=\frac{f(b)-f(a)}{b-a}$ for some $c$ in $(a,b)$.
why: Slide a line parallel to the secant across the graph. The last point where it still touches the curve, the point farthest from the secant, is where the curve's tangent is parallel to the secant.
proof: Step 1, Rolle's Theorem: if $f(a)=f(b)$, then by the EVT $f$ has a max or min strictly inside $(a,b)$ (unless $f$ is constant, where $f'=0$ everywhere). At an interior peak, slopes just to the left are $\ge0$ and just to the right are $\le0$, so the slope at the peak must be exactly $0$. ¶ Step 2: subtract the secant line from $f$. Let $g(x)=f(x)-\left[f(a)+m(x-a)\right]$, where $m$ is the secant slope. Then $g(a)=g(b)=0$, so Rolle gives a $c$ with $g'(c)=0$, which says $f'(c)=m$.
break: Not differentiable: $f(x)=|x|$ on $[-1,1]$. The average rate is $0$, but the slope is only ever $-1$ or $1$. The corner lets it skip $0$.
break: Not continuous: on $[0,1]$, $f(x)=x$ for $x<1$ and $f(1)=0$. The average rate is $0$, but the slope is $1$ everywhere inside.
exam: "Must there be a time when $v(t)=k$?" or "Must $f'(c)=k$ for some $c$?" with a table. Full credit: state that $f$ is differentiable (so continuous), compute the average rate of change, and conclude by the MVT. Don't confuse it with the IVT: the IVT is about values of $f$; the MVT is about values of $f'$.
thm: Increasing/decreasing test and the first derivative test
says: If $f'>0$ on an interval, $f$ increases there. A relative max happens where $f'$ switches from positive to negative.
why: A positive slope everywhere means you're always going uphill. If $f'$ goes from $+$ to $-$, you went up and then down: a peak.
proof: Take any $x_1<x_2$ in the interval. The MVT gives $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$ for some $c$ between them. Both factors are positive, so $f(x_2)>f(x_1)$. That's exactly "increasing." The same argument with $f'=0$ shows a function with zero derivative is constant, which is why antiderivatives differ only by $+C$ (Unit 6).
break: The sign has to hold on an interval with no gaps. $f(x)=-\frac1x$ has $f'(x)=\frac{1}{x^2}>0$ everywhere it's defined, but $f(-1)=1>f(1)=-1$. The break at $0$ ruins "increasing."
exam: FRQ justifications: "$f$ has a relative max at $x=3$ because $f'$ changes from positive to negative there." The second derivative test is also accepted when $f'(c)=0$ and $f''(c)\ne0$.
der: Why the second derivative test works
steps: Suppose $f'(c)=0$ and $f''(c)<0$. Then $f'$ is decreasing as it passes through $c$. ¶ A decreasing $f'$ that equals $0$ at $c$ must be positive just before $c$ and negative just after. ¶ That's the first derivative test for a max. So the second derivative test is a shortcut for the first. When $f''(c)=0$ the shortcut says nothing: $x^3$, $x^4$ and $-x^4$ all have $f'(0)=f''(0)=0$ but behave differently.
link: Back to Unit 1: the EVT and IVT both need continuity on a closed interval; the MVT adds differentiability.
link: Back to Unit 4: the general proof of L'Hôpital's Rule uses a version of the MVT.
link: Ahead to Unit 6: "zero derivative means constant" is why antiderivatives differ by a constant $C$, and the proof of the Fundamental Theorem uses the MVT.
link: Ahead to Unit 10: the Lagrange error bound is a souped-up MVT for Taylor polynomials.
myth: "If $f'(c)=0$, then $f$ has a max or min at $c$." || Peaks and valleys do have flat tangents, so a flat tangent feels like their signature. || Flat is necessary but not enough. $f(x)=x^3$ has $f'(0)=0$ but keeps rising through $0$; it only pauses. You need $f'$ to change sign.
myth: "An inflection point is wherever $f''=0$." || That's where you look for candidates, so the two ideas blur. || $f''$ has to change sign. $f(x)=x^4$ has $f''(0)=0$, but it's concave up on both sides, so no inflection.
myth: "On a graph of $f'$, a peak means a max of $f$." || You're trained to look for peaks. || On an $f'$ graph, a peak is where $f$ is climbing most steeply: an inflection point of $f$. Maxima of $f$ are where the $f'$ graph crosses the axis going from above to below.
check: Can a function have $f'(c)=0$ and no max or min there? Why? || Yes: $f(x)=x^3$ at $0$. The slope is $0$ for an instant but nonnegative on both sides, so the function keeps increasing. A max or min needs $f'$ to change sign.
check: Can a function have a max at a point where $f'(c)$ doesn't exist? || Yes. $f(x)=-|x|$ has a max at $0$, a sharp corner with no derivative. That's why "critical point" includes points where $f'$ is undefined.
check: A car's position is differentiable, and it covered 100 miles in 2 hours. What does the MVT guarantee? What doesn't it guarantee? || That at some instant the velocity was exactly 50 mph. It doesn't say when, and it doesn't promise the car ever went 70 or even went over 50 (it could have held 50 the whole time).
check: Why does the EVT need a closed interval, while the MVT only needs differentiability on the open interval? || The EVT needs endpoints included so a max can't hide at a missing endpoint. The MVT only needs slopes inside; the endpoints are used just for the secant, and continuity there is enough. $\sqrt x$ on $[0,1]$ has a vertical tangent at $0$, and the MVT still applies.

## 6 Integration and Accumulation of Change
q: If you know how fast something is changing at every moment, how much does it change in total? A speedometer tells you speed at each instant. How far did you go?
core: If the rate were constant, total change would be rate $\times$ time: the area of a rectangle under a flat graph. When the rate varies, chop the time into tiny pieces where it's almost constant, add up rate $\times$ (tiny time) for each piece, and let the pieces get infinitely thin. That limit of sums is the definite integral: the signed area under the rate graph. ¶ The Fundamental Theorem of Calculus links this to derivatives. To add up a rate, find a function whose derivative is that rate and subtract its values at the endpoints. Adding infinitely many tiny pieces, which sounds impossible, comes down to one subtraction. ¶ Accumulation and rate are two views of the same thing: integrate a rate to get the amount, differentiate the amount to get the rate back.
viz: riemann
cap: Rectangles approximate the area under $f(x)=2+\sin x$ on $[0,6]$. Increase $n$ and switch methods: every method closes in on the exact value, $13-\cos6\approx12.0398$.
viz: ftc1
cap: Top: the area under $f$ from $0$ to $x$, with area below the axis counted as negative. Bottom: that area as a function, $A(x)=\int_0^xf(t)\,dt$. Move $x$ and watch the slope of $A$ (green) always equal the height $f(x)$. That's FTC part 1.
thm: Fundamental Theorem of Calculus, part 1
says: If you build a function by accumulating area under $f$, the area grows at a rate equal to the height of $f$ at the moving edge: $\frac{d}{dx}\int_a^xf(t)\,dt=f(x)$.
why: Push the right edge from $x$ to $x+h$. The extra area is a thin sliver, almost a rectangle of height $f(x)$ and width $h$. So area grows at about $f(x)$ per unit of $x$. Think of painting a fence left to right: the painted area grows at a rate equal to the height of the board you're on.
proof: Let $A(x)=\int_a^xf(t)\,dt$. Then $\frac{A(x+h)-A(x)}{h}=\frac1h\int_x^{x+h}f(t)\,dt$, which is the average value of $f$ on $[x,x+h]$. Since $f$ is continuous, that average is squeezed between the min and max of $f$ on the tiny interval, and both go to $f(x)$ as $h\to0$. So $A'(x)=f(x)$. With a moving upper limit $g(x)$, the chain rule adds a factor: $f(g(x))\,g'(x)$.
break: $f$ has to be continuous at $x$. If $f$ jumps from $0$ to $1$ at $t=0$, then $A(x)=\int_{-1}^xf(t)\,dt$ is $0$ for $x<0$ and $x$ for $x\ge0$. It has a corner at $0$, so $A'(0)$ doesn't exist.
exam: Every year: $g(x)=\int_a^xf(t)\,dt$ with $f$ given as a graph. Then $g'=f$ and $g''=f'$. So $g$ increases where the graph of $f$ is above the axis, and $g$ has inflection points where the graph of $f$ peaks or bottoms out. A moving limit like $x^2$ needs the chain rule.
thm: Fundamental Theorem of Calculus, part 2
says: To find the total change of $F$, add up its rate: $\int_a^bf(x)\,dx=F(b)-F(a)$ whenever $F'=f$. Equivalently, $\int_a^bF'(x)\,dx=F(b)-F(a)$: the integral of a rate of change is the net change.
why: The distance you drove from 1 pm to 3 pm is your 3 pm odometer reading minus your 1 pm reading. The odometer is an antiderivative of speed. Each tiny piece of speed $\times$ time is a tiny change in the odometer, and the tiny changes add up to the total change.
proof: From part 1, $A(x)=\int_a^xf$ is an antiderivative of $f$. Any other antiderivative $F$ has the same derivative, so $F=A+C$ (Unit 5: zero derivative means constant). Then $F(b)-F(a)=A(b)-A(a)=\int_a^bf-0$. ¶ A second proof using Riemann sums: split $[a,b]$ into pieces. On each, the MVT gives $F(x_i)-F(x_{i-1})=f(c_i)\Delta x$. Add them up. The left side collapses (telescopes) to $F(b)-F(a)$, and the right side is a Riemann sum that becomes the integral.
break: $f$ has to be integrable on the whole interval, with no blow-ups. $\int_{-1}^1\frac{1}{x^2}\,dx$ "evaluated" naively gives $\left[-\frac1x\right]_{-1}^1=-1-1=-2$: a negative area for a positive function. The blow-up at $0$ breaks the theorem; this is really an improper integral, and it diverges.
exam: Net change: $\int_a^bR(t)\,dt$ is the amount gained. Classic FRQ setup: amount at time $t$ = starting amount + $\int_0^t$(rate in $-$ rate out). Calculator parts apply it directly with numerical integration.
der: Integration by parts from the product rule
steps: Product rule: $(uv)'=u'v+uv'$. ¶ Integrate both sides: $uv=\int v\,du+\int u\,dv$. ¶ Rearrange: $\int u\,dv=uv-\int v\,du$. ¶ So integration by parts is the product rule run backwards. It trades one integral for another, so choose $u$ to be something whose derivative is simpler ($x\to1$, $\ln x\to\frac1x$).
der: $u$-substitution from the chain rule
steps: Chain rule: $\frac{d}{dx}F(g(x))=F'(g(x))\,g'(x)$. ¶ Read it backwards: $\int f(g(x))\,g'(x)\,dx=F(g(x))+C$, where $F'=f$. ¶ Writing $u=g(x)$ and $du=g'(x)\,dx$ is bookkeeping for spotting this pattern. That's why you look for "a function and its derivative" in the integrand.
der: Why $\int\frac1x\,dx=\ln|x|+C$
steps: For $x>0$, it's $\frac{d}{dx}\ln x=\frac1x$ read backwards. ¶ For $x<0$: $\frac{d}{dx}\ln(-x)=\frac{1}{-x}\cdot(-1)=\frac1x$. So $\ln|x|$ covers both sides. ¶ It fills the one gap in the power rule: $\int x^n\,dx=\frac{x^{n+1}}{n+1}+C$ breaks at $n=-1$, and $\ln$ is exactly what fits there.
link: Back to Unit 2: every derivative rule becomes an antiderivative rule. The product rule becomes integration by parts; the chain rule becomes substitution.
link: Back to Unit 5: the FTC proof uses "zero derivative means constant", which is also why there's a $+C$.
link: Ahead to Unit 7: solving a differential equation means integrating a rate to recover the function.
link: Ahead to Unit 8: area, volume, arc length and distance all use the same move, slice and add up, so Riemann sums turn into integrals.
link: Ahead to Unit 10: the integral test compares an infinite series with an improper integral.
myth: "The integral is just the area under the curve." || Area is the main picture you're taught. || It's signed area: regions below the axis count as negative. That's what makes $\int v\,dt$ the displacement (backward motion subtracts). For total distance or geometric area you need $|v|$, or top minus bottom.
myth: "$\frac{d}{dx}\int_a^{x^2}f(t)\,dt=f(x^2)$." || FTC 1 says to plug in the upper limit. || When the edge moves at a rate other than $1$, area sweeps in faster or slower. The edge $x^2$ moves at rate $2x$, so the answer is $f(x^2)\cdot2x$.
myth: "More rectangles always make a left Riemann sum bigger." || More detail feels like more area. || For an increasing function, left sums underestimate and grow toward the true value. For a decreasing function, left sums overestimate and shrink toward it. They approach the integral from whichever side the shape dictates.
check: Water flows into a tank at $R(t)$ liters per minute. What does $\int_0^{10}R(t)\,dt$ mean, and what are its units? || The total liters that flowed in during the first 10 minutes. Units: (liters per minute) $\times$ minutes = liters.
check: $g(x)=\int_0^xf(t)\,dt$, and the graph of $f$ is above the axis on $(0,3)$. What is $g$ doing there? || Increasing, because $g'=f>0$. Each step to the right adds positive area.
check: Why do left and right Riemann sums of a continuous function have the same limit, even though they use different heights? || As the rectangles get thinner, the left and right heights of each one get closer together (continuity), so the gap between the two sums shrinks to $0$.
check: Why is there no $+C$ in a definite integral? || The constant appears in both $F(b)$ and $F(a)$, and it cancels when you subtract.
check: A function is decreasing. Is the trapezoidal sum an overestimate or an underestimate? || You can't tell from "decreasing". It depends on concavity. Trapezoids overestimate when the function is concave up (each chord lies above the curve) and underestimate when it's concave down.

## 7 Differential Equations
q: Many laws of nature describe how things change rather than what they are. "A population grows in proportion to its size." "Hot coffee cools in proportion to how much hotter it is than the room." If you know the rule for the rate, can you recover the function?
core: A differential equation is an equation about a rate, like $\frac{dy}{dt}=ky$. A solution is a whole function that obeys it at every instant. Usually there are infinitely many solutions, one for each starting value, and an initial condition picks out the one you want. ¶ A slope field draws the rule: at each point, a short segment with the slope the equation demands there. A solution curve follows the segments, like a leaf drifting on a current. ¶ Separable equations can be solved exactly: move all the $y$'s to one side and all the $x$'s to the other, integrate both sides, and use the initial condition. When you can't solve exactly, Euler's method follows the slope field in small straight steps.
viz: slope
cap: Click or tap anywhere to start a solution there. Turn on Euler's method to watch straight-line steps chase the true curve. Smaller steps follow it more closely.
viz: slopematch
cap: A matching game. Read the slope field: where are the segments flat? Are columns or rows parallel? Then pick the equation that made it.
der: Why separation of variables works
steps: Start with $\frac{dy}{dx}=g(x)h(y)$. Divide: $\frac{1}{h(y)}\frac{dy}{dx}=g(x)$. ¶ Integrate both sides with respect to $x$: $\int\frac{1}{h(y)}\frac{dy}{dx}\,dx=\int g(x)\,dx$. ¶ The left side is a $u$-substitution (the chain rule backwards) with $u=y$: it becomes $\int\frac{1}{h(y)}\,dy$. So "multiplying both sides by $dx$" is shorthand for this substitution, not illegal fraction magic.
der: Exponential growth: $\frac{dy}{dt}=ky$ gives $y=y_0e^{kt}$
steps: Separate: $\frac{dy}{y}=k\,dt$. Integrate: $\ln|y|=kt+C$. ¶ Exponentiate: $|y|=e^{kt+C}=e^C\cdot e^{kt}$. Call $\pm e^C$ a new constant $A$: $y=Ae^{kt}$. ¶ At $t=0$, $y=A$, so $A=y_0$. ¶ In words: when the growth rate is proportional to the amount, the amount multiplies by the same factor over every equal stretch of time.
der: Why logistic growth is fastest at $P=\frac L2$
steps: The growth rate is $R(P)=kP\left(1-\frac PL\right)=kP-\frac kLP^2$, a downward parabola in $P$. ¶ It's $0$ at $P=0$ (no one to reproduce) and at $P=L$ (no room left). ¶ A parabola peaks halfway between its zeros: at $P=\frac L2$. ¶ Also, $\frac{dP}{dt}>0$ when $0<P<L$ and $\frac{dP}{dt}<0$ when $P>L$, so every positive solution heads to $L$, the carrying capacity.
der: Euler's method is repeated linearization
steps: From $(x_0,y_0)$, the differential equation gives the tangent slope $f(x_0,y_0)$. ¶ Walk along that tangent line for a step $\Delta x$: $y_1=y_0+f(x_0,y_0)\Delta x$. That's the Unit 4 tangent-line estimate. ¶ Recompute the slope at the new point and repeat. Errors pile up because each step uses a slightly stale slope; smaller steps mean smaller errors. If the solutions are concave up, Euler underestimates, because tangent lines lie below the curve.
link: Back to Unit 4: Euler's method is linearization used over and over.
link: Back to Unit 6: solving $\frac{dy}{dx}=f(x)$ is just finding an antiderivative. Separable equations need integration on both sides.
link: Ahead to Unit 10: the series for $e^x$ is built so that differentiating it term by term gives the same series back, so it solves $y'=y$.
myth: "$e^{x+C}=e^x+C$." || You're used to tacking $+C$ on at the end. || $e^{x+C}=e^x\cdot e^C$: the constant becomes a multiplier. That's why exponential solutions look like $y=Ae^{kt}$, not $e^{kt}+C$.
myth: "The $+C$ can wait until the very end." || You usually tidy up constants last. || The $+C$ belongs at the moment you integrate, and you should solve for it with the initial condition as soon as you can. Adding it later puts it in the wrong place: $\ln y=x^2$ then $y=e^{x^2}+C$ is not the same as $y=Ae^{x^2}$. On AP FRQs, a missing $+C$ at the integration step costs most of the remaining points.
myth: "Solution curves in a slope field can cross." || Curves on a graph cross all the time. || At each point the equation gives one slope. For the equations on the AP, two solutions passing through the same point would follow the same slope from there on, so they'd be the same solution. Solution curves don't cross.
check: In the slope field for $\frac{dy}{dx}=y-x$, what do the segments look like along the line $y=x$? || Horizontal. The slope there is $0$.
check: Why does a differential equation have many solutions, and what picks one out? || The equation only fixes the slope at each point, and a curve can start anywhere. An initial condition picks the starting point, and that fixes the whole curve.
check: A logistic population starts at $P(0)=0.8L$. Is the graph of $P$ concave up or down? || Concave down. Above $\frac L2$, the growth rate shrinks as $P$ grows, so $P$ increases at a slowing rate.
check: Euler's method with step $0.1$ or step $0.01$: which is more accurate, and why? || Step $0.01$. Each step follows a tangent line that drifts away from the true curve; shorter steps correct the slope more often.

## 8 Applications of Integration
q: How do you measure shapes that aren't rectangles: the area between two curves, the volume of a vase, the length of a hanging cable, the average temperature over a day?
core: Every problem in this unit uses the same recipe. 1) Slice the object into thin pieces. 2) Approximate one slice by a simple shape whose size you know: a rectangle, a disk, a washer, a short straight segment. 3) Add up all the slices and let them get infinitely thin. That sum becomes an integral. ¶ Once you trust the recipe, you don't need to memorize formulas. Area between curves is (height of a strip) $\times\,dx$. A disk is $\pi r^2\times dx$. A tiny piece of curve is $\sqrt{dx^2+dy^2}$. ¶ An integral is a sum of tiny contributions. If you can describe one slice, you can set up the integral.
viz: disks
cap: The region under $y=\sqrt x$ on $[0,4]$, spun around the $x$-axis. Each slice becomes a thin disk with volume $\pi r^2\Delta x$ (radius taken at the slice's left edge). Add more disks and the total closes in on the exact volume, $8\pi\approx25.13$.
thm: Mean Value Theorem for integrals (average value)
says: A continuous function reaches its average value somewhere: there's a $c$ in $[a,b]$ with $f(c)=\frac{1}{b-a}\int_a^bf(x)\,dx$.
why: Picture the area under $f$ as water in a tank of width $b-a$. Let it settle flat: the water level is the average value. The original curve has to be above that level somewhere and below it somewhere (or equal everywhere), so, being continuous, it crosses the level.
proof: Let $F(x)=\int_a^xf(t)\,dt$, so $F'=f$ by FTC 1. Apply the ordinary MVT to $F$: $F'(c)=\frac{F(b)-F(a)}{b-a}$, which says $f(c)=\frac{1}{b-a}\int_a^bf$. It's the derivative MVT applied to the accumulation function.
break: Not continuous: $f=0$ on $[0,1)$ and $f=1$ on $[1,2]$ has average value $\frac12$ but never equals $\frac12$.
exam: Average value questions are common ("average temperature from $t=0$ to $t=6$"). Watch the wording: average value of $f$ uses $\frac{1}{b-a}\int_a^bf$; average rate of change of $f$ uses $\frac{f(b)-f(a)}{b-a}$.
der: Average value is an ordinary average with infinitely many samples
steps: Take $n$ equally spaced samples: average $=\frac{f(x_1)+\dots+f(x_n)}{n}$. ¶ Since $\Delta x=\frac{b-a}{n}$, we have $\frac1n=\frac{\Delta x}{b-a}$, so the average equals $\frac{1}{b-a}\sum f(x_i)\Delta x$. ¶ As $n\to\infty$, the sum becomes $\int_a^bf$.
der: The disk and washer methods from slicing
steps: Spin the region under $y=R(x)$ around the $x$-axis. A slice of thickness $\Delta x$ becomes a disk with radius $R(x)$. ¶ Volume of a disk = (area of its face) $\times$ (thickness) $=\pi R(x)^2\Delta x$. Add them up: $\sum\pi R(x_i)^2\Delta x\to\pi\int_a^bR(x)^2\,dx$. ¶ With a hole of radius $r(x)$, each slice is a washer: big disk minus small disk, $\pi(R^2-r^2)\Delta x$. ¶ The same recipe gives known cross-sections: $V=\int_a^bA(x)\,dx$, where $A(x)$ is the area of a slice's face (a square, semicircle, triangle and so on).
der: Arc length from the Pythagorean theorem
steps: Zoom in on a tiny piece of the curve. It's nearly a straight segment: the hypotenuse of a right triangle with legs $\Delta x$ and $\Delta y$. ¶ Its length is $\sqrt{(\Delta x)^2+(\Delta y)^2}=\sqrt{1+\left(\frac{\Delta y}{\Delta x}\right)^2}\,\Delta x$. ¶ Add the pieces and let them shrink. $\frac{\Delta y}{\Delta x}\to f'(x)$, so $L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx$. ¶ The same triangle, with $\Delta x$ and $\Delta y$ both coming from time $t$, gives the parametric formula in Unit 9.
link: Back to Unit 6: every formula here is a Riemann sum turned into an integral, and FTC 2 evaluates them.
link: Back to Unit 4: displacement is $\int v\,dt$ and distance is $\int|v|\,dt$. Motion again, now with accumulation.
link: Ahead to Unit 9: arc length and speed in the plane use the same Pythagorean triangle, and polar area uses wedges instead of rectangles.
myth: "A washer's volume is $\pi(R-r)^2\,dx$." || You take the difference of the radii, the thickness of the ring, and treat it like a radius. || A washer is a big disk with a small disk removed: $\pi R^2-\pi r^2$. A ring 1 unit thick near the axis has much less area than a ring 1 unit thick far from it, and $\pi(R-r)^2$ can't tell them apart.
myth: "Area between curves: just integrate $f-g$." || Usually one curve stays on top. || If the curves cross, top and bottom switch and $f-g$ turns negative, canceling part of the positive area. Split the integral at the intersection points, or integrate $|f-g|$.
myth: "Arc length is $\int\sqrt{1+f(x)^2}\,dx$." || You remember a square and a square root. || The triangle's legs are $dx$ and $dy$, so the slope $f'(x)$ goes inside, not the height. A horizontal line high above the axis has plenty of height but no extra length.
check: Without computing: which has more volume, spinning $y=x$ on $[0,1]$ around the $x$-axis, or spinning $y=1$ on $[0,1]$? || Spinning $y=1$ gives a full cylinder; spinning $y=x$ gives a cone inside it, which is smaller (exactly a third of the cylinder).
check: Why does a volume slice have the form (area of its face) $\times$ (thickness)? || Over a tiny thickness, the cross-section barely changes, so the slice is nearly a flat prism or cylinder, whose volume is base area times height.
check: A particle's velocity is negative for part of $[0,5]$. Which is bigger: $\int_0^5v(t)\,dt$ or $\int_0^5|v(t)|\,dt$? || The second. Absolute value stops backward motion from canceling forward motion.
check: Why is the arc length of $y=f(x)$ from $a$ to $b$ always at least $b-a$? || The integrand $\sqrt{1+(f')^2}$ is always at least $1$. A curve is never shorter than the horizontal distance it spans.

## 9 Parametric, Polar and Vector-Valued Functions
q: A thrown ball, a planet's orbit, a spiral: some paths aren't graphs of $y=f(x)$. How do you describe a path that loops back on itself, and how do you find its slope, speed, length and the area it encloses?
core: Parametric equations give position as a function of time: $x(t)$ and $y(t)$. Now a path can loop, cross itself or reverse, and you know where the point is and when it's there. Velocity is the vector $\langle x'(t),y'(t)\rangle$, and its length is the speed. ¶ Polar coordinates locate a point by its distance $r$ from the origin and its angle $\theta$. Shapes built around a center (circles, roses, spirals, cardioids) have simple polar equations. ¶ The calculus is the same as before, with one new variable in the middle. Slopes come from the chain rule, lengths from Pythagoras, and areas from slicing. In polar, the natural slice is a thin wedge, like a slice of pizza.
viz: polar
cap: The cardioid $r=1+\cos\theta$. Drag $\beta$ to sweep wedges from $\theta=0$ to $\beta$. Each wedge is almost a circular sector with area $\frac12r^2\Delta\theta$, and the running total matches $\frac12\int_0^\beta r^2\,d\theta$.
der: Parametric slope $\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$
steps: Both $x$ and $y$ depend on $t$. Chain rule: $\frac{dy}{dt}=\frac{dy}{dx}\cdot\frac{dx}{dt}$. ¶ Divide (when $\frac{dx}{dt}\neq0$): $\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$. ¶ In words: in a tiny time, the point moves $dx$ across and $dy$ up, and the slope is their ratio. Horizontal tangent: $\frac{dy}{dt}=0$ with $\frac{dx}{dt}\neq0$. Vertical tangent: $\frac{dx}{dt}=0$ with $\frac{dy}{dt}\neq0$.
der: The second derivative $\frac{d^2y}{dx^2}$
steps: $\frac{d^2y}{dx^2}$ means "the derivative of $\frac{dy}{dx}$ with respect to $x$." ¶ But $\frac{dy}{dx}$ is written in terms of $t$. So apply the same slope formula to the function $\frac{dy}{dx}$: $\frac{d}{dx}\left(\frac{dy}{dx}\right)=\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt}$. ¶ You divide by $\frac{dx}{dt}$ because you need the change per unit of $x$, not per unit of $t$.
der: Speed and arc length in the plane
steps: In a tiny time $dt$, the point moves $dx=x'(t)\,dt$ across and $dy=y'(t)\,dt$ up. ¶ By Pythagoras, the distance moved is $\sqrt{dx^2+dy^2}=\sqrt{x'(t)^2+y'(t)^2}\,dt$. ¶ So speed (distance per unit time) is $\sqrt{x'^2+y'^2}$, and total distance traveled is $\int_a^b\sqrt{x'^2+y'^2}\,dt$. Speed is the length of the velocity vector.
der: Polar area from wedges
steps: A circular sector with radius $r$ and angle $\theta$ has area $\frac12r^2\theta$: it's the fraction $\frac{\theta}{2\pi}$ of the full circle's area $\pi r^2$. ¶ On a polar curve, a thin wedge with angle $\Delta\theta$ has a nearly constant radius, so its area is about $\frac12r^2\Delta\theta$. ¶ Add the wedges: $A=\frac12\int_\alpha^\beta r^2\,d\theta$. The $\frac12$ comes from the sector formula, which is why you can't drop it.
link: Back to Unit 3: the parametric slope is the chain rule. The polar slope uses the product rule on $x=r\cos\theta$, $y=r\sin\theta$.
link: Back to Unit 8: arc length uses the same Pythagorean triangle, and polar area is the same slice-and-add recipe with wedges.
link: Back to Unit 4: motion along a line becomes motion in the plane. Velocity and acceleration are now vectors, and speed is a length.
myth: "$\frac{d^2y}{dx^2}=\frac{y''(t)}{x''(t)}$." || The first derivative was a ratio of $t$-derivatives, so the second seems like it should be too. || You need the rate of change of the slope per unit of $x$. Differentiate $\frac{dy}{dx}$ with respect to $t$, then divide by $\frac{dx}{dt}$. A ratio of second derivatives doesn't measure anything.
myth: "Speed is $x'(t)+y'(t)$." || Velocity has two parts, so add them. || The two parts are perpendicular, so they combine like the legs of a right triangle. Moving 3 units east and 4 units north each second is a speed of 5, not 7.
myth: "Polar area always runs from $0$ to $2\pi$." || A full turn seems to cover everything. || Many curves trace themselves fully in less than a full turn. $r=3\sin\theta$ traces its circle once on $[0,\pi]$, so going to $2\pi$ counts it twice. Find the $\theta$ range that traces the region exactly once.
check: At some instant a particle has $\frac{dx}{dt}=0$ and $\frac{dy}{dt}=3$. Describe its motion. || Moving straight up at speed $3$. The path has a vertical tangent there.
check: On a polar curve, what does $r=0$ mean geometrically, and why does it matter for area? || The curve passes through the origin (the pole). Those $\theta$ values often mark where a petal or loop starts and ends, so they're the bounds of an area integral.
check: Why does a parametric description carry more information than a picture of the path? || It also says when and in which direction the point passes each place. The same path traced fast, slow or backwards has different parametric equations.
check: Two particles go once around the same circle, one twice as fast as the other. How do their arc length integrals compare? || They give the same distance, one circumference. The faster particle's speed is doubled, but its time interval is halved.

## 10 Infinite Sequences and Series
q: Can you add infinitely many numbers and get a finite answer? And can a function like $\sin x$ or $e^x$, which your calculator computes in an instant, be built from nothing but adding and multiplying?
core: Walk halfway to a wall, then half the remaining distance, then half again: $\frac12+\frac14+\frac18+\cdots$. You take infinitely many steps, never pass the wall, and the total distance is exactly $1$. An infinite series converges when its partial sums (the running totals) settle on a single number. ¶ Shrinking terms aren't enough. $1+\frac12+\frac13+\frac14+\cdots$ grows without bound, just very slowly. The convergence tests are different ways of comparing a series with one whose behavior you already know. ¶ The payoff is Taylor series. Polynomials only need $+$ and $\times$. By matching a function's value, slope, curvature and every higher derivative at one point, you build a polynomial that hugs the function. With infinitely many terms, it can match the function exactly. That's how calculators compute $\sin x$ and $e^x$.
viz: taylor
cap: Add terms one at a time and watch the Taylor polynomial hug the function over a wider and wider stretch. Then try $\frac{1}{1-x}$: however many terms you add, it never works outside $-1<x<1$. That boundary is the radius of convergence.
viz: partial
cap: Partial sums $S_n$ for $n=1$ to $N$. Convergent series settle onto their limit (dashed line). The harmonic series keeps creeping upward forever, even though its terms shrink to $0$.
viz: seriesflow
cap: Which convergence test should you use? Answer the questions in order, or pick an example to see the path walked for you. The order matters: the cheap checks come first.
thm: $n$th term test for divergence
says: If the terms don't shrink to $0$, the series can't converge.
why: If you keep adding pieces that stay big (say, around $0.5$), the total grows by about $0.5$ each time and never settles.
proof: If $S_n\to S$, then $S_{n-1}\to S$ too, so $a_n=S_n-S_{n-1}\to S-S=0$. Convergence forces $a_n\to0$. Turned around: if $a_n\not\to0$, the series diverges.
break: The reverse is false. The harmonic series $\sum\frac1n$ has $a_n\to0$ but diverges. Group its terms: $\frac12$, then $\frac13+\frac14>\frac12$, then $\frac15+\dots+\frac18>\frac12$, and so on. That's infinitely many groups each worth more than $\frac12$.
exam: Check it first on any series: if $a_n\not\to0$, you're done (diverges). Never conclude convergence from $a_n\to0$.
thm: Geometric series
says: $\sum_{n=0}^\infty ar^n$ converges to $\frac{a}{1-r}$ when $|r|<1$, and diverges when $|r|\ge1$.
why: Each term is a fixed fraction of the one before. If that fraction is smaller than $1$ in size, the leftover distance keeps getting cut by the same factor, like the walk to the wall.
proof: $S_n=a+ar+\dots+ar^{n-1}$. Multiply by $r$: $rS_n=ar+\dots+ar^n$. Subtract: $S_n-rS_n=a-ar^n$, so $S_n=\frac{a(1-r^n)}{1-r}$. If $|r|<1$, $r^n\to0$ and $S_n\to\frac{a}{1-r}$. If $|r|\ge1$, $ar^n$ doesn't go to $0$, so the $n$th term test gives divergence.
break: $r=1$: $a+a+a+\cdots$ grows forever. $r=-1$: the partial sums bounce between $a$ and $0$ and never settle.
exam: Summing a series exactly, and as the model behind the ratio test. Also the source of $\frac{1}{1-x}=1+x+x^2+\cdots$, which produces many other Taylor series by substituting, differentiating or integrating.
thm: Integral test and $p$-series
says: If $f$ is positive and decreasing with $f(n)=a_n$, then $\sum a_n$ and $\int_1^\infty f(x)\,dx$ both converge or both diverge. Consequence: $\sum\frac{1}{n^p}$ converges exactly when $p>1$.
why: Draw rectangles of width $1$ with heights $a_1,a_2,\dots$. The series is their total area, and it's trapped between the area under the curve and that area plus the first rectangle. If one is finite, so is the other.
proof: For decreasing $f$: $\int_1^{N+1}f\le a_1+\dots+a_N\le a_1+\int_1^Nf$. If the improper integral is finite, the partial sums increase but stay bounded, so they converge. If it's infinite, the partial sums are pushed to infinity too. For $p$-series, $\int_1^\infty x^{-p}\,dx$ is finite exactly when $p>1$; at $p=1$ it's $\ln x\to\infty$.
break: Not decreasing: a function that's $0$ except for narrow spikes of height $1$ at each integer has a finite integral (if the spikes get thinner fast enough), yet the series, which only samples the spikes, is $1+1+1+\cdots$.
exam: Mostly used through the $p$-series facts, which then power the comparison tests. Know cold: $p>1$ converges, $p\le1$ diverges.
thm: Comparison and limit comparison tests
says: A positive series smaller than a convergent series converges. A positive series bigger than a divergent series diverges. Limit comparison: if $\frac{a_n}{b_n}$ approaches a positive finite number, the two series share the same fate.
why: Partial sums of a positive series only go up. If they're capped by a finite total, they have to settle. For limit comparison: if $a_n$ is eventually about $c$ times $b_n$, the two series are basically scaled copies.
proof: Direct: if $0\le a_n\le b_n$ and $\sum b_n=B$, the partial sums of $\sum a_n$ increase and stay below $B$, so they converge (an increasing sequence with a ceiling converges, by completeness again). Limit: if $\frac{a_n}{b_n}\to c>0$, then eventually $\frac c2b_n<a_n<2cb_n$, and direct comparison works in both directions.
break: Positivity matters: $-n\le\frac{1}{n^2}$, and $\sum(-n)$ diverges, but that says nothing about $\sum\frac{1}{n^2}$. Direction matters too: being smaller than a divergent series ($\frac{1}{n^2}<\frac1n$) proves nothing.
exam: Name the comparison series and state the inequality or the limit. A typical pairing: $\frac{1}{n^2+5}$ against $\frac{1}{n^2}$.
thm: Alternating series test and its error bound
says: If the terms alternate in sign, shrink in size and go to $0$, the series converges. And if you stop after $n$ terms, the error is no bigger than the first term you left out.
why: Picture the partial sums as steps: forward $b_1$, back $b_2$, forward $b_3$, and so on. Each step is shorter than the last, so you zigzag inside a narrowing corridor and close in on one point. The true sum is always trapped between two consecutive partial sums, so your distance from it is less than the next step.
proof: For $b_1-b_2+b_3-\cdots$: the even partial sums $S_{2k}=(b_1-b_2)+(b_3-b_4)+\cdots$ only increase, since each bracket is $\ge0$. They also stay below $b_1$, because $S_{2k}=b_1-(b_2-b_3)-\cdots$. So they converge to some $S$. Each odd sum is $S_{2k+1}=S_{2k}+b_{2k+1}$, and $b_{2k+1}\to0$, so the odd sums converge to $S$ too. Since $S$ always lies between consecutive partial sums, $|S-S_n|\le b_{n+1}$.
break: Not decreasing: $1-\frac12+\frac12-\frac14+\frac13-\frac18+\cdots$ (terms $\frac1k$ alternating with $-\frac{1}{2^k}$). The terms go to $0$, but the positive ones form the harmonic series, so the sum diverges.
break: Terms not going to $0$: $1-1+1-1+\cdots$ bounces forever.
exam: Full justification names all three: the terms alternate, $|a_n|$ is decreasing, and $\lim|a_n|=0$. The error bound appears with Taylor series for $\sin$, $\cos$ and $\ln(1+x)$ when they alternate at the given $x$.
thm: Ratio test
says: Compare each term with the one before. If the ratio settles below $1$, the series behaves like a convergent geometric series; if it settles above $1$, it diverges.
why: Eventually each term is about $L$ times the last, so the tail looks like a geometric series with ratio $L$.
proof: If $\left|\frac{a_{n+1}}{a_n}\right|\to L<1$, pick $r$ with $L<r<1$. Past some point $N$, every ratio is below $r$, so $|a_{N+k}|\le|a_N|r^k$: a convergent geometric series. Comparison gives absolute convergence. If $L>1$, the terms eventually grow, so they can't go to $0$.
break: $L=1$ gives no information. $\sum\frac1n$ (diverges) and $\sum\frac{1}{n^2}$ (converges) both have $L=1$. That's why the endpoints of an interval of convergence must be checked separately.
exam: The main tool for the radius and interval of convergence of a power series, and for series with factorials or exponentials.
thm: Taylor's theorem and the Lagrange error bound
says: If you approximate $f$ by its degree-$n$ Taylor polynomial, the next derivative controls the error: $|f(x)-P_n(x)|\le\frac{M}{(n+1)!}|x-a|^{n+1}$, where $M$ bounds $|f^{(n+1)}|$ between $a$ and $x$.
why: $P_n$ matches $f$'s value and first $n$ derivatives at $a$. The first mismatch is in the $(n+1)$st derivative, so the error looks like the next term of the series, $\frac{f^{(n+1)}}{(n+1)!}(x-a)^{n+1}$, with the derivative taken at some unknown point. Bound that derivative by $M$, and you've bounded the error. It's a higher-degree MVT: for $n=0$ it says $|f(x)-f(a)|\le M|x-a|$.
proof: Sketch for $n=1$. Let $R(x)=f(x)-P_1(x)$. Then $R(a)=R'(a)=0$ and $R''=f''$, so $|R''|\le M$. Integrate from $a$ once: $|R'(x)|\le M|x-a|$. Integrate again: $|R(x)|\le\frac{M}{2}|x-a|^2$. Each extra degree adds one more integration, which is where the $(n+1)!$ comes from.
break: $M$ has to bound the derivative on the whole interval between $a$ and $x$, not just at $a$. And the error doesn't automatically shrink as $n$ grows: for $\frac{1}{1-x}$ at $x=2$, the derivatives grow so fast that adding terms makes the approximation worse.
exam: An FRQ part almost every year: find $P_n$, then show the error is less than some amount using a given bound on $f^{(n+1)}$. When the series alternates at that $x$, the alternating series error bound is often simpler.
der: Where Taylor coefficients come from
steps: Suppose $f(x)=c_0+c_1x+c_2x^2+c_3x^3+\cdots$ near $0$. Plug in $x=0$: $f(0)=c_0$. ¶ Differentiate: $f'(x)=c_1+2c_2x+3c_3x^2+\cdots$, so $f'(0)=c_1$. Again: $f''(0)=2c_2$. Again: $f'''(0)=3\cdot2\cdot c_3$. ¶ The pattern: $f^{(n)}(0)=n!\,c_n$, so $c_n=\frac{f^{(n)}(0)}{n!}$. The factorial appears because differentiating $x^n$ over and over brings down $n$, then $n-1$, down to $1$.
der: The geometric series sum
steps: $S_n=a+ar+\dots+ar^{n-1}$, so $rS_n=ar+\dots+ar^n$. ¶ Subtracting cancels everything except the ends: $(1-r)S_n=a-ar^n$. ¶ For $|r|<1$, $r^n\to0$, so $S=\frac{a}{1-r}$. With $a=1$ and $r=x$: $\frac{1}{1-x}=1+x+x^2+\cdots$, the first power series.
der: Building the famous series
steps: $e^x$: every derivative is $e^x$, which is $1$ at $0$, so $c_n=\frac1{n!}$: $1+x+\frac{x^2}{2!}+\cdots$. ¶ $\sin x$: its derivatives at $0$ cycle $0,1,0,-1$, so only odd powers survive, with alternating signs. $\cos x$ is the derivative of the $\sin$ series, term by term. ¶ $\ln(1+x)$: integrate $\frac{1}{1+x}=1-x+x^2-\cdots$ (geometric with $r=-x$) term by term. ¶ New series from old: substitute ($e^{-x^2}$), multiply by $x$, differentiate or integrate. No new derivatives needed.
link: Back to Unit 1: a series is the limit of its partial sums, so convergence is a limit question.
link: Back to Unit 4: the tangent line is $P_1$. Taylor polynomials extend linearization to match curvature and beyond.
link: Back to Unit 6: the integral test turns a series into an improper integral, and power series can be integrated term by term.
link: Back to Unit 7: differentiating the series for $e^x$ term by term gives the same series back, so it solves $y'=y$.
myth: "If the terms go to $0$, the series converges." || Adding smaller and smaller amounts seems like it should level off. || The terms have to shrink fast enough. The harmonic series' terms go to $0$, but it still passes any number you name. It reaches $10$ after about $12{,}000$ terms, and $100$ eventually.
myth: "An infinite sum of positive numbers has to be infinite." || Infinitely many positive pieces, each adding something. || The pieces can shrink fast enough that the total stays bounded: $\frac12+\frac14+\frac18+\cdots=1$. This is Zeno's paradox, resolved.
myth: "With enough terms, a Taylor polynomial is accurate everywhere." || The pictures for $\sin$ and $e^x$ keep getting better. || Only inside the interval of convergence. The series for $\frac{1}{1-x}$ and $\ln(1+x)$ fail farther than $1$ from the center, no matter how many terms you add. Try it in the Taylor visual above.
check: The terms of a series go to $0$. What can you conclude? || Nothing yet. It might converge ($\sum\frac1{n^2}$) or diverge ($\sum\frac1n$). You need another test.
check: Why is the coefficient of $x^n$ in a Taylor series divided by $n!$? || Differentiating $x^n$ $n$ times produces $n!$. Dividing by $n!$ makes the polynomial's $n$th derivative at the center match $f^{(n)}$ exactly.
check: Why can't the ratio test decide the endpoints of an interval of convergence? || At the endpoints the ratio's limit is exactly $1$, the case the test can't decide. You need another test there.
check: For an alternating series that meets the test, why must the true sum lie between any two consecutive partial sums? || The partial sums overshoot in alternating directions with shrinking steps, so the sum is trapped in each interval between $S_n$ and $S_{n+1}$.
check: $\sum\frac{1}{n^{1.0001}}$ converges but $\sum\frac1n$ diverges. Why can such a tiny change matter? || $p=1$ is the exact boundary where the area under $\frac{1}{x^p}$ goes from infinite ($\ln x$ grows forever) to finite. Any power above $1$, however slightly, shrinks fast enough in the long run.
`;
