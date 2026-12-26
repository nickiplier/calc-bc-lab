/* Topic-by-topic lessons for Calc BC Lab. A unit listed here is shown one topic at a time; other units use LESSON_SRC.
   Unit keys: book, q, map, group (name || topic ids), notap, link.
   Topic keys (after "### <id>"): book, line, goal, idea, viz, cap, box (title || lines), ex (title || problem || steps), ap,
   quiz (question || choices, * marks the right one || explanation), myth (wrong || why it feels right || why it's wrong), sum,
   thm (then says/why/proof/break/exam), der (then steps), id (anchor for the last thm/der), check (question || answer).
   A ¶ splits paragraphs, lines or steps. Everything here is written for this lab; nothing is copied from a textbook. */
window.TOPIC_SRC = String.raw`
## 1
book: Chapter 2 (2.1–2.6)
q: How can you talk about where a function is heading at a point where you can't plug in? The speed at one instant, for example, looks like $\frac{0\text{ distance}}{0\text{ time}}$.
map: This unit has four parts. First you learn what a limit is and how to read one from a graph or a table (Topic 1), then how to compute one with algebra, including the cases that start as $\frac00$ (Topic 2). Next comes continuity: the common case where the limit is the value (Topic 3). Then you look at blow-ups and at what happens far out on the graph (Topic 4). Last, the Intermediate Value Theorem says what continuity guarantees (Topic 5).
group: What a limit is, and how to find one || 1a 1b
group: Continuity || 1c
group: Blow-ups and the far ends of a graph || 1d
group: What continuity guarantees || 1e
notap: In your book but not on the AP exam: 2.7 Precise Definitions of Limits (the epsilon-delta definition). Chapter 1, Functions, is review that the course assumes you already know.
link: Ahead to Unit 2: the derivative is a limit, $\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$, and it always starts as $\frac00$. The algebra in Topic 2 is how you handle it.
link: Ahead to Unit 4: L'Hôpital's Rule is a faster way to finish many $\frac00$ and $\frac\infty\infty$ limits.
link: Ahead to Unit 5: the Extreme Value Theorem, like the Intermediate Value Theorem, needs a function that is continuous on a closed interval.
link: Ahead to Units 6 and 10: an integral is a limit of sums, and an infinite series is a limit of partial sums. Same idea, different settings.

### 1a
book: 2.1 The Idea of Limits · 2.2 Definitions of Limits
line: What it means for $f(x)$ to head toward a value, read from a graph or a table.
goal: Say in words what $\lim_{x\to a}f(x)=L$ means ¶ Read one-sided and two-sided limits from a graph, including at holes and jumps ¶ Estimate a limit from a table of values ¶ Tell when a limit does not exist
words: limit || the value that $f(x)$ gets closer and closer to as $x$ gets closer to $a$
words: one-sided limit || the same idea, using only $x$ to the left of $a$ ($x\to a^-$) or only to the right ($x\to a^+$)
words: DNE || "does not exist": no single number works as the limit
words: hole || one missing point on a graph, drawn as an open circle
words: jump || a place where the graph breaks and starts again at a different height
ih: Start with a speed you can't compute
ip: A ball dropped from a tower falls $16t^2$ feet in $t$ seconds. How fast is it going at exactly $t=2$? Speed is distance over time, but at one instant both are $0$. ¶ So look at short time intervals instead. From $t=2$ to $t=2+h$ the ball falls $16(2+h)^2-64=64h+16h^2$ feet, so its average speed is $\frac{64h+16h^2}{h}=64+16h$ feet per second. ¶ With $h=0.1$ that is $65.6$. With $h=0.01$ it is $64.16$. With $h=0.001$ it is $64.016$. At $h=0$ the formula would be $\frac00$, but the averages clearly close in on $64$. That target is the limit, and it's the speed at $t=2$.
ih: See it
viz: limit
cap: $f(x)=\frac{x^3-27}{x-3}$ has a hole at $x=3$, so you can't plug in. The outputs on both sides still close in on $27$.
guide: The blue curve is $y=\frac{x^3-27}{x-3}$. The open circle at $x=3$ is the hole: $f(3)$ doesn't exist. ¶ The two dots are at $x=3-h$ and $x=3+h$, one on each side of the hole. The lines from each dot to the $y$-axis show their outputs. ¶ The slider sets $h$, the distance from $3$. The line under the picture gives both outputs. || Press Play, or move the slider slowly to the right. Moving it right makes $h$ smaller. || The two dots slide toward the hole from both sides. $f(3-h)$ stays a little under $27$ and $f(3+h)$ a little over, and both get as close to $27$ as you like. ¶ No dot ever lands on $x=3$. The limit never needs the value there. || $\lim_{x\to3}f(x)=27$ because the outputs close in on $27$ from both sides, even though $f(3)$ is undefined: [[what a limit means|1:1a:pf-lim]], [[one-sided limits|1:1a:pf-onesided]].
ih: One side at a time
ip: Sometimes the two sides disagree. Take a parking garage that charges 5 dollars for up to $2$ hours and 9 dollars for more. Just before $2$ hours the price is $5$. Just after, it's $9$. ¶ So we ask about each side separately. The left-hand limit, $\lim_{t\to2^-}$, uses only times below $2$: it's $5$. The right-hand limit, $\lim_{t\to2^+}$, uses only times above $2$: it's $9$. ¶ The two-sided limit asks for one number that works from both sides. Here there isn't one, so $\lim_{t\to2}$ does not exist.
ih: Reading a table
ip: Without a formula or graph, you can still estimate a limit from a table. List inputs that approach $a$ from the left and from the right, and watch the outputs. If both columns settle on the same number, that's your estimate. ¶ A table only shows a few points, so it suggests a limit but can't prove one. Topic 2 gives the tools that prove it.
box: What a limit means || $\displaystyle\lim_{x\to a}f(x)=L$ means: you can make $f(x)$ as close to $L$ as you like by taking $x$ close enough to $a$, with $x\ne a$. ¶ The value $f(a)$ plays no part. It can be missing, or different from $L$, and the limit is the same. ¶ Read it as "the limit of $f(x)$ as $x$ approaches $a$ is $L$."
id: pf-lim
ph: Why $f(a)$ doesn't matter
prf: The definition only uses $x$ close to $a$ with $x\ne a$. || "$x\ne a$" is written into the definition.
prf: So changing $f(a)$, or deleting it, changes none of the values that the definition looks at. || The definition never asks for $f(a)$.
prf: Example: $g(x)=\frac{x^2-4}{x-2}$ and $h(x)=x+2$ agree for every $x\ne2$, so $\lim_{x\to2}g(x)=\lim_{x\to2}h(x)=4$, even though $g(2)$ is undefined. || $x^2-4=(x-2)(x+2)$, and for $x\ne2$ the factor $x-2$ cancels.
exam: AP often gives a graph and asks for $\lim_{x\to a}f(x)$ and $f(a)$ in the same question. An open circle is a point that is not on the graph. A filled dot is the actual value $f(a)$.
box: One-sided limits || Left-hand limit: $\displaystyle\lim_{x\to a^-}f(x)$ uses only $x<a$. Right-hand limit: $\displaystyle\lim_{x\to a^+}f(x)$ uses only $x>a$. ¶ The two-sided limit $\displaystyle\lim_{x\to a}f(x)$ exists exactly when both one-sided limits exist and are equal. Then it equals that common value. ¶ It does not exist if the one-sided limits differ, if either one is infinite, or if the values keep oscillating.
id: pf-onesided
prf: If $\lim_{x\to a}f(x)=L$, then each one-sided limit is $L$. || The $x$ on one side of $a$ are some of the $x$ near $a$, and all of those give outputs close to $L$.
prf: If both one-sided limits are $L$: close enough on the left gives outputs near $L$, and close enough on the right does too. Use the smaller of the two distances, and every $x$ that close (on either side) gives an output near $L$. || Taking the smaller distance works for both sides at once.
prf: If the left limit is $L_1$ and the right limit is $L_2\ne L_1$, outputs near $a$ keep landing near two different numbers. No single number is close to both, so there is no two-sided limit. || A number can't be close to $L_1$ and to $L_2$ at the same time when they are a fixed distance apart.
break: A limit can fail without a jump: $\sin\frac1x$ swings between $-1$ and $1$ faster and faster as $x\to0$, so it has no limit from either side.
exam: Write one-sided limits with the right notation: $\lim_{x\to2^-}f(x)=5$. If the sides differ, say "the limit does not exist because the left- and right-hand limits are not equal."
box: Estimating a limit from a table || Look at the outputs as the inputs approach $a$ from both sides. If both sides settle on the same number $L$, estimate $\lim_{x\to a}f(x)\approx L$. ¶ A table shows only finitely many points. It is evidence for a limit, not a proof.
id: pf-table
prf: Each row of the table is one value of $f(x)$ with $x$ near $a$. || These are exactly the values the definition of a limit is about.
prf: If the outputs on both sides get closer to $L$ as the inputs get closer to $a$, that is evidence that $\lim_{x\to a}f(x)=L$. || The definition, checked at a few points.
prf: Evidence can mislead. For $f(x)=\sin\frac\pi x$, the inputs $x=0.1,\,0.01,\,0.001$ all give $\sin(10\pi)=\sin(100\pi)=\sin(1000\pi)=0$. But at $x=\frac{2}{4k+1}$ the value is $\sin\frac{(4k+1)\pi}{2}=1$ for every whole number $k$. So the outputs don't settle, and the limit does not exist. || A table only checks the points someone chose. The function can do something else in between.
ex: Read limits from a graph || $f(x)=x+1$ for $x<2$, $f(x)=x^2$ for $x>2$, and $f(2)=1$ (a filled dot). Find $\lim_{x\to2^-}f(x)$, $\lim_{x\to2^+}f(x)$, $\lim_{x\to2}f(x)$ and $f(2)$.
plan: Each side of $x=2$ has its own formula, so find each one-sided limit with its own piece. Then compare them. $f(2)$ is a separate question.
st: Left of $2$, $f(x)=x+1$, which heads to $2+1=3$. So $\lim_{x\to2^-}f(x)=3$. || A left-hand limit only uses $x<2$, where the first formula applies. || [[One-sided limits|1:1a:pf-onesided]]
st: Right of $2$, $f(x)=x^2$, which heads to $4$. So $\lim_{x\to2^+}f(x)=4$. || A right-hand limit only uses $x>2$. || [[One-sided limits|1:1a:pf-onesided]]
st: $3\ne4$, so $\lim_{x\to2}f(x)$ does not exist. || The two-sided limit needs both sides to agree. || [[One-sided limits|1:1a:pf-onesided]]
st: $f(2)=1$. || The filled dot is the actual value. It has nothing to do with the limits. || [[What a limit means|1:1a:pf-lim]]
chk: On the graph: the left piece arrives at height $3$, the right piece leaves from height $4$, and the dot sits alone at height $1$. Three different heights, so nothing matches. ✓
ap: "$\lim_{x\to2}f(x)$ does not exist because $\lim_{x\to2^-}f(x)=3$ and $\lim_{x\to2^+}f(x)=4$ are not equal."
ex: Estimate from a table || Estimate $\displaystyle\lim_{x\to0}\frac{e^x-1}{x}$ from values of the function.
plan: Plugging in gives $\frac00$, so make a table with $x$ approaching $0$ from both sides, and see where the outputs settle.
st: Left: $x=-0.1$ gives $\frac{e^{-0.1}-1}{-0.1}\approx0.9516$, and $x=-0.01$ gives $\approx0.9950$. || Use a calculator for $e^x$. These inputs approach $0$ from the left. || [[Estimating from a table|1:1a:pf-table]]
st: Right: $x=0.1$ gives $\approx1.0517$, and $x=0.01$ gives $\approx1.0050$. || The same inputs on the right side. || [[Estimating from a table|1:1a:pf-table]]
st: Both sides close in on $1$, so $\lim_{x\to0}\frac{e^x-1}{x}\approx1$. || The left outputs rise toward $1$ and the right outputs fall toward it. || [[What a limit means|1:1a:pf-lim]]
chk: $x=\pm0.001$ gives about $0.9995$ and $1.0005$, closer still. ✓ In Unit 2 you'll see why the answer is exactly $1$: this limit is the slope of $e^x$ at $x=0$.
ex: The falling ball || An object's height drop is $s(t)=16t^2$ feet. Find $\displaystyle\lim_{h\to0}\frac{s(2+h)-s(2)}{h}$, and say what it means.
plan: The expression is an average speed over $[2,2+h]$. Plugging in $h=0$ gives $\frac00$, so simplify first. Since $h\ne0$ in a limit, dividing by $h$ is allowed.
st: $s(2+h)-s(2)=16(4+4h+h^2)-64=64h+16h^2$. || Expand $(2+h)^2=4+4h+h^2$, then subtract $s(2)=64$. || Algebra
st: $\frac{64h+16h^2}{h}=64+16h$ for $h\ne0$. || Divide each term by $h$. A limit never uses $h=0$, so this is legal. || [[What a limit means|1:1a:pf-lim]]
st: As $h\to0$, $64+16h\to64$. || $16h$ gets as small as you like. || Topic 2: [[limit laws|1:1b:pf-laws]]
st: The speed at $t=2$ is $64$ feet per second. || The limit of average speeds over shorter and shorter intervals is the speed at one instant. || Unit 2 calls this the derivative
chk: The averages $65.6$, $64.16$, $64.016$ for $h=0.1$, $0.01$, $0.001$ are all just above $64$, and with $h=-0.01$ you get $63.84$, just below. Both sides agree. ✓
ex: An absolute value makes two sides || Find $\displaystyle\lim_{x\to2^-}\frac{x^2-4}{|x-2|}$, $\displaystyle\lim_{x\to2^+}\frac{x^2-4}{|x-2|}$ and $\displaystyle\lim_{x\to2}\frac{x^2-4}{|x-2|}$.
plan: An absolute value has a different formula on each side of the point where its inside is $0$. So split at $x=2$, write each side without the bars, and find each one-sided limit on its own.
st: $|x-2|=-(x-2)$ when $x<2$, and $|x-2|=x-2$ when $x>2$. || $|u|=u$ when $u\ge0$ and $|u|=-u$ when $u<0$. Left of $2$, $x-2$ is negative. || Definition of absolute value
st: Left: $\frac{(x-2)(x+2)}{-(x-2)}=-(x+2)\to-4$. So $\lim_{x\to2^-}=-4$. || Factor the top, then cancel $x-2$, which is allowed because $x\ne2$. || [[One-sided limits|1:1a:pf-onesided]]
st: Right: $\frac{(x-2)(x+2)}{x-2}=x+2\to4$. So $\lim_{x\to2^+}=4$. || The same cancel, with no minus sign this time. || [[One-sided limits|1:1a:pf-onesided]]
st: $-4\ne4$, so $\lim_{x\to2}\frac{x^2-4}{|x-2|}$ does not exist. || The two-sided limit needs both sides to agree. || [[One-sided limits|1:1a:pf-onesided]]
chk: $x=1.99$: $\frac{3.9601-4}{0.01}=-3.99$. $x=2.01$: $\frac{4.0401-4}{0.01}=4.01$. One side near $-4$, the other near $4$. ✓
ap: "$\lim_{x\to2}\frac{x^2-4}{|x-2|}$ does not exist because $\lim_{x\to2^-}=-4$ and $\lim_{x\to2^+}=4$ are not equal."
ex: A table for a new base || Estimate $\displaystyle\lim_{x\to0}\frac{2^x-1}{x}$ to three decimal places from a table.
plan: Plugging in gives $\frac{1-1}{0}=\frac00$, so build a table with inputs closing in on $0$ from both sides. Keep shrinking the inputs until enough digits stop changing.
st: Left: $x=-0.1$ gives $\approx0.6697$, $x=-0.01$ gives $\approx0.6908$, $x=-0.001$ gives $\approx0.6929$. || These inputs approach $0$ from below. Use a calculator for $2^x$. || [[Estimating from a table|1:1a:pf-table]]
st: Right: $x=0.1$ gives $\approx0.7177$, $x=0.01$ gives $\approx0.6956$, $x=0.001$ gives $\approx0.6934$. || The same distances on the other side. || [[Estimating from a table|1:1a:pf-table]]
st: The left values rise and the right values fall, and they trap the limit between $0.6929$ and $0.6934$. So $\lim_{x\to0}\frac{2^x-1}{x}\approx0.693$. || Both columns settle on the same digits, $0.693$. || [[What a limit means|1:1a:pf-lim]]
chk: $\ln2\approx0.6931$. In Unit 2 you'll see why the limit is exactly $\ln2$: it is the slope of $2^x$ at $x=0$, just as the $e^x$ table above gave the slope $1$. ✓
link: Ahead to Topic 2: algebra turns the estimates here into exact answers.
link: Ahead to Topic 3: continuity is the case where the limit equals the value $f(a)$.
link: Ahead to Unit 2: the speed of the ball is a derivative, the limit of average rates.
quiz: $\lim_{x\to3}f(x)=5$. Which statement must be true? || $f(3)=5$ || *$f(x)$ is as close to $5$ as you like when $x\ne3$ is close enough to $3$ || $f$ is continuous at $x=3$ || $f(3)$ is defined || A limit only describes values near $3$, never at $3$. $f(3)$ could be undefined or equal to $7$, and the limit would still be $5$. If $f(3)=5$ as well, then $f$ is continuous at $3$ (Topic 3), but the limit alone doesn't say that.
myth: "The limit is just the value of the function at that point." || For most functions you meet, they are equal, so you've seen them match over and over. || That match is exactly what continuity means, and it's a special property. The limit only looks at neighbors of $a$. $f(a)$ can be missing, or different, and the limit doesn't care.
myth: "If a table's values head toward $L$, the limit is definitely $L$." || The numbers look convincing. || A table checks only a few points. $\sin\frac\pi x$ is $0$ at $x=0.1,\,0.01,\,0.001$, yet it has no limit at $0$. A table is evidence; algebra or a graph of the whole function confirms it.
sum: $\lim_{x\to a}f(x)=L$: the outputs close in on $L$ as $x$ closes in on $a$, with $x\ne a$. ¶ $f(a)$ never matters for the limit. ¶ The two-sided limit exists exactly when both one-sided limits exist and are equal. ¶ Tables and graphs estimate a limit; a table can't prove one.
check: Can $\lim_{x\to2}f(x)$ exist if $f(2)$ is undefined? || Yes. The limit only uses values near $2$, never at $2$. $\frac{x^2-4}{x-2}$ is undefined at $2$, but its limit there is $4$.
check: The left-hand limit at $a$ is $5$ and the right-hand limit is $5$, but $f(a)=8$. What is $\lim_{x\to a}f(x)$? || $5$. Both sides agree, so the limit is $5$. The value $8$ at the point itself doesn't affect it.

### 1b
book: 2.3 Techniques for Computing Limits
line: Compute limits exactly: plug in when you can, simplify when you get $\frac00$, squeeze when nothing else works.
goal: Use the limit laws and direct substitution ¶ Get past $\frac00$ by factoring, rationalizing or combining fractions ¶ Use the Squeeze Theorem and the two special trig limits ¶ Choose a method from the form you get when you plug in
words: direct substitution || finding a limit by plugging in $x=a$; it works when $f$ is continuous at $a$
words: indeterminate form || an expression like $\frac00$ that doesn't tell you the limit yet
words: conjugate || $\sqrt x+2$ is the conjugate of $\sqrt x-2$; their product has no root: $x-4$
words: Squeeze Theorem || a function trapped between two functions with the same limit has that limit too
ih: Plug in first
ip: For most functions you meet, the limit at $a$ is simply the value at $a$. $\lim_{x\to2}(3x^2-x)=3\cdot4-2=10$. This works because polynomials, and many other functions, are continuous (Topic 3). ¶ So the first move is always to plug in. If you get a number, you're done. If you get a nonzero number over $0$, the function is blowing up (Topic 4). If you get $\frac00$, you have more work to do.
ih: When plugging in gives $\frac00$
ip: $\frac{x^2-9}{x-3}$ at $x=3$ gives $\frac00$. That form doesn't mean "undefined, so no limit." It means the top and bottom are both shrinking, and the answer depends on how they compare. ¶ Factor: $\frac{(x-3)(x+3)}{x-3}=x+3$ for every $x\ne3$. A limit never uses $x=3$ itself, so $\lim_{x\to3}\frac{x^2-9}{x-3}=\lim_{x\to3}(x+3)=6$. ¶ The tools for $\frac00$ all do the same thing: rewrite the function so it agrees with the original near $a$, but no longer divides by zero at $a$.
ih: Trapped between two walls
ip: Some functions won't simplify, like $x^2\sin\frac1x$ near $0$. But $\sin\frac1x$ is always between $-1$ and $1$, so $x^2\sin\frac1x$ is always between $-x^2$ and $x^2$. Both walls go to $0$, and the function is stuck between them, so its limit is $0$ too. That's the Squeeze Theorem.
box: Limit laws and direct substitution || If $\lim_{x\to a}f(x)=A$ and $\lim_{x\to a}g(x)=B$, then: ¶ $\lim(f\pm g)=A\pm B$, $\;\lim(k\,f)=kA$, $\;\lim(fg)=AB$, $\;\lim\frac fg=\frac AB$ if $B\ne0$, $\;\lim f^n=A^n$. ¶ Direct substitution: for a polynomial $p$, $\lim_{x\to a}p(x)=p(a)$. For a rational function, the same is true wherever the denominator isn't $0$.
id: pf-laws
ph: Why the laws are true
prf: Sum: $|(f+g)-(A+B)|\le|f-A|+|g-B|$. Both pieces can be made as small as you like by taking $x$ close to $a$, so their total can too. || Combine the two differences, then use $|p+q|\le|p|+|q|$ (the triangle inequality).
prf: Product: $fg-AB=f\,(g-B)+B\,(f-A)$. Near $a$, $f$ stays near $A$, and both $g-B$ and $f-A$ shrink, so the whole difference shrinks. || Add and subtract $fB$, then group.
prf: Quotient: when $B\ne0$, $g$ stays away from $0$ near $a$, so $\frac1g\to\frac1B$. Then use the product law on $f\cdot\frac1g$. || If $B=0$, $\frac1g$ might blow up, so the law says nothing.
prf: Polynomials: $\lim_{x\to a}x=a$ and $\lim_{x\to a}c=c$. A polynomial is built from $x$ and constants with sums and products, so the laws give $\lim p(x)=p(a)$. || Use the sum, product and constant-multiple laws again and again.
break: The quotient law needs $B\ne0$. For $\frac{x^2-9}{x-3}$ at $3$, the bottom's limit is $0$, so the law is silent. That's exactly when you simplify first.
exam: On multiple choice, plug in first. A number means you're done. $\frac{\text{nonzero}}{0}$ means an infinite limit or no limit (Topic 4). $\frac00$ means simplify, or later, L'Hôpital.
box: Algebra for $\frac00$ || If $f(x)=g(x)$ for every $x$ near $a$ except possibly $x=a$, then $\lim_{x\to a}f(x)=\lim_{x\to a}g(x)$. ¶ So you may: factor and cancel; multiply top and bottom by a conjugate; combine fractions over a common denominator; then plug in.
id: pf-alg
prf: The limit of $f$ at $a$ only uses values with $x\ne a$, and there $f$ and $g$ are equal. || [[What a limit means|1:1a:pf-lim]]
prf: Canceling a factor $x-a$ changes the function only at $x=a$, where $\frac{x-a}{x-a}$ was undefined. Everywhere else it equals $1$. || $\frac{x-a}{x-a}=1$ whenever $x\ne a$.
prf: Multiplying top and bottom by $\sqrt x+2$ doesn't change the value, and $(\sqrt x-2)(\sqrt x+2)=x-4$ removes the root. || Multiplying by $\frac{\sqrt x+2}{\sqrt x+2}=1$; difference of squares.
box: Squeeze Theorem || If $g(x)\le f(x)\le h(x)$ for $x$ near $a$ (except possibly at $a$), and $\displaystyle\lim_{x\to a}g(x)=\lim_{x\to a}h(x)=L$, then $\displaystyle\lim_{x\to a}f(x)=L$.
id: thm-1
prf: Choose any tolerance around $L$, however small. || The definition of a limit asks us to get within any tolerance.
prf: Close enough to $a$, $g(x)$ and $h(x)$ are both within that tolerance of $L$. || Both walls have limit $L$.
prf: $f(x)$ lies between them, so it is within the tolerance too. That is exactly what $\lim_{x\to a}f(x)=L$ means. || A number between two numbers that are close to $L$ is close to $L$.
break: The walls must head to the same value. $-1\le\sin\frac1x\le1$, but the walls stay at $-1$ and $1$, so nothing is forced. In fact $\lim_{x\to0}\sin\frac1x$ doesn't exist.
exam: Mostly appears through its result, $\lim_{x\to0}\frac{\sin x}{x}=1$. Sometimes a question gives $g\le f\le h$ with matching limits and asks for $\lim f$.
box: The two special trig limits || With $x$ in radians: ¶ $\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1\qquad\lim_{x\to0}\frac{1-\cos x}{x}=0$ ¶ Variations: $\displaystyle\lim_{x\to0}\frac{\sin(kx)}{kx}=1$ for any constant $k\ne0$.
id: der-0
ph: Why these are true
prf: On the unit circle, take an angle $x$ with $0<x<\frac\pi2$. The small triangle inside the sector has area $\frac12\sin x$, the sector has area $\frac12x$, and the large triangle with the tangent line as one side has area $\frac12\tan x$. || Triangle: $\frac12\cdot1\cdot\sin x$. Sector: $\frac{x}{2\pi}$ of the circle's area $\pi$. Large triangle: $\frac12\cdot1\cdot\tan x$.
prf: The three regions are nested, so $\sin x\le x\le\tan x$. || Each region fits inside the next.
prf: Divide by $\sin x>0$ and flip: $\cos x\le\frac{\sin x}{x}\le1$. || $1\le\frac{x}{\sin x}\le\frac{1}{\cos x}$; taking reciprocals of positive numbers reverses the inequalities.
prf: For $-\frac\pi2<x<0$ the same inequality holds, because $\frac{\sin x}{x}$ and $\cos x$ don't change when $x$ is replaced by $-x$. || $\sin(-x)=-\sin x$, so $\frac{\sin(-x)}{-x}=\frac{\sin x}{x}$; and $\cos(-x)=\cos x$.
prf: $\cos x\to1$, so $\frac{\sin x}{x}\to1$. || [[Squeeze Theorem|1:1b:thm-1]]
prf: $\frac{1-\cos x}{x}\cdot\frac{1+\cos x}{1+\cos x}=\frac{\sin^2x}{x(1+\cos x)}=\frac{\sin x}{x}\cdot\frac{\sin x}{1+\cos x}\to1\cdot\frac02=0$. || Multiply by the conjugate, then $1-\cos^2x=\sin^2x$ and the [[product law|1:1b:pf-laws]].
break: The angle must be in radians. In degrees, $\lim_{x\to0}\frac{\sin x}{x}=\frac{\pi}{180}$, because the sector's area would no longer be $\frac x2$.
exam: These two limits are what Unit 2 uses to prove $\frac{d}{dx}\sin x=\cos x$. On multiple choice, rewrite to match the form: $\frac{\sin5x}{x}=5\cdot\frac{\sin5x}{5x}\to5$.
ex: Factor and cancel || Find $\displaystyle\lim_{x\to-2}\frac{x^2+5x+6}{x^2-4}$.
plan: Plugging in gives $\frac{4-10+6}{4-4}=\frac00$. Both quadratics are $0$ at $x=-2$, so both have a factor $x+2$. Factor, cancel, plug in.
st: $x^2+5x+6=(x+2)(x+3)$ and $x^2-4=(x+2)(x-2)$. || Each has $x=-2$ as a root, so each has the factor $x+2$. || Factoring
st: For $x\ne-2$: $\frac{(x+2)(x+3)}{(x+2)(x-2)}=\frac{x+3}{x-2}$. || The limit never uses $x=-2$, so canceling is allowed. || [[Algebra for $\frac00$|1:1b:pf-alg]]
st: $\displaystyle\lim_{x\to-2}\frac{x+3}{x-2}=\frac{1}{-4}=-\frac14$. || Now the bottom isn't $0$, so plug in. || [[Direct substitution|1:1b:pf-laws]]
chk: Try $x=-2.01$: $\frac{4.0401-10.05+6}{4.0401-4}=\frac{-0.0099}{0.0401}\approx-0.247$. Close to $-0.25$. ✓
ex: Rationalize || Find $\displaystyle\lim_{x\to4}\frac{\sqrt x-2}{x-4}$.
plan: Plugging in gives $\frac00$, and there's a square root. Multiply by the conjugate to clear the root from the top, then cancel.
st: $\frac{\sqrt x-2}{x-4}\cdot\frac{\sqrt x+2}{\sqrt x+2}=\frac{x-4}{(x-4)(\sqrt x+2)}$. || $(\sqrt x-2)(\sqrt x+2)=x-4$. Multiplying by $\frac{\sqrt x+2}{\sqrt x+2}=1$ keeps the value. || [[Algebra for $\frac00$|1:1b:pf-alg]]
st: For $x\ne4$: $=\frac{1}{\sqrt x+2}$. || Cancel $x-4$. || [[Algebra for $\frac00$|1:1b:pf-alg]]
st: $\displaystyle\lim_{x\to4}\frac{1}{\sqrt x+2}=\frac{1}{2+2}=\frac14$. || The bottom is $4$, not $0$, so plug in. || [[Direct substitution|1:1b:pf-laws]]
chk: Another way: $x-4=(\sqrt x-2)(\sqrt x+2)$, so the fraction is $\frac{1}{\sqrt x+2}$ directly. Same answer. ✓
ex: A trig limit || Find $\displaystyle\lim_{x\to0}\frac{\sin4x}{3x}$.
plan: It's $\frac00$ with a sine on top. Make the bottom match the angle, $4x$, so the special limit applies.
st: $\frac{\sin4x}{3x}=\frac43\cdot\frac{\sin4x}{4x}$. || Multiply and divide by $4$ to match the angle in the sine. || Algebra
st: As $x\to0$, $4x\to0$ too, so $\frac{\sin4x}{4x}\to1$. || The special limit with $4x$ in the role of $x$. || [[Trig limits|1:1b:der-0]]
st: The limit is $\frac43\cdot1=\frac43$. || A constant factor comes out of a limit. || [[Limit laws|1:1b:pf-laws]]
chk: $x=0.01$: $\frac{\sin0.04}{0.03}\approx\frac{0.039989}{0.03}\approx1.333$. ✓
ex: Squeeze || Find $\displaystyle\lim_{x\to0}x^2\cos\frac1x$.
plan: $\cos\frac1x$ has no limit at $0$, so the product law can't be used. But cosine is always between $-1$ and $1$. Build two walls and squeeze.
st: $-1\le\cos\frac1x\le1$ for every $x\ne0$. || Cosine of any angle is between $-1$ and $1$. || Range of cosine
st: Multiply by $x^2\ge0$: $-x^2\le x^2\cos\frac1x\le x^2$. || Multiplying by a nonnegative number keeps the inequalities. || Inequalities
st: $\lim_{x\to0}(-x^2)=0$ and $\lim_{x\to0}x^2=0$, so $\lim_{x\to0}x^2\cos\frac1x=0$. || Both walls go to $0$. || [[Squeeze Theorem|1:1b:thm-1]]
chk: $x=0.01$: $|x^2\cos\frac1x|\le0.0001$, tiny no matter what $\cos100$ is. ✓
ap: "Since $-x^2\le x^2\cos\frac1x\le x^2$ and $\lim_{x\to0}(-x^2)=\lim_{x\to0}x^2=0$, by the Squeeze Theorem $\lim_{x\to0}x^2\cos\frac1x=0$."
ex: Combine fractions first || Find $\displaystyle\lim_{x\to0}\frac{\frac{1}{x+3}-\frac13}{x}$.
plan: Plugging in gives $\frac{\frac13-\frac13}{0}=\frac00$. A fraction inside a fraction is hard to cancel, so combine the top into one fraction first. Then a factor of $x$ will show up and cancel.
st: $\frac{1}{x+3}-\frac13=\frac{3-(x+3)}{3(x+3)}=\frac{-x}{3(x+3)}$. || Common denominator $3(x+3)$. Keep the parentheses so the minus sign hits all of $x+3$. || Algebra
st: Dividing by $x$: $\frac{-x}{3(x+3)}\cdot\frac1x=\frac{-1}{3(x+3)}$ for $x\ne0$. || Dividing by $x$ is multiplying by $\frac1x$. The $x$ cancels because the limit never uses $x=0$. || [[Algebra for $\frac00$|1:1b:pf-alg]]
st: $\displaystyle\lim_{x\to0}\frac{-1}{3(x+3)}=\frac{-1}{9}=-\frac19$. || The bottom is $9$, not $0$, so plug in. || [[Direct substitution|1:1b:pf-laws]]
chk: $x=0.01$: $\frac{\frac{1}{3.01}-\frac13}{0.01}\approx-0.1107$, close to $-\frac19\approx-0.1111$. ✓ In Unit 2 you'll see this limit is the slope of $\frac1x$ at $x=3$: $-\frac{1}{3^2}=-\frac19$.
ex: The root is on the bottom || Find $\displaystyle\lim_{x\to1}\frac{x-1}{\sqrt{x+3}-2}$.
plan: Plugging in gives $\frac{0}{2-2}=\frac00$. The root is in the denominator this time, so multiply top and bottom by the conjugate of the denominator, $\sqrt{x+3}+2$.
st: $\frac{x-1}{\sqrt{x+3}-2}\cdot\frac{\sqrt{x+3}+2}{\sqrt{x+3}+2}=\frac{(x-1)(\sqrt{x+3}+2)}{(x+3)-4}$. || $(\sqrt{x+3}-2)(\sqrt{x+3}+2)=(x+3)-4$ by difference of squares. Multiplying by a fraction equal to $1$ keeps the value. || [[Algebra for $\frac00$|1:1b:pf-alg]]
st: The bottom is $x-1$, so for $x\ne1$ the fraction is $\sqrt{x+3}+2$. || $(x+3)-4=x-1$, the same as the top's factor. Cancel it. || [[Algebra for $\frac00$|1:1b:pf-alg]]
st: $\displaystyle\lim_{x\to1}\left(\sqrt{x+3}+2\right)=\sqrt4+2=4$. || Nothing divides by $0$ now, so plug in. || [[Direct substitution|1:1b:pf-laws]]
chk: $x=1.01$: $\frac{0.01}{\sqrt{4.01}-2}\approx4.0025$. ✓ Another way: $x-1=(x+3)-4=(\sqrt{x+3}-2)(\sqrt{x+3}+2)$, so the fraction is $\sqrt{x+3}+2$ directly.
ex: Factor a cubic || Find $\displaystyle\lim_{x\to2}\frac{x^3-8}{x^2-x-2}$.
plan: Plugging in gives $\frac{8-8}{4-2-2}=\frac00$. Both top and bottom are $0$ at $x=2$, so both have a factor $x-2$. Use the difference of cubes on top.
st: $x^3-8=(x-2)(x^2+2x+4)$. || Difference of cubes: $a^3-b^3=(a-b)(a^2+ab+b^2)$ with $a=x$, $b=2$. || Factoring
st: $x^2-x-2=(x-2)(x+1)$. || Two numbers that multiply to $-2$ and add to $-1$: $-2$ and $1$. || Factoring
st: For $x\ne2$: $\frac{(x-2)(x^2+2x+4)}{(x-2)(x+1)}=\frac{x^2+2x+4}{x+1}$. || Cancel the shared factor; the limit never uses $x=2$. || [[Algebra for $\frac00$|1:1b:pf-alg]]
st: $\displaystyle\lim_{x\to2}\frac{x^2+2x+4}{x+1}=\frac{4+4+4}{3}=4$. || The bottom is $3$, so plug in. || [[Direct substitution|1:1b:pf-laws]]
chk: $x=2.01$: $\frac{8.120601-8}{4.0401-2.01-2}=\frac{0.120601}{0.0301}\approx4.007$. ✓
ex: Sines on top and bottom || Find $\displaystyle\lim_{x\to0}\frac{\sin3x}{\sin7x}$.
plan: It's $\frac00$, with a sine on top and on the bottom. Turn each sine into the special form $\frac{\sin u}{u}$ by giving it its own matching angle.
st: $\frac{\sin3x}{\sin7x}=\frac{\sin3x}{3x}\cdot\frac{7x}{\sin7x}\cdot\frac{3x}{7x}$. || Multiply and divide by $3x$ and by $7x$. The three factors multiply back to the original. || Algebra
st: As $x\to0$: $\frac{\sin3x}{3x}\to1$ and $\frac{7x}{\sin7x}=\frac{1}{\frac{\sin7x}{7x}}\to\frac11=1$. || The special limit with $3x$ and with $7x$ in the role of $x$. Both angles go to $0$ with $x$. || [[Trig limits|1:1b:der-0]]
st: $\frac{3x}{7x}=\frac37$ for $x\ne0$, so the limit is $1\cdot1\cdot\frac37=\frac37$. || The $x$ cancels, and limits of products multiply. || [[Limit laws|1:1b:pf-laws]]
chk: $x=0.01$: $\frac{\sin0.03}{\sin0.07}\approx0.4289$, and $\frac37\approx0.4286$. ✓ Shortcut to remember: near $0$, $\sin(kx)$ acts like $kx$.
ex: Squeeze with given walls || For all $x$ near $4$, $4x-9\le f(x)\le x^2-4x+7$. Find $\displaystyle\lim_{x\to4}f(x)$.
plan: You don't know a formula for $f$, only two walls. If both walls have the same limit at $4$, the Squeeze Theorem gives that limit to $f$.
st: $\lim_{x\to4}(4x-9)=16-9=7$. || A polynomial: plug in. || [[Direct substitution|1:1b:pf-laws]]
st: $\lim_{x\to4}(x^2-4x+7)=16-16+7=7$. || Plug in again. || [[Direct substitution|1:1b:pf-laws]]
st: Both walls go to $7$, so $\lim_{x\to4}f(x)=7$. || $f$ is trapped between them, and the gap closes at $4$. || [[Squeeze Theorem|1:1b:thm-1]]
chk: The walls really touch at $x=4$: $(x^2-4x+7)-(4x-9)=x^2-8x+16=(x-4)^2\ge0$, so the lower wall is never above the upper one, and the gap is $0$ exactly at $x=4$. ✓
ap: "Since $4x-9\le f(x)\le x^2-4x+7$ near $x=4$ and $\lim_{x\to4}(4x-9)=\lim_{x\to4}(x^2-4x+7)=7$, by the Squeeze Theorem $\lim_{x\to4}f(x)=7$."
link: Back to Topic 1: canceling works because the limit never uses the value at $a$.
link: Ahead to Topic 3: direct substitution works exactly when the function is continuous at $a$.
link: Ahead to Unit 2: the derivatives of $\sin x$ and $\cos x$ come from the two trig limits here.
link: Ahead to Unit 4: L'Hôpital's Rule finishes many $\frac00$ limits in one step.
quiz: What is $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$? || $0$ || *$\frac12$ || $1$ || It does not exist || Multiply by the conjugate: $\frac{1-\cos x}{x^2}=\frac{\sin^2x}{x^2(1+\cos x)}=\left(\frac{\sin x}{x}\right)^2\cdot\frac{1}{1+\cos x}\to1\cdot\frac12$. Its cousin $\frac{1-\cos x}{x}$ goes to $0$, but here the bottom is $x^2$, which shrinks faster.
myth: "If plugging in gives $\frac00$, the limit doesn't exist." || Division by zero is forbidden, so $\frac00$ looks like a dead end. || $\frac00$ means top and bottom are both shrinking, and the answer depends on how fast each one shrinks. $\frac{x^2}{x}\to0$, $\frac{x}{x}\to1$ and $\frac{x^3-27}{x-3}\to27$ all start as $\frac00$. It's a signal to simplify, not an answer.
myth: "Canceling $x-3$ changes the function, so it changes the limit." || The simplified function is defined at $3$, and the original isn't. || They differ only at $x=3$, and a limit never looks at $x=3$. So the limits are equal, which is why canceling is the standard move.
myth: "$\lim_{x\to\infty}\frac{\sin x}{x}=1$." || It's the famous limit, so it seems to hold everywhere. || The special limit is at $x\to0$. As $x\to\infty$, the top stays between $-1$ and $1$ while the bottom grows, so $\frac{\sin x}{x}\to0$.
sum: Plug in first. A number: done. $\frac{\text{nonzero}}{0}$: blow-up (Topic 4). $\frac00$: simplify. ¶ Simplify by factoring, rationalizing or combining fractions. Canceling is fine because the limit never uses $x=a$. ¶ Squeeze a function that won't simplify between two functions with the same limit. ¶ In radians: $\frac{\sin x}{x}\to1$ and $\frac{1-\cos x}{x}\to0$ as $x\to0$.
check: Why can you cancel $x-3$ in $\frac{x^2-9}{x-3}$ when finding the limit at $3$, even though you can't divide by $0$? || You're only canceling for $x\ne3$, where $x-3$ isn't zero. The limit only uses those $x$, so the simplified function has the same limit.
check: Why does the Squeeze Theorem need both walls to have the same limit? || If the walls head to different numbers, the function has room to move between them and may not settle. With the same limit, the gap closes and the function is pinned.

### 1c
book: 2.6 Continuity
line: The limit equals the value: no holes, jumps or blow-ups at that point.
goal: Test continuity at a point with the three conditions ¶ Name each type of discontinuity: removable, jump, infinite ¶ Know which functions are continuous on their domains ¶ Choose a value or a constant that makes a function continuous
words: continuous at $a$ || $\lim_{x\to a}f(x)=f(a)$: the limit exists, the value exists, and they're equal
words: removable discontinuity || a hole: the limit exists, but $f(a)$ is missing or different
words: jump discontinuity || the one-sided limits exist but are not equal
words: infinite discontinuity || at least one one-sided limit is $\infty$ or $-\infty$: a vertical asymptote
words: continuous on an interval || continuous at every point of the interval (one-sided at a closed end)
ih: Nothing surprising happens
ip: For most functions, the value the function heads toward is exactly the value it has: $\lim_{x\to2}(3x^2-x)=10=f(2)$. That match is continuity. Over an interval where a function is continuous, the graph has no holes, jumps or blow-ups. ¶ Continuity is why direct substitution works, and it's the condition behind the big theorems: the Intermediate Value Theorem (Topic 5), the Extreme Value Theorem and the Mean Value Theorem (Unit 5).
ih: Three ways to break it
ip: Take $f(x)=\frac{x^2-1}{x-1}$. At $x=1$ it's undefined, but its limit is $2$: a hole. ¶ Take a step function that is $1$ for $x<0$ and $2$ for $x\ge0$. Both one-sided limits exist at $0$, but they differ: a jump. ¶ Take $\frac{1}{x}$ at $0$. The values blow up: an infinite discontinuity. ¶ Each one breaks a different part of the definition, and that's how you name them.
box: Continuity at a point || $f$ is continuous at $x=a$ when all three hold: ¶ 1. $f(a)$ is defined. ¶ 2. $\displaystyle\lim_{x\to a}f(x)$ exists. ¶ 3. $\displaystyle\lim_{x\to a}f(x)=f(a)$. ¶ At the end of a closed interval, use the one-sided limit from inside the interval.
id: pf-cont
ph: Why all three conditions are needed
prf: Without condition 1 there is nothing for the limit to equal. $\frac{x^2-1}{x-1}$ has limit $2$ at $1$, but no value there. || The graph has a hole: a missing point.
prf: Without condition 2 no single number describes where the function is heading. A step from $1$ to $2$ has two one-sided limits and no two-sided limit. || [[One-sided limits|1:1a:pf-onesided]]
prf: Conditions 1 and 2 can hold while 3 fails: $g(x)=x^2$ for $x\ne1$ and $g(1)=5$ has limit $1$ but value $5$. || The point is lifted off the curve.
prf: When all three hold, the graph arrives at exactly the point it has. That is the "no break" picture. || The limit, the height the graph approaches, equals the height of the actual point.
exam: To justify continuity on the AP exam, show all three: "$\lim_{x\to2^-}f(x)=4$, $\lim_{x\to2^+}f(x)=4$, and $f(2)=4$, so $\lim_{x\to2}f(x)=f(2)$ and $f$ is continuous at $x=2$." Also: differentiable implies continuous (Unit 2), so "$f$ is differentiable" is a valid reason.
box: Types of discontinuity || Removable: $\lim_{x\to a}f(x)$ exists, but $f(a)$ is undefined or not equal to it. A hole. ¶ Jump: both one-sided limits exist (finite) but are different. ¶ Infinite: at least one one-sided limit is $\infty$ or $-\infty$. The line $x=a$ is a vertical asymptote.
id: pf-types
prf: Removable: only condition 1 or 3 fails, and the limit $L$ exists. Redefining $f(a)=L$ makes all three conditions hold. || That's why it's called removable: one new value fixes it.
prf: Jump: condition 2 fails because the sides disagree. No single value of $f(a)$ can equal two different one-sided limits. || So a jump can't be removed.
prf: Infinite: condition 2 fails because the values grow without bound. No number can be the limit. || [[Infinite limits|1:1d:pf-vasym]]
box: Functions that are continuous || Continuous everywhere: polynomials, $\sin x$, $\cos x$, $e^x$, $a^x$. ¶ Continuous on their domains: rational functions, $\sqrt[n]{x}$, $\ln x$, $\tan x$, and the inverse trig functions. ¶ Sums, differences, products, quotients (where the bottom isn't $0$) and compositions of continuous functions are continuous.
id: pf-family
prf: If $f$ and $g$ are continuous at $a$, then $\lim(f+g)=f(a)+g(a)$, and the same for $-$, $\times$ and $\div$ (bottom $\ne0$). || The [[limit laws|1:1b:pf-laws]] with $A=f(a)$ and $B=g(a)$.
prf: Polynomials are built from $x$ and constants with sums and products, so they are continuous everywhere. || The step before, used again and again.
prf: Composition: if $g$ is continuous at $a$ and $f$ is continuous at $g(a)$, then as $x\to a$, $g(x)\to g(a)$, so $f(g(x))\to f(g(a))$. || Inputs near $g(a)$ give outputs near $f(g(a))$, because $f$ is continuous there.
break: "Continuous on its domain" is not "continuous everywhere." $\tan x$ is continuous wherever it's defined, but it has infinite discontinuities at $x=\frac\pi2+k\pi$.
box: Making a function continuous || To remove a hole at $a$: define $f(a)=\displaystyle\lim_{x\to a}f(x)$. ¶ For a piecewise function that switches formulas at $x=c$: set the left-hand limit, the right-hand limit and $f(c)$ all equal. Solve for any unknown constants.
id: pf-fix
prf: Removing a hole: after the new definition, $f(a)$ exists and equals the limit, so all three conditions hold. || [[Continuity at a point|1:1c:pf-cont]]
prf: A piecewise function made of continuous pieces can only break where it switches formulas. || Each piece is continuous on its own interval. [[Continuous functions|1:1c:pf-family]]
prf: At the switch point, each one-sided limit is found by plugging $c$ into its own piece. Setting them equal (and equal to $f(c)$) is exactly conditions 2 and 3. || Each piece is continuous, so its one-sided limit is its value at $c$.
exam: A common question: "For what value of $k$ is $f$ continuous?" Set the two pieces equal at the switch point. With two constants, AP usually adds a second condition (often differentiability, Unit 2).
ex: Name the discontinuities || $f(x)=\dfrac{x^2-x-2}{x^2-4}$. Find each discontinuity and say what type it is.
plan: A rational function is continuous except where the bottom is $0$. Find those points, then compute the limit at each one: a finite limit means a hole, a blow-up means an asymptote.
st: $x^2-4=0$ at $x=2$ and $x=-2$. || These are the only places a rational function can break. || [[Continuous functions|1:1c:pf-family]]
st: Factor: $f(x)=\frac{(x-2)(x+1)}{(x-2)(x+2)}=\frac{x+1}{x+2}$ for $x\ne2$. || Factoring shows which zeros of the bottom are shared with the top. || Factoring
st: At $x=2$: $\lim_{x\to2}\frac{x+1}{x+2}=\frac34$, a finite number. So $x=2$ is a removable discontinuity. || The limit exists but $f(2)$ is undefined. || [[Types of discontinuity|1:1c:pf-types]]
st: At $x=-2$: the top heads to $-1$ and the bottom to $0$, so the values blow up. $x=-2$ is an infinite discontinuity, a vertical asymptote. || A nonzero number over something near $0$ grows without bound. || [[Infinite limits|1:1d:pf-vasym]]
chk: $f(1.99)=\frac{1.99^2-1.99-2}{1.99^2-4}=\frac{-0.0299}{-0.0399}\approx0.749$. Close to $\frac34$. ✓
ex: Choose the constant || $f(x)=kx+1$ for $x<3$, and $f(x)=kx^2-5$ for $x\ge3$. Find $k$ so that $f$ is continuous everywhere.
plan: Both pieces are polynomials, so $f$ can only break at $x=3$. Make the two one-sided limits and $f(3)$ equal.
st: $\lim_{x\to3^-}f(x)=3k+1$. || Plug $3$ into the left piece. || [[Making a function continuous|1:1c:pf-fix]]
st: $\lim_{x\to3^+}f(x)=9k-5=f(3)$. || Plug $3$ into the right piece, which also gives the value because of $\ge$. || [[Making a function continuous|1:1c:pf-fix]]
st: $3k+1=9k-5$, so $6=6k$ and $k=1$. || Set the sides equal and solve. || Algebra
chk: With $k=1$: left side $3+1=4$, right side $9-5=4$. ✓
ex: Justify continuity || $g(x)=\dfrac{\sin x}{x}$ for $x\ne0$, and $g(0)=1$. Is $g$ continuous at $x=0$? Justify.
plan: Check all three conditions at $x=0$.
st: $g(0)=1$, so $g(0)$ is defined. || Given. || [[Continuity at a point|1:1c:pf-cont]]
st: $\lim_{x\to0}g(x)=\lim_{x\to0}\frac{\sin x}{x}=1$, so the limit exists. || The special trig limit. Near $0$ (but not at $0$), $g(x)=\frac{\sin x}{x}$. || [[Trig limits|1:1b:der-0]]
st: $\lim_{x\to0}g(x)=1=g(0)$, so $g$ is continuous at $x=0$. || All three conditions hold. || [[Continuity at a point|1:1c:pf-cont]]
chk: Without the extra definition $g(0)=1$, there would be a removable discontinuity at $0$. The definition fills the hole with exactly the right value. ✓
ap: "$\lim_{x\to0}g(x)=1$ and $g(0)=1$. Since $\lim_{x\to0}g(x)=g(0)$, $g$ is continuous at $x=0$."
ex: Two holes, found with trig || $h(x)=\dfrac{\sin x}{x^2-\pi x}$. Find each discontinuity and say what type it is.
plan: $h$ is a quotient of continuous functions, so it can only break where the bottom is $0$. At each of those points, find the limit: a finite limit means a hole, a blow-up means an asymptote. The top is $0$ at both points, so neither is an asymptote yet. Each one needs a closer look.
st: $x^2-\pi x=x(x-\pi)=0$ at $x=0$ and $x=\pi$. || Factor out $x$. || [[Continuous functions|1:1c:pf-family]]
st: At $x=0$: $h(x)=\frac{\sin x}{x}\cdot\frac{1}{x-\pi}\to1\cdot\frac{1}{-\pi}=-\frac1\pi$. A finite limit, so $x=0$ is a removable discontinuity. || Split off the special form $\frac{\sin x}{x}$. The other factor is continuous at $0$, so plug in. || [[Trig limits|1:1b:der-0]], [[types of discontinuity|1:1c:pf-types]]
st: At $x=\pi$: $\sin x=-\sin(x-\pi)$, so $h(x)=-\frac{\sin(x-\pi)}{x-\pi}\cdot\frac1x$. || Shifting a sine by $\pi$ flips its sign. This rewrite makes an angle, $x-\pi$, that goes to $0$, so the special limit can be used. || Trig identity
st: As $x\to\pi$, $\frac{\sin(x-\pi)}{x-\pi}\to1$ and $\frac1x\to\frac1\pi$, so $h(x)\to-\frac1\pi$. A finite limit again: $x=\pi$ is a removable discontinuity too. || The special limit with $u=x-\pi\to0$, then the product law. || [[Trig limits|1:1b:der-0]], [[types of discontinuity|1:1c:pf-types]]
chk: $h(0.01)\approx-0.3193$ and $h(\pi+0.01)\approx-0.3173$, both close to $-\frac1\pi\approx-0.3183$. ✓ Neither point is an asymptote, because the top is $0$ there too.
ex: Two constants, two switch points || $f(x)=x^2+a$ for $x<-1$, $f(x)=bx$ for $-1\le x\le2$, and $f(x)=x+4$ for $x>2$. Find $a$ and $b$ so that $f$ is continuous everywhere.
plan: Each piece is a polynomial, so $f$ can only break at the switch points $x=-1$ and $x=2$. Each switch point gives one equation. Start with the one that has only one unknown.
st: At $x=2$: the middle piece gives $f(2)=2b$, and the right piece heads to $2+4=6$. So $2b=6$ and $b=3$. || The right piece has no unknown, so this equation solves right away. The middle piece includes $x=2$ ($\le$), so it also gives the value. || [[Making a function continuous|1:1c:pf-fix]]
st: At $x=-1$: the left piece heads to $(-1)^2+a=1+a$, and the middle piece gives $f(-1)=3(-1)=-3$. || Use $b=3$ from the step before. || [[Making a function continuous|1:1c:pf-fix]]
st: $1+a=-3$, so $a=-4$. || Set the two sides equal and solve. || Algebra
chk: With $a=-4$, $b=3$: at $x=-1$, left $1-4=-3$ and middle $-3$. At $x=2$, middle $6$ and right $6$. ✓
ex: Justify with all three conditions || $f(x)=\dfrac{x^2-4}{x-2}$ for $x<2$, $f(2)=4$, and $f(x)=\sqrt{x+14}$ for $x>2$. Is $f$ continuous at $x=2$? Justify.
plan: Different formulas on each side of $2$ means checking each one-sided limit separately. Then compare the limit with $f(2)$.
st: $f(2)=4$, so $f(2)$ is defined. || Given. || [[Continuity at a point|1:1c:pf-cont]]
st: Left: for $x<2$, $\frac{(x-2)(x+2)}{x-2}=x+2\to4$. So $\lim_{x\to2^-}f(x)=4$. || The left piece is $\frac00$ at $2$, so factor and cancel first. || [[Algebra for $\frac00$|1:1b:pf-alg]]
st: Right: $\sqrt{x+14}\to\sqrt{16}=4$. So $\lim_{x\to2^+}f(x)=4$. || The square root is continuous where its inside is positive, so plug in. || [[Continuous functions|1:1c:pf-family]]
st: Both sides are $4$, so $\lim_{x\to2}f(x)=4=f(2)$. $f$ is continuous at $x=2$. || All three conditions hold. || [[Continuity at a point|1:1c:pf-cont]]
chk: $x=1.99$: $f=3.99$. $x=2.01$: $\sqrt{16.01}\approx4.0012$. Both close to $4$. ✓
ap: "$\lim_{x\to2^-}f(x)=4$, $\lim_{x\to2^+}f(x)=4$, and $f(2)=4$. So $\lim_{x\to2}f(x)=f(2)$, and $f$ is continuous at $x=2$."
link: Back to Topic 2: direct substitution is the same as continuity: $\lim_{x\to a}f(x)=f(a)$.
link: Ahead to Topic 5 and Unit 5: the IVT, the Extreme Value Theorem and the Mean Value Theorem all need continuity on a closed interval.
link: Ahead to Unit 2: differentiable implies continuous, but not the other way around.
quiz: $f(x)=\frac{x^2-1}{x-1}$ for $x\ne1$, and $f(1)=3$. What happens at $x=1$? || *A removable discontinuity || A jump discontinuity || An infinite discontinuity || $f$ is continuous at $x=1$ || $\lim_{x\to1}f(x)=\lim_{x\to1}(x+1)=2$ exists, but $f(1)=3\ne2$. A limit that exists but doesn't match the value is a removable discontinuity. Redefining $f(1)=2$ would fix it.
myth: "Continuous means you can draw the whole graph without lifting your pencil." || It's the picture everyone is taught. || Continuity is checked at a point or on an interval. $\frac1x$ is continuous at every point of its domain, yet you can't draw it in one stroke, because $0$ isn't in the domain. Always ask: continuous where?
myth: "If $f(a)$ is defined and the limit exists, $f$ is continuous at $a$." || Two out of three sounds like enough. || They also have to be equal. A point lifted off the curve has a value and a limit, just different ones.
sum: Continuous at $a$: $f(a)$ defined, the limit exists, and they're equal. ¶ Removable (a hole), jump (sides differ), infinite (blow-up). ¶ Polynomials, $\sin$, $\cos$, $e^x$ are continuous everywhere; rational functions, roots, logs and $\tan$ on their domains. Combinations keep continuity. ¶ Piecewise: set the pieces equal at the switch point.
check: The left and right limits of $f$ at $3$ are both $5$, but $f(3)=7$. Is $f$ continuous at $3$? || No. The limit exists and equals $5$, but the actual value is $7$. Continuity needs the limit to equal the value. This is a removable discontinuity: redefine $f(3)=5$ and it's fixed.
check: Why can a jump discontinuity never be removed by changing one value? || The left and right limits are different, so there is no two-sided limit. No single value of $f(a)$ can equal a limit that doesn't exist.

### 1d
book: 2.4 Infinite Limits · 2.5 Limits at Infinity
line: Blow-ups near a point, and what a function does far out to the left and right.
goal: Find infinite limits and vertical asymptotes, with the right sign ¶ Find limits at infinity of rational functions by comparing degrees ¶ Handle roots and exponentials far out, including $x\to-\infty$ ¶ Compare how fast $\ln x$, powers and exponentials grow
words: infinite limit || $\lim f(x)=\infty$: the values grow without bound. The limit still does not exist; $\infty$ says how it fails
words: vertical asymptote || a vertical line $x=a$ that the graph shoots up or down along
words: limit at infinity || $\lim_{x\to\infty}f(x)$: where $f(x)$ heads as $x$ grows without bound
words: horizontal asymptote || a horizontal line $y=L$ that the graph levels off toward far to the left or right
words: dominant term || the term that grows fastest; far out, it decides the behavior
ih: Blowing up near a point
ip: Look at $\frac{1}{(x-2)^2}$ near $x=2$. At $x=2.1$ it's $\frac{1}{0.01}=100$. At $x=2.01$ it's $10{,}000$. At $x=2.001$, a million. The values grow without bound from both sides. We write $\lim_{x\to2}\frac{1}{(x-2)^2}=\infty$. ¶ This is still a limit that doesn't exist, since $\infty$ isn't a number. Writing $\infty$ says how it fails: by growing, not by jumping or wiggling. On the graph, the line $x=2$ is a vertical asymptote.
ih: Far out on the graph
ip: Now let $x$ grow instead. For $\frac{3x^2-5x}{7-2x^2}$, try $x=100$: $\frac{29500}{-19993}\approx-1.4755$. At $x=1000$: $\approx-1.4975$. The values level off near $-\frac32$. ¶ The reason: when $x$ is huge, $3x^2$ dwarfs $5x$, and $2x^2$ dwarfs $7$. So the fraction acts like $\frac{3x^2}{-2x^2}=-\frac32$. Far out, only the dominant terms matter.
box: Infinite limits and vertical asymptotes || If the top heads to a nonzero number $c$ and the bottom heads to $0$, the quotient grows without bound: the limit is $\infty$ or $-\infty$. ¶ The sign: (sign of $c$) $\times$ (sign of the bottom on that side). ¶ $x=a$ is a vertical asymptote if $\displaystyle\lim_{x\to a^-}f(x)$ or $\displaystyle\lim_{x\to a^+}f(x)$ is $\infty$ or $-\infty$.
id: pf-vasym
prf: Near $a$, the top is close to $c\ne0$, so its size stays above some positive number, for example $\frac{|c|}{2}$. || The top's limit is $c$, so it can't get close to $0$.
prf: The bottom's size can be made as small as you like. So $\left|\frac{\text{top}}{\text{bottom}}\right|\ge\frac{|c|/2}{|\text{bottom}|}$ becomes larger than any number. || A fixed number divided by smaller and smaller numbers grows without bound.
prf: The quotient's sign is the sign of the top times the sign of the bottom. On each side of $a$, check whether the bottom is positive or negative. || A quotient is positive when both parts have the same sign.
break: $\frac00$ is a different case. $\frac{x^2-4}{x-2}$ has $0$ on top and bottom at $2$, and it has a hole there, not an asymptote. Always simplify before deciding.
exam: For a rational function, cancel common factors first. A zero of the bottom that is left after canceling is a vertical asymptote. Give each one-sided limit with its sign.
box: Limits at infinity of rational functions || Divide by the highest power in the bottom, or compare degrees: ¶ Top degree smaller: $\to0$. Horizontal asymptote $y=0$. ¶ Degrees equal: $\to$ (leading coefficient on top) $\div$ (leading coefficient on bottom). ¶ Top degree larger: $\to\infty$ or $-\infty$. No horizontal asymptote. ¶ $y=L$ is a horizontal asymptote if $\displaystyle\lim_{x\to\infty}f(x)=L$ or $\displaystyle\lim_{x\to-\infty}f(x)=L$.
id: der-1
ph: Why only the leading terms matter
prf: $\lim_{x\to\pm\infty}\frac{c}{x^n}=0$ for any constant $c$ and $n>0$. || A fixed number divided by a number that grows without bound gets as small as you like.
prf: Divide every term by the highest power in the bottom. For $\frac{3x^2-5x}{7-2x^2}$, divide by $x^2$: $\frac{3-\frac5x}{\frac{7}{x^2}-2}$. || Dividing top and bottom by the same nonzero number keeps the value.
prf: Every term with $x$ in a denominator goes to $0$, leaving $\frac{3-0}{0-2}=-\frac32$. || The step before, then the [[limit laws|1:1b:pf-laws]].
prf: If the top has the higher degree, after dividing the top still has a term like $3x$ that grows, over a bottom heading to a nonzero number. So the quotient grows without bound. If the top has the lower degree, the top goes to $0$ over a nonzero bottom, so the quotient goes to $0$. || The same division, read in the other two cases.
break: A graph can cross a horizontal asymptote. The asymptote only describes the far ends. $\frac{\sin x}{x}$ crosses $y=0$ infinitely many times.
box: Roots, exponentials and growth rates || $\sqrt{x^2}=|x|$, so for $x<0$, $\sqrt{x^2}=-x$. That's why $x\to-\infty$ can give a different answer than $x\to\infty$. ¶ $\displaystyle\lim_{x\to\infty}e^x=\infty$ and $\displaystyle\lim_{x\to-\infty}e^x=0$. ¶ Growth rates as $x\to\infty$: $\ln x$ grows slower than any power $x^p$ ($p>0$), and any power grows slower than $a^x$ ($a>1$). So $\frac{x^5}{e^x}\to0$ and $\frac{\ln x}{\sqrt x}\to0$.
id: pf-growth
prf: $\sqrt{x^2}$ is the nonnegative number whose square is $x^2$. For $x=-3$ that's $3=-x$. || Square roots are never negative.
prf: Each time $x$ increases by $1$, $e^x$ is multiplied by $e\approx2.718$. || $e^{x+1}=e\cdot e^x$.
prf: Each time $x$ increases by $1$, $x^5$ is multiplied by $\left(\frac{x+1}{x}\right)^5$, which gets closer and closer to $1$ as $x$ grows. || $\frac{x+1}{x}=1+\frac1x\to1$.
prf: A fixed factor of $2.718$ each step eventually beats factors that shrink toward $1$, so $\frac{x^5}{e^x}\to0$. Logs lose to powers for the same reason, read backward: $\ln x$ grows by adding, powers grow by multiplying. || Unit 4 proves these with [[L'Hôpital's Rule|4:thm-0]].
ex: Signs at a vertical asymptote || Find $\displaystyle\lim_{x\to3^-}\frac{x+1}{x-3}$ and $\displaystyle\lim_{x\to3^+}\frac{x+1}{x-3}$.
plan: Plugging in gives $\frac40$: a nonzero number over $0$. So each side is $\infty$ or $-\infty$. The sign comes from the sign of the bottom on each side.
st: As $x\to3$, the top $x+1\to4>0$. || Plug in. || [[Infinite limits|1:1d:pf-vasym]]
st: Left of $3$ (say $x=2.9$), $x-3<0$. Positive over a tiny negative number: $\lim_{x\to3^-}=-\infty$. || $\frac{4}{-0.1}=-40$, $\frac{4}{-0.001}=-4000$. || [[Infinite limits|1:1d:pf-vasym]]
st: Right of $3$, $x-3>0$: $\lim_{x\to3^+}=\infty$. || Positive over a tiny positive number. || [[Infinite limits|1:1d:pf-vasym]]
st: So $x=3$ is a vertical asymptote. || At least one one-sided limit is infinite. || [[Infinite limits|1:1d:pf-vasym]]
chk: $x=3.001$: $\frac{4.001}{0.001}=4001$. $x=2.999$: $\frac{3.999}{-0.001}=-3999$. ✓
ex: Two different horizontal asymptotes || Find the horizontal asymptotes of $f(x)=\dfrac{\sqrt{4x^2+1}}{x-5}$.
plan: Find the limits as $x\to\infty$ and as $x\to-\infty$ separately. There's a square root, so write $\sqrt{x^2}=|x|$, and the sign of $x$ will matter.
st: $\sqrt{4x^2+1}=\sqrt{x^2\left(4+\frac{1}{x^2}\right)}=|x|\sqrt{4+\frac1{x^2}}$. || Factor $x^2$ out of the root, and $\sqrt{x^2}=|x|$. || [[Roots far out|1:1d:pf-growth]]
st: $x\to\infty$: $|x|=x$, so $f(x)=\frac{x\sqrt{4+1/x^2}}{x-5}=\frac{\sqrt{4+1/x^2}}{1-5/x}\to\frac{2}{1}=2$. || Divide top and bottom by $x$; terms with $x$ in a denominator go to $0$. || [[Leading terms|1:1d:der-1]]
st: $x\to-\infty$: $|x|=-x$, so $f(x)=\frac{-x\sqrt{4+1/x^2}}{x-5}=\frac{-\sqrt{4+1/x^2}}{1-5/x}\to-2$. || The same division, with the minus sign from $|x|=-x$. || [[Roots far out|1:1d:pf-growth]]
st: The horizontal asymptotes are $y=2$ and $y=-2$. || One for each end of the graph. || [[Horizontal asymptote|1:1d:der-1]]
chk: $x=-1000$: $\frac{\sqrt{4000001}}{-1005}\approx\frac{2000}{-1005}\approx-1.99$. ✓ The top is always positive, so for large negative $x$ the fraction must be negative.
ex: Exponentials at both ends || Find $\displaystyle\lim_{x\to\infty}\frac{3e^x+4}{e^x-2}$ and $\displaystyle\lim_{x\to-\infty}\frac{3e^x+4}{e^x-2}$.
plan: $e^x$ behaves very differently at the two ends: it grows without bound to the right, and goes to $0$ to the left. Treat each end separately.
st: $x\to\infty$: divide top and bottom by $e^x$: $\frac{3+4e^{-x}}{1-2e^{-x}}\to\frac{3+0}{1-0}=3$. || $e^{-x}=\frac{1}{e^x}\to0$ as $x\to\infty$. || [[Exponentials far out|1:1d:pf-growth]]
st: $x\to-\infty$: $e^x\to0$, so $\frac{3e^x+4}{e^x-2}\to\frac{0+4}{0-2}=-2$. || Plug in the limit of $e^x$. || [[Exponentials far out|1:1d:pf-growth]], [[limit laws|1:1b:pf-laws]]
st: Horizontal asymptotes: $y=3$ (right) and $y=-2$ (left). || Each end has its own limit. || [[Horizontal asymptote|1:1d:der-1]]
chk: $x=10$: $\frac{3(22026.5)+4}{22026.5-2}\approx3.0005$. $x=-10$: $\frac{3(0.0000454)+4}{0.0000454-2}\approx-2.0001$. ✓
ex: A squared factor on the bottom || Find $\displaystyle\lim_{x\to1^-}\frac{x-4}{(x-1)^2}$ and $\displaystyle\lim_{x\to1^+}\frac{x-4}{(x-1)^2}$.
plan: Plugging in gives $\frac{-3}{0}$: a nonzero number over $0$, so each side is $\infty$ or $-\infty$. The sign comes from the top's sign and the bottom's sign on each side.
st: As $x\to1$, the top $x-4\to-3<0$. || Plug in. || [[Infinite limits|1:1d:pf-vasym]]
st: $(x-1)^2>0$ on both sides of $1$. || A square is positive whenever its inside isn't $0$, whichever side you're on. || Signs
st: Negative over a tiny positive number on both sides: $\lim_{x\to1^-}=-\infty$ and $\lim_{x\to1^+}=-\infty$. || The sign rule: (sign of top) $\times$ (sign of bottom). || [[Infinite limits|1:1d:pf-vasym]]
st: Both sides agree, so we can write $\lim_{x\to1}\frac{x-4}{(x-1)^2}=-\infty$, and $x=1$ is a vertical asymptote. || The graph goes down on both sides of $x=1$. || [[Infinite limits|1:1d:pf-vasym]]
chk: $x=1.001$: $\frac{-2.999}{0.000001}=-2{,}999{,}000$. $x=0.999$: $\approx-3{,}001{,}000$. Both hugely negative. ✓ Compare: with an odd power like $x-1$ the two sides would have opposite signs.
ex: Higher degree on top, heading left || Find $\displaystyle\lim_{x\to-\infty}\frac{4x^3+x}{1-2x^2}$.
plan: The top has degree $3$ and the bottom degree $2$, so the quotient grows without bound. Only the sign is left to find, and the leading terms decide it.
st: Divide top and bottom by $x^2$: $\frac{4x+\frac1x}{\frac{1}{x^2}-2}$. || Divide by the highest power in the bottom. || [[Leading terms|1:1d:der-1]]
st: As $x\to-\infty$, the top $4x+\frac1x\to-\infty$ and the bottom $\to0-2=-2$. || $\frac1x$ and $\frac1{x^2}$ go to $0$; $4x$ is hugely negative. || [[Leading terms|1:1d:der-1]]
st: A hugely negative number over $-2$ is hugely positive: $\lim_{x\to-\infty}\frac{4x^3+x}{1-2x^2}=\infty$. || Negative divided by negative is positive. || Signs
chk: The quotient acts like $\frac{4x^3}{-2x^2}=-2x$, which is positive and large when $x$ is very negative. At $x=-100$: $\frac{-4{,}000{,}100}{-19{,}999}\approx200$, and $-2(-100)=200$. ✓ No horizontal asymptote on this side.
ex: A root minus a line || Find $\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2+6x}-x\right)$.
plan: Both terms grow without bound, so this is $\infty-\infty$, which doesn't tell you the answer. Multiply by the conjugate to turn the difference into a fraction, then compare leading terms.
st: $\left(\sqrt{x^2+6x}-x\right)\cdot\frac{\sqrt{x^2+6x}+x}{\sqrt{x^2+6x}+x}=\frac{(x^2+6x)-x^2}{\sqrt{x^2+6x}+x}=\frac{6x}{\sqrt{x^2+6x}+x}$. || Difference of squares removes the root from the top, and the $x^2$ terms cancel. || [[Algebra for $\frac00$|1:1b:pf-alg]]
st: For $x>0$, $\sqrt{x^2+6x}=x\sqrt{1+\frac6x}$. So the fraction is $\frac{6x}{x\sqrt{1+\frac6x}+x}=\frac{6}{\sqrt{1+\frac6x}+1}$. || Factor $x^2$ out of the root; $\sqrt{x^2}=x$ because $x>0$. Then divide top and bottom by $x$. || [[Roots far out|1:1d:pf-growth]]
st: As $x\to\infty$, $\frac6x\to0$, so the limit is $\frac{6}{1+1}=3$. || The leftover terms with $x$ in a denominator vanish. || [[Leading terms|1:1d:der-1]]
chk: $x=1000$: $\sqrt{1{,}006{,}000}-1000\approx2.9955$. ✓ Not $0$: the root is about $x+3$ far out, not about $x$.
ex: Powers against exponentials || Find $\displaystyle\lim_{x\to\infty}\frac{x^4+3^x}{2\cdot3^x+\ln x}$.
plan: Four kinds of terms are racing. The fastest one in sight is $3^x$, so divide every term by $3^x$ and use the growth-rate order $\ln x\ll x^p\ll a^x$.
st: $\frac{x^4+3^x}{2\cdot3^x+\ln x}=\frac{\frac{x^4}{3^x}+1}{2+\frac{\ln x}{3^x}}$. || Dividing top and bottom by $3^x$ keeps the value. || Algebra
st: $\frac{x^4}{3^x}\to0$, because any power grows slower than $a^x$ with $a>1$. || The growth-rate fact with $p=4$ and $a=3$. || [[Growth rates|1:1d:pf-growth]]
st: $\frac{\ln x}{3^x}\to0$, because $\ln x$ is slower still. || $\ln x$ loses to every power, and every power loses to $3^x$. || [[Growth rates|1:1d:pf-growth]]
st: The limit is $\frac{0+1}{2+0}=\frac12$. || Limit laws, with a bottom that isn't $0$. || [[Limit laws|1:1b:pf-laws]]
chk: At $x=10$ the quotient is about $0.585$, because $x^4=10{,}000$ is still a sizable part of $3^{10}=59{,}049$. At $x=30$ it is $0.5000000$ to seven places. ✓ Far out, only the exponentials matter.
link: Back to Topic 3: an infinite discontinuity is a vertical asymptote.
link: Ahead to Unit 4: L'Hôpital's Rule handles $\frac\infty\infty$ and proves the growth-rate facts.
link: Ahead to Unit 6: an improper integral is a limit at infinity of areas.
link: Ahead to Unit 10: a series can only converge if its terms have limit $0$ as $n\to\infty$.
quiz: What is the horizontal asymptote of $f(x)=\dfrac{2x^2+1}{x^3-x}$? || $y=2$ || *$y=0$ || $y=\frac12$ || There is none || The top has degree $2$ and the bottom degree $3$. The bottom grows faster, so $f(x)\to0$ at both ends. Comparing leading coefficients ($2$ and $1$) only applies when the degrees are equal.
myth: "A graph can never cross its horizontal asymptote." || Vertical asymptotes are never crossed, so it seems horizontal ones aren't either. || A horizontal asymptote only describes the far ends. $\frac{\sin x}{x}$ crosses $y=0$ over and over, and $\frac{x}{x^2+1}$ crosses $y=0$ at $x=0$.
myth: "$\frac\infty\infty=1$." || Anything divided by itself is $1$. || $\infty$ isn't a number. $\frac{x^2}{x}$, $\frac{x}{x}$ and $\frac{x}{x^2}$ are all $\frac\infty\infty$ as $x\to\infty$, with limits $\infty$, $1$ and $0$. Compare the growth rates.
myth: "$\lim f(x)=\infty$, so the limit exists and equals infinity." || There's an answer written after the equals sign. || The limit does not exist. Writing $\infty$ describes how it fails: the values grow without bound.
sum: $\frac{\text{nonzero}}{0}$: the limit is $\pm\infty$; check the sign on each side. That gives a vertical asymptote. ¶ Rational functions far out: compare degrees. Lower on top: $0$. Equal: ratio of leading coefficients. Higher on top: $\pm\infty$. ¶ $\sqrt{x^2}=|x|$, and $e^x\to0$ as $x\to-\infty$, so check each end separately. ¶ As $x\to\infty$: $\ln x\ll x^p\ll a^x$.
check: Why do $x\to\infty$ and $x\to-\infty$ give different answers for $\frac{\sqrt{x^2+1}}{x}$? || The top is always positive, while the bottom has the sign of $x$. So the limit is $1$ to the right and $-1$ to the left.
check: $f(x)=\frac{x^2-4}{x-2}$. Is $x=2$ a vertical asymptote? || No. It's $\frac00$, and canceling gives $x+2$, which heads to $4$. There's a hole at $(2,4)$, not an asymptote.

### 1e
book: 2.6 Continuity
line: A continuous function hits every height between its two ends.
goal: State the Intermediate Value Theorem with its conditions ¶ Use it to show a value, or a zero, must be hit ¶ Count how many zeros a table guarantees ¶ Spot when it doesn't apply
words: Intermediate Value Theorem (IVT) || a continuous function on $[a,b]$ takes every value between $f(a)$ and $f(b)$
words: closed interval || $[a,b]$: all numbers from $a$ to $b$, including both ends
words: guarantee || "must happen", even if you can't find exactly where
ih: You can't skip a height
ip: You hike up a trail from $2000$ feet to $5000$ feet. At some moment you must have been at exactly $3500$ feet. You may not know when, and you might have passed it more than once, but you can't get from below to above without passing through it. ¶ That is the Intermediate Value Theorem. The only way to skip a height is to jump, and continuity forbids jumping.
ih: See it
viz: ivt
cap: A continuous $f$ on $[0,4]$. Every height $k$ in the band between $f(0)$ and $f(4)$ gets hit.
guide: The blue curve is $f$ on $[a,b]=[0,4]$. The shaded band covers every height between $f(a)$ and $f(b)$. ¶ The dashed line is $y=k$. The green dots mark each $c$ where $f(c)=k$. ¶ The box Put a jump in $f$ swaps in a function with a jump at $x=2$. || Drag the line up and down (or use the Height $k$ slider). Then tick Put a jump in $f$ and drag it again. || Without the jump, every $k$ inside the band has at least one green dot. Some have three. Outside the band there may or may not be dots. ¶ With the jump, heights between the bottom of the jump and the top of it have no dot at all, even though they are in the band. || The IVT promises at least one $c$ for every $k$ between $f(a)$ and $f(b)$, but only when $f$ is continuous on $[a,b]$: [[the IVT|1:1e:thm-0]].
ih: What it's used for
ip: The IVT is a guarantee, not a formula. It tells you that a solution exists, not where. On the AP exam it shows up with a table of values: "Must there be a time when the temperature is exactly $70$?" ¶ The special case $k=0$ finds zeros: if a continuous function is negative at one end and positive at the other, it has a zero in between. That's how a calculator's root finder knows where to look.
box: Intermediate Value Theorem || If $f$ is continuous on $[a,b]$ and $k$ is any number between $f(a)$ and $f(b)$, then there is at least one $c$ in $[a,b]$ with $f(c)=k$.
id: thm-0
ph: Why it's true
pi: Say $f(a)<k<f(b)$. (The other order is the same argument flipped.)
prf: Let $c$ be the right-hand edge of the set of points in $[a,b]$ where $f(x)<k$ (its least upper bound). || The set isn't empty, since it contains $a$, and it lies inside $[a,b]$, so it has a right-hand edge.
prf: If $f(c)<k$, continuity keeps $f$ below $k$ a little to the right of $c$. Then $c$ wasn't the edge. || Close to $c$, the values of a continuous $f$ stay close to $f(c)$.
prf: If $f(c)>k$, continuity keeps $f$ above $k$ a little to the left of $c$. Then the edge would be further left. || The same reason, on the other side.
prf: The only option left is $f(c)=k$. || Neither $<$ nor $>$ is possible.
prf: The full proof rests on the completeness of the real numbers: the number line has no gaps, so the edge $c$ really is a number. || This is the one fact beyond AP. It is proved in a college analysis course.
break: Continuity missing: $f(x)=-1$ for $x<0$ and $f(x)=1$ for $x\ge0$, on $[-1,1]$. It goes from $-1$ to $1$ but never equals $0$. It jumps over it.
break: Continuity missing at one point inside: $f(x)=\frac1x$ on $[-1,1]$ (with any value at $0$) has $f(-1)=-1$ and $f(1)=1$, but never equals $0$. The blow-up at $x=0$ lets it skip.
exam: Usually a table of values plus "explain why there must be a $c$ with $f(c)=k$." Full credit needs both: $f$ is continuous on $[a,b]$ (often because it's differentiable), and $k$ is between $f(a)$ and $f(b)$. Also used to show that a zero exists, such as a time when $v(t)=0$.
box: Zeros from a sign change || If $f$ is continuous on $[a,b]$ and $f(a)$ and $f(b)$ have opposite signs, then $f(c)=0$ for some $c$ in $(a,b)$. ¶ From a table: each sign change between consecutive entries guarantees at least one zero between them.
id: pf-root
prf: $0$ is between a negative number and a positive number. || Opposite signs.
prf: So the IVT with $k=0$ gives $c$ in $[a,b]$ with $f(c)=0$. || [[The IVT|1:1e:thm-0]]
prf: $c$ can't be $a$ or $b$, because $f(a)\ne0$ and $f(b)\ne0$. So $c$ is in $(a,b)$. || Opposite signs means neither end value is $0$.
prf: For a table, use the step above on each interval between consecutive entries. The intervals don't overlap, so the zeros they guarantee are different zeros. || A point inside one interval isn't inside another.
break: No sign change doesn't mean no zero. $f(x)=x^2-1$ on $[-2,2]$ has $f(-2)=f(2)=3$, yet it has two zeros. The IVT only gives guarantees; it never rules zeros out.
ex: How many zeros must there be? || $f$ is continuous, with $f(1)=4$, $f(3)=-2$ and $f(6)=5$. What is the least number of zeros $f$ must have on $[1,6]$?
plan: Look for sign changes between consecutive entries. Each one guarantees a zero by the IVT.
st: From $x=1$ to $x=3$, $f$ goes from $4$ to $-2$: a sign change. So there is a zero in $(1,3)$. || $0$ is between $4$ and $-2$, and $f$ is continuous on $[1,3]$. || [[Zeros from a sign change|1:1e:pf-root]]
st: From $x=3$ to $x=6$, $f$ goes from $-2$ to $5$: another sign change, another zero in $(3,6)$. || $0$ is between $-2$ and $5$. || [[Zeros from a sign change|1:1e:pf-root]]
st: The intervals $(1,3)$ and $(3,6)$ don't overlap, so these are two different zeros. At least $2$. || A number can't be in both intervals. || [[Zeros from a sign change|1:1e:pf-root]]
chk: $f$ could have more zeros (it might wiggle), but it can't have fewer: the graph has to cross the axis going down and again coming back up. ✓
ex: A solution must exist || Show that $x^3+x-1=0$ has a solution between $0$ and $1$.
plan: Turn the equation into a zero of $f(x)=x^3+x-1$. Check that $f$ is continuous and changes sign on $[0,1]$.
st: $f(x)=x^3+x-1$ is a polynomial, so it is continuous on $[0,1]$. || Polynomials are continuous everywhere. || [[Continuous functions|1:1c:pf-family]]
st: $f(0)=-1<0$ and $f(1)=1>0$. || Plug in the endpoints. || Evaluate the function
st: By the IVT, $f(c)=0$ for some $c$ in $(0,1)$. That $c$ solves the equation. || $0$ is between $-1$ and $1$. || [[The IVT|1:1e:thm-0]]
chk: A calculator gives $c\approx0.682$, which is in $(0,1)$. ✓
ap: "$f$ is continuous on $[0,1]$ because it is a polynomial, and $f(0)=-1<0<1=f(1)$. By the Intermediate Value Theorem, there is a $c$ in $(0,1)$ with $f(c)=0$."
ex: A value other than zero || A room's temperature $T(t)$, in °F, is a differentiable function of time $t$ in hours. $T(0)=62$ and $T(4)=75$. Must the temperature be exactly $70$°F at some time in $[0,4]$?
plan: The IVT needs continuity and a target between the end values. Differentiable gives continuous, and $70$ is between $62$ and $75$.
st: $T$ is differentiable, so it is continuous on $[0,4]$. || Differentiable implies continuous (Unit 2). || [[Differentiable implies continuous|2:thm-0]]
st: $62<70<75$, so $70$ is between $T(0)$ and $T(4)$. || Compare with the end values. || [[The IVT|1:1e:thm-0]]
st: Yes: $T(c)=70$ for some $c$ in $[0,4]$. || Both conditions of the IVT hold. || [[The IVT|1:1e:thm-0]]
chk: Would the answer change for $80$°F? Yes: $80$ isn't between $62$ and $75$, so the IVT says nothing. The temperature might reach $80$, or it might not. ✓
ap: "Because $T$ is differentiable, it is continuous on $[0,4]$. Since $T(0)=62<70<75=T(4)$, by the Intermediate Value Theorem there is a time $c$ in $[0,4]$ with $T(c)=70$."
ex: Count the times a value is hit || $f$ is continuous on $[0,8]$, with $f(0)=3$, $f(2)=7$, $f(5)=1$ and $f(8)=6$. What is the least number of solutions of $f(x)=4$ on $[0,8]$?
plan: The target is $4$, not $0$. Go through consecutive entries and ask each time: is $4$ between these two values? Each yes guarantees a solution in that interval.
st: $[0,2]$: $f$ goes from $3$ to $7$, and $3<4<7$. So $f(c)=4$ for some $c$ in $(0,2)$. || IVT with $k=4$ on $[0,2]$. $c$ isn't an endpoint, because neither $3$ nor $7$ equals $4$. || [[The IVT|1:1e:thm-0]]
st: $[2,5]$: $f$ goes from $7$ to $1$, and $1<4<7$. Another solution in $(2,5)$. || The IVT works going down as well as up. || [[The IVT|1:1e:thm-0]]
st: $[5,8]$: $f$ goes from $1$ to $6$, and $1<4<6$. A third solution in $(5,8)$. || Same test again. || [[The IVT|1:1e:thm-0]]
st: The three open intervals don't overlap, so these are three different solutions. At least $3$. || A number can't be inside two of the intervals at once. || [[Zeros from a sign change|1:1e:pf-root]]
chk: Shift down by $4$: $g(x)=f(x)-4$ has values $-1$, $3$, $-3$, $2$. Three sign changes, so at least three zeros of $g$, which are the solutions of $f(x)=4$. ✓
ap: "$f$ is continuous on $[0,8]$. Since $f(0)<4<f(2)$, $f(5)<4<f(2)$ and $f(5)<4<f(8)$, the Intermediate Value Theorem gives a solution of $f(x)=4$ in each of $(0,2)$, $(2,5)$ and $(5,8)$, so there are at least three."
ex: Where two graphs cross || Show that $2^x=3x$ has at least two solutions in $[0,4]$.
plan: An equation with two sides becomes a zero problem: move everything to one side, $h(x)=2^x-3x$. Then look for sign changes, trying easy inputs.
st: $h(x)=2^x-3x$ is continuous everywhere. || An exponential minus a polynomial; both are continuous everywhere. || [[Continuous functions|1:1c:pf-family]]
st: $h(0)=1-0=1>0$, $h(1)=2-3=-1<0$, $h(4)=16-12=4>0$. || Try inputs where $2^x$ is easy to compute. You need a negative value between two positive ones. || Evaluate the function
st: Sign change on $[0,1]$: a zero in $(0,1)$. Sign change on $[1,4]$: a zero in $(1,4)$. || IVT with $k=0$ on each interval. || [[Zeros from a sign change|1:1e:pf-root]]
st: The intervals don't overlap, so there are at least two different solutions of $2^x=3x$. || Each zero of $h$ is a place where $2^x=3x$. || [[Zeros from a sign change|1:1e:pf-root]]
chk: A calculator gives $x\approx0.458$ and $x\approx3.313$, one in each interval. ✓
ex: When the IVT can't be used || $f(x)=\tan x$ on $\left[\frac\pi4,\frac{3\pi}4\right]$ has $f\left(\frac\pi4\right)=1$ and $f\left(\frac{3\pi}4\right)=-1$. Does the IVT guarantee a $c$ in this interval with $\tan c=0$? Is there one?
plan: Before using the IVT, check its condition: continuous on the whole closed interval. $\tan x$ has trouble wherever $\cos x=0$.
st: $\frac\pi2$ is inside $\left[\frac\pi4,\frac{3\pi}4\right]$, and $\tan x=\frac{\sin x}{\cos x}$ is undefined there because $\cos\frac\pi2=0$. || $\tan$ is continuous on its domain, but $\frac\pi2$ isn't in its domain. || [[Continuous functions|1:1c:pf-family]]
st: So $f$ is not continuous on the interval, and the IVT guarantees nothing. || The IVT's condition fails, so its promise doesn't apply. || [[The IVT|1:1e:thm-0]]
st: In fact there is no such $c$: $\tan x=0$ only where $\sin x=0$, which is $x=0,\pm\pi,\pm2\pi,\dots$, and none of these is in $\left[\frac\pi4,\frac{3\pi}4\right]$. || $\tan x$ is a fraction, and a fraction is $0$ only when its top is $0$. || Zeros of $\tan$
chk: Near $\frac\pi2$, $\tan$ blows up: $\tan\left(\frac\pi2-0.01\right)\approx100$ and $\tan\left(\frac\pi2+0.01\right)\approx-100$. The graph gets from $1$ to $-1$ by jumping through infinity, not by crossing $0$. ✓
link: Back to Topic 3: the IVT needs exactly continuity on the closed interval.
link: Ahead to Unit 5: the Extreme Value Theorem has the same condition and is proved in a similar way. The Mean Value Theorem is built on top of it.
link: Ahead to Unit 4: "is there a time when the velocity is $0$?" is the IVT applied to $v(t)$.
quiz: $f$ is continuous on $[0,4]$, $f(0)=1$ and $f(4)=5$. Which must be true? || $f(2)=3$ || *$f(c)=3$ for some $c$ in $(0,4)$ || $f$ is increasing on $[0,4]$ || $f(c)=6$ for no $c$ in $[0,4]$ || $3$ is between $f(0)=1$ and $f(4)=5$, so the IVT gives some $c$ with $f(c)=3$, but not necessarily $c=2$. $f$ could go up and down along the way, and it could rise above $5$, so $f(c)=6$ isn't ruled out either.
myth: "The IVT tells you where $c$ is." || It names a $c$, so it seems to locate it. || It only says that $c$ exists somewhere in $[a,b]$. Finding it takes algebra or a calculator.
myth: "If $f(a)$ and $f(b)$ have the same sign, $f$ has no zero in between." || The IVT finds zeros through sign changes. || The IVT only guarantees; it never rules out. $x^2-1$ on $[-2,2]$ is positive at both ends and has two zeros.
sum: Continuous on $[a,b]$ and $k$ between $f(a)$ and $f(b)$: then $f(c)=k$ for at least one $c$ in $[a,b]$. ¶ A sign change in a table guarantees a zero in between. ¶ It guarantees existence, not location, and it never rules anything out. ¶ On the AP exam, state both conditions: continuity, and $k$ between the end values.
check: $f$ is continuous on $[0,5]$ with $f(0)=3$ and $f(5)=-1$. Must $f$ have a zero? Must it equal $4$ somewhere? || It must have a zero: $0$ is between $3$ and $-1$, so IVT applies. It doesn't have to equal $4$: $4$ isn't between the endpoint values, so IVT says nothing. The graph might rise to $4$ in the middle, or might not.
check: Why is "differentiable on $[a,b]$" good enough to apply the IVT? || Differentiable implies continuous (proved in Unit 2), and continuity is all the IVT needs.

## 2
book: Chapter 3 (3.1–3.5, 3.9)
q: Speed is distance over time, but at a single instant no time passes and no distance is covered. How can something have a speed "right now"? More generally: how steep is a curve at one point?
map: This unit has three parts. First you build the derivative as a limit of average rates, and estimate it from tables and graphs (Topic 1). Then you see when a derivative can fail to exist, and how that connects to continuity (Topic 2). Last you derive the rules, one family at a time, so that you never need the limit again: powers and sums (Topic 3), $\sin$, $\cos$, $e^x$ and $\ln x$ (Topic 4), products and quotients (Topic 5), and the remaining trig, exponential and log functions (Topic 6).
group: What a derivative is || 2a 2b
group: The basic rules || 2c 2d
group: Products, quotients and the rest || 2e 2f
link: Back to Unit 1: the derivative is a limit that always starts as $\frac00$, and the trig derivatives rest on the two special trig limits.
link: Ahead to Unit 3: the chain rule handles functions inside functions, and gives the rest of the derivatives you need.
link: Ahead to Unit 6: integration runs differentiation backward, so every rule here becomes an antiderivative rule. The product rule becomes integration by parts.

### 2a
book: 3.1 Introducing the Derivative
line: The slope of a curve at one point is the limit of slopes of secant lines.
goal: Find an average rate of change and read it as a secant slope ¶ Write the derivative as a limit, in both common forms ¶ Estimate a derivative from a table or a graph ¶ Spot a derivative definition in disguise
words: average rate of change || $\frac{f(b)-f(a)}{b-a}$: change in output over change in input, the slope of the secant line
words: secant line || a line through two points on a graph
words: tangent line || the line through $(a,f(a))$ with slope $f'(a)$: the line the graph looks like when you zoom in
words: derivative || $f'(a)$: the instantaneous rate of change of $f$ at $a$, the slope of the tangent line
words: difference quotient || $\frac{f(a+h)-f(a)}{h}$: the average rate of change over $[a,a+h]$
ih: Rise over run, at one point
ip: Between two points the slope is easy: rise over run. A car that goes from mile $10$ to mile $40$ between hour $1$ and hour $1.5$ averages $\frac{30}{0.5}=60$ miles per hour. ¶ To get the speed at exactly hour $1$, shrink the interval. Each shorter interval gives an average closer to the speed at that instant. The limit of those averages is the derivative. ¶ On a graph, each average is the slope of a secant line. As the second point slides toward the first, the secant lines settle onto one line, the tangent line.
ih: See it
viz: secant
cap: As $h\to0$ the secant through $(a,f(a))$ and $(a+h,f(a+h))$ swings onto the tangent line, and its slope closes in on $f'(a)$.
guide: The blue curve is $f$. The solid line is the secant through the points at $x=a$ and $x=a+h$. The dashed line is the tangent line at $a$. ¶ The two sliders set $a$, the point you're studying, and $h$, the run of the secant. The line under the picture gives the secant slope, the true $f'(a)$, and the gap between them. || Press Play, or slide $h$ toward $0$. Then move $a$ to a new spot and do it again. || As $h$ shrinks, the secant turns until it lies on the tangent, and the gap goes to $0$. ¶ Where the curve is steep, $f'(a)$ is large. At the tops and bottoms of the hills it is near $0$. || The derivative is the limit of secant slopes: [[the definition of the derivative|2:2a:pf-def]].
ih: Estimating without a formula
ip: Often you only have a table. To estimate $f'(a)$, use the secant slope between the two nearest points that sit on either side of $a$. That symmetric slope is usually closer to the derivative than a one-sided slope. ¶ From a graph, draw the tangent line by eye and measure its rise over run.
box: The derivative at a point || $\displaystyle f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$, if the limit exists. ¶ Same thing, other form: $\displaystyle f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$. ¶ $f'(a)$ is the slope of the tangent line at $(a,f(a))$, and the instantaneous rate of change of $f$ at $a$. ¶ Tangent line: $y=f(a)+f'(a)(x-a)$.
id: pf-def
ph: Why it's a limit of secant slopes
prf: The secant through $(a,f(a))$ and $(a+h,f(a+h))$ has slope $\frac{f(a+h)-f(a)}{(a+h)-a}=\frac{f(a+h)-f(a)}{h}$. || Rise over run between the two points.
prf: As $h\to0$ the second point slides toward the first, and the secant lines close in on the tangent line. Their slopes close in on its slope. || That is how the tangent line at a point is defined: the limit of secant lines.
prf: Putting $x=a+h$ turns $h\to0$ into $x\to a$ and $h$ into $x-a$, which gives the second form. || The same limit with a different name for the input.
prf: At $h=0$ the quotient is $\frac00$, so the derivative is always found by the $\frac00$ tools of Unit 1, or by the rules in this unit. || [[Algebra for $\frac00$|1:1b:pf-alg]]
exam: AP loves to disguise a derivative: $\lim_{h\to0}\frac{\sqrt{9+h}-3}{h}$ is $f'(9)$ for $f(x)=\sqrt x$. Spot $f$ and $a$, then use a rule: $\frac{1}{2\sqrt9}=\frac16$.
box: The derivative as a function || $\displaystyle f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$ gives the slope at every $x$ at once. ¶ Notation: $f'(x)$, $\frac{dy}{dx}$, $\frac{d}{dx}f(x)$, $y'$. The value at a point: $f'(3)$ or $\left.\frac{dy}{dx}\right|_{x=3}$. ¶ Units: (units of $f$) per (unit of $x$).
id: pf-func
prf: Doing the limit with a letter $x$ instead of a number $a$ gives a formula that works for every point at once. || The same limit, with $x$ held fixed while $h\to0$.
prf: $\frac{dy}{dx}$ comes from $\frac{\Delta y}{\Delta x}$, the secant slope. The $d$'s say the changes have been shrunk by the limit. || Leibniz's notation keeps track of where the derivative comes from.
prf: A rate of change is output change over input change, so its units are output units over input units. || Feet per second, dollars per item.
box: Estimating a derivative from data || From a table: $\displaystyle f'(a)\approx\frac{f(b)-f(c)}{b-c}$ with $c<a<b$ the nearest data points on either side. ¶ From a graph: the slope of the tangent line you draw by eye. ¶ A calculator's numerical derivative uses $\frac{f(a+h)-f(a-h)}{2h}$ with a tiny $h$.
id: pf-est
prf: For a small run, a secant slope is close to the tangent slope. || [[The derivative at a point|2:2a:pf-def]]
prf: A secant that straddles $a$ tilts too steep on one side and too shallow on the other, and those errors partly cancel. So it is usually a better estimate than a one-sided secant. || For $x^2$ at $x=1$ with $h=0.1$: one-sided $\frac{1.21-1}{0.1}=2.1$; straddling $\frac{1.21-0.81}{0.2}=2$, exact.
exam: On a free-response table question, show the difference quotient with numbers, like $\frac{f(5)-f(2)}{5-2}$, and give units.
ex: A derivative from the definition || Use the definition to find $f'(x)$ for $f(x)=x^2-3x$.
plan: Build the difference quotient, expand, cancel the $h$, then let $h\to0$.
st: $f(x+h)=(x+h)^2-3(x+h)=x^2+2xh+h^2-3x-3h$. || Replace every $x$ with $x+h$. || Algebra
st: $f(x+h)-f(x)=2xh+h^2-3h$. || The $x^2$ and $-3x$ cancel. || Algebra
st: $\frac{f(x+h)-f(x)}{h}=2x+h-3$ for $h\ne0$. || Every term has a factor $h$. || [[Algebra for $\frac00$|1:1b:pf-alg]]
st: $f'(x)=\lim_{h\to0}(2x+h-3)=2x-3$. || Let $h\to0$. || [[The derivative as a function|2:2a:pf-func]]
chk: The power rule in Topic 3 gives $2x-3$ directly. ✓ At $x=1.5$ the slope is $0$: that's the bottom of the parabola.
ex: Estimate from a table || A tank's water volume $V(t)$, in gallons, is measured at $t=0,2,5,9$ minutes: $V=120,\,135,\,141,\,150$. Estimate $V'(3.5)$, with units, and say what it means.
plan: $3.5$ is between the data points $t=2$ and $t=5$. Use the secant slope between them.
st: $V'(3.5)\approx\frac{V(5)-V(2)}{5-2}=\frac{141-135}{3}=2$. || The nearest points on either side of $3.5$. || [[Estimating from data|2:2a:pf-est]]
st: Units: gallons per minute. || Volume units over time units. || [[Units of a derivative|2:2a:pf-func]]
st: At $t=3.5$ minutes, the volume is increasing at about $2$ gallons per minute. || A derivative is a rate of change. || [[The derivative at a point|2:2a:pf-def]]
chk: The rate is positive, and $V$ does rise from $135$ to $141$ over that interval. ✓
ap: "$V'(3.5)\approx\frac{V(5)-V(2)}{5-2}=\frac{141-135}{3}=2$ gallons per minute."
ex: A derivative in disguise || Find $\displaystyle\lim_{h\to0}\frac{(2+h)^3-8}{h}$ without expanding.
plan: It has the shape $\frac{f(a+h)-f(a)}{h}$. Spot $f$ and $a$, then use a derivative rule.
st: $8=2^3$, so this is $\frac{f(2+h)-f(2)}{h}$ with $f(x)=x^3$. || Match each part to the definition. || [[The derivative at a point|2:2a:pf-def]]
st: The limit is $f'(2)$. || That's what the definition says. || [[The derivative at a point|2:2a:pf-def]]
st: $f'(x)=3x^2$, so $f'(2)=12$. || Power rule. || [[Power rule|2:der-0]]
chk: Expanding: $(2+h)^3-8=12h+6h^2+h^3$, so the quotient is $12+6h+h^2\to12$. ✓
ex: A definition with a fraction || Use the definition to find $f'(x)$ for $f(x)=\frac{1}{x+2}$.
plan: Build the difference quotient. The top is a difference of two fractions, so combine them over one denominator. Then a factor $h$ cancels and you can let $h\to0$.
st: $f(x+h)-f(x)=\frac{1}{x+h+2}-\frac{1}{x+2}$. || Replace every $x$ with $x+h$ in the first fraction. || [[The derivative as a function|2:2a:pf-func]]
st: $=\frac{(x+2)-(x+h+2)}{(x+h+2)(x+2)}=\frac{-h}{(x+h+2)(x+2)}$. || A common denominator turns two fractions into one, and the top simplifies to $-h$. That $h$ is what will cancel the $h$ underneath. || Algebra
st: $\frac{f(x+h)-f(x)}{h}=\frac{-1}{(x+h+2)(x+2)}$ for $h\ne0$. || Dividing by $h$ cancels the $h$ on top. Now plugging in $h=0$ no longer gives $\frac00$. || [[Algebra for $\frac00$|1:1b:pf-alg]]
st: $f'(x)=\lim_{h\to0}\frac{-1}{(x+h+2)(x+2)}=-\frac{1}{(x+2)^2}$. || Let $h\to0$. || [[The derivative as a function|2:2a:pf-func]]
chk: The quotient rule in Topic 5 gives $\frac{0\cdot(x+2)-1\cdot1}{(x+2)^2}=-\frac{1}{(x+2)^2}$. ✓ The slope is negative everywhere, and $\frac1{x+2}$ is falling on each side of its asymptote at $x=-2$. ✓
ex: Average rate versus a derivative estimate || The temperature of a cup of coffee, $T(t)$ in °F, is measured at $t=0,3,7,12$ minutes: $T=180,\,164,\,150,\,141$. Find the average rate of change of $T$ over $[0,12]$, then estimate $T'(5)$. Give units and say what each number means.
plan: The two questions sound alike but ask for different things. The average rate uses the endpoints of the whole interval. The estimate of $T'(5)$ uses the nearest data points on either side of $t=5$.
st: Average rate $=\frac{T(12)-T(0)}{12-0}=\frac{141-180}{12}=-3.25$ °F per minute. || An average rate over $[a,b]$ is the secant slope between the two ends. || [[The derivative at a point|2:2a:pf-def]]
st: Over the first $12$ minutes, the coffee cooled by $3.25$ °F per minute on average. || The sign is negative because the temperature fell. || Units
st: $T'(5)\approx\frac{T(7)-T(3)}{7-3}=\frac{150-164}{4}=-3.5$ °F per minute. || $5$ sits between the data points $t=3$ and $t=7$. A secant that straddles $5$ is the best estimate the table allows. || [[Estimating from data|2:2a:pf-est]]
st: At $t=5$ minutes, the coffee is cooling at about $3.5$ °F per minute. || A derivative is a rate at one instant. || [[Units of a derivative|2:2a:pf-func]]
chk: Hot coffee cools fastest early on, so the rate near $t=5$ should be a bit steeper than the $12$-minute average. $-3.5$ is steeper than $-3.25$. ✓
ap: "$T'(5)\approx\frac{T(7)-T(3)}{7-3}=\frac{150-164}{4}=-3.5$ °F per minute." Don't use $\frac{T(12)-T(0)}{12}$ for $T'(5)$: it isn't the nearest pair around $5$.
ex: A derivative in disguise, second form || Find $\displaystyle\lim_{x\to\frac\pi6}\frac{\sin x-\frac12}{x-\frac\pi6}$.
plan: Plugging in gives $\frac00$. The shape $\frac{f(x)-f(a)}{x-a}$ is the second form of the definition. Spot $f$ and $a$, then use a derivative rule.
st: $\sin\frac\pi6=\frac12$, so the limit is $\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$ with $f(x)=\sin x$ and $a=\frac\pi6$. || The number being subtracted on top is $f(a)$, and the bottom is $x-a$. || [[The derivative at a point|2:2a:pf-def]]
st: So the limit is $f'\left(\frac\pi6\right)$. || That is what the second form of the definition says. || [[The derivative at a point|2:2a:pf-def]]
st: $f'(x)=\cos x$, so $f'\left(\frac\pi6\right)=\cos\frac\pi6=\frac{\sqrt3}{2}$. || The sine rule from Topic 4. || [[Sine derivative|2:der-3]]
chk: Numerically, at $x=\frac\pi6+0.001$ the quotient is about $0.8658$, and $\frac{\sqrt3}2\approx0.8660$. ✓
link: Back to Unit 1: the derivative is a limit, and it always starts as $\frac00$.
link: Ahead to Unit 4: derivatives in context, with units, and the tangent line as an approximation.
link: Ahead to Unit 5: the Mean Value Theorem says some tangent slope equals the average slope.
quiz: $f(x)=\sqrt x$. Which limit equals $f'(4)$? || $\lim_{h\to0}\frac{\sqrt{h}-2}{h}$ || *$\lim_{x\to4}\frac{\sqrt x-2}{x-4}$ || $\lim_{h\to0}\frac{\sqrt{4+h}-\sqrt4}{4}$ || $\lim_{x\to4}\frac{\sqrt x-\sqrt4}{x}$ || The second form of the definition is $\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$. With $a=4$ and $f(4)=2$, that's the second choice. The others divide by the wrong thing or plug in the wrong point.
myth: "A tangent line touches the curve at only one point." || That's true for circles, where the idea first comes from. || A tangent line matches the curve's slope at one point. It can cross the curve elsewhere: the tangent to $y=x^3$ at $x=1$ meets the curve again at $x=-2$.
myth: "The average rate of change over $[a,b]$ is the average of $f'(a)$ and $f'(b)$." || Averaging the two end slopes sounds reasonable. || The average rate is $\frac{f(b)-f(a)}{b-a}$, a secant slope. For $x^3$ on $[0,2]$ it's $4$, while the average of the end slopes $0$ and $12$ is $6$.
sum: Average rate of change: $\frac{f(b)-f(a)}{b-a}$, a secant slope. ¶ $f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$: the tangent slope. ¶ Tangent line: $y=f(a)+f'(a)(x-a)$. ¶ From a table, use the secant between the nearest points on either side. Give units.
check: The secant slope of some $f$ between $x=1$ and $x=1.001$ is $4.003$. What is $f'(1)$ probably close to, and why isn't the secant slope exactly the derivative? || About $4$. The secant still uses a tiny but nonzero run, so it's an average over $[1,1.001]$. The derivative is the limit as that run shrinks to $0$.
check: What does $\lim_{h\to0}\frac{(2+h)^3-8}{h}$ represent? Answer without expanding. || The derivative of $x^3$ at $x=2$, which is $3(2)^2=12$.

### 2b
book: 3.2 Working with Derivatives
line: When a derivative exists, and why differentiable implies continuous.
goal: Sketch $f'$ from the graph of $f$ ¶ Find where a function is not differentiable: corners, cusps, vertical tangents, breaks ¶ Prove that differentiable implies continuous ¶ Check differentiability of a piecewise function
words: differentiable at $a$ || $f'(a)$ exists: the limit of the difference quotient is a finite number
words: corner || a point where the slopes from the left and right are different finite numbers
words: cusp || a point where the slopes from the two sides go to $\infty$ and $-\infty$
words: vertical tangent || a point where the tangent line is vertical, so its slope is infinite
ih: Reading $f'$ off a graph
ip: The derivative is a new function, and you can sketch it from the graph of $f$. Where $f$ climbs, $f'$ is positive; where it falls, $f'$ is negative; at a smooth peak or valley, $f'=0$. Steep climbs give large values of $f'$. ¶ Sweep a ruler along the curve as a tangent line and watch its slope: that slope, plotted above each $x$, is the graph of $f'$.
ih: Where the slope breaks down
ip: Zoom in on a smooth curve and it straightens into a line. Zoom in on $|x|$ at $0$ and it stays a sharp V, no matter how close you look. There is no single tangent line, so there is no derivative. ¶ The same thing happens at a cusp like $x^{2/3}$, at a vertical tangent like $\sqrt[3]x$, and of course at any hole or jump.
box: Differentiable implies continuous || If $f$ is differentiable at $a$, then $f$ is continuous at $a$. ¶ The reverse is false: continuous does not imply differentiable.
id: thm-0
ph: Why it's true
prf: For $h\ne0$, $f(a+h)-f(a)=\frac{f(a+h)-f(a)}{h}\cdot h$. || Multiply and divide by $h$.
prf: As $h\to0$, the fraction goes to $f'(a)$, a finite number, and $h$ goes to $0$. || $f$ is differentiable at $a$.
prf: So $f(a+h)-f(a)\to f'(a)\cdot0=0$, which means $\lim_{h\to0}f(a+h)=f(a)$. That is continuity at $a$. || [[Product law|1:1b:pf-laws]], then [[continuity|1:1c:pf-cont]] with $x=a+h$.
break: The reverse fails: $|x|$ is continuous at $0$, but its slopes are $-1$ from the left and $1$ from the right, so it has no derivative there.
exam: To show $f$ is not differentiable at $a$, it is enough to show it is not continuous there. On the IVT, EVT and MVT, "$f$ is differentiable" is a valid reason for "$f$ is continuous."
box: Where a derivative fails to exist || $f'(a)$ fails to exist at: ¶ a discontinuity (hole, jump, asymptote); ¶ a corner, where the one-sided slopes differ: $|x|$ at $0$; ¶ a cusp, where the slopes go to $\pm\infty$ with opposite signs: $x^{2/3}$ at $0$; ¶ a vertical tangent, where the slope goes to $\infty$ or $-\infty$: $\sqrt[3]x$ at $0$.
id: pf-fail
prf: The derivative is a two-sided limit, so it exists only when the limits of the difference quotient from the left and right are equal and finite. || [[One-sided limits|1:1a:pf-onesided]]
prf: $|x|$ at $0$: $\frac{|h|}{h}$ is $-1$ for $h<0$ and $1$ for $h>0$. The sides differ. || A corner.
prf: $\sqrt[3]x$ at $0$: $\frac{\sqrt[3]h}{h}=h^{-2/3}\to\infty$ from both sides. An infinite slope is not a derivative. || A vertical tangent.
prf: $x^{2/3}$ at $0$: $\frac{h^{2/3}}{h}=h^{-1/3}$, which goes to $-\infty$ from the left and $\infty$ from the right. || A cusp.
box: Differentiability of a piecewise function || A function made of differentiable pieces that switches at $x=c$ is differentiable at $c$ exactly when: ¶ 1. it is continuous at $c$ (the pieces meet), and ¶ 2. the slopes match: $\displaystyle\lim_{x\to c^-}f'(x)=\lim_{x\to c^+}f'(x)$. ¶ Check continuity first.
id: pf-piece
prf: Differentiable needs continuous, so the pieces must meet. || [[Differentiable implies continuous|2:thm-0]]
prf: Once the pieces meet, the left-hand difference quotient at $c$ is the slope of the left piece at $c$, and the right-hand one is the slope of the right piece. || Near $c$ on each side, $f$ is that piece, and the piece is differentiable.
prf: The derivative exists exactly when those one-sided slopes are equal. || [[Where a derivative fails|2:2b:pf-fail]]
break: Skipping step 1 gives wrong answers. $f(x)=x^2$ for $x<1$ and $f(x)=2x+5$ for $x\ge1$ has matching slopes ($2$ and $2$), but the pieces don't meet ($1$ and $7$), so $f$ is not differentiable at $1$.
ex: Sketch $f'$ from $f$ || $f(x)=x^3-3x$. Describe the graph of $f'$ from the graph of $f$ alone, then check with a formula.
plan: Find where $f$ has peaks and valleys (there $f'=0$), and where it rises or falls (there $f'$ is positive or negative).
st: $f$ has a peak at $x=-1$ (height $2$) and a valley at $x=1$ (height $-2$), so $f'(-1)=f'(1)=0$. || A smooth peak or valley has a horizontal tangent. || [[Derivative as a function|2:2a:pf-func]]
st: $f$ rises for $x<-1$, falls for $-1<x<1$, rises for $x>1$. So $f'$ is positive, then negative, then positive. || Rising means positive slope. || [[Derivative as a function|2:2a:pf-func]]
st: $f$ is steepest going down at $x=0$, so $f'$ is lowest there. $f'$ looks like an upward parabola with zeros at $\pm1$. || The fastest fall is the most negative slope. || Reading slopes
chk: The power rule gives $f'(x)=3x^2-3$: zeros at $\pm1$, lowest value $-3$ at $x=0$. ✓
ex: Make a piecewise function differentiable || $f(x)=ax^2+1$ for $x<2$, and $f(x)=bx-3$ for $x\ge2$. Find $a$ and $b$ so that $f$ is differentiable at $x=2$.
plan: Two conditions, two unknowns: the pieces meet at $x=2$, and their slopes match there.
st: Continuity: $4a+1=2b-3$. || Plug $2$ into each piece and set them equal. || [[Piecewise differentiability|2:2b:pf-piece]]
st: Slopes: the left piece has slope $2ax$, which is $4a$ at $2$; the right piece has slope $b$. So $4a=b$. || Differentiate each piece and match them at $x=2$. || [[Piecewise differentiability|2:2b:pf-piece]]
st: Substitute: $4a+1=8a-3$, so $a=1$ and $b=4$. || Solve the two equations together. || Algebra
chk: Left piece $x^2+1$: value $5$, slope $4$ at $x=2$. Right piece $4x-3$: value $5$, slope $4$. ✓
ex: Not differentiable || Is $f(x)=|x^2-4|$ differentiable at $x=2$?
plan: Near $x=2$ the absolute value switches formulas. Find the slope on each side.
st: For $x$ a little above $2$, $x^2-4>0$, so $f(x)=x^2-4$, with slope $2x\to4$. || Inside is positive, so the absolute value does nothing. || [[Piecewise differentiability|2:2b:pf-piece]]
st: For $x$ a little below $2$, $x^2-4<0$, so $f(x)=4-x^2$, with slope $-2x\to-4$. || Inside is negative, so the absolute value flips the sign. || [[Piecewise differentiability|2:2b:pf-piece]]
st: The slopes $4$ and $-4$ differ: a corner. $f$ is not differentiable at $2$, though it is continuous there. || Different one-sided slopes make a corner. || [[Where a derivative fails|2:2b:pf-fail]]
chk: $|x^2-4|$ folds the part of the parabola below the axis upward, which makes a V-shaped corner at each zero, $x=\pm2$. ✓
ex: Match a root to a parabola || $f(x)=a\sqrt x$ for $0<x<4$, and $f(x)=x^2+bx$ for $x\ge4$. Find $a$ and $b$ so that $f$ is differentiable at $x=4$.
plan: Differentiable at the switch point needs two things: the pieces meet (continuity) and their slopes match. That gives two equations for the two unknowns.
st: Continuity at $4$: $a\sqrt4=16+4b$, so $2a=16+4b$. || Plug $x=4$ into each piece and set them equal. || [[Piecewise differentiability|2:2b:pf-piece]]
st: Slopes: the left piece has slope $\frac{a}{2\sqrt x}$, which is $\frac a4$ at $x=4$. The right piece has slope $2x+b$, which is $8+b$. So $\frac a4=8+b$, or $a=32+4b$. || Differentiate each piece with the power rule ($\sqrt x=x^{1/2}$) and evaluate at the switch point. || [[Power rule|2:der-0]], [[piecewise differentiability|2:2b:pf-piece]]
st: Substitute: $2(32+4b)=16+4b$, so $64+8b=16+4b$, $b=-12$, and $a=32-48=-16$. || Solve the two equations together. || Algebra
chk: Left piece $-16\sqrt x$ at $4$: value $-32$, slope $\frac{-16}{4}=-4$. Right piece $x^2-12x$ at $4$: value $16-48=-32$, slope $8-12=-4$. ✓
ex: A product with $|x|$ that is smooth || Is $g(x)=x|x|$ differentiable at $x=0$? If so, find $g'(0)$.
plan: $|x|$ has a corner at $0$, but multiplying by $x$ might flatten it. The rules don't apply to $|x|$ at $0$, so go back to the definition and check both sides.
st: $\frac{g(0+h)-g(0)}{h}=\frac{h|h|-0}{h}=|h|$ for $h\ne0$. || The difference quotient at $a=0$. The $h$ cancels, leaving $|h|$. || [[The derivative at a point|2:2a:pf-def]]
st: As $h\to0^+$, $|h|\to0$. As $h\to0^-$, $|h|\to0$. || A derivative is a two-sided limit, so check both sides. || [[One-sided limits|1:1a:pf-onesided]]
st: Both sides agree, so $g$ is differentiable at $0$ and $g'(0)=0$. || Equal, finite one-sided limits mean the derivative exists. || [[Where a derivative fails|2:2b:pf-fail]]
chk: $g(x)=x^2$ for $x\ge0$ and $-x^2$ for $x<0$. The slopes $2x$ and $-2x$ both go to $0$ at $x=0$, and the pieces meet at $0$. ✓ A corner in one factor doesn't always make a corner in the product.
ex: Find every bad point || Where is $f(x)=\sqrt[3]{x-1}+|x+2|$ not differentiable? Name the kind of failure at each point.
plan: Each piece is differentiable except at one spot: $\sqrt[3]{x-1}$ at $x=1$ and $|x+2|$ at $x=-2$. Check what happens to $f$ at each of those points.
st: At $x=-2$: $\sqrt[3]{x-1}$ is smooth there, with slope $\frac{1}{3\sqrt[3]{9}}\approx0.16$. $|x+2|$ has slope $-1$ on the left and $1$ on the right. || Away from $x=1$ the cube root has an ordinary slope, $\frac13(x-1)^{-2/3}$. The absolute value switches formula where its inside is $0$. || [[Power rule|2:der-0]]
st: So the slopes of $f$ are about $-0.84$ from the left and $1.16$ from the right. They differ: a corner. || Add the slopes of the two pieces on each side. Different finite one-sided slopes make a corner. || [[Where a derivative fails|2:2b:pf-fail]]
st: At $x=1$: $|x+2|$ is smooth there (slope $1$), but the slope of $\sqrt[3]{x-1}$ is $\frac{1}{3(x-1)^{2/3}}\to\infty$ from both sides. So $f$ has a vertical tangent. || Adding a finite slope to an infinite one still gives an infinite slope. || [[Where a derivative fails|2:2b:pf-fail]]
st: $f$ is not differentiable at $x=-2$ (corner) or $x=1$ (vertical tangent). It is continuous everywhere. || Neither failure is a break in the graph. || [[Differentiable implies continuous|2:thm-0]]
chk: The cube root graph stands straight up as it passes through its center, which here is $x=1$. The V of $|x+2|$ has its point at $x=-2$. ✓
link: Back to Unit 1: continuity is necessary for differentiability, never sufficient.
link: Ahead to Unit 5: the Mean Value Theorem needs differentiable inside the interval, and corners are where it can fail.
quiz: Which function is continuous at $x=0$ but not differentiable there? || $x^2$ || *$\sqrt[3]{x}$ || $\frac1x$ || $\sin x$ || $\sqrt[3]x$ is continuous everywhere, but at $0$ its tangent line is vertical: the difference quotient $h^{-2/3}$ goes to $\infty$. $x^2$ and $\sin x$ are differentiable at $0$, and $\frac1x$ isn't even continuous there.
myth: "If a function is continuous, it's differentiable." || Most functions you graph are both. || Corners, cusps and vertical tangents are continuous but have no single slope. $|x|$ at $0$ is the classic example.
myth: "For a piecewise function, matching slopes is enough." || Differentiability is about slopes. || The pieces have to meet first. Two pieces with the same slope but a gap between them form a jump, and a jump is never differentiable.
sum: Sketch $f'$ by tracking the tangent slope of $f$: positive where $f$ rises, zero at smooth peaks and valleys. ¶ Differentiable implies continuous, not the other way around. ¶ No derivative at discontinuities, corners, cusps and vertical tangents. ¶ Piecewise: check that the pieces meet, then that the slopes match.
check: A function has a sharp corner at $x=1$. Can it be continuous there? Differentiable? || Continuous, yes (like $|x-1|$). Differentiable, no: the slopes from the left and right disagree.
check: If $f$ is not continuous at $a$, what do you know about $f'(a)$? || It does not exist. If it did, $f$ would be continuous at $a$.

### 2c
book: 3.3 Rules of Differentiation
line: Derivatives of constants, powers, constant multiples, sums and differences.
goal: Use the power rule for any real exponent ¶ Use the constant, constant-multiple, sum and difference rules ¶ Rewrite roots and fractions as powers before differentiating ¶ Find tangent lines and horizontal tangents
words: power rule || $\frac{d}{dx}x^n=nx^{n-1}$
words: constant multiple rule || $\frac{d}{dx}[c\,f(x)]=c\,f'(x)$
words: sum rule || the derivative of a sum is the sum of the derivatives
words: horizontal tangent || a point where $f'(x)=0$
ih: Shortcuts, built once
ip: Every derivative could be done from the limit definition, but that is slow. Instead, you derive a rule once, for a whole family of functions, and then use it forever. ¶ This topic gives the rules for the simplest building blocks: constants, powers and their sums. With those, any polynomial takes seconds.
box: Constant, multiple, sum and difference rules || $\frac{d}{dx}c=0$ ¶ $\frac{d}{dx}[c\,f(x)]=c\,f'(x)$ ¶ $\frac{d}{dx}[f(x)\pm g(x)]=f'(x)\pm g'(x)$
id: pf-lin
prf: A constant: $\frac{c-c}{h}=0$ for every $h\ne0$, so the limit is $0$. || Its graph is a horizontal line, with slope $0$.
prf: Constant multiple: $\frac{cf(x+h)-cf(x)}{h}=c\cdot\frac{f(x+h)-f(x)}{h}\to c\,f'(x)$. || Factor out $c$, then use the [[limit laws|1:1b:pf-laws]].
prf: Sum: $\frac{[f+g](x+h)-[f+g](x)}{h}=\frac{f(x+h)-f(x)}{h}+\frac{g(x+h)-g(x)}{h}\to f'+g'$. || Regroup, then the sum law for limits.
box: The power rule || $\frac{d}{dx}x^n=nx^{n-1}$ for every real number $n$. ¶ Examples: $\frac{d}{dx}x^5=5x^4$, $\;\frac{d}{dx}\sqrt x=\frac{1}{2\sqrt x}$, $\;\frac{d}{dx}\frac{1}{x^2}=-\frac{2}{x^3}$.
id: der-0
ph: Why it works (whole-number $n$)
prf: Expand: $(x+h)^n=x^n+nx^{n-1}h+(\text{terms with }h^2\text{ or higher})$. || The binomial expansion: the second term picks $h$ from one of the $n$ factors.
prf: So $\frac{(x+h)^n-x^n}{h}=nx^{n-1}+(\text{terms that still contain }h)$. || Subtract $x^n$, divide by $h$.
prf: Let $h\to0$: only $nx^{n-1}$ survives. || Every other term has a factor of $h$.
prf: Picture for $x^2$: a square of side $x$ grows by two thin strips of area $xh$ plus a tiny corner $h^2$. So its area grows at rate $2x$. || The corner shrinks faster than $h$, so it drops out.
prf: Negative and fractional exponents follow from the quotient rule (Topic 5) and from implicit differentiation (Unit 3). || [[Quotient rule|2:der-2]]
break: The rule needs a variable base and a constant exponent. $\frac{d}{dx}2^x$ is not $x\cdot2^{x-1}$; exponentials have their own rule (Topic 6).
exam: Rewrite first: $\frac{3}{x^4}=3x^{-4}$, $\sqrt[3]{x^2}=x^{2/3}$. Then differentiate term by term.
box: Tangent lines and horizontal tangents || The tangent line at $x=a$: $y=f(a)+f'(a)(x-a)$. ¶ The normal line (perpendicular to the tangent) has slope $-\frac{1}{f'(a)}$. ¶ Horizontal tangents are where $f'(x)=0$.
id: pf-tan
prf: The tangent line passes through $(a,f(a))$ with slope $f'(a)$. || [[The derivative at a point|2:2a:pf-def]]
prf: Point-slope form of a line through $(x_1,y_1)$ with slope $m$ is $y-y_1=m(x-x_1)$. || Then add $f(a)$ to both sides.
prf: Perpendicular lines have slopes whose product is $-1$. || So the normal slope is $-\frac{1}{f'(a)}$ when $f'(a)\ne0$.
ex: Rewrite, then differentiate || Find $\frac{dy}{dx}$ for $y=4x^3-\frac{6}{x^2}+5\sqrt x-7$.
plan: Rewrite every term as a constant times a power of $x$, then use the power rule term by term.
st: $y=4x^3-6x^{-2}+5x^{1/2}-7$. || $\frac1{x^2}=x^{-2}$ and $\sqrt x=x^{1/2}$. || Exponent rules
st: $\frac{dy}{dx}=12x^2+12x^{-3}+\frac52x^{-1/2}$. || Power rule on each term; the constant $-7$ gives $0$. || [[Power rule|2:der-0]], [[sum rule|2:2c:pf-lin]]
st: $\frac{dy}{dx}=12x^2+\frac{12}{x^3}+\frac{5}{2\sqrt x}$. || Back to roots and fractions. || Exponent rules
chk: $-6\cdot(-2)=12$, and $5\cdot\frac12=\frac52$. Signs and coefficients check. ✓
ex: A tangent line || Find the tangent line to $f(x)=x^3-2x$ at $x=2$.
plan: You need a point and a slope. The point is $(2,f(2))$; the slope is $f'(2)$.
st: $f(2)=8-4=4$. The point is $(2,4)$. || Plug in. || Evaluate
st: $f'(x)=3x^2-2$, so $f'(2)=10$. || Power rule. || [[Power rule|2:der-0]]
st: $y=4+10(x-2)$, or $y=10x-16$. || Point-slope form. || [[Tangent lines|2:2c:pf-tan]]
chk: At $x=2$ the line gives $20-16=4=f(2)$. ✓
ap: "$y=4+10(x-2)$" is fully simplified enough for AP credit.
ex: Horizontal tangents || Where does $y=x^3-6x^2+9x$ have horizontal tangents?
plan: Horizontal means slope $0$. Set $y'=0$ and solve.
st: $y'=3x^2-12x+9=3(x^2-4x+3)=3(x-1)(x-3)$. || Power rule, then factor. || [[Power rule|2:der-0]]
st: $y'=0$ at $x=1$ and $x=3$. || A product is $0$ when a factor is. || [[Horizontal tangents|2:2c:pf-tan]]
st: The points are $(1,4)$ and $(3,0)$. || Plug back into $y$. || Evaluate
chk: $y=x(x-3)^2$, which touches the axis at $x=3$. A graph that touches and turns back has a horizontal tangent there. ✓
ex: Split a fraction first || Find $\frac{dy}{dx}$ for $y=\dfrac{x^3-4\sqrt x+2}{x}$.
plan: The bottom is a single term, so divide each term on top by $x$. Then every term is a power of $x$, and no quotient rule is needed.
st: $y=x^2-4x^{-1/2}+2x^{-1}$. || $\frac{x^3}{x}=x^2$, $\frac{\sqrt x}{x}=x^{1/2-1}=x^{-1/2}$, $\frac{2}{x}=2x^{-1}$. || Exponent rules
st: $\frac{dy}{dx}=2x+2x^{-3/2}-2x^{-2}$. || Power rule on each term: $-4\cdot\left(-\frac12\right)=2$ and $2\cdot(-1)=-2$. || [[Power rule|2:der-0]], [[sum rule|2:2c:pf-lin]]
st: $\frac{dy}{dx}=2x+\frac{2}{x^{3/2}}-\frac{2}{x^2}$. || Back to fractions. || Exponent rules
chk: At $x=1$: $2+2-2=2$. The quotient rule on the original also gives $\frac{(3-2+0)\cdot1-(1-4+2)\cdot1}{1}=1+1=2$ at $x=1$. ✓
ex: Tangent and normal lines || For $f(x)=\dfrac{8}{\sqrt x}$, find the tangent line and the normal line at $x=4$.
plan: Both lines go through the same point $(4,f(4))$. The tangent has slope $f'(4)$. The normal is perpendicular, so its slope is $-\frac{1}{f'(4)}$.
st: $f(4)=\frac{8}{2}=4$. The point is $(4,4)$. || Plug in. || Evaluate
st: $f(x)=8x^{-1/2}$, so $f'(x)=-4x^{-3/2}$ and $f'(4)=-\frac{4}{8}=-\frac12$. || Rewrite as a power, then the power rule. $4^{3/2}=8$. || [[Power rule|2:der-0]]
st: Tangent: $y=4-\frac12(x-4)$. || Point-slope form with slope $f'(4)$. || [[Tangent lines|2:2c:pf-tan]]
st: Normal: slope $-\frac{1}{-1/2}=2$, so $y=4+2(x-4)$. || Perpendicular slopes multiply to $-1$. || [[Normal lines|2:2c:pf-tan]]
chk: $\left(-\frac12\right)(2)=-1$, so the lines are perpendicular. ✓ $f$ is falling, so a negative tangent slope makes sense. ✓
ex: A tangent parallel to a line || At which points is the tangent to $y=x^3-3x^2+1$ parallel to the line $y=9x+2$?
plan: Parallel lines have the same slope. The line has slope $9$, so set $y'=9$ and solve.
st: $y'=3x^2-6x$. || Power rule. || [[Power rule|2:der-0]]
st: $3x^2-6x=9$, so $x^2-2x-3=0$, $(x-3)(x+1)=0$, and $x=3$ or $x=-1$. || Set the slope equal to $9$, divide by $3$, and factor. || [[Tangent lines|2:2c:pf-tan]]
st: The points are $(3,1)$ and $(-1,-3)$. || Plug each $x$ back into $y$, not into $y'$: you want points on the curve. || Evaluate
chk: $y'(3)=27-18=9$ and $y'(-1)=3+6=9$. ✓
link: Back to Topic 1: each rule is the limit definition, done once for a whole family.
link: Ahead to Unit 6: running the power rule backward gives $\int x^n\,dx=\frac{x^{n+1}}{n+1}+C$.
quiz: What is $\frac{d}{dx}\left(\frac{2}{\sqrt x}\right)$? || $\frac{1}{\sqrt x}$ || *$-\frac{1}{x^{3/2}}$ || $-\frac{2}{x^{3/2}}$ || $\frac{4}{\sqrt x}$ || $\frac{2}{\sqrt x}=2x^{-1/2}$, so the derivative is $2\cdot\left(-\frac12\right)x^{-3/2}=-x^{-3/2}$. Rewriting as a power first avoids the common sign slips.
myth: "The derivative of $\frac{1}{x^3}$ is $\frac{1}{3x^2}$." || It looks like you can differentiate the bottom. || Rewrite: $x^{-3}$ gives $-3x^{-4}=-\frac{3}{x^4}$. The power rule only works on $x^n$, so move $x$ out of the denominator first.
myth: "The derivative of $\pi^2$ is $2\pi$." || It looks like a square. || $\pi^2\approx9.87$ is a constant, so its derivative is $0$. The power rule is for a variable raised to a constant.
sum: Constants give $0$; constant multiples and sums pass straight through. ¶ $\frac{d}{dx}x^n=nx^{n-1}$ for any real $n$. Rewrite roots and fractions as powers first. ¶ Tangent line: $y=f(a)+f'(a)(x-a)$. Horizontal tangents: $f'(x)=0$.
check: In words, why is the derivative of a constant $0$? || A constant never changes, so its rate of change is $0$. Its graph is a horizontal line, with slope $0$.
check: Why can't you use the power rule on $2^x$? || The power rule is for a variable base and a constant exponent. In $2^x$ the exponent is the variable, which is an exponential function with its own rule.

### 2d
book: 3.3 Rules of Differentiation · 3.5 Derivatives of Trigonometric Functions · 3.9 Derivatives of Logarithmic and Exponential Functions
line: $\frac{d}{dx}\sin x=\cos x$, $\frac{d}{dx}\cos x=-\sin x$, $\frac{d}{dx}e^x=e^x$, $\frac{d}{dx}\ln x=\frac1x$.
goal: Know the four derivatives and where each comes from ¶ Combine them with the rules from Topic 3 ¶ Find tangent lines to trig, exponential and log graphs
words: $e$ || the number $\approx2.71828$ whose exponential $e^x$ has slope $1$ at $x=0$
words: natural log || $\ln x$, the inverse of $e^x$: $\ln x=y$ means $e^y=x$
words: radian || the angle unit for which the trig derivatives come out with no extra constant
ih: Four functions to know by heart
ip: Sine, cosine, $e^x$ and $\ln x$ appear everywhere, so their derivatives are worth knowing cold. Each one comes straight from the definition, using a fact you already have: the two trig limits from Unit 1, the definition of $e$, and the fact that $\ln$ is the inverse of $e^x$. ¶ Their pattern is easy to picture. The slope of the sine wave is high where sine crosses $0$ going up, zero at its peaks, and lowest where it crosses going down. That is exactly the cosine wave.
box: The sine and cosine derivatives || $\frac{d}{dx}\sin x=\cos x\qquad\frac{d}{dx}\cos x=-\sin x$ ¶ ($x$ in radians.)
id: der-3
ph: Why they're true
prf: $\frac{\sin(x+h)-\sin x}{h}=\frac{\sin x\cos h+\cos x\sin h-\sin x}{h}$. || The angle-sum identity $\sin(A+B)=\sin A\cos B+\cos A\sin B$.
prf: $=\cos x\cdot\frac{\sin h}{h}-\sin x\cdot\frac{1-\cos h}{h}$. || Group the terms with $\sin x$ and the terms with $\cos x$.
prf: As $h\to0$: $\cos x\cdot1-\sin x\cdot0=\cos x$. || The two [[special trig limits|1:1b:der-0]].
prf: For cosine: $\frac{\cos(x+h)-\cos x}{h}=\cos x\cdot\frac{\cos h-1}{h}-\sin x\cdot\frac{\sin h}{h}\to-\sin x$. || $\cos(A+B)=\cos A\cos B-\sin A\sin B$, then the same two limits.
break: In degrees, the limits change and the derivatives pick up a factor $\frac{\pi}{180}$. Calculus always uses radians.
box: The exponential derivative || $\frac{d}{dx}e^x=e^x$. ¶ The function $e^x$ is its own derivative: at every point, its slope equals its height.
id: der-4
ph: Why it's true
prf: For $f(x)=a^x$: $\frac{a^{x+h}-a^x}{h}=a^x\cdot\frac{a^h-1}{h}$. || $a^{x+h}=a^x\cdot a^h$.
prf: So the derivative of any exponential is the function itself times the constant $\lim_{h\to0}\frac{a^h-1}{h}$, which depends only on the base. || $a^x$ doesn't depend on $h$, so it factors out of the limit.
prf: That constant is the slope of $a^x$ at $x=0$. For $a=2$ it's about $0.693$; for $a=3$ about $1.099$. Somewhere between, it's exactly $1$. || A bigger base gives a steeper graph.
prf: The number $e\approx2.718$ is defined as that base. So $\frac{d}{dx}e^x=e^x\cdot1=e^x$. || In Unit 1 you estimated $\lim_{x\to0}\frac{e^x-1}{x}\approx1$ from a table.
box: The natural log derivative || $\frac{d}{dx}\ln x=\frac1x$ for $x>0$. ¶ More generally, $\frac{d}{dx}\ln|x|=\frac1x$ for $x\ne0$.
id: pf-ln
prf: $\ln$ is the inverse of $e^x$, so the graph of $\ln x$ is the graph of $e^x$ reflected across $y=x$. || $y=\ln x$ means $e^y=x$.
prf: Reflecting a line across $y=x$ swaps rise and run, so it flips the slope to its reciprocal. || A slope $\frac{\Delta y}{\Delta x}$ becomes $\frac{\Delta x}{\Delta y}$.
prf: At the point $(y,x)$ on $e^x$, the slope is $e^y=x$. So at $(x,y)$ on $\ln x$, the slope is $\frac1x$. || $e^x$ is its own derivative. Unit 3 redoes this with the chain rule: [[ln x|3:der-1]].
prf: For $x<0$, $\ln|x|=\ln(-x)$, and its slope is $\frac{1}{-x}\cdot(-1)=\frac1x$. || Reflect $\ln x$ across the $y$-axis, which flips the sign of the slope (or use the chain rule, Unit 3).
exam: The $\ln|x|$ form matters most in Unit 6: $\int\frac1x\,dx=\ln|x|+C$.
ex: Mix the rules || Find $y'$ for $y=3\sin x-2e^x+4\ln x$.
plan: A sum of constant multiples of the four basic functions. Differentiate each term.
st: $\frac{d}{dx}3\sin x=3\cos x$. || Constant multiple, then the sine rule. || [[Sine derivative|2:der-3]]
st: $\frac{d}{dx}(-2e^x)=-2e^x$. || $e^x$ is its own derivative. || [[Exponential derivative|2:der-4]]
st: $\frac{d}{dx}4\ln x=\frac4x$. || The log rule. || [[Log derivative|2:2d:pf-ln]]
st: $y'=3\cos x-2e^x+\frac4x$. || The sum rule puts them together. || [[Sum rule|2:2c:pf-lin]]
chk: Each term was handled independently, as the sum rule allows. ✓
ex: A tangent line to a trig graph || Find the tangent line to $y=\cos x$ at $x=\frac\pi3$.
plan: Point: $\left(\frac\pi3,\cos\frac\pi3\right)$. Slope: $-\sin\frac\pi3$.
st: $\cos\frac\pi3=\frac12$, so the point is $\left(\frac\pi3,\frac12\right)$. || Unit circle. || Evaluate
st: $y'=-\sin x$, so the slope is $-\sin\frac\pi3=-\frac{\sqrt3}2$. || The cosine rule. || [[Cosine derivative|2:der-3]]
st: $y=\frac12-\frac{\sqrt3}{2}\left(x-\frac\pi3\right)$. || Point-slope form. || [[Tangent lines|2:2c:pf-tan]]
chk: Cosine is falling at $\frac\pi3$ (between its peak at $0$ and its zero at $\frac\pi2$), so a negative slope makes sense. ✓
ex: Where is the slope $1$? || At what point does $y=e^x-x$ have a horizontal tangent? And where does $y=\ln x$ have slope $2$?
plan: Set each derivative equal to the slope you want and solve.
st: $\frac{d}{dx}(e^x-x)=e^x-1=0$ gives $e^x=1$, so $x=0$. The point is $(0,1)$. || Exponential rule and power rule. || [[Exponential derivative|2:der-4]]
st: $\frac{d}{dx}\ln x=\frac1x=2$ gives $x=\frac12$. The point is $\left(\frac12,\ln\frac12\right)=\left(\frac12,-\ln2\right)$. || Log rule. || [[Log derivative|2:2d:pf-ln]]
chk: $\ln x$ gets less steep as $x$ grows, and its slope is $1$ at $x=1$, so slope $2$ should come before $x=1$. ✓
ex: Horizontal tangents on a trig graph || Find every point on $y=x-2\sin x$ with $0\le x\le2\pi$ where the tangent line is horizontal.
plan: Horizontal means slope $0$. Differentiate, set the derivative to $0$, and solve with the unit circle on the given interval.
st: $y'=1-2\cos x$. || The power rule on $x$, and $\frac{d}{dx}\sin x=\cos x$ times the constant $-2$. || [[Sine derivative|2:der-3]], [[sum rule|2:2c:pf-lin]]
st: $1-2\cos x=0$ gives $\cos x=\frac12$, so $x=\frac\pi3$ or $x=\frac{5\pi}3$. || Cosine is $\frac12$ in the first and fourth quadrants. || [[Horizontal tangents|2:2c:pf-tan]]
st: $y\left(\frac\pi3\right)=\frac\pi3-2\cdot\frac{\sqrt3}2=\frac\pi3-\sqrt3$ and $y\left(\frac{5\pi}3\right)=\frac{5\pi}3-2\left(-\frac{\sqrt3}2\right)=\frac{5\pi}3+\sqrt3$. || Plug back into $y$. $\sin\frac{5\pi}3$ is negative. || Unit circle
st: The points are $\left(\frac\pi3,\frac\pi3-\sqrt3\right)$ and $\left(\frac{5\pi}3,\frac{5\pi}3+\sqrt3\right)$. || Points need both coordinates. || Evaluate
chk: At $x=0$ the slope is $1-2=-1$, so the graph starts by falling. It must level off before it can rise, and $\frac\pi3$ is where. ✓
ex: A tangent line through the origin || Find the tangent line to $y=\ln x$ that passes through the origin.
plan: You don't know the point of tangency, so call it $(a,\ln a)$. Write the tangent line there, then require that $(0,0)$ is on it.
st: The slope at $x=a$ is $\frac1a$, so the tangent is $y=\ln a+\frac1a(x-a)$. || The log rule, then point-slope form. || [[Log derivative|2:2d:pf-ln]], [[tangent lines|2:2c:pf-tan]]
st: Put in $(0,0)$: $0=\ln a+\frac1a(0-a)=\ln a-1$, so $\ln a=1$ and $a=e$. || The line passes through the origin exactly when $x=0$ gives $y=0$. || Algebra
st: The point is $(e,1)$ and the slope is $\frac1e$, so the line is $y=1+\frac1e(x-e)$, which simplifies to $y=\frac xe$. || Substitute $a=e$. || [[Tangent lines|2:2c:pf-tan]]
chk: $y=\frac xe$ gives $0$ at $x=0$ and $1$ at $x=e$, matching $\ln e=1$. ✓
link: Back to Unit 1: the trig derivatives use the two special trig limits, and the definition of $e$ uses $\lim\frac{e^h-1}{h}=1$.
link: Ahead to Topic 6: $\tan$, $\sec$, $a^x$ and $\log_a x$ follow from these with the quotient rule and a change of base.
link: Ahead to Unit 7: $y'=y$ is a differential equation, and $e^x$ is its solution.
quiz: What is the slope of $y=\sin x$ at $x=\pi$? || $0$ || *$-1$ || $1$ || $\pi$ || $\frac{d}{dx}\sin x=\cos x$, and $\cos\pi=-1$. At $x=\pi$ the sine wave is crossing $0$ going down, which is where it falls fastest.
myth: "The derivative of $\cos x$ is $\sin x$." || The pair is so symmetric that the signs blur. || At $x=\frac\pi2$ cosine is falling, so its slope must be negative; $-\sin\frac\pi2=-1$ is. Sine to cosine keeps the sign, cosine to sine flips it.
myth: "The derivative of $e^x$ is $xe^{x-1}$." || That's the power rule pattern. || The power rule is for a variable base. In $e^x$ the variable is the exponent, and the derivative is $e^x$ itself.
sum: $\frac{d}{dx}\sin x=\cos x$ and $\frac{d}{dx}\cos x=-\sin x$, in radians. ¶ $\frac{d}{dx}e^x=e^x$: $e$ is the base whose slope at $0$ is exactly $1$. ¶ $\frac{d}{dx}\ln x=\frac1x$, from reflecting $e^x$ across $y=x$.
check: Why is it reasonable that the derivative of $\sin x$ is $\cos x$? || The sine wave is steepest going up at $x=0$ (slope $1=\cos0$), flat at its peak $x=\frac\pi2$ (slope $0=\cos\frac\pi2$), and steepest going down at $x=\pi$ (slope $-1=\cos\pi$).
check: What makes $e$ special among all bases? || $e^x$ has slope exactly $1$ at $x=0$, which makes it its own derivative.

### 2e
book: 3.4 The Product and Quotient Rules
line: $(fg)'=f'g+fg'$ and $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$.
goal: Use the product rule and quotient rule ¶ Decide when to simplify first instead ¶ Use both rules with values from a table
words: product rule || $(fg)'=f'g+fg'$
words: quotient rule || $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$
ih: A product doesn't split like a sum
ip: The derivative of a sum is the sum of the derivatives. It's tempting to say the derivative of a product is the product of the derivatives, but that fails at once: $x\cdot x=x^2$ has derivative $2x$, while $1\cdot1=1$. ¶ The right rule comes from a rectangle. If both sides are growing, the area gains a strip along each side.
box: The product rule || $\dfrac{d}{dx}[f(x)g(x)]=f'(x)g(x)+f(x)g'(x)$ ¶ In words: derivative of the first times the second, plus the first times the derivative of the second.
id: der-1
ph: Why it works
prf: Think of $f(x)g(x)$ as the area of a rectangle with sides $f$ and $g$. Nudge $x$ by $\Delta x$: the sides grow by $\Delta f$ and $\Delta g$. || A picture of the product.
prf: New area minus old area is $f\,\Delta g+g\,\Delta f+\Delta f\,\Delta g$: two strips plus a tiny corner. || $(f+\Delta f)(g+\Delta g)-fg$.
prf: Divide by $\Delta x$: $f\frac{\Delta g}{\Delta x}+g\frac{\Delta f}{\Delta x}+\frac{\Delta f}{\Delta x}\Delta g$. || The average rate of change of the area.
prf: Let $\Delta x\to0$. The strips give $fg'+gf'$. The corner gives $f'\cdot0=0$, because $\Delta g\to0$. || $g$ is differentiable, so it's continuous: [[differentiable implies continuous|2:thm-0]].
box: The quotient rule || $\dfrac{d}{dx}\left[\frac{f(x)}{g(x)}\right]=\dfrac{f'(x)g(x)-f(x)g'(x)}{[g(x)]^2}$, where $g(x)\ne0$. ¶ A memory aid: "low d-high minus high d-low, over the square of what's below."
id: der-2
ph: Why it works
prf: Let $q=\frac fg$, so $f=qg$. || Clear the fraction.
prf: Product rule: $f'=q'g+qg'$. || [[Product rule|2:der-1]]
prf: Solve for $q'$: $q'=\frac{f'-qg'}{g}=\frac{f'-\frac fg g'}{g}=\frac{f'g-fg'}{g^2}$. || Multiply top and bottom by $g$. (This assumes $q$ is differentiable, which a limit argument confirms.)
prf: Negative powers: $\frac{d}{dx}x^{-n}=\frac{d}{dx}\frac{1}{x^n}=\frac{0\cdot x^n-1\cdot nx^{n-1}}{x^{2n}}=-nx^{-n-1}$. The power rule holds. || [[Power rule|2:der-0]]
break: Order matters on top. $f'g-fg'$ and $fg'-f'g$ differ by a sign. With the product rule order doesn't matter, because $+$ doesn't care.
exam: Simplify first when you can: $\frac{x^3+x}{x}=x^2+1$ needs no quotient rule. On free response, an unsimplified derivative is fine unless the question asks you to use it.
ex: Product rule || Find $\frac{d}{dx}\left(x^2e^x\right)$.
plan: A product of $f=x^2$ and $g=e^x$. Find each derivative, then put them together.
st: $f'=2x$ and $g'=e^x$. || Power rule and exponential rule. || [[Power rule|2:der-0]], [[$e^x$|2:der-4]]
st: $f'g+fg'=2xe^x+x^2e^x$. || Product rule. || [[Product rule|2:der-1]]
st: $=xe^x(x+2)$. || Factor out $xe^x$. || Algebra
chk: The derivative is $0$ at $x=0$ and $x=-2$. The graph of $x^2e^x$ touches $0$ at $x=0$ and has a small peak at $x=-2$. ✓
ex: Quotient rule || Find $\frac{d}{dx}\left(\frac{x}{x^2+1}\right)$.
plan: Top $f=x$, bottom $g=x^2+1$. Low d-high minus high d-low, over low squared.
st: $f'=1$, $g'=2x$. || Power rule. || [[Power rule|2:der-0]]
st: $\frac{1\cdot(x^2+1)-x\cdot2x}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}$. || Quotient rule, then simplify the top. || [[Quotient rule|2:der-2]]
chk: The derivative is $0$ at $x=\pm1$. The function's peak is $\frac12$ at $x=1$ and its valley $-\frac12$ at $x=-1$. ✓
ex: Rules with a table || $f(2)=3$, $f'(2)=-1$, $g(2)=4$, $g'(2)=5$. Find $h'(2)$ for $h=fg$ and $k'(2)$ for $k=\frac fg$.
plan: Put the table values straight into the two rules.
st: $h'(2)=f'(2)g(2)+f(2)g'(2)=(-1)(4)+(3)(5)=11$. || Product rule. || [[Product rule|2:der-1]]
st: $k'(2)=\frac{f'(2)g(2)-f(2)g'(2)}{g(2)^2}=\frac{-4-15}{16}=-\frac{19}{16}$. || Quotient rule. || [[Quotient rule|2:der-2]]
chk: For the quotient: $f$ is falling and $g$ is rising, so $\frac fg$ should be falling. Its derivative is negative. ✓
ap: Show the rule with the numbers in place, like $f'(2)g(2)+f(2)g'(2)=(-1)(4)+(3)(5)$, then the value.
ex: A product of three || Find $\frac{d}{dx}\left(xe^x\sin x\right)$.
plan: Use the product rule twice, or the three-factor pattern: differentiate one factor at a time while the other two stay put, then add.
st: Group it as $x\cdot\left(e^x\sin x\right)$. Then $\frac{d}{dx}=1\cdot e^x\sin x+x\cdot\frac{d}{dx}\left(e^x\sin x\right)$. || Product rule with first factor $x$ and second factor $e^x\sin x$. || [[Product rule|2:der-1]]
st: $\frac{d}{dx}\left(e^x\sin x\right)=e^x\sin x+e^x\cos x$. || The product rule again, on the second factor. || [[Product rule|2:der-1]], [[$e^x$|2:der-4]], [[$\sin x$|2:der-3]]
st: So the derivative is $e^x\sin x+xe^x\sin x+xe^x\cos x=e^x\left(\sin x+x\sin x+x\cos x\right)$. || Substitute and factor out $e^x$. Each term has exactly one factor differentiated. || Algebra
chk: Near $0$, $xe^x\sin x\approx x\cdot1\cdot x=x^2$, which has slope $0$ at $x=0$. The formula gives $e^0(0+0+0)=0$. ✓
ex: A quotient that never falls || Find $\frac{dy}{dx}$ for $y=\dfrac{e^x}{x^2+1}$. Where is the tangent horizontal? Is the function ever decreasing?
plan: Quotient rule. Then factor the top as far as possible, because a factored derivative shows its sign at a glance.
st: Top $f=e^x$, $f'=e^x$. Bottom $g=x^2+1$, $g'=2x$. || The exponential rule and the power rule. || [[$e^x$|2:der-4]], [[power rule|2:der-0]]
st: $y'=\frac{e^x(x^2+1)-e^x\cdot2x}{(x^2+1)^2}=\frac{e^x(x^2-2x+1)}{(x^2+1)^2}=\frac{e^x(x-1)^2}{(x^2+1)^2}$. || Low d-high minus high d-low, over low squared. Factor out $e^x$, and the rest is a perfect square. || [[Quotient rule|2:der-2]]
st: $y'=0$ only at $x=1$, so the tangent is horizontal at $\left(1,\frac e2\right)$. || $e^x$ is never $0$, so only the square can be $0$. || [[Horizontal tangents|2:2c:pf-tan]]
st: Every factor is positive or a square, so $y'\ge0$ everywhere. The function is never decreasing: it just pauses at $x=1$. || A function with no negative slopes never falls. || Reading slopes
chk: $y(0)=1$, $y(1)\approx1.36$, $y(2)\approx1.48$: rising on both sides of $x=1$. ✓
ex: Both rules from a table || $f(1)=2$, $f'(1)=-3$, $g(1)=4$, $g'(1)=1$. Let $h(x)=x^2f(x)$ and $k(x)=\dfrac{f(x)}{x+g(x)}$. Find $h'(1)$ and $k'(1)$.
plan: Write each rule with letters first, then put in the numbers. In $k$, the bottom is $x+g(x)$, so its derivative is $1+g'(x)$, not just $g'(x)$.
st: $h'(x)=2x\,f(x)+x^2f'(x)$, so $h'(1)=2(1)(2)+(1)(-3)=1$. || Product rule with first factor $x^2$. || [[Product rule|2:der-1]]
st: $k'(x)=\frac{f'(x)\,(x+g(x))-f(x)\,(1+g'(x))}{(x+g(x))^2}$. || Quotient rule. The derivative of the bottom $x+g(x)$ is $1+g'(x)$. || [[Quotient rule|2:der-2]], [[sum rule|2:2c:pf-lin]]
st: $k'(1)=\frac{(-3)(1+4)-(2)(1+1)}{(1+4)^2}=\frac{-15-4}{25}=-\frac{19}{25}$. || Plug in $x=1$ and the table values. || Evaluate
chk: The top $f$ is falling and the bottom $x+g$ is rising at $x=1$, so $k$ should be falling. $k'(1)<0$. ✓
ap: Show the rule with numbers in place: "$k'(1)=\frac{(-3)(5)-(2)(2)}{5^2}=-\frac{19}{25}$."
link: Back to Topic 2: the product rule's corner term vanishes because differentiable functions are continuous.
link: Ahead to Topic 6: the quotient rule gives the derivatives of $\tan$, $\sec$, $\csc$ and $\cot$.
link: Ahead to Unit 6: integration by parts is the product rule run backward.
quiz: What is $\frac{d}{dx}(x\sin x)$? || $\cos x$ || *$\sin x+x\cos x$ || $x\cos x$ || $\sin x-x\cos x$ || Product rule: $(x)'\sin x+x(\sin x)'=\sin x+x\cos x$. Multiplying the two derivatives ($1\cdot\cos x$) is the classic mistake.
myth: "The derivative of $fg$ is $f'g'$." || The derivative of a sum is the sum of the derivatives, so it seems products should work the same way. || Try $x\cdot x$: $f'g'=1\cdot1=1$, but $\frac{d}{dx}x^2=2x$. The rectangle picture shows why: when both sides grow, the area gains a strip along each side.
myth: "In the quotient rule, the order on top doesn't matter." || In the product rule it doesn't. || Subtraction isn't symmetric. The quotient rule's top is $f'g-fg'$, derivative of the top first. Swapping gives the negative of the right answer.
sum: $(fg)'=f'g+fg'$: two strips of the growing rectangle. ¶ $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$: from the product rule, solved for the quotient. ¶ Simplify first when the algebra is easy. ¶ With a table, plug values straight into the rule.
check: Why doesn't the product rule have a $f'g'$ term? || That term comes from the corner of the rectangle, $\Delta f\,\Delta g$. Divided by $\Delta x$, it's $\frac{\Delta f}{\Delta x}\cdot\Delta g\to f'\cdot0=0$.
check: How could you rebuild the quotient rule if you forgot it? || Write $f=qg$, use the product rule, and solve for $q'$.

### 2f
book: 3.5 Derivatives of Trigonometric Functions · 3.9 Derivatives of Logarithmic and Exponential Functions
line: The other four trig functions, other bases, and other logs.
goal: Derive and use the derivatives of $\tan$, $\cot$, $\sec$ and $\csc$ ¶ Differentiate $a^x$ and $\log_a x$ ¶ Combine all the rules so far
words: base || the $a$ in $a^x$ or $\log_ax$; $a>0$ and $a\ne1$
words: change of base || $\log_ax=\frac{\ln x}{\ln a}$ and $a^x=e^{x\ln a}$
ih: Everything else from what you have
ip: There are no new limits in this topic. The other four trig functions are quotients of $\sin$ and $\cos$, so the quotient rule handles them. Any exponential can be rewritten with base $e$, and any log with $\ln$. So every derivative here is built from Topics 4 and 5.
box: Derivatives of the other trig functions || $\frac{d}{dx}\tan x=\sec^2x\qquad\frac{d}{dx}\cot x=-\csc^2x$ ¶ $\frac{d}{dx}\sec x=\sec x\tan x\qquad\frac{d}{dx}\csc x=-\csc x\cot x$ ¶ The "co" functions all have a minus sign.
id: pf-trig
prf: $\frac{d}{dx}\frac{\sin x}{\cos x}=\frac{\cos x\cdot\cos x-\sin x\cdot(-\sin x)}{\cos^2x}=\frac{\cos^2x+\sin^2x}{\cos^2x}=\frac{1}{\cos^2x}=\sec^2x$. || [[Quotient rule|2:der-2]] and $\sin^2x+\cos^2x=1$.
prf: $\frac{d}{dx}\frac{1}{\cos x}=\frac{0\cdot\cos x-1\cdot(-\sin x)}{\cos^2x}=\frac{\sin x}{\cos^2x}=\frac{1}{\cos x}\cdot\frac{\sin x}{\cos x}=\sec x\tan x$. || Quotient rule with top $1$.
prf: $\cot x=\frac{\cos x}{\sin x}$ and $\csc x=\frac{1}{\sin x}$ work the same way. Swapping the roles of $\sin$ and $\cos$ brings in a minus sign. || $\frac{d}{dx}\cos x=-\sin x$ carries the minus.
exam: $\tan$, $\sec$ and their derivatives show up again and again in Unit 6 as antiderivatives: $\int\sec^2x\,dx=\tan x+C$.
box: Other bases || $\frac{d}{dx}a^x=a^x\ln a\qquad\frac{d}{dx}\log_ax=\frac{1}{x\ln a}$ ¶ When $a=e$, $\ln e=1$ and these become the rules for $e^x$ and $\ln x$.
id: pf-base
prf: $a^x=e^{x\ln a}$, because $e^{\ln a}=a$. || Exponent rules: $(e^{\ln a})^x=e^{x\ln a}$.
prf: The derivative of $e^{x\ln a}$ is $e^{x\ln a}\cdot\ln a=a^x\ln a$. || The chain rule (Unit 3) with inside $x\ln a$, whose slope is the constant $\ln a$. It also matches [[the exponential limit|2:der-4]]: the constant $\lim\frac{a^h-1}{h}$ is $\ln a$.
prf: $\log_ax=\frac{\ln x}{\ln a}$, a constant times $\ln x$. So its derivative is $\frac{1}{\ln a}\cdot\frac1x$. || Change of base, then the [[log rule|2:2d:pf-ln]] and constant multiple rule.
break: $\frac{d}{dx}x^x$ is neither the power rule nor this rule: both the base and the exponent vary. It needs logarithmic differentiation (Unit 3).
ex: Tangent derivative with a product || Find $\frac{d}{dx}(x\tan x)$ and its value at $x=\frac\pi4$.
plan: Product rule, with $\frac{d}{dx}\tan x=\sec^2x$.
st: $\frac{d}{dx}(x\tan x)=\tan x+x\sec^2x$. || Product rule. || [[Product rule|2:der-1]], [[trig derivatives|2:2f:pf-trig]]
st: At $\frac\pi4$: $\tan\frac\pi4=1$ and $\sec^2\frac\pi4=(\sqrt2)^2=2$. || $\cos\frac\pi4=\frac{\sqrt2}2$, so $\sec\frac\pi4=\sqrt2$. || Unit circle
st: The value is $1+\frac\pi4\cdot2=1+\frac\pi2$. || Substitute. || Evaluate
chk: About $2.57$. Both $x$ and $\tan x$ are positive and increasing near $\frac\pi4$, so their product should be increasing quickly. ✓
ex: Other bases || Find $\frac{dy}{dx}$ for $y=5^x+\log_2x$.
plan: Use the rules for other bases on each term.
st: $\frac{d}{dx}5^x=5^x\ln5$. || The exponential rule for base $a=5$. || [[Other bases|2:2f:pf-base]]
st: $\frac{d}{dx}\log_2x=\frac{1}{x\ln2}$. || The log rule for base $a=2$. || [[Other bases|2:2f:pf-base]]
st: $\frac{dy}{dx}=5^x\ln5+\frac{1}{x\ln2}$. || Sum rule. || [[Sum rule|2:2c:pf-lin]]
chk: $\ln5\approx1.61>1$: base $5$ grows faster than $e$, so its derivative is a bigger multiple of itself. ✓
ex: Quotient of trig || Find $\frac{dy}{dx}$ for $y=\frac{\sec x}{1+\tan x}$.
plan: Quotient rule, with the derivatives of $\sec$ and $\tan$.
st: Top $f=\sec x$, $f'=\sec x\tan x$. Bottom $g=1+\tan x$, $g'=\sec^2x$. || The derivatives of $\sec$ and $\tan$. || [[Trig derivatives|2:2f:pf-trig]]
st: $y'=\frac{\sec x\tan x(1+\tan x)-\sec x\cdot\sec^2x}{(1+\tan x)^2}$. || Quotient rule. || [[Quotient rule|2:der-2]]
st: Use $\sec^2x=1+\tan^2x$: the top is $\sec x(\tan x+\tan^2x-1-\tan^2x)=\sec x(\tan x-1)$. So $y'=\frac{\sec x(\tan x-1)}{(1+\tan x)^2}$. || Factor out $\sec x$ and simplify. || Pythagorean identity
chk: At $x=\frac\pi4$, $\tan x=1$, so $y'=0$. That's a horizontal tangent, which a calculator graph confirms. ✓
ex: A tangent line with $\sec x$ || Find the tangent line to $y=e^x\sec x$ at $x=0$.
plan: Point and slope. The slope needs the product rule, with $\frac{d}{dx}\sec x=\sec x\tan x$.
st: $y(0)=e^0\sec0=1\cdot1=1$. The point is $(0,1)$. || $\sec0=\frac1{\cos0}=1$. || Evaluate
st: $y'=e^x\sec x+e^x\sec x\tan x=e^x\sec x(1+\tan x)$. || Product rule; then factor out $e^x\sec x$. || [[Product rule|2:der-1]], [[trig derivatives|2:2f:pf-trig]]
st: $y'(0)=1\cdot1\cdot(1+0)=1$, so the tangent line is $y=1+x$. || $\tan0=0$. Point-slope form. || [[Tangent lines|2:2c:pf-tan]]
chk: Near $0$, $\sec x\approx1$ (it's flat at its minimum there), so $y\approx e^x$, whose tangent at $0$ is $y=1+x$. ✓
ex: A log in another base, over $x$ || Find $\frac{dy}{dx}$ for $y=\dfrac{\log_2x}{x}$, and find where the tangent is horizontal.
plan: Quotient rule, with $\frac{d}{dx}\log_2x=\frac{1}{x\ln2}$. To simplify, write $\log_2x=\frac{\ln x}{\ln2}$ so both terms on top share the factor $\frac1{\ln2}$.
st: $y'=\frac{\frac{1}{x\ln2}\cdot x-\log_2x\cdot1}{x^2}=\frac{\frac{1}{\ln2}-\frac{\ln x}{\ln2}}{x^2}$. || Quotient rule; then change of base, $\log_2x=\frac{\ln x}{\ln2}$. || [[Quotient rule|2:der-2]], [[other bases|2:2f:pf-base]]
st: $y'=\frac{1-\ln x}{x^2\ln2}$. || Factor out $\frac1{\ln2}$. || Algebra
st: $y'=0$ when $\ln x=1$, so $x=e$. The point is $\left(e,\frac{\log_2e}{e}\right)=\left(e,\frac{1}{e\ln2}\right)$. || A fraction is $0$ when its top is $0$; the bottom is positive for $x>0$. || [[Horizontal tangents|2:2c:pf-tan]]
chk: $\frac{\log_2x}{x}$ is $\frac{1}{\ln2}$ times $\frac{\ln x}{x}$, so it has the same shape, and the base only stretches it up or down. That's why the horizontal tangent is at $x=e$ for any base. ✓
link: Back to Topic 5: the four trig derivatives here are quotient rule results.
link: Ahead to Unit 3: the chain rule extends all of these to $\sin(3x)$, $e^{x^2}$ and $\ln(\cos x)$.
link: Ahead to Unit 6: each derivative here becomes an antiderivative.
quiz: What is $\frac{d}{dx}(3^x)$? || $x\cdot3^{x-1}$ || $3^x$ || *$3^x\ln3$ || $\frac{3^x}{\ln3}$ || Rewrite $3^x=e^{x\ln3}$, whose derivative is $e^{x\ln3}\ln3=3^x\ln3$. The power rule doesn't apply because the exponent is the variable.
myth: "$\frac{d}{dx}\tan x=\sec x\tan x$." || The two rules look alike. || That's the derivative of $\sec x$. For $\tan x$, the quotient rule gives $\frac{1}{\cos^2x}=\sec^2x$. Check at $0$: $\tan$ has slope $1$ there, and $\sec^20=1$, while $\sec0\tan0=0$.
myth: "$\frac{d}{dx}\log_2x=\frac1x$." || It's a log, and logs have derivative $\frac1x$. || Only $\ln x$ does. $\log_2x=\frac{\ln x}{\ln2}$, so its derivative is $\frac{1}{x\ln2}$.
sum: $\tan\to\sec^2$, $\sec\to\sec\tan$, $\cot\to-\csc^2$, $\csc\to-\csc\cot$. All from the quotient rule. ¶ $\frac{d}{dx}a^x=a^x\ln a$ and $\frac{d}{dx}\log_ax=\frac{1}{x\ln a}$, from rewriting with base $e$. ¶ Every derivative in this unit comes back to the limit definition, done once.
check: Why do the derivatives of $\cot$, $\csc$ and $\cos$ all have a minus sign? || Each one is built from $\cos$ in a place where $\sin$ was, and $\frac{d}{dx}\cos x=-\sin x$ brings the minus sign with it.
check: Why does $\frac{d}{dx}a^x$ have a $\ln a$ in it? || $a^x=e^{x\ln a}$, so it's $e^x$ with the input stretched by the factor $\ln a$. Stretching the input multiplies the slope by that factor.

## 3
book: Chapter 3 (3.3, 3.7–3.10)
q: Rates multiply in chains. If a gear turns 3 times as fast as a crank, and a wheel turns 2 times as fast as the gear, the wheel turns 6 times as fast as the crank. How do you find the rate of a function built from other functions, or of a curve that isn't even a function?
map: This unit has two parts. First the chain rule, which handles a function inside a function (Topic 1), and its main use, implicit differentiation, for curves like $x^2+y^2=25$ that you haven't solved for $y$ (Topic 2). Then you use both on inverse functions, which gives the derivatives of $\ln x$ and the inverse trig functions (Topic 3), and finally you take derivatives of derivatives (Topic 4).
group: Functions inside functions || 3a 3b
group: Inverses and higher derivatives || 3c 3d
link: Back to Unit 2: every rule there now works with any inside function.
link: Ahead to Unit 4: related rates is the chain rule with time as the inside variable: $\frac{dA}{dt}=\frac{dA}{dr}\cdot\frac{dr}{dt}$.
link: Ahead to Unit 6: $u$-substitution is the chain rule run backward, and the inverse trig derivatives become integrals like $\int\frac{dx}{1+x^2}=\arctan x+C$.
link: Ahead to Unit 9: the parametric slope $\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$ is the chain rule rearranged.

### 3a
book: 3.7 The Chain Rule
line: The derivative of $f(g(x))$ is the outside rate times the inside rate: $f'(g(x))\,g'(x)$.
goal: See a function as an outside and an inside ¶ Use the chain rule, including several layers ¶ Use it with tables of values ¶ Choose the right rule, or the right order of rules, for any function
words: composition || $f(g(x))$: put $x$ into $g$, then put the result into $f$
words: inside function || the part $g(x)$ that gets fed into another function
words: outside function || the last thing done, $f$
words: chain rule || $\frac{d}{dx}f(g(x))=f'(g(x))\,g'(x)$, or $\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$
ih: Rates multiply
ip: Most functions are compositions. $\sin(3x)$ is "$\sin$ of something", and the something is $3x$. ¶ If the inside changes $3$ times as fast as $x$, and the outside changes $\cos u$ times as fast as its input, then the whole thing changes $3\cos u$ times as fast as $x$. Rates in a chain multiply, like gears. ¶ In Leibniz notation, $\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$. It looks like fractions canceling, which is a good memory aid, though the proof is a little more careful than that.
ih: See it
viz: chain
cap: $x\mapsto u=x^2\mapsto y=\sin u$. A small change in $x$ is stretched by the inside, then stretched again by the outside. The total stretch is the product.
guide: The three number lines are $x$, then $u=x^2$, then $y=\sin u$. A small interval around $x$ is carried to an interval around $u$, then to an interval around $y$. ¶ The sliders set $x$ and the width $\Delta x$ of the starting interval. The line under the picture gives each stretch factor and their product. || Make $\Delta x$ small, then move $x$ around. Watch the three readouts. || The first stretch, $\frac{\Delta u}{\Delta x}$, is close to $2x$. The second, $\frac{\Delta y}{\Delta u}$, is close to $\cos u$. Their product matches the overall stretch $\frac{\Delta y}{\Delta x}$. ¶ Where $\cos u$ is $0$, the second stretch flattens everything, and the total stretch is $0$ even though the inside is still changing. || $\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$: [[the chain rule|3:der-0]].
ih: Peeling layers
ip: For $e^{\sin(x^2)}$, work from the outside in. The outside is $e^{(\ )}$; its derivative is itself. Times the derivative of the next layer, $\sin(\ )$, which is $\cos(\ )$. Times the derivative of the innermost layer, $x^2$, which is $2x$. ¶ Each layer contributes one factor, and every factor keeps its inside exactly as it was.
box: The chain rule || $\dfrac{d}{dx}f(g(x))=f'(g(x))\cdot g'(x)$ ¶ With $u=g(x)$ and $y=f(u)$: $\dfrac{dy}{dx}=\dfrac{dy}{du}\cdot\dfrac{du}{dx}$. ¶ In words: derivative of the outside, with the inside left alone, times derivative of the inside.
id: der-0
ph: Why it works
prf: Let $u=g(x)$ and $y=f(u)$. A small change $\Delta x$ causes a change $\Delta u$, which causes a change $\Delta y$. || Follow a nudge through both functions.
prf: $\frac{\Delta y}{\Delta x}=\frac{\Delta y}{\Delta u}\cdot\frac{\Delta u}{\Delta x}$, as long as $\Delta u\ne0$. || Multiply and divide by $\Delta u$.
prf: As $\Delta x\to0$, $\Delta u\to0$ too. || $g$ is differentiable, so it's continuous: [[differentiable implies continuous|2:thm-0]].
prf: So the first factor goes to $f'(u)$ and the second to $g'(x)$, giving $\frac{dy}{dx}=f'(g(x))\,g'(x)$. || The [[product law for limits|1:1b:pf-laws]].
prf: A fully careful proof also handles the case where $\Delta u=0$ for some $\Delta x$ near $0$. It uses a slightly different form of the same idea, and the result is the same. || The gap in the step above is only a technicality.
exam: The most common lost points in all of AP Calc: forgetting the inside derivative. $\frac{d}{dx}\sin(3x)=3\cos(3x)$, not $\cos(3x)$.
box: The chain rule, layer by layer || $\frac{d}{dx}f(g(h(x)))=f'(g(h(x)))\cdot g'(h(x))\cdot h'(x)$ ¶ Common forms: ¶ $\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x)\quad\frac{d}{dx}e^{g(x)}=e^{g(x)}g'(x)\quad\frac{d}{dx}\ln g(x)=\frac{g'(x)}{g(x)}$ ¶ $\frac{d}{dx}\sin g(x)=\cos g(x)\cdot g'(x)\quad\frac{d}{dx}\cos g(x)=-\sin g(x)\cdot g'(x)$
id: pf-layers
prf: Treat $g(h(x))$ as one inside function and use the chain rule once: $f'(g(h(x)))\cdot\frac{d}{dx}g(h(x))$. || [[The chain rule|3:der-0]]
prf: Use the chain rule again on $\frac{d}{dx}g(h(x))=g'(h(x))h'(x)$. || The same rule, one layer down.
prf: Each common form is the chain rule with a known outside function: the power rule, $e^u$, $\ln u$, $\sin u$, $\cos u$. || [[Power rule|2:der-0]], [[$e^x$|2:der-4]], [[$\ln x$|2:2d:pf-ln]], [[$\sin$ and $\cos$|2:der-3]]
box: Choosing a procedure || Look at the last operation done to $x$: ¶ a sum: differentiate term by term; ¶ a product: product rule; ¶ a quotient: quotient rule, or rewrite as a product; ¶ a function of something other than $x$: chain rule. ¶ Then repeat on each piece. Simplify first when it's easy.
id: pf-choose
prf: Every function built from the basic ones is put together by sums, products, quotients and compositions. || That's how formulas are built.
prf: The last operation applied is the outermost structure, so its rule comes first. Each rule then asks for the derivatives of smaller pieces. || The same choice, one level down.
prf: The process ends when each piece is a basic function with a known derivative. || [[Power rule|2:der-0]] and the rest of Unit 2.
exam: $\frac{x^2}{(3x+1)^4}$ can be done as a quotient or as the product $x^2(3x+1)^{-4}$. Pick whichever you make fewer mistakes with; both get full credit.
ex: One layer || Find $\frac{d}{dx}(x^2+1)^{5}$ and $\frac{d}{dx}\sqrt{1-x^2}$.
plan: Both are a power of an inside function. Use the power rule on the outside, then multiply by the inside's derivative.
st: $\frac{d}{dx}(x^2+1)^5=5(x^2+1)^4\cdot2x=10x(x^2+1)^4$. || Outside: $u^5\to5u^4$. Inside: $x^2+1\to2x$. || [[Chain rule, layer by layer|3:3a:pf-layers]]
st: $\sqrt{1-x^2}=(1-x^2)^{1/2}$. || Rewrite as a power. || Exponent rules
st: $\frac{d}{dx}(1-x^2)^{1/2}=\frac12(1-x^2)^{-1/2}\cdot(-2x)=\frac{-x}{\sqrt{1-x^2}}$. || Outside: $u^{1/2}\to\frac12u^{-1/2}$. Inside: $-2x$. || [[Chain rule|3:der-0]]
chk: $y=\sqrt{1-x^2}$ is the top half of the unit circle. At $x=0$ the slope is $0$ (the top), and the slope is negative for $x>0$. ✓
ex: Three layers || Find $\frac{d}{dx}\sin^2(3x)$.
plan: $\sin^2(3x)=[\sin(3x)]^2$. Three layers: square, then $\sin$, then $3x$.
st: Outside: $\frac{d}{du}u^2=2u$, giving $2\sin(3x)$. || The square is the last operation. || [[Chain rule, layer by layer|3:3a:pf-layers]]
st: Next: $\frac{d}{dv}\sin v=\cos v$, giving $\cos(3x)$. || The next layer in. || [[Sine derivative|2:der-3]]
st: Innermost: $\frac{d}{dx}3x=3$. || The last layer. || [[Power rule|2:der-0]]
st: $\frac{d}{dx}\sin^2(3x)=2\sin(3x)\cdot\cos(3x)\cdot3=6\sin(3x)\cos(3x)$. || Multiply the three factors. || [[Chain rule|3:der-0]]
chk: With $2\sin A\cos A=\sin2A$, this is $3\sin(6x)$. And $\sin^2(3x)=\frac{1-\cos(6x)}2$ has derivative $\frac{6\sin(6x)}{2}=3\sin(6x)$. ✓
ex: Chain rule with a table || $g(1)=3$, $g'(1)=-2$, $f(3)=5$, $f'(3)=4$. Find $\frac{d}{dx}f(g(x))$ at $x=1$.
plan: $f'(g(1))\cdot g'(1)$. Find $g(1)$ first, because $f'$ is evaluated there.
st: $g(1)=3$, so the outside derivative is $f'(3)=4$. || The outside derivative is taken at the inside value. || [[Chain rule|3:der-0]]
st: $\frac{d}{dx}f(g(x))\Big|_{x=1}=f'(3)\cdot g'(1)=4\cdot(-2)=-8$. || Times the inside derivative. || [[Chain rule|3:der-0]]
chk: Using $f'(1)$ instead of $f'(g(1))=f'(3)$ is the classic mistake. Here $f'(1)$ isn't even given, which is a hint. ✓
ap: Write the expression before the numbers: "$f'(g(1))\,g'(1)=f'(3)\cdot(-2)=4(-2)=-8$."
ex: Choose the rules || Find $\frac{d}{dx}\left(x\,e^{-x^2}\right)$.
plan: The last operation is a product: $x$ times $e^{-x^2}$. Inside the product, $e^{-x^2}$ needs the chain rule.
st: $\frac{d}{dx}e^{-x^2}=e^{-x^2}\cdot(-2x)$. || Outside $e^u$, inside $-x^2$. || [[Chain rule, layer by layer|3:3a:pf-layers]]
st: Product rule: $1\cdot e^{-x^2}+x\cdot(-2x)e^{-x^2}$. || $(fg)'=f'g+fg'$. || [[Product rule|2:der-1]]
st: $=e^{-x^2}(1-2x^2)$. || Factor out $e^{-x^2}$. || Algebra
chk: The derivative is $0$ at $x=\pm\frac{1}{\sqrt2}$. The graph of $xe^{-x^2}$ peaks and dips there. ✓
ex: Four layers || Find $\frac{d}{dx}\cos^3\left(\sqrt x\right)$.
plan: Peel from the outside in: a cube, then $\cos$, then $\sqrt{\ }$. That's three layers on top of $x$, so the answer is a product of three factors.
st: $\cos^3\left(\sqrt x\right)=\left[\cos\left(\sqrt x\right)\right]^3$. || Rewrite so the outside operation, the cube, is easy to see. || Notation
st: Outside: $\frac{d}{du}u^3=3u^2$, giving $3\cos^2\left(\sqrt x\right)$. || The cube is the last thing done. Leave its inside, $\cos\sqrt x$, exactly as it was. || [[Chain rule, layer by layer|3:3a:pf-layers]]
st: Next layer: $\frac{d}{dv}\cos v=-\sin v$, giving $-\sin\left(\sqrt x\right)$. || The cosine keeps its own inside, $\sqrt x$. || [[Sine and cosine derivatives|2:der-3]]
st: Innermost: $\frac{d}{dx}x^{1/2}=\frac{1}{2\sqrt x}$. || The last layer is a power of $x$. || [[Power rule|2:der-0]]
st: $\frac{d}{dx}\cos^3\left(\sqrt x\right)=3\cos^2\left(\sqrt x\right)\cdot\left(-\sin\sqrt x\right)\cdot\frac{1}{2\sqrt x}=-\dfrac{3\cos^2\left(\sqrt x\right)\sin\left(\sqrt x\right)}{2\sqrt x}$. || Multiply one factor per layer. || [[Chain rule|3:der-0]]
chk: At $x=2$ the formula gives about $-0.02548$, and the slope estimate $\frac{f(2.000001)-f(1.999999)}{0.000002}$ also gives $-0.02548$. ✓
ex: A table, both orders || $f(1)=2$, $f'(1)=-3$, $f(2)=4$, $f'(2)=6$, $g(1)=2$, $g'(1)=5$, $g(2)=1$, $g'(2)=-1$. Let $h(x)=f(g(x))$ and $k(x)=[g(x)]^3$. Find $h'(1)$ and $k'(2)$.
plan: Write each chain rule as an expression first. Then find the inside value, because the outside derivative is taken there.
st: $h'(x)=f'(g(x))\cdot g'(x)$, so $h'(1)=f'(g(1))\cdot g'(1)$. || Outside derivative at the inside, times the inside derivative. || [[Chain rule|3:der-0]]
st: $g(1)=2$, so $h'(1)=f'(2)\cdot g'(1)=6\cdot5=30$. || Look up $g(1)$ first. Then $f'$ is read at $2$, not at $1$. || [[Chain rule|3:der-0]]
st: $k'(x)=3[g(x)]^2\cdot g'(x)$, so $k'(2)=3[g(2)]^2\cdot g'(2)=3(1)^2(-1)=-3$. || The outside is a cube. The inside $g(x)$ stays inside the square. || [[Chain rule, layer by layer|3:3a:pf-layers]]
chk: $f'(1)\cdot g'(1)=-15$ is the trap answer for $h'(1)$: it reads $f'$ at the wrong input. Building actual functions that match the table gives $h'(1)=30$ and $k'(2)=-3$. ✓
ap: "$h'(1)=f'(g(1))\,g'(1)=f'(2)\cdot5=6\cdot5=30$." Show the middle expression, so a reader sees you evaluated $f'$ at $g(1)$.
ex: A quotient with a chain inside || Find $\frac{d}{dx}\dfrac{x}{\sqrt{x^2+4}}$ and simplify.
plan: The last operation is division, so start with the quotient rule. The bottom is a square root of an inside function, so its derivative needs the chain rule.
st: $\frac{d}{dx}\sqrt{x^2+4}=\frac12\left(x^2+4\right)^{-1/2}\cdot2x=\dfrac{x}{\sqrt{x^2+4}}$. || Find the hard piece first. Outside: $u^{1/2}$. Inside: $x^2+4$, derivative $2x$. || [[Chain rule, layer by layer|3:3a:pf-layers]]
st: $\dfrac{1\cdot\sqrt{x^2+4}-x\cdot\frac{x}{\sqrt{x^2+4}}}{x^2+4}$. || Quotient rule: (bottom)(top)$'$ $-$ (top)(bottom)$'$, over bottom squared. || [[Quotient rule|2:der-2]]
st: Multiply top and bottom by $\sqrt{x^2+4}$: $\dfrac{\left(x^2+4\right)-x^2}{\left(x^2+4\right)^{3/2}}=\dfrac{4}{\left(x^2+4\right)^{3/2}}$. || This clears the small fraction inside the big one. || Algebra
chk: The answer is always positive, so $\frac{x}{\sqrt{x^2+4}}$ should always increase. It does: it climbs from near $-1$ to near $1$. Writing it as the product $x\left(x^2+4\right)^{-1/2}$ and using the product rule gives the same result. ✓
link: Back to Unit 2: every rule there now works with any inside function.
link: Ahead to Unit 4: related rates are chain rules in time.
link: Ahead to Unit 6: $u$-substitution undoes the chain rule.
quiz: What is $\frac{d}{dx}e^{\cos x}$? || $e^{\cos x}$ || $e^{-\sin x}$ || *$-\sin x\,e^{\cos x}$ || $\cos x\,e^{\cos x-1}$ || Outside: $e^u$, derivative $e^u$, with the inside $\cos x$ left alone. Inside: $\cos x$, derivative $-\sin x$. Product: $-\sin x\,e^{\cos x}$.
myth: "$\frac{d}{dx}\sin(3x)=\cos(3x)$." || You know the derivative of $\sin$ is $\cos$, and the inside seems to just come along for the ride. || The inside changes $3$ times as fast as $x$, so the output changes $3$ times as fast too: $3\cos(3x)$. Squeezing a graph horizontally by a factor of $3$ makes it $3$ times steeper.
myth: "In the chain rule, you differentiate the inside first and plug it into the outside's derivative." || Order of work is easy to scramble. || The outside derivative is evaluated at the original inside, $g(x)$, not at $g'(x)$. $\frac{d}{dx}(x^2+1)^5=5(x^2+1)^4\cdot2x$, not $5(2x)^4$.
sum: $\frac{d}{dx}f(g(x))=f'(g(x))\,g'(x)$: outside derivative at the inside, times the inside derivative. ¶ Several layers: one factor per layer. ¶ With a table, evaluate $f'$ at $g(a)$, not at $a$. ¶ Pick rules by the last operation, then work inward.
check: Why does $\frac{d}{dx}e^{5x}$ have a $5$ in front, but $\frac{d}{dx}e^{x+5}$ doesn't? || The inside $5x$ changes at rate $5$. The inside $x+5$ changes at rate $1$: adding a constant shifts the graph sideways without steepening it.
check: In $\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$, what does each factor mean? || $\frac{du}{dx}$: how fast the inside changes per unit of $x$. $\frac{dy}{du}$: how fast the outside changes per unit of inside. Multiply to get how fast $y$ changes per unit of $x$.

### 3b
book: 3.8 Implicit Differentiation
line: Differentiate both sides of an equation in $x$ and $y$, treating $y$ as a function of $x$.
goal: Differentiate an equation implicitly and solve for $\frac{dy}{dx}$ ¶ Find tangent lines and horizontal or vertical tangents on implicit curves ¶ Find $\frac{d^2y}{dx^2}$ implicitly ¶ Use logarithmic differentiation
words: implicit curve || a curve given by an equation like $x^2+y^2=25$ instead of $y=f(x)$
words: implicit differentiation || differentiating both sides with respect to $x$, with the chain rule on every $y$
words: logarithmic differentiation || taking $\ln$ of both sides before differentiating, to turn products and powers into sums
ih: Curves that aren't functions
ip: The circle $x^2+y^2=25$ has a tangent line at almost every point, but it isn't the graph of one function: each $x$ inside the circle has two $y$'s. You could split it into $y=\pm\sqrt{25-x^2}$, but for curves like $x^3+y^3=6xy$ there's no nice way to solve for $y$. ¶ Implicit differentiation avoids solving. Near any point, the curve is the graph of some function $y(x)$, even if you can't write it down. So differentiate both sides with respect to $x$, and every time you differentiate an expression in $y$, the chain rule attaches $\frac{dy}{dx}$.
box: Implicit differentiation || 1. Differentiate both sides with respect to $x$. Each term with $y$ gets a factor $\frac{dy}{dx}$ by the chain rule: $\frac{d}{dx}y^2=2y\frac{dy}{dx}$, $\frac{d}{dx}\sin y=\cos y\frac{dy}{dx}$. ¶ 2. Products like $xy$ need the product rule: $\frac{d}{dx}(xy)=y+x\frac{dy}{dx}$. ¶ 3. Collect the $\frac{dy}{dx}$ terms on one side and solve.
id: pf-imp
prf: Near a point on the curve, think of $y$ as an unknown differentiable function $y(x)$. The equation then holds for every $x$ near that point. || A curve with a tangent line locally looks like a graph.
prf: Two expressions that are equal for every $x$ have equal derivatives. || If $A(x)=B(x)$ everywhere near a point, then $A-B$ is constant ($0$), so $A'-B'=0$.
prf: An expression like $y^2$ is the composition $[y(x)]^2$, so its derivative is $2y\cdot y'$. || [[The chain rule|3:der-0]]
prf: The result is linear in $\frac{dy}{dx}$, so you can always solve for it (where its coefficient isn't $0$). || $\frac{dy}{dx}$ only ever appears to the first power.
break: The answer usually has both $x$ and $y$ in it. To get a number, you need a point on the curve, both coordinates.
exam: Free response often asks for $\frac{dy}{dx}$, then a tangent line at a point, then where the tangent is horizontal or vertical. Horizontal: the top of $\frac{dy}{dx}$ is $0$. Vertical: the bottom is $0$. Check that the point is on the curve.
box: Second derivative, implicitly || Differentiate $\frac{dy}{dx}$ (which has $x$ and $y$) with respect to $x$. Every $y$ again gets a $\frac{dy}{dx}$. ¶ Then substitute the expression for $\frac{dy}{dx}$ you already found, and simplify with the original equation if possible.
id: pf-imp2
prf: $\frac{dy}{dx}$ is a function of $x$ and $y$, and $y$ depends on $x$. || So it's a composition, like any expression in $y$.
prf: Differentiating it uses the quotient or product rule, with the chain rule on each $y$. || [[Implicit differentiation|3:3b:pf-imp]]
prf: The result contains $\frac{dy}{dx}$, which you replace with its formula. || Every quantity is then in terms of $x$ and $y$.
box: Logarithmic differentiation || For $y=$ (messy products, quotients, powers, or a variable to a variable power): ¶ 1. Take $\ln$ of both sides and use log rules to turn products into sums and powers into multiples. ¶ 2. Differentiate implicitly: the left side becomes $\frac{1}{y}\frac{dy}{dx}$. ¶ 3. Multiply by $y$.
id: pf-logd
prf: $\ln(AB)=\ln A+\ln B$, $\ln\frac AB=\ln A-\ln B$, $\ln A^p=p\ln A$. || Log rules turn hard rules (product, quotient, chain on powers) into easy ones (sum, constant multiple).
prf: $\frac{d}{dx}\ln y=\frac1y\frac{dy}{dx}$. || [[Chain rule|3:der-0]] with outside $\ln$.
prf: So $\frac{dy}{dx}=y\cdot\frac{d}{dx}(\ln y)$. || Multiply both sides by $y$.
break: $\ln$ needs positive inputs. For an expression that can be negative, use $\ln|y|$; the derivative formula is the same.
ex: A circle || Find $\frac{dy}{dx}$ on $x^2+y^2=25$, and the tangent line at $(3,-4)$.
plan: Differentiate both sides, solve for $\frac{dy}{dx}$, then plug in the point.
st: $2x+2y\frac{dy}{dx}=0$. || $\frac{d}{dx}y^2=2y\frac{dy}{dx}$; the derivative of $25$ is $0$. || [[Implicit differentiation|3:3b:pf-imp]]
st: $\frac{dy}{dx}=-\frac{x}{y}$. || Solve. || Algebra
st: At $(3,-4)$: $\frac{dy}{dx}=-\frac{3}{-4}=\frac34$. Tangent: $y=-4+\frac34(x-3)$. || Point-slope form. || [[Tangent lines|2:2c:pf-tan]]
chk: The radius to $(3,-4)$ has slope $-\frac43$, and $\frac34\cdot\left(-\frac43\right)=-1$: the tangent is perpendicular to the radius, as it must be on a circle. ✓
ex: A product inside || Find $\frac{dy}{dx}$ for $x^3+y^3=6xy$. Where is the tangent horizontal?
plan: Differentiate; the right side needs the product rule. Collect $\frac{dy}{dx}$ terms.
st: $3x^2+3y^2\frac{dy}{dx}=6y+6x\frac{dy}{dx}$. || Chain rule on $y^3$; product rule on $xy$. || [[Implicit differentiation|3:3b:pf-imp]]
st: $\frac{dy}{dx}(3y^2-6x)=6y-3x^2$, so $\frac{dy}{dx}=\frac{2y-x^2}{y^2-2x}$. || Collect, then divide everything by $3$. || Algebra
st: Horizontal: $2y-x^2=0$, so $y=\frac{x^2}{2}$. Put that into the curve: $x^3+\frac{x^6}{8}=3x^3$, so $x^6=16x^3$ and $x^3=16$ (for $x\ne0$). || The top is $0$, and the point must also be on the curve. || [[Horizontal and vertical tangents|3:3b:pf-imp]]
st: $x=16^{1/3}=2\sqrt[3]2\approx2.52$ and $y=\frac{x^2}2=2\sqrt[3]4\approx3.17$. || Solve. || Algebra
chk: At $(0,0)$ the top and bottom are both $0$, so the formula says nothing there: the curve crosses itself at the origin. That's why we set $x\ne0$. ✓
ex: Second derivative || On $x^2+y^2=25$, find $\frac{d^2y}{dx^2}$.
plan: Differentiate $\frac{dy}{dx}=-\frac xy$ with the quotient rule, then substitute.
st: $\frac{d^2y}{dx^2}=-\frac{1\cdot y-x\frac{dy}{dx}}{y^2}$. || Quotient rule; the $y$ on the bottom brings a $\frac{dy}{dx}$. || [[Second derivative, implicitly|3:3b:pf-imp2]]
st: Substitute $\frac{dy}{dx}=-\frac xy$: $-\frac{y+\frac{x^2}{y}}{y^2}=-\frac{y^2+x^2}{y^3}$. || Multiply top and bottom by $y$. || Algebra
st: $x^2+y^2=25$, so $\frac{d^2y}{dx^2}=-\frac{25}{y^3}$. || Use the original equation. || [[Second derivative, implicitly|3:3b:pf-imp2]]
chk: On the top half ($y>0$) this is negative: the circle is concave down there. On the bottom half it's positive: concave up. ✓
ex: Logarithmic differentiation || Find $\frac{dy}{dx}$ for $y=x^x$, $x>0$.
plan: The base and exponent both vary, so no power or exponential rule fits. Take $\ln$ first.
st: $\ln y=x\ln x$. || $\ln(x^x)=x\ln x$. || [[Logarithmic differentiation|3:3b:pf-logd]]
st: $\frac1y\frac{dy}{dx}=\ln x+x\cdot\frac1x=\ln x+1$. || Implicit on the left; product rule on the right. || [[Product rule|2:der-1]]
st: $\frac{dy}{dx}=x^x(\ln x+1)$. || Multiply by $y=x^x$. || [[Logarithmic differentiation|3:3b:pf-logd]]
chk: At $x=1$: $1\cdot(0+1)=1$. Numerically, $\frac{1.001^{1.001}-1}{0.001}\approx1.001$. ✓
ex: A tangent line on a cubic curve || The point $(3,1)$ is on the curve $x^2y+y^3=10$. Find $\frac{dy}{dx}$ there and write the tangent line.
plan: Differentiate both sides with respect to $x$. The term $x^2y$ is a product, so it needs the product rule, and every $y$ term gets a $\frac{dy}{dx}$.
st: Check the point: $3^2(1)+1^3=10$. ✓ || The point has to be on the curve before its slope means anything. || Substitution
st: $2xy+x^2\frac{dy}{dx}+3y^2\frac{dy}{dx}=0$. || Product rule on $x^2y$: $(x^2)'y+x^2y'$. Chain rule on $y^3$. The constant $10$ gives $0$. || [[Implicit differentiation|3:3b:pf-imp]]
st: $\frac{dy}{dx}\left(x^2+3y^2\right)=-2xy$, so $\frac{dy}{dx}=\dfrac{-2xy}{x^2+3y^2}$. || Collect the $\frac{dy}{dx}$ terms on one side and factor it out. || Algebra
st: At $(3,1)$: $\frac{dy}{dx}=\dfrac{-6}{9+3}=-\frac12$. Tangent: $y=1-\frac12(x-3)$. || Both coordinates go in, because the slope depends on $x$ and $y$. || [[Tangent lines|2:2c:pf-tan]]
chk: Solving $9y+y^3=10$ numerically for $x$ just above and just below $3$ gives a slope of $-0.5000$. ✓
ex: Horizontal and vertical tangents || On the curve $x^2-xy+y^2=3$, find every point with a horizontal tangent and every point with a vertical tangent.
plan: Find $\frac{dy}{dx}$ as a fraction. Horizontal: top $=0$. Vertical: bottom $=0$. Each condition gives a line; intersect it with the curve to get actual points.
st: $2x-\left(y+x\frac{dy}{dx}\right)+2y\frac{dy}{dx}=0$. || The product rule on $xy$ gives $y+x\frac{dy}{dx}$, and the minus sign applies to all of it. || [[Implicit differentiation|3:3b:pf-imp]]
st: $\frac{dy}{dx}(2y-x)=y-2x$, so $\frac{dy}{dx}=\dfrac{y-2x}{2y-x}$. || Collect and solve. || Algebra
st: Horizontal: $y-2x=0$, so $y=2x$. In the curve: $x^2-2x^2+4x^2=3$, so $x^2=1$. Points: $(1,2)$ and $(-1,-2)$. || The top is $0$ only on the line $y=2x$, and the point must also be on the curve. || [[Horizontal and vertical tangents|3:3b:pf-imp]]
st: Vertical: $2y-x=0$, so $x=2y$. In the curve: $4y^2-2y^2+y^2=3$, so $y^2=1$. Points: $(2,1)$ and $(-2,-1)$. || Same method with the bottom. || [[Horizontal and vertical tangents|3:3b:pf-imp]]
st: At $(1,2)$ and $(-1,-2)$ the bottom is $\pm3\ne0$. At $(2,1)$ and $(-2,-1)$ the top is $\mp3\ne0$. || If top and bottom were both $0$, the formula would say nothing at that point. || Check
chk: The curve is a tilted ellipse, and an ellipse has exactly two horizontal and two vertical tangents. The four points come in opposite pairs, which matches the curve's symmetry through the origin. ✓
ex: Second derivative on an ellipse || On $x^2+4y^2=8$, find $\frac{d^2y}{dx^2}$ in terms of $y$, and its value at $(2,1)$.
plan: Find $\frac{dy}{dx}$, differentiate it with the quotient rule, substitute $\frac{dy}{dx}$ back in, then use the original equation to simplify.
st: $2x+8y\frac{dy}{dx}=0$, so $\frac{dy}{dx}=-\dfrac{x}{4y}$. || Implicit differentiation, then solve. || [[Implicit differentiation|3:3b:pf-imp]]
st: $\frac{d^2y}{dx^2}=-\dfrac{1\cdot4y-x\cdot4\frac{dy}{dx}}{16y^2}=-\dfrac{y-x\frac{dy}{dx}}{4y^2}$. || Quotient rule on $\frac{x}{4y}$. The $y$ in the bottom brings a $\frac{dy}{dx}$. Then divide top and bottom by $4$. || [[Second derivative, implicitly|3:3b:pf-imp2]]
st: $y-x\left(-\dfrac{x}{4y}\right)=\dfrac{4y^2+x^2}{4y}=\dfrac{8}{4y}=\dfrac2y$. || Substitute $\frac{dy}{dx}$, then $x^2+4y^2=8$ from the curve. || [[Second derivative, implicitly|3:3b:pf-imp2]]
st: $\frac{d^2y}{dx^2}=-\dfrac{2/y}{4y^2}=-\dfrac{1}{2y^3}$. At $(2,1)$: $-\frac12$. || Simplify, then put in $y=1$. || Algebra
chk: The top half is $y=\frac12\sqrt{8-x^2}$. Differentiating that twice directly and putting in $x=2$ also gives $-\frac12$. Negative on the top half means concave down, as an ellipse's top should be. ✓
ex: A variable base and a variable power || Find $\frac{dy}{dx}$ for $y=x^{\sin x}$, $x>0$, and its value at $x=\frac\pi2$.
plan: The base and the exponent both change with $x$. The power rule needs a constant exponent and the exponential rule needs a constant base, so take $\ln$ first.
st: $\ln y=\sin x\cdot\ln x$. || $\ln\left(b^p\right)=p\ln b$ brings the exponent down as a factor. || [[Logarithmic differentiation|3:3b:pf-logd]]
st: $\frac1y\frac{dy}{dx}=\cos x\ln x+\dfrac{\sin x}{x}$. || Implicit on the left. Product rule on the right. || [[Product rule|2:der-1]]
st: $\frac{dy}{dx}=x^{\sin x}\left(\cos x\ln x+\dfrac{\sin x}{x}\right)$. || Multiply by $y$, and write $y$ as the original function. || [[Logarithmic differentiation|3:3b:pf-logd]]
st: At $x=\frac\pi2$: $\cos\frac\pi2=0$ and $\sin\frac\pi2=1$, so $\frac{dy}{dx}=\frac\pi2\left(0+\frac{2}{\pi}\right)=1$. || Put in the value at the end, after the formula is done. || Substitution
chk: A numerical slope estimate at $x=\frac\pi2$ gives $0.99999\ldots$ ✓
ex: A messy product, the easy way || Find $\frac{dy}{dx}$ at $x=1$ for $y=\dfrac{x^2(x+1)^3}{\sqrt{x^2+3}}$.
plan: Three factors would need the product rule twice and the quotient rule once. Taking $\ln$ turns that into a sum of three simple terms.
st: $y(1)=\dfrac{1\cdot8}{2}=4$. || You'll need $y$ itself at the end, so find it now. || Substitution
st: $\ln y=2\ln x+3\ln(x+1)-\frac12\ln\left(x^2+3\right)$. || Log rules: products become sums, quotients become differences, powers become factors. || [[Logarithmic differentiation|3:3b:pf-logd]]
st: $\frac1y\frac{dy}{dx}=\dfrac2x+\dfrac{3}{x+1}-\dfrac{x}{x^2+3}$. || Each $\ln$ term: (inside)$'$ over (inside). The last one is $\frac12\cdot\frac{2x}{x^2+3}$. || [[Chain rule|3:der-0]]
st: At $x=1$: $\frac1y\frac{dy}{dx}=2+\frac32-\frac14=\frac{13}{4}$, so $\frac{dy}{dx}=4\cdot\frac{13}{4}=13$. || Multiply by $y(1)=4$. || [[Logarithmic differentiation|3:3b:pf-logd]]
chk: A numerical slope estimate at $x=1$ gives $13.000$. ✓
link: Back to Topic 1: every $y$ term is a composition, so the chain rule does all the work.
link: Ahead to Topic 3: inverse functions are differentiated implicitly.
link: Ahead to Unit 4: related rates are implicit differentiation with respect to time.
link: Ahead to Unit 5: AP's "implicit relations" questions ask where curves like these have extrema.
quiz: On the curve $xy=6$, what is $\frac{dy}{dx}$ at $(2,3)$? || $-\frac23$ || *$-\frac32$ || $\frac32$ || $-6$ || Product rule: $y+x\frac{dy}{dx}=0$, so $\frac{dy}{dx}=-\frac yx=-\frac32$. Check: $y=\frac6x$ gives $-\frac6{x^2}=-\frac64$.
myth: "In implicit differentiation, $\frac{d}{dx}y^2=2y$." || That's what you'd do with $x^2$. || $y$ depends on $x$, so $y^2$ is a composition. Chain rule: $2y\frac{dy}{dx}$. Only $x$ skips the extra factor, because $\frac{dx}{dx}=1$.
myth: "$\frac{d}{dx}(xy)=\frac{dy}{dx}$." || It looks like $x$ is a constant multiple. || $x$ is the variable, not a constant. $xy$ is a product of two functions of $x$, so it's $y+x\frac{dy}{dx}$.
sum: Differentiate both sides; every $y$ term picks up $\frac{dy}{dx}$. Then solve for $\frac{dy}{dx}$. ¶ Tangents: horizontal where the top is $0$, vertical where the bottom is $0$, at points on the curve. ¶ $\frac{d^2y}{dx^2}$: differentiate again, then substitute $\frac{dy}{dx}$. ¶ Log differentiation: $\ln$ first, for products, quotients and variable exponents.
check: On the circle $x^2+y^2=25$, implicit differentiation gives $\frac{dy}{dx}=-\frac xy$. What does it say at $(0,5)$ and at $(5,0)$? || At $(0,5)$ the slope is $0$: the flat top of the circle. At $(5,0)$ you'd divide by zero: a vertical tangent at the right edge.
check: Why does differentiating a $y$ term attach $\frac{dy}{dx}$, while $x$ terms don't get anything extra? || $y$ is a function of $x$, so the chain rule applies to it. The derivative of $x$ with respect to itself is $1$, so the extra factor is invisible.

### 3c
book: 3.10 Derivatives of Inverse Trigonometric Functions · 3.9 Derivatives of Logarithmic and Exponential Functions
line: The slope of an inverse is the reciprocal of the original slope at the matching point.
goal: Find $(f^{-1})'(a)$ from values of $f$ and $f'$ ¶ Derive $\frac{d}{dx}\ln x$ and the inverse trig derivatives ¶ Use the inverse trig derivatives with the chain rule
words: inverse function || $f^{-1}$ undoes $f$: $f^{-1}(b)=a$ exactly when $f(a)=b$
words: one-to-one || each output comes from only one input; needed for an inverse
words: arcsin, arctan || inverse sine and inverse tangent: $\arcsin x$ is the angle in $\left[-\frac\pi2,\frac\pi2\right]$ with sine $x$
ih: Mirror images
ip: Inverse functions undo each other, so their graphs are mirror images across the line $y=x$. Mirroring swaps $x$ and $y$, so it swaps rise and run. A tangent line with slope $\frac{\text{rise}}{\text{run}}$ on $f$ becomes one with slope $\frac{\text{run}}{\text{rise}}$ on $f^{-1}$. ¶ The catch is the matching point. The point $(a,b)$ on $f$ becomes $(b,a)$ on $f^{-1}$. So the slope of $f^{-1}$ at $x=b$ comes from the slope of $f$ at $x=a$.
box: Derivative of an inverse function || If $f$ is differentiable and one-to-one, $g=f^{-1}$, and $f'(g(x))\ne0$, then ¶ $\displaystyle g'(x)=\frac{1}{f'(g(x))}$. ¶ At a point: if $f(a)=b$, then $(f^{-1})'(b)=\frac{1}{f'(a)}$.
id: thm-0
ph: Why it's true
prf: $f(g(x))=x$ for every $x$ in the domain of $g$. || That's what "inverse" means.
prf: Differentiate both sides: $f'(g(x))\cdot g'(x)=1$. || [[The chain rule|3:der-0]] on the left; $\frac{d}{dx}x=1$ on the right.
prf: Solve: $g'(x)=\frac{1}{f'(g(x))}$. || Divide, which needs $f'(g(x))\ne0$.
break: $f'$ can't be $0$ at the matching point. $f(x)=x^3$ has $f'(0)=0$ (a horizontal tangent), so its inverse $\sqrt[3]x$ has a vertical tangent at $0$ and no derivative there.
break: $f$ has to be one-to-one to have an inverse. $x^2$ on all real numbers has none; you restrict it to $x\ge0$ to get $\sqrt x$.
exam: A table gives values of $f$ and $f'$, and you're asked for $(f^{-1})'(k)$. First find the $x$ with $f(x)=k$, then take $\frac{1}{f'(x)}$. Using $f'(k)$ is the classic wrong answer.
box: The natural log, again || $\dfrac{d}{dx}\ln x=\dfrac1x$, because $\ln$ is the inverse of $e^x$.
id: der-1
prf: $y=\ln x$ means $e^y=x$. || The definition of $\ln$.
prf: Differentiate both sides with respect to $x$: $e^y\frac{dy}{dx}=1$. || [[Implicit differentiation|3:3b:pf-imp]]
prf: So $\frac{dy}{dx}=\frac{1}{e^y}=\frac1x$. || $e^y=x$.
prf: The others follow: $\log_ax=\frac{\ln x}{\ln a}$ gives $\frac{1}{x\ln a}$, and $a^x=e^{x\ln a}$ gives $a^x\ln a$ by the chain rule. || [[Other bases|2:2f:pf-base]]
box: Inverse trig derivatives || $\dfrac{d}{dx}\arcsin x=\dfrac{1}{\sqrt{1-x^2}}\qquad\dfrac{d}{dx}\arccos x=-\dfrac{1}{\sqrt{1-x^2}}$ ¶ $\dfrac{d}{dx}\arctan x=\dfrac{1}{1+x^2}\qquad\dfrac{d}{dx}\text{arccot}\,x=-\dfrac{1}{1+x^2}$ ¶ $\dfrac{d}{dx}\text{arcsec}\,x=\dfrac{1}{|x|\sqrt{x^2-1}}\qquad\dfrac{d}{dx}\text{arccsc}\,x=-\dfrac{1}{|x|\sqrt{x^2-1}}$
id: der-2
ph: Why the arctan and arcsin formulas are true
prf: $y=\arctan x$ means $\tan y=x$, with $-\frac\pi2<y<\frac\pi2$. || The definition of $\arctan$.
prf: Differentiate: $\sec^2y\cdot\frac{dy}{dx}=1$, so $\frac{dy}{dx}=\frac{1}{\sec^2y}$. || [[Implicit differentiation|3:3b:pf-imp]]
prf: $\sec^2y=1+\tan^2y=1+x^2$, so $\frac{dy}{dx}=\frac{1}{1+x^2}$. || Pythagorean identity, then $\tan y=x$.
prf: $y=\arcsin x$ means $\sin y=x$ with $-\frac\pi2\le y\le\frac\pi2$. Differentiate: $\cos y\cdot y'=1$, so $y'=\frac{1}{\cos y}$. || The same method.
prf: On that interval $\cos y\ge0$, so $\cos y=\sqrt{1-\sin^2y}=\sqrt{1-x^2}$. || Choose the positive root because the angle is in quadrant I or IV.
prf: The "co" versions are negatives because $\arccos x=\frac\pi2-\arcsin x$, and similarly for the others. || Complementary angles.
exam: AP mostly uses $\arcsin$ and $\arctan$, especially backward in Unit 6: $\int\frac{dx}{1+x^2}=\arctan x+C$.
ex: Inverse from a table || $f(1)=4$, $f'(1)=2$, $f(4)=7$, $f'(4)=5$. $g$ is the inverse of $f$. Find $g'(4)$.
plan: $g'(4)=\frac{1}{f'(g(4))}$. First find $g(4)$: the $x$ with $f(x)=4$.
st: $f(1)=4$, so $g(4)=1$. || Inverse: swap input and output. || [[Inverse derivative|3:thm-0]]
st: $g'(4)=\frac{1}{f'(1)}=\frac12$. || The reciprocal of $f$'s slope at the matching point. || [[Inverse derivative|3:thm-0]]
chk: $f'(4)=5$ is a trap: it's the slope of $f$ at $x=4$, which matches the point $(7,4)$ on $g$, not $(4,1)$. ✓
ap: "$g(4)=1$ since $f(1)=4$. So $g'(4)=\frac{1}{f'(g(4))}=\frac{1}{f'(1)}=\frac12$."
ex: Inverse without solving || $f(x)=x^3+2x+1$. Find $(f^{-1})'(4)$.
plan: Solving $y=x^3+2x+1$ for $x$ is hard. Instead, find the $x$ with $f(x)=4$ by inspection, then use the reciprocal.
st: $f(1)=1+2+1=4$, so $f^{-1}(4)=1$. || Try small whole numbers. || [[Inverse derivative|3:thm-0]]
st: $f'(x)=3x^2+2$, so $f'(1)=5$. || Power rule. || [[Power rule|2:der-0]]
st: $(f^{-1})'(4)=\frac15$. || Reciprocal at the matching point. || [[Inverse derivative|3:thm-0]]
chk: $f'(x)=3x^2+2>0$ everywhere, so $f$ is increasing and one-to-one: the inverse exists. ✓
ex: Inverse trig with the chain rule || Find $\frac{d}{dx}\arctan(2x)$ and $\frac{d}{dx}\arcsin\left(\sqrt x\right)$.
plan: Use the inverse trig derivative on the outside, with the chain rule for the inside.
st: $\frac{d}{dx}\arctan(2x)=\frac{1}{1+(2x)^2}\cdot2=\frac{2}{1+4x^2}$. || Outside: $\frac{1}{1+u^2}$. Inside: $2x$, derivative $2$. || [[Inverse trig derivatives|3:der-2]]
st: $\frac{d}{dx}\arcsin\sqrt x=\frac{1}{\sqrt{1-x}}\cdot\frac{1}{2\sqrt x}=\frac{1}{2\sqrt{x(1-x)}}$. || Outside: $\frac{1}{\sqrt{1-u^2}}$ with $u^2=x$. Inside: $\sqrt x$, derivative $\frac{1}{2\sqrt x}$. || [[Chain rule|3:der-0]]
chk: Both derivatives are positive, as they should be: $\arctan$ and $\arcsin$ are increasing, and so are $2x$ and $\sqrt x$. ✓
ex: Inverse of a function with a trig term || $f(x)=2x+\cos x$. Explain why $f$ has an inverse, and find $(f^{-1})'(1)$.
plan: Show $f'>0$, so $f$ is one-to-one. Then find the input with output $1$ by inspection, and take the reciprocal slope there.
st: $f'(x)=2-\sin x\ge2-1=1>0$. || $\sin x$ is never more than $1$, so $f$ is always increasing, never repeats an output, and has an inverse. || [[Inverse derivative|3:thm-0]]
st: $f(0)=0+\cos0=1$, so $f^{-1}(1)=0$. || Try an easy input. You can't solve $2x+\cos x=1$ with algebra, and you don't need to. || [[Inverse derivative|3:thm-0]]
st: $(f^{-1})'(1)=\dfrac{1}{f'(0)}=\dfrac{1}{2-\sin0}=\dfrac12$. || Reciprocal of $f$'s slope at the matching point $x=0$. || [[Inverse derivative|3:thm-0]]
chk: Solving $2s+\cos s=v$ numerically for $v$ just above and below $1$ gives a slope of $0.5000$. ✓
ex: Tangent line to an inverse || $f$ is one-to-one and differentiable, with $f(3)=-1$, $f'(3)=4$, $f(-1)=5$ and $f'(-1)=2$. Let $g=f^{-1}$. Write the tangent line to $g$ at $x=-1$.
plan: A tangent line needs a point and a slope. The point is $\left(-1,g(-1)\right)$. The slope is $g'(-1)$, the reciprocal of $f'$ at the matching input.
st: $f(3)=-1$, so $g(-1)=3$. The point is $(-1,3)$. || Inverse: swap input and output. || [[Inverse derivative|3:thm-0]]
st: $g'(-1)=\dfrac{1}{f'(g(-1))}=\dfrac{1}{f'(3)}=\dfrac14$. || Use $f'$ at $3$, the matching input. || [[Inverse derivative|3:thm-0]]
st: $y=3+\frac14(x+1)$. || Point-slope form. || [[Tangent lines|2:2c:pf-tan]]
chk: The trap is $f'(-1)=2$: it's a slope of $f$ at $x=-1$, which has nothing to do with $g$ at $x=-1$. On $f$, the tangent at $(3,-1)$ has slope $4$; reflecting across $y=x$ gives the point $(-1,3)$ and slope $\frac14$. ✓
ap: "$g(-1)=3$ since $f(3)=-1$, so $g'(-1)=\frac{1}{f'(3)}=\frac14$, and the tangent line is $y=3+\frac14(x+1)$."
ex: Three inverse trig derivatives || Find $\frac{d}{dx}\arctan\left(e^x\right)$, $\frac{d}{dx}\arcsin\left(\frac x2\right)$ and $\frac{d}{dx}\arccos\left(x^2\right)$.
plan: Each one is an inverse trig function of an inside. Use the inverse trig formula with $u$ in place of $x$, then multiply by $u'$.
st: $\frac{d}{dx}\arctan\left(e^x\right)=\dfrac{1}{1+\left(e^x\right)^2}\cdot e^x=\dfrac{e^x}{1+e^{2x}}$. || Outside $\frac{1}{1+u^2}$ with $u=e^x$, times $u'=e^x$. || [[Inverse trig derivatives|3:der-2]]
st: $\frac{d}{dx}\arcsin\left(\frac x2\right)=\dfrac{1}{\sqrt{1-\frac{x^2}{4}}}\cdot\dfrac12=\dfrac{1}{\sqrt{4-x^2}}$. || Outside $\frac{1}{\sqrt{1-u^2}}$, inside derivative $\frac12$. Then $\frac12\cdot\frac{1}{\sqrt{(4-x^2)/4}}=\frac12\cdot\frac{2}{\sqrt{4-x^2}}$. || [[Inverse trig derivatives|3:der-2]]
st: $\frac{d}{dx}\arccos\left(x^2\right)=-\dfrac{1}{\sqrt{1-x^4}}\cdot2x=-\dfrac{2x}{\sqrt{1-x^4}}$. || The arccos formula has a minus sign. $\left(x^2\right)^2=x^4$. || [[Inverse trig derivatives|3:der-2]]
chk: Read backward, the middle result says $\int\frac{dx}{\sqrt{4-x^2}}=\arcsin\frac x2+C$, the form you'll use in Unit 6. Each derivative also lives where its function does: $\arcsin\frac x2$ needs $|x|\le2$, and $\frac{1}{\sqrt{4-x^2}}$ is defined for $|x|<2$. ✓
ex: Log rules first || Find $\frac{d}{dx}\ln\left(\dfrac{\sqrt{x^2+1}}{x}\right)$ for $x>0$.
plan: Differentiating the quotient inside the $\ln$ is messy. Split the $\ln$ with log rules first, then each piece is a quick chain rule.
st: $\ln\left(\dfrac{\sqrt{x^2+1}}{x}\right)=\frac12\ln\left(x^2+1\right)-\ln x$. || $\ln\frac AB=\ln A-\ln B$ and $\ln\sqrt A=\frac12\ln A$. || [[Logarithmic differentiation|3:3b:pf-logd]]
st: $\frac12\cdot\dfrac{2x}{x^2+1}-\dfrac1x=\dfrac{x}{x^2+1}-\dfrac1x$. || $\frac{d}{dx}\ln u=\frac{u'}{u}$. || [[Derivative of $\ln x$|3:der-1]]
st: $\dfrac{x^2-\left(x^2+1\right)}{x\left(x^2+1\right)}=-\dfrac{1}{x\left(x^2+1\right)}$. || Common denominator. || Algebra
chk: The inside $\sqrt{1+\frac1{x^2}}$ shrinks as $x$ grows, so the $\ln$ should decrease. The answer is negative for every $x>0$. ✓
ex: Bases other than $e$ || Find $\frac{d}{dx}\log_2\left(x^3+1\right)$ and $\frac{d}{dx}3^{x^2}$, then evaluate both at $x=1$.
plan: Both are the $e$ and $\ln$ rules with a constant $\ln a$ attached, plus the chain rule for the inside.
st: $\frac{d}{dx}\log_2\left(x^3+1\right)=\dfrac{3x^2}{\left(x^3+1\right)\ln2}$. || $\frac{d}{dx}\log_au=\frac{u'}{u\ln a}$, with $u=x^3+1$. || [[Other bases|2:2f:pf-base]]
st: $\frac{d}{dx}3^{x^2}=3^{x^2}\ln3\cdot2x$. || $\frac{d}{dx}a^u=a^u\ln a\cdot u'$, with $u=x^2$. || [[Other bases|2:2f:pf-base]]
st: At $x=1$: $\dfrac{3}{2\ln2}\approx2.164$ and $3\ln3\cdot2=6\ln3\approx6.592$. || Put in $x=1$. || Substitution
chk: Writing $\log_2u=\frac{\ln u}{\ln 2}$ and $3^{x^2}=e^{x^2\ln3}$ and differentiating those gives the same two formulas. ✓
link: Back to Topic 2: every inverse derivative here comes from implicit differentiation.
link: Ahead to Unit 6: $\int\frac{dx}{1+x^2}=\arctan x+C$ and $\int\frac{dx}{\sqrt{1-x^2}}=\arcsin x+C$.
quiz: $f(2)=5$ and $f'(2)=3$. What is the slope of $f^{-1}$ at $x=5$? || $3$ || $\frac15$ || *$\frac13$ || $-\frac13$ || The point $(2,5)$ on $f$ is $(5,2)$ on $f^{-1}$. Reflection swaps rise and run, so the slope there is $\frac13$.
myth: "$f^{-1}(x)$ means $\frac{1}{f(x)}$." || A $-1$ exponent means reciprocal everywhere else. || For functions, $f^{-1}$ is the undo function. $\sin^{-1}x$ is $\arcsin x$, not $\csc x$. Mixing these up is also why people get $(f^{-1})'$ wrong.
myth: "$(f^{-1})'(b)=\frac{1}{f'(b)}$." || The reciprocal is right, so it seems the point should be too. || The slope must come from the matching point: if $f(a)=b$, use $f'(a)$. The input $b$ to $f^{-1}$ is an output of $f$.
sum: $(f^{-1})'(b)=\frac{1}{f'(a)}$ where $f(a)=b$: reciprocal slope at the matching point. ¶ $\frac{d}{dx}\ln x=\frac1x$ because $\ln$ undoes $e^x$. ¶ $\frac{d}{dx}\arcsin x=\frac{1}{\sqrt{1-x^2}}$ and $\frac{d}{dx}\arctan x=\frac{1}{1+x^2}$, from implicit differentiation.
check: $f(2)=7$ and $f'(2)=4$. What is the slope of $f^{-1}$ at $x=7$? Why not at $x=2$? || $\frac14$. The point $(2,7)$ on $f$ becomes $(7,2)$ on $f^{-1}$, so the inverse's slope at $x=7$ is the reciprocal of $f$'s slope at $x=2$.
check: Why is $\frac{d}{dx}\arcsin x$ undefined at $x=\pm1$? || There $\sin y=\pm1$, so $y=\pm\frac\pi2$ where sine has a horizontal tangent. Reflected, that becomes a vertical tangent on $\arcsin$.

### 3d
book: 3.3 Rules of Differentiation
line: The derivative of the derivative, and what it measures.
goal: Find second and higher derivatives ¶ Read $f''$ as the rate of change of the rate of change ¶ Spot patterns in repeated derivatives
words: second derivative || $f''(x)$, or $\frac{d^2y}{dx^2}$: the derivative of $f'$
words: acceleration || the second derivative of position: how fast velocity changes
words: $n$th derivative || $f^{(n)}(x)$: differentiate $n$ times
ih: Rates of rates
ip: The derivative is a function, so it has its own derivative. If $s(t)$ is position, $s'(t)$ is velocity, and $s''(t)$ is acceleration: how fast the velocity changes. ¶ On a graph, $f''$ tells you how the slope is changing. When $f''>0$ the slopes are increasing, and the graph bends upward. Unit 5 builds on this.
box: Higher-order derivatives || $f''(x)=\frac{d}{dx}f'(x)$, written $\frac{d^2y}{dx^2}$. ¶ $f'''(x)$, then $f^{(4)}(x)$, $f^{(5)}(x)$, and so on. ¶ Units of $f''$: (units of $f$) per (unit of $x$) per (unit of $x$).
id: pf-high
prf: $f'$ is a function of $x$, so you can find its rate of change with the same rules. || [[The derivative as a function|2:2a:pf-func]]
prf: The notation $\frac{d^2y}{dx^2}$ means $\frac{d}{dx}\left(\frac{dy}{dx}\right)$: the operator $\frac{d}{dx}$ applied twice. || The $2$'s are not exponents; they count the derivatives.
prf: Each derivative divides by another unit of $x$. || Velocity in m/s, acceleration in m/s per s, or m/s².
box: Patterns in repeated derivatives || $\frac{d^n}{dx^n}e^{kx}=k^ne^{kx}$ ¶ $\sin x$ cycles every four: $\sin\to\cos\to-\sin\to-\cos\to\sin$. ¶ A polynomial of degree $n$ has $f^{(n+1)}=0$.
id: pf-pattern
prf: Each derivative of $e^{kx}$ multiplies by $k$. || [[Chain rule|3:der-0]] with inside $kx$.
prf: Four derivatives of $\sin$ return to $\sin$: $\cos x$, then $-\sin x$, then $-\cos x$, then $\sin x$. || [[Sine and cosine derivatives|2:der-3]]
prf: Each derivative lowers a polynomial's degree by $1$. After $n$ steps it's a constant, and one more gives $0$. || [[Power rule|2:der-0]]
exam: Unit 10's Taylor polynomials use these patterns constantly: you'll need $f^{(n)}(0)$ for $e^x$, $\sin x$ and $\cos x$.
ex: A second derivative || Find $f''(x)$ for $f(x)=x\ln x$.
plan: Differentiate twice.
st: $f'(x)=\ln x+x\cdot\frac1x=\ln x+1$. || Product rule. || [[Product rule|2:der-1]]
st: $f''(x)=\frac1x$. || The derivative of $\ln x$; the constant gives $0$. || [[Higher derivatives|3:3d:pf-high]]
chk: For $x>0$, $f''>0$, so the graph of $x\ln x$ bends upward everywhere on its domain, which a calculator graph confirms. ✓
ex: Position to acceleration || A particle's position is $s(t)=t^3-6t^2+9t$ meters at time $t$ seconds. Find its velocity and acceleration at $t=2$, with units.
plan: Velocity is $s'$; acceleration is $s''$.
st: $v(t)=s'(t)=3t^2-12t+9$, so $v(2)=12-24+9=-3$ m/s. || The first derivative. || [[Higher derivatives|3:3d:pf-high]]
st: $a(t)=s''(t)=6t-12$, so $a(2)=0$ m/s². || The second derivative. || [[Higher derivatives|3:3d:pf-high]]
st: At $t=2$ the particle moves in the negative direction at $3$ m/s, and its velocity isn't changing at that instant. || Interpret the signs. || Unit 4: straight-line motion
chk: $v(t)=3(t-1)(t-3)$ has its lowest value at $t=2$, halfway between its zeros. That's exactly where $a=v'=0$. ✓
ex: A pattern || Find $\frac{d^{50}}{dx^{50}}\cos x$ and $\frac{d^{10}}{dx^{10}}e^{-2x}$.
plan: Use the cycle of four for cosine and the $k^n$ pattern for the exponential.
st: $\cos x$ returns to itself every $4$ derivatives. $50=4\cdot12+2$, so the $50$th derivative equals the $2$nd: $-\cos x$. || $\cos\to-\sin\to-\cos\to\sin\to\cos$. || [[Patterns|3:3d:pf-pattern]]
st: $\frac{d^{10}}{dx^{10}}e^{-2x}=(-2)^{10}e^{-2x}=1024e^{-2x}$. || Each derivative multiplies by $-2$. || [[Patterns|3:3d:pf-pattern]]
chk: An even number of factors of $-2$ is positive. ✓
ex: Second derivative with the chain rule || $f(x)=e^{-x^2}$. Find $f''(x)$ and $f''(0)$.
plan: The first derivative needs the chain rule. It comes out as a product, so the second derivative needs the product rule.
st: $f'(x)=e^{-x^2}\cdot(-2x)=-2x\,e^{-x^2}$. || Outside $e^u$, inside $-x^2$. || [[Chain rule|3:der-0]]
st: $f''(x)=-2\cdot e^{-x^2}+(-2x)\cdot\left(-2x\,e^{-x^2}\right)$. || Product rule on $(-2x)\cdot e^{-x^2}$, reusing $f'$ for the derivative of $e^{-x^2}$. || [[Product rule|2:der-1]]
st: $f''(x)=e^{-x^2}\left(4x^2-2\right)$, so $f''(0)=-2$. || Factor out $e^{-x^2}$. || [[Higher derivatives|3:3d:pf-high]]
chk: $e^{-x^2}$ is the bell curve, which peaks at $x=0$, so it should be concave down there: $f''(0)<0$. ✓
ex: Second derivative from a table || $h(x)=f\left(x^2\right)$. $f'(4)=3$ and $f''(4)=-1$. Find $h''(2)$.
plan: Find $h'(x)$ with the chain rule. It's a product of two functions of $x$, so $h''$ needs the product rule, and the chain rule again inside it.
st: $h'(x)=f'\left(x^2\right)\cdot2x$. || Outside $f$, inside $x^2$. || [[Chain rule|3:der-0]]
st: $h''(x)=f''\left(x^2\right)\cdot2x\cdot2x+f'\left(x^2\right)\cdot2=4x^2f''\left(x^2\right)+2f'\left(x^2\right)$. || Product rule on $f'\left(x^2\right)\cdot2x$. The derivative of $f'\left(x^2\right)$ is $f''\left(x^2\right)\cdot2x$, by the chain rule again. || [[Product rule|2:der-1]]
st: $h''(2)=4(4)f''(4)+2f'(4)=16(-1)+2(3)=-10$. || At $x=2$, the inside is $x^2=4$, so read $f'$ and $f''$ at $4$. || [[Higher derivatives|3:3d:pf-high]]
chk: The common slip is $h''(x)=f''\left(x^2\right)\cdot2x$, which forgets the product rule and gives $-4$. Testing with a real function, $f(x)=3(x-4)-\frac12(x-4)^2$, gives $h''(2)=-10$. ✓
ex: Patterns for a high derivative || Find $\frac{d^{25}}{dx^{25}}\sin(3x)$, and find $f^{(5)}(1)$ for $f(x)=\ln x$.
plan: For $\sin(3x)$, each derivative multiplies by $3$, and the trig part cycles every four. For $\ln x$, take a few derivatives and look for the pattern.
st: The trig part goes $\sin\to\cos\to-\sin\to-\cos\to\sin$. $25=4\cdot6+1$, so it lands where the $1$st derivative does: $\cos(3x)$. || Only the remainder after dividing by $4$ matters. || [[Patterns|3:3d:pf-pattern]]
st: $\frac{d^{25}}{dx^{25}}\sin(3x)=3^{25}\cos(3x)$. || Each derivative brings out one factor of $3$ from the inside, so $25$ of them give $3^{25}$. || [[Chain rule|3:der-0]]
st: $f'(x)=x^{-1}$, $f''(x)=-x^{-2}$, $f'''(x)=2x^{-3}$, $f^{(4)}(x)=-6x^{-4}$, $f^{(5)}(x)=24x^{-5}$. || Power rule each time. The exponent brings down $-1,-2,-3,-4$, so the signs alternate and the sizes grow like $1,1,2,6,24$. || [[Power rule|2:der-0]]
st: $f^{(5)}(1)=24$. In general $f^{(n)}(x)=\dfrac{(-1)^{n-1}(n-1)!}{x^n}$. || Put in $x=1$. || [[Patterns|3:3d:pf-pattern]]
chk: Small case: the $1$st derivative of $\sin(3x)$ is $3\cos(3x)$, and $25$ leaves the same remainder as $1$ when divided by $4$. For $\ln x$, the general formula with $n=5$ gives $\frac{(+1)\cdot4!}{x^5}=\frac{24}{x^5}$. Unit 10 uses this $\ln$ pattern to build the series for $\ln x$ around $x=1$. ✓
link: Back to Topic 2: second derivatives of implicit curves.
link: Ahead to Unit 4: acceleration is the second derivative of position.
link: Ahead to Unit 5: the sign of $f''$ gives concavity and the second derivative test.
link: Ahead to Unit 10: Taylor polynomials are built from $f(0),f'(0),f''(0),\dots$
quiz: $s(t)=4t^2-t^3$. What is the acceleration at $t=1$? || $5$ || *$2$ || $3$ || $-6$ || $s'(t)=8t-3t^2$ and $s''(t)=8-6t$, so $s''(1)=2$.
myth: "$\frac{d^2y}{dx^2}$ means $\left(\frac{dy}{dx}\right)^2$." || The $2$ looks like an exponent. || It means differentiate twice. For $y=x^2$, $\frac{d^2y}{dx^2}=2$, while $\left(\frac{dy}{dx}\right)^2=4x^2$.
myth: "If $f'(a)=0$ then $f''(a)=0$." || Zero seems like it should stay zero. || $f'$ can pass through $0$ while changing. $x^2$ has $f'(0)=0$ and $f''(0)=2$.
sum: $f''$ is the derivative of $f'$: the rate of change of the rate of change. ¶ Position, velocity, acceleration: $s$, $s'$, $s''$. ¶ Patterns: $e^{kx}$ gains a factor $k$ each time; $\sin$ and $\cos$ cycle every four; polynomials end at $0$.
check: What does $f''>0$ tell you about the slopes of $f$? || The slopes are increasing, so the graph bends upward.
check: A car's velocity is positive and its acceleration is negative. What's happening? || It's moving forward and slowing down.

## 4
book: Chapter 3 (3.6, 3.11) · Chapter 4 (4.5, 4.7)
q: Now that you can measure an instantaneous rate, what does it mean in the real world, and how can one known rate tell you another? If a balloon's radius grows at 2 cm/s, how fast is its volume growing?
map: This unit puts derivatives to work. First you learn to say what a derivative means in context, with units (Topic 1), and to describe motion along a line with position, velocity and acceleration (Topic 2). Then you link rates through an equation (Topic 3). Last, you use the tangent line to estimate values (Topic 4) and to compute limits that start as $\frac00$ or $\frac\infty\infty$ (Topic 5).
group: Rates in the real world || 4a 4b
group: Linked rates || 4c
group: The tangent line at work || 4d 4e
link: Back to Unit 3: related rates is the chain rule with time as the inside variable.
link: Ahead to Unit 5: concavity tells you whether a tangent-line estimate is too high or too low.
link: Ahead to Unit 7: Euler's method is linearization repeated step after step.
link: Ahead to Unit 8: total distance and displacement come from integrating velocity.
link: Ahead to Unit 10: the tangent line is the degree-1 Taylor polynomial.

### 4a
book: 3.6 Derivatives as Rates of Change
line: A derivative is a rate with units. Say what it means in one full sentence.
goal: Give the units of a derivative ¶ Interpret $f'(a)$ in context: when, which direction, how much, what units ¶ Interpret average rates and second derivatives in context ¶ Use rates in other settings: cost, population, temperature
words: rate of change || how fast an output changes per unit of input
words: marginal || in economics, the derivative: marginal cost $C'(x)$ is about the cost of one more item
words: interpret || say in words, with the time, direction, size and units
ih: Every derivative is a sentence
ip: If $V(t)$ is the water in a tank in gallons and $t$ is in minutes, then $V'(3)=-4$ says: at minute $3$, the volume is decreasing at $4$ gallons per minute. ¶ That sentence has four parts: when ($t=3$ minutes), which way (decreasing, from the sign), how much ($4$), and units (gallons per minute). AP scorers look for all four. ¶ The same derivative can be a speed, a growth rate, a cooling rate or the cost of one more item. The math is identical; only the sentence changes.
box: Interpreting a derivative || If $y=f(x)$, then $f'(a)$ has units (units of $y$) per (unit of $x$). ¶ "At $x=a$, $y$ is increasing (or decreasing) at a rate of $|f'(a)|$ [units of $y$] per [unit of $x$]." ¶ Small changes: $f(a+\Delta x)\approx f(a)+f'(a)\Delta x$. So $f'(a)$ is roughly the change in $y$ when $x$ increases by $1$ unit.
id: pf-ctx
prf: $f'(a)$ is the limit of $\frac{\Delta y}{\Delta x}$, a change in $y$ over a change in $x$. || [[The derivative at a point|2:2a:pf-def]]
prf: A quotient of quantities has units equal to the quotient of their units. || Miles over hours gives miles per hour.
prf: The sign of $f'(a)$ says whether $y$ is rising or falling at that moment. || Positive slope means increasing.
prf: For a small $\Delta x$, $\frac{\Delta y}{\Delta x}\approx f'(a)$, so $\Delta y\approx f'(a)\Delta x$. With $\Delta x=1$, this is the marginal interpretation. || [[Tangent-line approximation|4:der-0]]
exam: Say "the rate at which $y$ changes" for a derivative and "the amount of $y$" for a value. Mixing those up is the most common lost point on interpretation questions. Never say "$y$ is $-4$."
box: Average rates and second derivatives in context || Average rate of change on $[a,b]$: $\frac{f(b)-f(a)}{b-a}$, same units as $f'$. "Over $[a,b]$, $y$ changed by an average of ___ per ___." ¶ $f''(a)$: units of $y$ per unit of $x$ per unit of $x$. "At $x=a$, the rate of change of $y$ is increasing (or decreasing) at ___ per ___ per ___."
id: pf-ctx2
prf: An average rate is a secant slope, and a secant slope is a change in $y$ over a change in $x$. || [[Derivative as a limit of secant slopes|2:2a:pf-def]]
prf: $f''$ is the derivative of $f'$, so it describes how the rate itself is changing. || [[Higher derivatives|3:3d:pf-high]]
ex: Interpret a value || $C(x)$ is the cost, in dollars, of producing $x$ bicycles. $C'(200)=85$. Interpret this.
plan: Units: dollars per bicycle. Positive: cost is increasing. Use the marginal meaning.
st: At a production level of $200$ bicycles, the cost is increasing at a rate of $85$ dollars per bicycle. || When, direction, size, units. || [[Interpreting a derivative|4:4a:pf-ctx]]
st: So the 201st bicycle costs about $85$ dollars to produce. || $C(201)-C(200)\approx C'(200)\cdot1$. || [[Interpreting a derivative|4:4a:pf-ctx]]
chk: Both sentences give the context, the value, the direction and the units. ✓
ex: A table, then an interpretation || A cup of coffee's temperature $H(t)$, in °F, is given at $t=0,3,8$ minutes: $H=190,\,172,\,151$. Estimate $H'(5)$ and interpret it.
plan: $5$ is between $3$ and $8$. Use their secant slope, then say what it means.
st: $H'(5)\approx\frac{H(8)-H(3)}{8-3}=\frac{151-172}{5}=-4.2$. || The nearest points on either side. || [[Estimating from data|2:2a:pf-est]]
st: At $t=5$ minutes, the coffee's temperature is decreasing at about $4.2$ degrees Fahrenheit per minute. || A negative rate means decreasing; drop the minus sign in words. || [[Interpreting a derivative|4:4a:pf-ctx]]
chk: The coffee is cooling, and the rate is negative. ✓
ap: "$H'(5)\approx\frac{151-172}{8-3}=-4.2$. At $t=5$ minutes, the temperature of the coffee is decreasing at approximately $4.2$ °F per minute."
ex: A second derivative in context || $P(t)$ is a town's population, with $t$ in years. $P'(10)=300$ and $P''(10)=-20$. Interpret both.
plan: $P'$: people per year. $P''$: people per year per year.
st: At $t=10$ years, the population is increasing at $300$ people per year. || The first derivative is the growth rate. || [[Interpreting a derivative|4:4a:pf-ctx]]
st: At $t=10$, the growth rate is decreasing at $20$ people per year per year. || The second derivative is how fast the growth rate changes. || [[Second derivatives in context|4:4a:pf-ctx2]]
st: The town is still growing, but more slowly over time. || Positive $P'$, negative $P''$. || Reading signs
chk: $P''<0$ doesn't mean the population shrinks; it means the growth slows. ✓
ex: Average rate, instant rate, estimate || $A(t)$ is the number of acres a wildfire has burned, with $t$ in hours. $A(2)=50$, $A(6)=170$ and $A'(6)=22$. (a) Find the average rate of change of $A$ on $[2,6]$ and interpret it. (b) Interpret $A'(6)=22$. (c) Use $A'(6)$ to estimate $A(6.5)$.
plan: An average rate uses two values of $A$ (a secant slope). An instant rate is $A'$ at one time. The estimate starts at the known value and adds rate times time.
st: (a) $\frac{A(6)-A(2)}{6-2}=\frac{170-50}{4}=30$ acres per hour. || An average rate is (change in $A$) over (change in $t$). Its units are acres over hours, the same as for $A'$. || [[Average rates in context|4:4a:pf-ctx2]]
st: From $t=2$ to $t=6$ hours, the burned area grew by an average of $30$ acres per hour. || An average rate describes a whole interval, so name the interval, not one instant. || [[Average rates in context|4:4a:pf-ctx2]]
st: (b) At $t=6$ hours, the burned area is increasing at a rate of $22$ acres per hour. || A derivative describes one instant. Give all four parts: when, which way (positive means increasing), how much, units. || [[Interpreting a derivative|4:4a:pf-ctx]]
st: (c) $A(6.5)\approx A(6)+A'(6)(0.5)=170+22(0.5)=181$ acres. || Over a short time the rate barely changes, so (rate) $\times$ (time) is about the change in $A$. || [[Tangent-line approximation|4:der-0]]
chk: $30\ne22$ is fine: the fire spread faster on average over $[2,6]$ than it does right at $t=6$. An average and an instant rate answer different questions. ✓
ap: "The average rate of change of $A$ over $2\le t\le6$ is $30$ acres per hour. At time $t=6$ hours, the area burned is increasing at a rate of $22$ acres per hour."
ex: Draining, but more slowly || $h(t)$ is the depth of water in a tank, in feet, with $t$ in minutes. $h'(12)=-0.4$ and $h''(12)=0.05$. Interpret both values. At $t=12$, is the tank draining faster and faster, or more and more slowly?
plan: $h'$ has units feet per minute. $h''$ has units feet per minute per minute. Then compare the signs of $h'$ and $h''$.
st: At $t=12$ minutes, the depth is decreasing at $0.4$ feet per minute. || The negative sign of $h'(12)$ becomes the word "decreasing". In words, drop the minus sign. || [[Interpreting a derivative|4:4a:pf-ctx]]
st: At $t=12$ minutes, the rate of change of the depth is increasing at $0.05$ feet per minute per minute. || $h''$ is the derivative of $h'$, so it talks about the rate, not the depth. Units: $h'$ units per minute. || [[Second derivatives in context|4:4a:pf-ctx2]]
st: $h'(12)<0$ and $h''(12)>0$: the rate is negative and moving up toward $0$. So the tank is draining more and more slowly. || A rate of $-0.4$ that is increasing becomes something like $-0.35$: still draining, but slower. || Reading signs
chk: Same idea as speed in motion: when the rate and its derivative have opposite signs, the size of the rate shrinks. ✓
link: Back to Unit 2: every derivative is a limit of average rates.
link: Ahead to Topic 2: velocity and acceleration are the derivatives you'll interpret most often.
link: Ahead to Unit 8: integrating a rate gives the total change.
quiz: $W(t)$ is the weight of a puppy in pounds, $t$ in weeks. What does $W'(6)=1.5$ mean? || The puppy weighs $1.5$ pounds at week $6$ || The puppy gains $1.5$ pounds over the first $6$ weeks || *At week $6$, the puppy's weight is increasing at $1.5$ pounds per week || The puppy's growth rate increases by $1.5$ each week || A derivative is a rate, not an amount, and it describes one instant. The last choice describes $W''$.
myth: "$f'(a)$ is the change in $f$ from $x=a$ to $x=a+1$." || The marginal interpretation says something close to that. || It's only an approximation, good when $f$ is nearly linear over that step. $f'(a)$ is exact only as an instantaneous rate.
myth: "A negative second derivative means the quantity is decreasing." || Negative sounds like going down. || $f''<0$ means the rate is decreasing. The quantity can still be increasing, just more slowly.
sum: $f'(a)$ has units of $y$ per unit of $x$. ¶ Interpret with four parts: when, which way, how much, units. ¶ An average rate is a secant slope with the same units. ¶ $f''$ describes how the rate itself changes.
check: $T(t)$ is temperature in °F and $t$ is in hours. What does $T'(2)=-3$ mean, as a full sentence? || At $t=2$ hours, the temperature is decreasing at $3$ °F per hour.
check: What are the units of $A''(t)$ if $A$ is area in square meters and $t$ is in seconds? || Square meters per second per second.

### 4b
book: 3.6 Derivatives as Rates of Change
line: Position, velocity, acceleration and speed for motion along a line.
goal: Find velocity and acceleration from position ¶ Tell when a particle moves right or left, or is at rest ¶ Tell when a particle is speeding up or slowing down ¶ Find where a particle changes direction
words: position || $s(t)$ or $x(t)$: where the particle is on the line at time $t$
words: velocity || $v(t)=s'(t)$: rate of change of position; its sign gives the direction
words: speed || $|v(t)|$: how fast, without direction
words: acceleration || $a(t)=v'(t)=s''(t)$: rate of change of velocity
ih: One line, two directions
ip: A particle on a number line can only go right (positive) or left (negative). Its velocity says both: the size is the speed, and the sign is the direction. ¶ When the velocity is $0$ the particle is momentarily at rest. If $v$ changes sign there, it has turned around. ¶ Acceleration is trickier. Negative acceleration does not mean slowing down. It means the velocity is decreasing, and a velocity that goes from $-10$ to $-12$ is decreasing while the particle speeds up.
box: Position, velocity, acceleration || $v(t)=s'(t)$, $\;a(t)=v'(t)=s''(t)$, $\;$speed $=|v(t)|$. ¶ $v>0$: moving right (or up). $v<0$: moving left (or down). $v=0$: at rest. ¶ The particle changes direction where $v$ changes sign.
id: pf-pva
prf: Velocity is the rate of change of position. || [[The derivative as a function|2:2a:pf-func]]
prf: If $v>0$, position is increasing, so the particle moves in the positive direction; if $v<0$, the negative direction. || The sign of a derivative tells you rising or falling.
prf: A particle turns around only where its direction switches, so where $v$ goes from positive to negative or the reverse. || If $v$ is $0$ but doesn't change sign, the particle pauses and keeps going.
box: Speeding up or slowing down || Speeding up: $v$ and $a$ have the same sign. ¶ Slowing down: $v$ and $a$ have opposite signs.
id: pf-speed
prf: Speed is $|v|$, the distance of $v$ from $0$. || The definition of speed.
prf: If $a>0$, $v$ is increasing. When $v>0$, increasing moves it away from $0$, so speed grows. When $v<0$, increasing moves it toward $0$, so speed shrinks. || [[Velocity and acceleration|4:4b:pf-pva]]
prf: If $a<0$, $v$ is decreasing: away from $0$ when $v<0$, toward $0$ when $v>0$. || The same picture, reversed.
prf: In all four cases, speed grows exactly when $v$ and $a$ have the same sign. || Collect the cases.
exam: On free response, justify with both signs: "the particle is speeding up at $t=3$ because $v(3)<0$ and $a(3)<0$."
ex: Directions and turns || $s(t)=t^3-9t^2+24t$ for $t\ge0$. When is the particle moving left? When does it change direction?
plan: Find $v=s'$, find its zeros, and test its sign on each interval.
st: $v(t)=3t^2-18t+24=3(t-2)(t-4)$. || Power rule, then factor. || [[Velocity|4:4b:pf-pva]]
st: $v>0$ on $[0,2)$, $v<0$ on $(2,4)$, $v>0$ on $(4,\infty)$. || Test a point in each interval, for example $t=3$: $3(1)(-1)<0$. || Sign chart
st: Moving left on $2<t<4$. Changes direction at $t=2$ and $t=4$. || Left means $v<0$; turns are sign changes of $v$. || [[Direction|4:4b:pf-pva]]
chk: $s(2)=20$ and $s(4)=16$: the particle goes right to $20$, back left to $16$, then right again. ✓
ex: Speeding up or slowing down || For the same particle, is it speeding up or slowing down at $t=3$? At $t=5$?
plan: Find $a(t)=v'(t)$, then compare the signs of $v$ and $a$.
st: $a(t)=6t-18$. || Derivative of $v$. || [[Acceleration|4:4b:pf-pva]]
st: At $t=3$: $v(3)=-3$ and $a(3)=0$. At that instant the speed is neither increasing nor decreasing. || $a=0$: speed is momentarily not changing. || [[Speeding up or slowing down|4:4b:pf-speed]]
st: At $t=5$: $v(5)=9>0$ and $a(5)=12>0$. Same signs: speeding up. || Compare signs. || [[Speeding up or slowing down|4:4b:pf-speed]]
chk: On $(2,3)$, $v<0$ and $a<0$ (speeding up); on $(3,4)$, $v<0$ and $a>0$ (slowing to the stop at $t=4$). $t=3$ is the switch. ✓
ex: Motion from a graph of velocity || A particle's velocity graph is a line from $v(0)=6$ to $v(5)=-4$. When is it at rest, and is it speeding up at $t=4$?
plan: The line has slope $-2$, so $a=-2$ always. Find where $v=0$, then compare signs at $t=4$.
st: $v(t)=6-2t$, which is $0$ at $t=3$. The particle is at rest at $t=3$. || Line through $(0,6)$ with slope $\frac{-4-6}{5}=-2$. || [[Velocity|4:4b:pf-pva]]
st: At $t=4$: $v=-2<0$ and $a=-2<0$. Same signs: speeding up. || Compare signs. || [[Speeding up or slowing down|4:4b:pf-speed]]
chk: After $t=3$ the particle moves left faster and faster, since the velocity keeps decreasing below $0$. ✓
ex: Motion with trig || A particle moves along the $x$-axis with $x(t)=t-2\sin t$ for $0\le t\le2\pi$. When is it moving left? When does it change direction? Is it speeding up or slowing down at $t=\frac\pi6$? At $t=\frac\pi2$?
plan: Find $v=x'$ and its zeros, and make a sign chart. Then find $a=v'$ and compare the signs of $v$ and $a$ at each time.
st: $v(t)=1-2\cos t$. It is $0$ when $\cos t=\frac12$: $t=\frac\pi3$ and $t=\frac{5\pi}{3}$. || Direction comes from the sign of $v$, and $v$ can only change sign where it is $0$ (it is continuous). || [[Velocity|4:4b:pf-pva]]
st: $v<0$ on $\left(0,\frac\pi3\right)$, $v>0$ on $\left(\frac\pi3,\frac{5\pi}3\right)$, $v<0$ on $\left(\frac{5\pi}3,2\pi\right)$. || Test points: $v\left(\frac\pi6\right)=1-\sqrt3<0$, $v(\pi)=3>0$, $v\left(\frac{11\pi}6\right)=1-\sqrt3<0$. || Sign chart
st: Moving left on $0<t<\frac\pi3$ and $\frac{5\pi}3<t<2\pi$. It changes direction at $t=\frac\pi3$ and $t=\frac{5\pi}3$. || Left means $v<0$. A turn is where $v$ actually changes sign, and it does at both zeros. || [[Direction|4:4b:pf-pva]]
st: $a(t)=2\sin t$. At $t=\frac\pi6$: $v=1-\sqrt3\approx-0.73<0$ and $a=1>0$. Opposite signs: slowing down. || Speed is $|v|$. A positive $a$ pushes a negative $v$ toward $0$. || [[Speeding up or slowing down|4:4b:pf-speed]]
st: At $t=\frac\pi2$: $v=1>0$ and $a=2>0$. Same signs: speeding up. || Both point the same way, so the speed grows. || [[Speeding up or slowing down|4:4b:pf-speed]]
chk: $x\left(\frac\pi3\right)\approx-0.68$ and $x\left(\frac{5\pi}3\right)\approx6.97$: the particle backs up to about $-0.68$, runs right to about $6.97$, then backs up again. ✓
ap: "The particle changes direction at $t=\frac\pi3$ because $v(t)$ changes sign there. At $t=\frac\pi6$ the particle is slowing down because $v\left(\frac\pi6\right)<0$ and $a\left(\frac\pi6\right)>0$."
ex: At rest, but no turn || A particle has velocity $v(t)=(t-1)^2(t-3)$ for $0\le t\le4$. When is it at rest? When does it change direction? Is it speeding up or slowing down at $t=2$?
plan: At rest means $v=0$. A change of direction needs a sign change of $v$, so check the sign on both sides of each zero. Then compare $v(2)$ and $a(2)$.
st: $v=0$ at $t=1$ and $t=3$. The particle is at rest at both times. || A product is $0$ when a factor is $0$. || [[Velocity|4:4b:pf-pva]]
st: $(t-1)^2\ge0$ always, so the sign of $v$ is the sign of $t-3$: $v<0$ on $[0,1)$ and $(1,3)$, and $v>0$ on $(3,4]$. || A squared factor never changes sign, so it can't make $v$ change sign. Only $t-3$ can. || Sign chart
st: The particle changes direction only at $t=3$. At $t=1$ it pauses and keeps moving left. || $v=0$ without a sign change is a pause, not a turn. || [[Direction|4:4b:pf-pva]]
st: $a(t)=2(t-1)(t-3)+(t-1)^2=(t-1)(3t-7)$. || Product rule, then factor out $(t-1)$. || [[Product rule|2:der-1]]
st: $v(2)=(1)(-1)=-1<0$ and $a(2)=(1)(-1)=-1<0$. Same signs: speeding up. || Speeding up means $v$ and $a$ have the same sign. || [[Speeding up or slowing down|4:4b:pf-speed]]
chk: Speed $|v|$ is $1$ at $t=2$ and about $1.185$ at $t=\frac73$, where $a=0$. So it was indeed getting faster at $t=2$. ✓
link: Back to Unit 3: acceleration is the second derivative of position.
link: Ahead to Unit 8: integrating velocity gives displacement, and integrating speed gives distance traveled.
link: Ahead to Unit 9: motion in the plane uses the same ideas with vectors.
quiz: At $t=2$, $v(2)=-5$ and $a(2)=3$. What is the particle doing? || Moving right and speeding up || Moving left and speeding up || *Moving left and slowing down || Moving right and slowing down || $v<0$, so it moves left. $v$ and $a$ have opposite signs, so the speed is decreasing.
myth: "Negative acceleration means slowing down." || In everyday speech, "decelerating" means slowing down. || If velocity is $-10$ and acceleration is $-2$, velocity becomes $-12$: you're speeding up in the negative direction. Speeding up means $v$ and $a$ have the same sign.
myth: "$v=0$ means the particle changes direction." || Stopping seems like the moment of turning. || It turns only if $v$ changes sign. $v(t)=(t-1)^2$ is $0$ at $t=1$, but the particle keeps moving right after a pause.
sum: $v=s'$, $a=v'=s''$, speed $=|v|$. ¶ Sign of $v$: direction. Direction changes where $v$ changes sign. ¶ Speeding up when $v$ and $a$ share a sign; slowing down when they don't.
check: A particle has $v(3)=-5$ and $a(3)=2$. Is it speeding up or slowing down at $t=3$? || Slowing down. Velocity and acceleration have opposite signs, so velocity is moving toward zero.
check: Can a particle have zero velocity and nonzero acceleration? || Yes. A ball thrown straight up has $v=0$ at the top, while gravity still gives it $a=-32$ ft/s².

### 4c
book: 3.11 Related Rates
line: Differentiate an equation that links quantities, and you get an equation that links their rates.
goal: Set up a related rates problem: what's given, what's wanted, the equation that links them ¶ Differentiate with respect to time, then substitute ¶ Use similar triangles and the Pythagorean theorem to build equations
words: related rates || rates of change of quantities that are linked by an equation
words: $\frac{dx}{dt}$ || how fast $x$ is changing per unit of time
words: at the instant || the one moment the question asks about; its numbers go in last
ih: Linked quantities have linked rates
ip: A balloon's volume and radius are linked by $V=\frac43\pi r^3$. When the radius changes, the volume changes, and the equation tells you how. Differentiate both sides with respect to time, and every variable gets its rate by the chain rule: $\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}$. ¶ That equation links the two speeds. Plug in the numbers at the instant, and solve for the one you don't know.
ih: See it
viz: ladder
cap: A 10 ft ladder slides down a wall while its base moves away at a steady 1 ft/s. The base moves at constant speed, but the top speeds up as it falls.
guide: The ladder leans against a wall. Its base is $x$ feet from the wall and its top is $y$ feet up. $x^2+y^2=100$ for the whole slide, because the ladder is $10$ feet long. ¶ The arrows are the velocities: the base slides right at $1$ ft/s, and the top falls. The slider sets the base distance $x$; Play slides it at $1$ ft/s. || Press Play, or drag the slider from left to right. Watch the arrow at the top of the ladder. || Early on, the top barely moves. As the base gets far out, the top falls faster and faster, though the base keeps the same speed. ¶ The line under the picture gives $\frac{dy}{dt}=-\frac xy$. As $y$ gets small, that grows without bound. || Differentiating $x^2+y^2=100$ gives $2x\frac{dx}{dt}+2y\frac{dy}{dt}=0$, which links the two speeds: [[related rates|4:der-1]].
box: Related rates is the chain rule in time || If quantities are linked by an equation and each changes with time $t$, differentiate both sides with respect to $t$. Every variable $x$ produces a factor $\frac{dx}{dt}$. ¶ Example: $V=\frac43\pi r^3$ gives $\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}$.
id: der-1
ph: Why it works
prf: Each quantity is a function of time: $r=r(t)$, $V=V(t)$. The equation holds at every moment. || The equation describes the shape at every instant.
prf: Two expressions equal at every $t$ have equal derivatives. || [[Implicit differentiation|3:3b:pf-imp]]
prf: $\frac{d}{dt}r^3=3r^2\frac{dr}{dt}$. || [[Chain rule|3:der-0]] with $r$ as the inside function.
prf: The factor $4\pi r^2$ (the sphere's surface area) converts the radius's speed into the volume's speed. With $r=5$ and $\frac{dr}{dt}=2$, $\frac{dV}{dt}=200\pi$ cm³/s. || Only now do you plug in the instant's numbers.
break: Plug in numbers before differentiating, and a changing quantity becomes a constant with derivative $0$.
exam: Free response wants: the equation, the differentiated equation, the substitution, and the answer with units. A sign tells direction: a negative rate means that quantity is decreasing.
box: The related rates plan || 1. Draw and label, with letters for anything that changes. ¶ 2. Write what's given and what's wanted, as rates. ¶ 3. Write an equation linking the quantities. Use geometry: Pythagoras, similar triangles, area or volume formulas, trig. ¶ 4. Differentiate with respect to $t$. ¶ 5. Substitute the values at the instant, and solve.
id: pf-plan
prf: Letters for changing quantities keep their derivatives alive until step 4. || A number has derivative $0$.
prf: Similar triangles remove an extra variable: a cone of height $h$ and radius $r$ with fixed proportions has $\frac rh$ constant. || Fewer variables, fewer unknown rates.
prf: Step 5 sometimes needs a value that isn't given, like $y$ when only $x$ is given. Find it from the original equation at that instant. || The original equation holds at every moment, including this one.
ex: The ladder || A $10$ ft ladder slides down a wall. Its base moves away at $1$ ft/s. How fast is the top falling when the base is $6$ ft from the wall?
plan: $x$ = base distance, $y$ = height. $x^2+y^2=100$. Given $\frac{dx}{dt}=1$; want $\frac{dy}{dt}$ when $x=6$.
st: $2x\frac{dx}{dt}+2y\frac{dy}{dt}=0$. || Differentiate with respect to $t$. || [[Related rates|4:der-1]]
st: When $x=6$: $y=\sqrt{100-36}=8$. || The original equation at that instant. || [[Plan|4:4c:pf-plan]]
st: $2(6)(1)+2(8)\frac{dy}{dt}=0$, so $\frac{dy}{dt}=-\frac{12}{16}=-\frac34$ ft/s. || Substitute and solve. || [[Related rates|4:der-1]]
st: The top is falling at $\frac34$ ft per second. || The negative sign means $y$ is decreasing. || [[Interpreting a derivative|4:4a:pf-ctx]]
chk: The viz agrees: at $x=6$ the readout is $-0.75$ ft/s. ✓
ap: Show $2x\frac{dx}{dt}+2y\frac{dy}{dt}=0$, then the substitution $2(6)(1)+2(8)\frac{dy}{dt}=0$.
ex: A draining cone || Water drains from an upside-down cone with radius $4$ m and height $8$ m at $2$ m³/min. How fast is the water level falling when the water is $3$ m deep?
plan: Volume $V=\frac13\pi r^2h$ has two changing variables. Use similar triangles to write $r$ in terms of $h$, then differentiate.
st: Similar triangles: $\frac rh=\frac48$, so $r=\frac h2$. Then $V=\frac13\pi\left(\frac h2\right)^2h=\frac{\pi}{12}h^3$. || The water forms a smaller cone with the same proportions. || [[Plan|4:4c:pf-plan]]
st: $\frac{dV}{dt}=\frac{\pi}{4}h^2\frac{dh}{dt}$. || Differentiate with respect to $t$. || [[Related rates|4:der-1]]
st: $-2=\frac{\pi}{4}(9)\frac{dh}{dt}$, so $\frac{dh}{dt}=-\frac{8}{9\pi}\approx-0.283$ m/min. || $\frac{dV}{dt}=-2$ because the volume decreases. || Substitute
st: The water level is falling at $\frac{8}{9\pi}$ m per minute. || Negative means falling. || [[Interpreting a derivative|4:4a:pf-ctx]]
chk: At $h=3$ the surface is a circle of radius $1.5$ with area $2.25\pi\approx7.07$ m². Losing $2$ m³ per minute from that surface drops it about $\frac{2}{7.07}\approx0.283$ m per minute. ✓
ex: An angle || A plane flies at $6$ km altitude, straight toward a radar station, at $500$ km/h. How fast is the angle of elevation $\theta$ from the station changing when the plane is $8$ km away horizontally?
plan: Horizontal distance $x$, height $6$: $\tan\theta=\frac6x$. Given $\frac{dx}{dt}=-500$; want $\frac{d\theta}{dt}$ at $x=8$.
st: $\sec^2\theta\frac{d\theta}{dt}=-\frac{6}{x^2}\frac{dx}{dt}$. || Differentiate both sides with respect to $t$. || [[Related rates|4:der-1]]
st: At $x=8$: the distance to the plane is $10$, so $\cos\theta=\frac{8}{10}$ and $\sec^2\theta=\frac{100}{64}$. || Pythagoras: $\sqrt{8^2+6^2}=10$. || [[Plan|4:4c:pf-plan]]
st: $\frac{100}{64}\frac{d\theta}{dt}=-\frac{6}{64}(-500)$, so $\frac{d\theta}{dt}=30$ radians per hour. || Substitute and solve. || Algebra
chk: The plane is approaching, so the angle should be increasing: a positive rate. $30$ rad/h is about $0.5$ degrees per second. ✓
ex: A moving shadow || A person $6$ ft tall walks away from a $15$ ft lamppost at $4$ ft/s. When the person is $10$ ft from the post, how fast is their shadow getting longer? How fast is the tip of the shadow moving?
plan: Let $x$ be the person's distance from the post and $s$ the shadow's length. The lamp, the person's head and the shadow's tip make two similar right triangles. Given $\frac{dx}{dt}=4$.
st: Similar triangles: $\frac{15}{x+s}=\frac{6}{s}$. || The big triangle has the post as its height and $x+s$ as its base. The small one has the person as its height and $s$ as its base. Same angles, so the ratios match. || [[Plan|4:4c:pf-plan]]
st: Cross-multiply: $15s=6x+6s$, so $9s=6x$ and $s=\frac23x$. || Solving for $s$ first leaves one equation with only the two quantities you need. || Algebra
st: $\frac{ds}{dt}=\frac23\cdot\frac{dx}{dt}=\frac23(4)=\frac83$ ft/s. || Differentiate both sides with respect to $t$. || [[Related rates|4:der-1]]
st: The tip is at distance $x+s=\frac53x$ from the post, so it moves at $\frac53\cdot4=\frac{20}{3}$ ft/s. || The tip's position is a different quantity from the shadow's length. Write its own equation, then differentiate. || [[Related rates|4:der-1]]
st: The shadow lengthens at $\frac83$ ft/s, and its tip moves at $\frac{20}3$ ft/s. The $10$ ft was never needed. || Both rates come from constant multiples of $x$, so they are the same at every distance. || Reading the result
chk: At $x=10$: $s=\frac{20}3$, and $\frac{15}{10+20/3}=0.9=\frac{6}{20/3}$, so the triangles really are similar. Also $\frac{20}3=4+\frac83$: tip speed = walking speed + lengthening speed. ✓
ex: Two cars, one approaching || Car A drives north away from an intersection at $40$ mph. Car B drives west toward the same intersection at $30$ mph. When A is $8$ mi north and B is $6$ mi east of the intersection, how fast is the distance between them changing?
plan: Let $y$ be A's distance north and $x$ be B's distance east. The distance $D$ is the hypotenuse. Given $\frac{dy}{dt}=40$ and $\frac{dx}{dt}=-30$.
st: $D^2=x^2+y^2$. || The roads meet at a right angle, so the Pythagorean theorem links the three distances. || [[Plan|4:4c:pf-plan]]
st: $2D\frac{dD}{dt}=2x\frac{dx}{dt}+2y\frac{dy}{dt}$. || Differentiate with respect to $t$. Every changing letter gets its own rate. || [[Related rates|4:der-1]]
st: At the instant: $D=\sqrt{6^2+8^2}=10$. || The original equation gives the value of $D$ that isn't stated. || [[Plan|4:4c:pf-plan]]
st: $2(10)\frac{dD}{dt}=2(6)(-30)+2(8)(40)=-360+640=280$, so $\frac{dD}{dt}=14$ mph. || $\frac{dx}{dt}$ is negative because B's distance from the intersection is shrinking. The sign of a rate carries the direction. || Substitute
st: The distance between the cars is increasing at $14$ mph. || Positive means increasing. A moving away wins over B closing in. || [[Interpreting a derivative|4:4a:pf-ctx]]
chk: Over $0.001$ h, A goes to $8.04$ and B to $5.97$: $\sqrt{5.97^2+8.04^2}\approx10.014$, a change of about $0.014$ mi in $0.001$ h, or $14$ mph. ✓
ex: A melting snowball, two rates || A snowball stays a sphere while its volume decreases at $10$ cm³/min. When its radius is $5$ cm, how fast is the radius changing? How fast is the surface area changing?
plan: Link $V$ and $r$ to find $\frac{dr}{dt}$. Then link the surface area $S$ and $r$, and use that $\frac{dr}{dt}$.
st: $V=\frac43\pi r^3$, so $\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}$. || Differentiate with respect to $t$; the chain rule gives the factor $\frac{dr}{dt}$. || [[Related rates|4:der-1]]
st: $-10=4\pi(25)\frac{dr}{dt}$, so $\frac{dr}{dt}=-\frac{10}{100\pi}=-\frac{1}{10\pi}\approx-0.0318$ cm/min. || $\frac{dV}{dt}=-10$ because the volume is decreasing. || Substitute
st: $S=4\pi r^2$, so $\frac{dS}{dt}=8\pi r\frac{dr}{dt}$. || A second equation for the second quantity. Its rate also runs through $r$. || [[Related rates|4:der-1]]
st: $\frac{dS}{dt}=8\pi(5)\left(-\frac{1}{10\pi}\right)=-4$ cm²/min. || Use the $\frac{dr}{dt}$ you just found. The $\pi$'s cancel. || Substitute
st: The radius is shrinking at $\frac{1}{10\pi}$ cm/min, and the surface area is shrinking at $4$ cm²/min. || Negative rates mean decreasing. || [[Interpreting a derivative|4:4a:pf-ctx]]
chk: $\frac{dV}{dt}=S\cdot\frac{dr}{dt}=100\pi\cdot\left(-\frac{1}{10\pi}\right)=-10$. The volume lost is the surface area times how fast the surface moves in. ✓
link: Back to Unit 3: implicit differentiation, with $t$ in place of $x$.
link: Ahead to Unit 9: parametric motion links $\frac{dx}{dt}$ and $\frac{dy}{dt}$ the same way.
quiz: A circle's radius grows at $3$ cm/s. How fast is its area growing when $r=5$ cm? || $15\pi$ cm²/s || $10\pi$ cm²/s || *$30\pi$ cm²/s || $75\pi$ cm²/s || $A=\pi r^2$, so $\frac{dA}{dt}=2\pi r\frac{dr}{dt}=2\pi(5)(3)=30\pi$.
myth: "In related rates, plug the numbers in right away to simplify." || Fewer letters feels easier. || If you substitute $r=5$ before differentiating, $r$ becomes a constant and its derivative becomes $0$. Differentiate first, substitute second.
myth: "If one rate is constant, the related rate is constant too." || A steady input seems to give a steady output. || The ladder's base moves at a constant $1$ ft/s, but the top speeds up as it falls. The rates are linked by a factor that changes with position.
sum: Linked quantities have linked rates: differentiate the equation with respect to $t$. ¶ Draw, label, write given and wanted, find the equation, differentiate, then substitute. ¶ Use similar triangles to remove extra variables. ¶ The sign of a rate tells direction.
check: Why must you differentiate before substituting the values at the instant? || The values hold only at that moment. If you plug them in first, the changing quantities become constants, and their rates disappear.
check: In the draining cone, why does the level fall faster as the cone empties? || The surface gets smaller, so losing the same volume drops the level by more.

### 4d
book: 4.5 Linear Approximation and Differentials
line: Near a point, a smooth curve is almost its tangent line, so the line gives quick, good estimates.
goal: Write the linearization $L(x)$ at a point ¶ Use it to estimate a value ¶ Tell whether the estimate is too high or too low from concavity
words: local linearity || zoomed in close, a differentiable function looks like a line
words: linearization || $L(x)=f(a)+f'(a)(x-a)$, the tangent line used as an approximation
words: overestimate || an estimate bigger than the true value
ih: Zoom in until it's straight
ip: Zoom in on any differentiable graph and it straightens out. Near the point, the graph and its tangent line are almost the same. ¶ So to estimate $\sqrt{4.1}$, use the tangent line to $\sqrt x$ at $x=4$, where everything is easy: $2+\frac14(0.1)=2.025$. The true value is $2.02485\ldots$. ¶ Whether the estimate is high or low depends on which way the curve bends.
box: The tangent-line approximation || $L(x)=f(a)+f'(a)(x-a)$, and $f(x)\approx L(x)$ for $x$ near $a$. ¶ In words: start at the known value, then add (rate) $\times$ (how far you moved).
id: der-0
ph: Why it works
prf: The tangent line at $x=a$ passes through $(a,f(a))$ with slope $f'(a)$. || [[Tangent lines|2:2c:pf-tan]]
prf: Point-slope form: $y-f(a)=f'(a)(x-a)$, so $L(x)=f(a)+f'(a)(x-a)$. || Solve for $y$.
prf: The error $f(x)-L(x)$, divided by $x-a$, is $\frac{f(x)-f(a)}{x-a}-f'(a)$, which goes to $0$ as $x\to a$. || [[The derivative at a point|2:2a:pf-def]]
prf: So the error shrinks faster than the distance $x-a$: close to $a$, the line is a very good stand-in. || The error is small even compared to the small step.
box: Over or under? || If $f''>0$ near $a$ (concave up), the curve lies above its tangent line, and $L(x)$ underestimates $f(x)$. ¶ If $f''<0$ (concave down), the curve lies below, and $L(x)$ overestimates.
id: pf-over
prf: Concave up means the slopes are increasing. || [[Higher derivatives|3:3d:pf-high]]
prf: To the right of $a$, the curve's slopes are larger than $f'(a)$, so it climbs faster than the line and ends up above it. To the left, its slopes are smaller, so going backward it drops less, and it's above the line there too. || Compare the curve's slope to the line's fixed slope.
prf: Concave down reverses every inequality, so the curve is below the line on both sides. || The same argument with slopes decreasing.
exam: "Is your estimate an overestimate or underestimate? Explain." Answer with the sign of $f''$ on the interval: "underestimate, because $f''>0$, so the graph is concave up and lies above its tangent line."
ex: Estimate a root || Use a tangent line to estimate $\sqrt[3]{8.3}$.
plan: $f(x)=\sqrt[3]x$ at $a=8$, where $f(8)=2$.
st: $f'(x)=\frac13x^{-2/3}$, so $f'(8)=\frac13\cdot\frac14=\frac{1}{12}$. || $8^{2/3}=4$. || [[Power rule|2:der-0]]
st: $L(x)=2+\frac{1}{12}(x-8)$. || Linearization. || [[Tangent-line approximation|4:der-0]]
st: $\sqrt[3]{8.3}\approx2+\frac{0.3}{12}=2.025$. || Plug in $x=8.3$. || [[Tangent-line approximation|4:der-0]]
st: $f''(x)=-\frac29x^{-5/3}<0$, so this is an overestimate. || Concave down. || [[Over or under|4:4d:pf-over]]
chk: A calculator gives $2.0247$, just under $2.025$. ✓
ex: Estimate from a table || $f(5)=12$, $f'(5)=-3$, and $f''(x)>0$ for all $x$. Estimate $f(5.2)$, and say whether it's too high or too low.
plan: Linearize at $5$ with the given values.
st: $L(5.2)=12+(-3)(0.2)=11.4$. || Start at $12$, move $0.2$ at rate $-3$. || [[Tangent-line approximation|4:der-0]]
st: $f''>0$: concave up, so $11.4$ is an underestimate. || The curve lies above its tangent. || [[Over or under|4:4d:pf-over]]
chk: The function is decreasing but flattening out, so its real drop over $[5,5.2]$ is less than $0.6$. ✓
ap: "$f(5.2)\approx f(5)+f'(5)(0.2)=11.4$. This is an underestimate because $f''>0$, so the graph of $f$ is concave up and lies above its tangent line."
ex: A sine estimate || Estimate $\sin(0.1)$ with a tangent line.
plan: Linearize $\sin x$ at $a=0$.
st: $\sin0=0$ and $\cos0=1$, so $L(x)=x$. || The tangent line at the origin. || [[Tangent-line approximation|4:der-0]]
st: $\sin(0.1)\approx0.1$. || Plug in. || [[Tangent-line approximation|4:der-0]]
st: On $(0,0.1)$, $(\sin x)''=-\sin x<0$: overestimate. || Concave down for small positive $x$. || [[Over or under|4:4d:pf-over]]
chk: $\sin0.1=0.09983$, just under $0.1$. This is the famous "$\sin x\approx x$ for small $x$." ✓
ex: Estimate from a slope formula || $y=f(x)$ satisfies $\frac{dy}{dx}=x^2+y$, and $f(1)=3$. Use the tangent line at $x=1$ to estimate $f(1.1)$. Is the estimate too high or too low?
plan: The slope formula gives $f'(1)$ from the point $(1,3)$. For over or under, differentiate the slope formula to get $f''$, and use $y'$ again inside it.
st: $f'(1)=1^2+3=4$. || The slope at a point comes from putting that point's $x$ and $y$ into $\frac{dy}{dx}$. || Slope at a point
st: $L(x)=3+4(x-1)$, so $f(1.1)\approx3+4(0.1)=3.4$. || Start at the known value and add (slope) $\times$ (step). || [[Tangent-line approximation|4:der-0]]
st: $\frac{d^2y}{dx^2}=2x+\frac{dy}{dx}=2x+x^2+y$. || Differentiate $x^2+y$ with respect to $x$. Since $y$ depends on $x$, its derivative is $\frac{dy}{dx}$, then substitute $x^2+y$ for it. || [[Implicit differentiation|3:3b:pf-imp]]
st: At $(1,3)$: $f''=2+1+3=6>0$. Concave up, so $3.4$ is an underestimate. || A concave-up curve lies above its tangent line, so the line's value is too low. || [[Over or under|4:4d:pf-over]]
chk: The exact solution here is $y=8e^{x-1}-x^2-2x-2$, which gives $f(1.1)\approx3.431$, a bit more than $3.4$. ✓
ap: "$f(1.1)\approx3.4$. This is an underestimate because $\frac{d^2y}{dx^2}=6>0$ at $(1,3)$, so the graph of $f$ is concave up near $x=1$ and lies above its tangent line."
ex: A power, estimated || Use a tangent line to estimate $(1.02)^{10}$. Is it too high or too low?
plan: Pick $f(x)=x^{10}$ and $a=1$, where $f$ and $f'$ are easy.
st: $f(1)=1$ and $f'(x)=10x^9$, so $f'(1)=10$. || Choose $a$ close to $1.02$ where you know the exact values. || [[Power rule|2:der-0]]
st: $L(x)=1+10(x-1)$, so $(1.02)^{10}\approx1+10(0.02)=1.2$. || Plug $x=1.02$ into the tangent line. || [[Tangent-line approximation|4:der-0]]
st: $f''(x)=90x^8>0$ for $x>0$. Concave up, so $1.2$ is an underestimate. || The curve bends up away from its tangent line. || [[Over or under|4:4d:pf-over]]
chk: A calculator gives $(1.02)^{10}\approx1.219$, more than $1.2$. The estimate is close but low, as the concavity said. ✓
link: Back to Unit 2: the tangent line equation.
link: Ahead to Unit 5: concavity decides over or under.
link: Ahead to Unit 7: Euler's method uses many short tangent-line steps.
link: Ahead to Unit 10: the linearization is the degree-1 Taylor polynomial.
quiz: Using the tangent line to $\ln x$ at $x=1$, what is the estimate of $\ln(1.2)$? || *$0.2$ || $1.2$ || $0.18$ || $\ln1.2$ || $L(x)=0+1\cdot(x-1)$, so $L(1.2)=0.2$. Since $\ln$ is concave down, this is an overestimate; the true value is about $0.182$.
myth: "The linearization is a good estimate anywhere." || The formula works for any $x$. || It's good only near $a$. $\sin x\approx x$ is excellent at $0.1$ and useless at $3$.
myth: "Increasing function means overestimate." || Rising curves feel like they overshoot. || Over or under depends on concavity, not on whether $f$ rises or falls.
sum: $L(x)=f(a)+f'(a)(x-a)$: the tangent line as an estimate near $a$. ¶ The error shrinks faster than the step. ¶ Concave up: underestimate. Concave down: overestimate.
check: A curve is concave up near $x=4$. Is the tangent-line estimate of $f(4.1)$ too high or too low? Why? || Too low. A concave-up curve bends upward away from its tangent line, so the line lies below the curve.
check: Why do you need $f(a)$ and $f'(a)$ to be easy to compute? || The whole point is to replace a hard value with easy ones. Choose $a$ close to the target, where you know the function exactly.

### 4e
book: 4.7 L'Hôpital's Rule
line: For $\frac00$ or $\frac\infty\infty$, the limit of $\frac fg$ equals the limit of $\frac{f'}{g'}$.
goal: Check that a limit is $\frac00$ or $\frac\infty\infty$ before using the rule ¶ Use L'Hôpital's Rule, more than once if needed ¶ Use it with values from a table or graph
words: indeterminate form || $\frac00$ or $\frac\infty\infty$: the form alone doesn't tell you the limit
words: L'Hôpital's Rule || for those forms, $\lim\frac fg=\lim\frac{f'}{g'}$ if the new limit exists
ih: A race to zero
ip: When a fraction starts as $\frac00$, the top and bottom are both racing to $0$. Which one wins depends on their speeds. ¶ Near $x=a$ each one is nearly its tangent line: $f(x)\approx f'(a)(x-a)$ and $g(x)\approx g'(a)(x-a)$. Divide, and the $(x-a)$ factors cancel, leaving $\frac{f'(a)}{g'(a)}$. When two quantities race to zero together, their ratio is decided by their speeds.
box: L'Hôpital's Rule || If $\lim_{x\to a}f(x)=\lim_{x\to a}g(x)=0$, or both are $\pm\infty$, and $\displaystyle\lim_{x\to a}\frac{f'(x)}{g'(x)}$ exists (or is $\pm\infty$), then ¶ $\displaystyle\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}$. ¶ It also works for $x\to\pm\infty$ and for one-sided limits.
id: thm-0
ph: Why it's true (simple case)
pi: Take the case where $f(a)=g(a)=0$, both have continuous derivatives, and $g'(a)\ne0$.
prf: $\frac{f(x)}{g(x)}=\frac{f(x)-f(a)}{g(x)-g(a)}$. || Subtracting $0$ changes nothing.
prf: $=\frac{\frac{f(x)-f(a)}{x-a}}{\frac{g(x)-g(a)}{x-a}}$. || Divide top and bottom by $x-a$.
prf: As $x\to a$, the top goes to $f'(a)$ and the bottom to $g'(a)$, so the limit is $\frac{f'(a)}{g'(a)}$. || [[The derivative at a point|2:2a:pf-def]] and the [[quotient law|1:1b:pf-laws]].
prf: The general version, and the $\frac\infty\infty$ case, use a two-function form of the Mean Value Theorem (Unit 5). || [[Mean Value Theorem|5:thm-1]]
break: The limit has to be $\frac00$ or $\frac\infty\infty$. $\lim_{x\to0}\frac{x+1}{x+2}=\frac12$ by plugging in, but applying L'Hôpital anyway gives $\frac11=1$. Wrong.
break: The new limit has to exist. $\lim_{x\to\infty}\frac{x+\sin x}{x}=1$, but L'Hôpital gives $\frac{1+\cos x}{1}$, which oscillates forever. The rule can't be used here, even though the original limit exists.
exam: Write the $\frac00$ or $\frac\infty\infty$ check down; on free response you lose the point without it. Often the functions are given only by a table or graph, and you have to show $f(a)=g(a)=0$ from that information.
box: Using it again, and growth rates || If $\frac{f'}{g'}$ is still $\frac00$ or $\frac\infty\infty$, apply the rule again. ¶ It proves the growth facts from Unit 1: $\displaystyle\lim_{x\to\infty}\frac{x^n}{e^x}=0$ and $\displaystyle\lim_{x\to\infty}\frac{\ln x}{x^p}=0$ for $p>0$.
id: pf-again
prf: Each use of the rule is legal as long as the form is indeterminate and the next limit exists. || [[L'Hôpital's Rule|4:thm-0]]
prf: $\frac{x^n}{e^x}$: each use lowers the power on top by $1$ and leaves $e^x$ on the bottom. After $n$ uses: $\frac{n!}{e^x}\to0$. || Every step is $\frac\infty\infty$.
prf: $\frac{\ln x}{x^p}\to\frac{1/x}{px^{p-1}}=\frac{1}{px^p}\to0$. || One use, then the limit is clear.
ex: Basic use || Find $\displaystyle\lim_{x\to0}\frac{e^{2x}-1}{\sin x}$.
plan: Plug in to check the form. Then differentiate top and bottom separately.
st: At $x=0$: $\frac{1-1}{0}=\frac00$. || The rule applies. || [[L'Hôpital's Rule|4:thm-0]]
st: $\lim_{x\to0}\frac{2e^{2x}}{\cos x}=\frac{2}{1}=2$. || Derivative of the top: $2e^{2x}$. Of the bottom: $\cos x$. || [[L'Hôpital's Rule|4:thm-0]]
chk: $x=0.001$: $\frac{e^{0.002}-1}{\sin0.001}\approx\frac{0.002002}{0.001}=2.002$. ✓
ap: "$\lim_{x\to0}(e^{2x}-1)=0$ and $\lim_{x\to0}\sin x=0$, so by L'Hôpital's Rule, the limit $=\lim_{x\to0}\frac{2e^{2x}}{\cos x}=2$."
ex: Twice || Find $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$.
plan: Check the form; apply the rule; check again.
st: At $0$: $\frac00$. First use: $\lim\frac{\sin x}{2x}$. || Derivatives of top and bottom. || [[L'Hôpital's Rule|4:thm-0]]
st: Still $\frac00$. Second use: $\lim\frac{\cos x}{2}=\frac12$. || Apply again. || [[Using it again|4:4e:pf-again]]
chk: Unit 1 got the same $\frac12$ by multiplying by the conjugate. ✓
ex: From a table || $f$ and $g$ are differentiable with $f(3)=0$, $g(3)=0$, $f'(3)=4$, $g'(3)=-2$. Find $\displaystyle\lim_{x\to3}\frac{f(x)}{g(x)}$.
plan: Differentiable means continuous, so $f\to0$ and $g\to0$: $\frac00$. Use the rule.
st: $\lim_{x\to3}f(x)=f(3)=0$ and $\lim_{x\to3}g(x)=0$. || Differentiable functions are continuous, so each limit is the value. || [[Differentiable implies continuous|2:thm-0]]
st: $\lim_{x\to3}\frac{f(x)}{g(x)}=\frac{f'(3)}{g'(3)}=\frac{4}{-2}=-2$. || L'Hôpital, assuming $f'$ and $g'$ are continuous at $3$. || [[L'Hôpital's Rule|4:thm-0]]
chk: Near $3$, $f\approx4(x-3)$ and $g\approx-2(x-3)$, so the ratio is about $-2$. ✓
ex: Zero times infinity || Find $\displaystyle\lim_{x\to\infty}x\sin\left(\frac3x\right)$.
plan: As $x\to\infty$, $x\to\infty$ and $\sin\frac3x\to0$: the form $\infty\cdot0$. L'Hôpital needs a fraction, so rewrite the product as a quotient first.
st: $x\sin\left(\frac3x\right)=\dfrac{\sin(3/x)}{1/x}$. || Dividing by $\frac1x$ is the same as multiplying by $x$. Now the top and bottom both go to $0$. || Rewrite as a fraction
st: Form check: $\sin\frac3x\to0$ and $\frac1x\to0$, so it is $\frac00$. || Write this down before using the rule. || [[L'Hôpital's Rule|4:thm-0]]
st: $\displaystyle\lim_{x\to\infty}\frac{\cos(3/x)\cdot\left(-3/x^2\right)}{-1/x^2}=\lim_{x\to\infty}3\cos\left(\frac3x\right)=3\cos0=3$. || Differentiate the top with the chain rule and the bottom separately. The $-\frac{1}{x^2}$ factors cancel. || [[L'Hôpital's Rule|4:thm-0]]
chk: $x=10^6$: $10^6\sin\left(3\times10^{-6}\right)\approx2.99999999999$. ✓
ex: One to the infinity || Find $\displaystyle\lim_{x\to0^+}\left(1+\sin2x\right)^{1/x}$.
plan: The base goes to $1$ and the power to $\infty$: the form $1^\infty$, which is not $1$. Take $\ln$ to bring the power down, find that limit, then undo the $\ln$.
st: Let $y=(1+\sin2x)^{1/x}$. Then $\ln y=\dfrac{\ln(1+\sin2x)}{x}$. || $\ln\left(b^p\right)=p\ln b$ turns the power into a factor, and the expression becomes a fraction. || Log rules
st: Form check: $\ln(1+0)=0$ on top and $0$ on the bottom, so it is $\frac00$. || Now L'Hôpital can be used on $\ln y$. || [[L'Hôpital's Rule|4:thm-0]]
st: $\displaystyle\lim_{x\to0^+}\frac{\frac{2\cos2x}{1+\sin2x}}{1}=\frac{2\cdot1}{1+0}=2$. || Chain rule on top: $\frac{d}{dx}\ln u=\frac{u'}{u}$ with $u=1+\sin2x$, so $u'=2\cos2x$. || [[Derivative of $\ln x$|3:der-1]]
st: $\ln y\to2$, so $y\to e^2\approx7.389$. || $y=e^{\ln y}$ and $e^x$ is continuous. The answer is $e^2$, not $2$. || Undo the $\ln$
chk: $x=10^{-6}$: $\left(1+\sin\left(2\times10^{-6}\right)\right)^{10^6}\approx7.38904$, and $e^2\approx7.38906$. ✓
ex: Infinity minus infinity || Find $\displaystyle\lim_{x\to0}\left(\frac1x-\frac{1}{\sin x}\right)$.
plan: Near $0^+$ both terms blow up to $\infty$: the form $\infty-\infty$. Combine into one fraction, then use L'Hôpital, more than once if needed.
st: $\dfrac1x-\dfrac1{\sin x}=\dfrac{\sin x-x}{x\sin x}$. || A common denominator turns a difference into one fraction. || Rewrite as a fraction
st: Form check: top $\to0$, bottom $\to0$: $\frac00$. First use: $\displaystyle\lim_{x\to0}\frac{\cos x-1}{\sin x+x\cos x}$. || The bottom needs the product rule: $\frac{d}{dx}(x\sin x)=\sin x+x\cos x$. || [[L'Hôpital's Rule|4:thm-0]]
st: Still $\frac{1-1}{0+0}=\frac00$. Second use: $\displaystyle\lim_{x\to0}\frac{-\sin x}{2\cos x-x\sin x}=\frac{0}{2}=0$. || Check the form again before each use. Bottom: $\cos x+(\cos x-x\sin x)$. || [[Using it again|4:4e:pf-again]]
chk: $x=0.001$: $1000-\frac{1}{\sin0.001}\approx-0.000167$, very close to $0$. ✓
link: Back to Unit 1: L'Hôpital is a faster way to handle many $\frac00$ limits, and it proves the growth-rate facts.
link: Back to Topic 4: it's the tangent-line approximation applied to the top and bottom.
link: Ahead to Unit 6: improper integrals often need L'Hôpital.
link: Ahead to Unit 10: the ratio and nth term tests use limits like $\lim\frac{n}{e^n}$.
quiz: What is $\displaystyle\lim_{x\to\infty}\frac{3x^2+x}{e^x}$? || $\infty$ || $3$ || $6$ || *$0$ || $\frac\infty\infty$, so differentiate: $\frac{6x+1}{e^x}$, still $\frac\infty\infty$; again: $\frac{6}{e^x}\to0$. Exponentials grow faster than any polynomial.
myth: "L'Hôpital means using the quotient rule." || It's a fraction, and the quotient rule is for fractions. || L'Hôpital differentiates top and bottom separately. The quotient rule finds the derivative of the whole fraction, which answers a different question.
myth: "L'Hôpital works on any limit of a fraction." || It's so powerful it seems universal. || Only for $\frac00$ or $\frac\infty\infty$. On $\frac{x+1}{x+2}$ at $0$, it gives $1$ instead of the right answer $\frac12$.
sum: For $\frac00$ or $\frac\infty\infty$: $\lim\frac fg=\lim\frac{f'}{g'}$, if the new limit exists. ¶ Check the form first, in writing. ¶ Repeat if the new limit is still indeterminate. ¶ It works because near $a$, top and bottom are nearly their tangent lines.
check: Why is using L'Hôpital to prove $\lim_{x\to0}\frac{\sin x}{x}=1$ circular? || L'Hôpital needs $\frac{d}{dx}\sin x=\cos x$, but that derivative was proved using $\lim\frac{\sin x}{x}=1$. Using it to compute the limit is fine; using it as a proof is circular.
check: What do you check before using L'Hôpital, and why? || That the limit is $\frac00$ or $\frac\infty\infty$. For any other form the rule gives wrong answers.

## 5
book: Chapter 4 (4.1–4.4, 4.6)
q: If you know a function's rate of change everywhere, what can you conclude about the function itself: where it peaks, where it bottoms out, where it bends? And can you guarantee that an average rate is actually reached at some instant?
map: This unit reads a function from its derivatives. It starts with two existence theorems: the Mean Value Theorem and the Extreme Value Theorem (Topic 1). Then the first derivative tells you where $f$ rises and falls and where its peaks and valleys are (Topic 2), and the second tells you how it bends (Topic 3). You put them together to find the largest and smallest values and to optimize (Topic 4), and to read the graphs of $f$, $f'$ and $f''$ from each other (Topic 5).
group: The two existence theorems || 5a
group: What $f'$ and $f''$ say about $f$ || 5b 5c
group: Using it || 5d 5e
notap: In your book but not on the AP exam: 4.8 Newton's Method.
link: Back to Unit 1: the EVT and IVT both need continuity on a closed interval; the MVT adds differentiability.
link: Back to Unit 4: the general proof of L'Hôpital's Rule uses a version of the MVT.
link: Ahead to Unit 6: "zero derivative means constant" is why antiderivatives differ by a constant $C$, and the proof of the Fundamental Theorem uses the MVT.
link: Ahead to Unit 10: the Lagrange error bound is a souped-up MVT for Taylor polynomials.

### 5a
book: 4.6 Mean Value Theorem · 4.1 Maxima and Minima
line: Somewhere, the instant rate equals the average rate. And a continuous function on $[a,b]$ reaches a top and a bottom.
goal: State the Mean Value Theorem and the Extreme Value Theorem with their conditions ¶ Use the MVT to show a rate must be reached ¶ Find the $c$ the MVT promises ¶ Tell the MVT apart from the IVT
words: Mean Value Theorem (MVT) || some tangent slope inside $(a,b)$ equals the secant slope over $[a,b]$
words: Rolle's Theorem || the MVT when $f(a)=f(b)$: some tangent slope is $0$
words: Extreme Value Theorem (EVT) || a continuous function on $[a,b]$ has an absolute max and an absolute min there
words: absolute max || the largest value $f$ takes on the whole interval
ih: Average and instant
ip: If you drove $120$ miles in $2$ hours, your average speed was $60$ mph. Was there an instant when the speedometer read exactly $60$? There had to be. If you were always below $60$, you'd have covered less than $120$ miles; always above, more. ¶ That's the Mean Value Theorem: somewhere inside the interval, the instantaneous rate equals the average rate. On a graph, some tangent line is parallel to the secant line.
ih: See it
viz: mvt
cap: Slide $c$ along the curve. When the tangent at $c$ is parallel to the secant across $[a,b]$, it turns green.
guide: The blue curve is $f$ on $[a,b]$. The straight line through the two endpoints is the secant; its slope is the average rate of change. ¶ The slider moves a point $c$ along the curve and draws the tangent line there. The box Show the MVT points marks every $c$ that works. || Slide $c$ from $a$ to $b$ and watch the tangent line turn. Then tick Show the MVT points. || The tangent starts steeper than the secant, turns past it, and comes back. Each time it lines up with the secant, it turns green. ¶ Here there are two such points. The MVT promises at least one. || Some $f'(c)$ equals the average rate: [[the MVT|5:thm-1]].
ih: Highest and lowest
ip: The MVT's proof needs one more fact: a continuous function on a closed interval actually reaches a highest and a lowest value. That's the Extreme Value Theorem. It sounds obvious, but take away either condition and it fails.
box: Extreme Value Theorem || If $f$ is continuous on the closed interval $[a,b]$, then $f$ has an absolute maximum and an absolute minimum on $[a,b]$. ¶ Each one happens at an endpoint or at a critical point (where $f'=0$ or $f'$ doesn't exist).
id: thm-0
ph: Why it's true
prf: On a closed interval, a continuous graph is one unbroken piece with both endpoints included. It can't escape to infinity, because that needs a break. || The idea of the proof.
prf: So $f$ is bounded. Its smallest upper bound $M$ is approached by values $f(x_1),f(x_2),\dots$. || The values can get as close to $M$ as you like.
prf: Those $x_n$ pile up near some point $c$, which is in the interval because the interval is closed. Continuity then gives $f(c)=M$. || This step needs the completeness of the real numbers, which is beyond AP.
prf: If the max is at an interior point $c$ where $f'(c)$ exists, then $f'(c)=0$: slopes just to the left are $\ge0$ and just to the right are $\le0$. || Otherwise $f$ would rise past $c$ on one side.
break: Not closed: $f(x)=x$ on $(0,1)$ gets as close to $1$ as you like but never reaches it, so it has no maximum.
break: Not continuous: on $[0,1]$, let $f(x)=x$ for $x<1$ and $f(1)=0$. Values creep toward $1$, but the top point is missing.
exam: This is why the candidates test (Topic 4) works: with continuity on a closed interval, an absolute max and min exist, and they must be at critical points or endpoints.
box: Mean Value Theorem || If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then for some $c$ in $(a,b)$, ¶ $\displaystyle f'(c)=\frac{f(b)-f(a)}{b-a}$.
id: thm-1
ph: Why it's true
prf: Rolle's Theorem first: if $f(a)=f(b)$, then by the EVT $f$ has a max or min on $[a,b]$. If both are at the endpoints, $f$ is constant and $f'=0$ everywhere. Otherwise one is strictly inside. || [[The EVT|5:thm-0]]
prf: At an interior max or min, $f'(c)=0$. || The last step of the EVT box.
prf: General case: subtract the secant line from $f$. Let $g(x)=f(x)-\left[f(a)+m(x-a)\right]$, where $m=\frac{f(b)-f(a)}{b-a}$. || $g$ measures how far the curve is above the secant.
prf: $g(a)=0$ and $g(b)=f(b)-f(a)-m(b-a)=0$. So Rolle gives a $c$ with $g'(c)=0$, which says $f'(c)-m=0$. || $g'(x)=f'(x)-m$.
break: Not differentiable: $f(x)=|x|$ on $[-1,1]$. The average rate is $0$, but the slope is only ever $-1$ or $1$. The corner lets it skip $0$.
break: Not continuous: on $[0,1]$, $f(x)=x$ for $x<1$ and $f(1)=0$. The average rate is $0$, but the slope is $1$ everywhere inside.
exam: "Must there be a time when $v(t)=k$?" with a table. Full credit: state that $f$ is differentiable (so continuous), compute the average rate of change, and conclude by the MVT. Don't confuse it with the IVT: the IVT is about values of $f$; the MVT is about values of $f'$.
box: MVT or IVT? || IVT: $f$ continuous on $[a,b]$, $k$ between $f(a)$ and $f(b)$ $\Rightarrow$ $f(c)=k$ for some $c$. A value of $f$. ¶ MVT: $f$ continuous on $[a,b]$ and differentiable on $(a,b)$ $\Rightarrow$ $f'(c)=\frac{f(b)-f(a)}{b-a}$ for some $c$. A value of $f'$. ¶ To show $f'(c)=k$ from a table of $f$: MVT. To show $f(c)=k$: IVT.
id: pf-mvtivt
prf: The IVT guarantees heights; it uses continuity alone. || [[The IVT|1:1e:thm-0]]
prf: The MVT guarantees slopes; it needs the slope to exist inside the interval. || [[The MVT|5:thm-1]]
prf: If the table gives $f'$ instead of $f$, the IVT applied to $f'$ also gives values of $f'$, but only if $f'$ is known to be continuous. || The IVT on a different function.
ex: Find the $c$ || $f(x)=x^3-x$ on $[0,2]$. Find every $c$ that satisfies the MVT.
plan: Check the conditions, compute the average rate, set $f'(c)$ equal to it.
st: $f$ is a polynomial, so it is continuous on $[0,2]$ and differentiable on $(0,2)$. || The conditions. || [[The MVT|5:thm-1]]
st: $\frac{f(2)-f(0)}{2-0}=\frac{6-0}{2}=3$. || The average rate of change. || [[The MVT|5:thm-1]]
st: $f'(c)=3c^2-1=3$, so $c^2=\frac43$ and $c=\frac{2}{\sqrt3}\approx1.155$. || Only the positive root is in $(0,2)$. || [[The MVT|5:thm-1]]
chk: $f'(1.155)=3(1.333)-1=3$. ✓
ex: A rate from a table || A car's position $s(t)$, in miles, is differentiable. $s(0)=0$, $s(2)=110$, $s(3)=160$. Must the velocity be exactly $55$ mph at some time in $(0,2)$? Must it be $50$ mph in $(2,3)$?
plan: The MVT gives the average rate on each interval as a velocity.
st: $s$ is differentiable, so continuous; the MVT applies on any interval. || Differentiable implies continuous. || [[Differentiable implies continuous|2:thm-0]]
st: On $[0,2]$: $\frac{110-0}{2}=55$. So $v(c)=55$ for some $c$ in $(0,2)$. Yes. || The average rate is a secant slope, and velocity is $s'$. || [[The MVT|5:thm-1]]
st: On $[2,3]$: $\frac{160-110}{1}=50$. So $v(c)=50$ for some $c$ in $(2,3)$. Yes. || The same reasoning on the second interval. || [[The MVT|5:thm-1]]
chk: The car averaged $55$ mph over the first two hours, so at some instant it was going exactly $55$. ✓
ap: "Since $s$ is differentiable on $(0,2)$ and continuous on $[0,2]$, and $\frac{s(2)-s(0)}{2-0}=55$, by the Mean Value Theorem there is a $c$ in $(0,2)$ with $s'(c)=55$."
ex: EVT applies or not || Which of these must have an absolute maximum? (a) $\frac1x$ on $[1,4]$; (b) $\frac1x$ on $(0,4]$; (c) $\tan x$ on $\left[0,\frac\pi2\right)$.
plan: Check continuity and whether the interval is closed.
st: (a) $\frac1x$ is continuous on the closed interval $[1,4]$: yes. The max is $f(1)=1$. || Both conditions hold, and $\frac1x$ is decreasing. || [[The EVT|5:thm-0]]
st: (b) The interval isn't closed, and near $0$ the values grow without bound: no max. || The EVT's conditions fail, and the conclusion fails too. || [[The EVT|5:thm-0]]
st: (c) Not closed; $\tan x\to\infty$ as $x\to\frac\pi2^-$: no max. || The same failure. || [[The EVT|5:thm-0]]
chk: When the conditions fail, the EVT says nothing. Here the conclusion actually fails as well. ✓
ex: MVT with a log || $f(x)=\ln x$ on $[1,e]$. Find the $c$ that the Mean Value Theorem promises.
plan: Check the conditions, compute the average rate, set $f'(c)$ equal to it, and make sure $c$ lands inside the interval.
st: $\ln x$ is continuous on $[1,e]$ and differentiable on $(1,e)$, because it is defined and smooth for every $x>0$. || The MVT only promises a $c$ when both conditions hold, so state them first. || [[The MVT|5:thm-1]]
st: $\frac{f(e)-f(1)}{e-1}=\frac{1-0}{e-1}=\frac{1}{e-1}$. || The average rate of change is the secant slope. $\ln e=1$ and $\ln1=0$. || [[The MVT|5:thm-1]]
st: $f'(c)=\frac1c=\frac{1}{e-1}$, so $c=e-1\approx1.718$. || The tangent slope at $c$ must equal the secant slope. Flip both sides to solve. || [[Derivative of $\ln x$|3:der-1]]
st: $1<1.718<e\approx2.718$, so $c$ is inside $(1,e)$. || The MVT's $c$ has to be strictly between the endpoints. Always check where your answer lands. || [[The MVT|5:thm-1]]
chk: $f'(e-1)=\frac{1}{1.718}\approx0.582$, and the secant slope is $\frac{1}{e-1}\approx0.582$. ✓
ex: Rolle's Theorem with trig || $f(x)=\sin x+\cos x$ on $\left[0,\frac\pi2\right]$. Show that Rolle's Theorem applies, and find the $c$.
plan: Rolle's Theorem is the MVT when the two endpoint heights are equal. Then the secant slope is $0$, so you look for $f'(c)=0$.
st: $f$ is continuous and differentiable everywhere, because $\sin x$ and $\cos x$ are. || Rolle's Theorem needs the same two conditions as the MVT. || [[The MVT|5:thm-1]]
st: $f(0)=0+1=1$ and $f\left(\frac\pi2\right)=1+0=1$. The heights are equal. || That is the extra condition in Rolle's Theorem. It makes the secant line flat. || [[Rolle's Theorem|5:thm-1]]
st: $f'(x)=\cos x-\sin x=0$ when $\cos x=\sin x$, so $\tan x=1$ and $c=\frac\pi4$. || Divide both sides by $\cos x$, which is not $0$ inside $\left(0,\frac\pi2\right)$. || [[Trig derivatives|2:der-3]]
chk: $\frac\pi4\approx0.785$ is inside $(0,1.571)$, and $f\left(\frac\pi4\right)=\sqrt2\approx1.414$ is the top of the hump between two equal heights. ✓
ex: When the MVT doesn't apply || $f(x)=x^{2/3}$ on $[-1,8]$. Does the MVT apply? Is there a $c$ in $(-1,8)$ where $f'(c)$ equals the average rate of change?
plan: Check differentiability on the open interval first. Then test whether a $c$ happens to exist anyway.
st: $f'(x)=\frac23x^{-1/3}=\frac{2}{3\sqrt[3]{x}}$, which does not exist at $x=0$. Since $0$ is inside $(-1,8)$, the MVT does not apply. || The MVT needs a slope at every point inside the interval. This graph has a cusp at $0$. || [[The MVT|5:thm-1]]
st: Average rate: $\frac{f(8)-f(-1)}{8-(-1)}=\frac{4-1}{9}=\frac13$. || $8^{2/3}=\left(\sqrt[3]8\right)^2=4$ and $(-1)^{2/3}=\left(\sqrt[3]{-1}\right)^2=1$. || Secant slope
st: For $c<0$, $f'(c)<0$, so it can't equal $\frac13$. For $c>0$: $\frac{2}{3\sqrt[3]c}=\frac13$ gives $\sqrt[3]c=2$, so $c=8$. || Solve as usual, then check where the solution lands. || Algebra
st: $c=8$ is an endpoint, not inside $(-1,8)$. So no $c$ works. || When a condition of a theorem fails, its conclusion can fail too. || [[The MVT|5:thm-1]]
chk: Just left of $0$ the slopes are very negative. For $0<x<8$ they are all more than $\frac13$, and they come down to exactly $\frac13$ only at $x=8$. So no tangent inside is parallel to the secant. ✓
ex: MVT, IVT or EVT from a table || $g$ is differentiable, with $g(1)=4$, $g(3)=-2$ and $g(6)=7$. (a) Must $g'(c)=-3$ for some $c$ in $(1,3)$? (b) Must $g(c)=0$ for some $c$ in $(1,3)$? (c) Must $g'(c)=0$ for some $c$ in $(1,6)$?
plan: A question about a value of $g'$ that is an average rate calls for the MVT. A question about a value of $g$ calls for the IVT. Part (c) needs the EVT.
st: $g$ is differentiable, so it is also continuous. All three theorems can be used. || Differentiable implies continuous. || [[Differentiable implies continuous|2:thm-0]]
st: (a) $\frac{g(3)-g(1)}{3-1}=\frac{-2-4}{2}=-3$. Yes: by the MVT, $g'(c)=-3$ for some $c$ in $(1,3)$. || $-3$ is the average rate on $[1,3]$, and the MVT turns an average rate into a slope. || [[The MVT|5:thm-1]]
st: (b) $g(3)=-2<0<4=g(1)$. Yes: by the IVT, $g(c)=0$ for some $c$ in $(1,3)$. || $0$ is between the two heights, and $g$ is continuous. || [[The IVT|1:1e:thm-0]]
st: (c) By the EVT, $g$ has an absolute min on $[1,6]$. It is at most $g(3)=-2$, which is lower than both $g(1)=4$ and $g(6)=7$. So the min is not at an endpoint: it is at some $c$ inside $(1,6)$. || The lowest point can't be an endpoint when a point in the middle is lower than both endpoints. || [[The EVT|5:thm-0]]
st: At an interior min where $g$ is differentiable, $g'(c)=0$. So yes. || If the slope there were not $0$, $g$ would still be falling or rising, and it wouldn't be the lowest point. || [[The EVT|5:thm-0]]
chk: The MVT on all of $[1,6]$ only gives $g'(c)=\frac{7-4}{5}=\frac35$. A slope of $0$ is not that average rate, which is why part (c) needs the EVT. ✓
link: Back to Unit 1: the IVT is about values of $f$; the MVT is about values of $f'$.
link: Ahead to Topic 2: the MVT is what makes "positive derivative means increasing" true.
link: Ahead to Unit 6: the MVT proves the Fundamental Theorem of Calculus.
link: Ahead to Unit 8: the average value of a function is reached, by the MVT for integrals.
quiz: $f$ is differentiable, $f(1)=3$ and $f(5)=11$. Which must be true? || $f(c)=7$ only at $c=3$ || $f'(3)=2$ || *$f'(c)=2$ for some $c$ in $(1,5)$ || $f'(c)\ge2$ for all $c$ || The average rate is $\frac{11-3}{5-1}=2$, so by the MVT some $c$ has $f'(c)=2$. The MVT doesn't say where, and $f'$ can be smaller elsewhere.
myth: "The MVT tells you where the slope equals the average." || It names a $c$. || It only says that a $c$ exists. To find it, you solve $f'(c)=m$.
myth: "Every continuous function on any interval has a max." || Graphs you draw usually have a top. || On $(0,1)$, $f(x)=x$ creeps toward $1$ without reaching it. The interval must include its endpoints.
sum: EVT: continuous on $[a,b]$ $\Rightarrow$ an absolute max and min, at critical points or endpoints. ¶ MVT: continuous on $[a,b]$, differentiable on $(a,b)$ $\Rightarrow$ some $f'(c)$ equals the average rate. ¶ IVT is about values of $f$; MVT is about values of $f'$. ¶ State the conditions on the AP exam.
check: A car's position is differentiable, and it covered $100$ miles in $2$ hours. What does the MVT guarantee? What doesn't it guarantee? || That at some instant the velocity was exactly $50$ mph. It doesn't say when, and it doesn't promise the car ever went $70$ or even went over $50$.
check: Why does the EVT need a closed interval, while the MVT only needs differentiability on the open interval? || The EVT needs endpoints included so a max can't hide at a missing endpoint. The MVT only needs slopes inside; the endpoints are used just for the secant, and continuity there is enough. $\sqrt x$ on $[0,1]$ has a vertical tangent at $0$, and the MVT still applies.

### 5b
book: 4.2 What Derivatives Tell Us
line: $f'>0$ means rising, $f'<0$ means falling, and a sign change of $f'$ marks a peak or a valley.
goal: Find critical points ¶ Find intervals of increase and decrease from the sign of $f'$ ¶ Classify relative extrema with the first derivative test ¶ Justify answers in AP language
words: critical point || an $x$ in the domain where $f'(x)=0$ or $f'(x)$ doesn't exist
words: increasing || $x_1<x_2$ implies $f(x_1)<f(x_2)$
words: relative max || a point higher than all nearby points
words: first derivative test || a sign change of $f'$ at a critical point tells max or min
ih: The derivative is a report
ip: The derivative tells you about the function. Where $f'>0$ the graph climbs; where $f'<0$ it falls. Peaks and valleys can only happen where the slope is $0$ or undefined. Those are the critical points: candidates, not guarantees. ¶ To decide, look at the sign of $f'$ on each side. Up then down is a peak. Down then up is a valley. The same sign on both sides is neither: the graph just pauses.
box: Increasing and decreasing test || If $f'(x)>0$ for every $x$ in an interval, $f$ is increasing on that interval. ¶ If $f'(x)<0$ on an interval, $f$ is decreasing there. ¶ If $f'(x)=0$ on an interval, $f$ is constant there.
id: thm-2
ph: Why it's true
prf: Take any $x_1<x_2$ in the interval. The MVT gives $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$ for some $c$ between them. || [[The MVT|5:thm-1]] on $[x_1,x_2]$.
prf: If $f'>0$, both factors are positive, so $f(x_2)>f(x_1)$. That's exactly "increasing." || A positive times a positive.
prf: The same argument with $f'<0$ gives decreasing, and with $f'=0$ gives $f(x_2)=f(x_1)$: constant. || That's why antiderivatives differ only by $+C$ (Unit 6).
break: The sign has to hold on an interval with no gaps. $f(x)=-\frac1x$ has $f'(x)=\frac{1}{x^2}>0$ everywhere it's defined, but $f(-1)=1>f(1)=-1$. The break at $0$ ruins "increasing."
exam: Justify with $f'$: "$f$ is increasing on $(2,5)$ because $f'(x)>0$ there."
box: First derivative test || At a critical point $c$ where $f$ is continuous: ¶ $f'$ changes from $+$ to $-$: relative max. ¶ $f'$ changes from $-$ to $+$: relative min. ¶ $f'$ doesn't change sign: neither.
id: pf-fdt
prf: Relative extrema can only happen at critical points: where $f'$ exists and isn't $0$, the function is rising or falling right there, so it can't be a peak. || The interior step of [[the EVT box|5:thm-0]].
prf: $+$ then $-$: $f$ rises up to $c$ and falls after it, so $f(c)$ is higher than its neighbors. || [[Increasing and decreasing test|5:thm-2]]
prf: $-$ then $+$: falls then rises, a valley. Same sign: rises (or falls) on both sides, so no peak or valley. || The same test on each side.
exam: FRQ justifications: "$f$ has a relative max at $x=3$ because $f'$ changes from positive to negative there." Never just "because $f'(3)=0$."
ex: Sign chart || $f(x)=x^4-4x^3$. Find where $f$ increases and decreases, and classify the critical points.
plan: Factor $f'$, find its zeros, test signs between them.
st: $f'(x)=4x^3-12x^2=4x^2(x-3)$. || Power rule, then factor. || [[Power rule|2:der-0]]
st: Critical points: $x=0$ and $x=3$. || $f'=0$; $f'$ exists everywhere. || [[First derivative test|5:5b:pf-fdt]]
st: Signs: $x<0$: $4x^2>0$, $x-3<0$, so $f'<0$. $0<x<3$: $f'<0$. $x>3$: $f'>0$. || Test a point in each interval. || Sign chart
st: Decreasing on $(-\infty,3)$, increasing on $(3,\infty)$. Relative min at $x=3$; at $x=0$, neither. || $f'$ goes $-\to-$ at $0$ and $-\to+$ at $3$. || [[First derivative test|5:5b:pf-fdt]]
chk: $f(3)=81-108=-27$, the lowest point. At $x=0$ the graph flattens but keeps going down. ✓
ex: A critical point where $f'$ doesn't exist || $f(x)=x^{2/3}(x-5)$. Find and classify all critical points.
plan: Simplify $f'$ into one fraction; critical points are where the top is $0$ or the bottom is $0$.
st: $f(x)=x^{5/3}-5x^{2/3}$, so $f'(x)=\frac53x^{2/3}-\frac{10}{3}x^{-1/3}=\frac{5(x-2)}{3x^{1/3}}$. || Power rule; common denominator $3x^{1/3}$. || [[Power rule|2:der-0]]
st: Critical points: $x=2$ (top is $0$) and $x=0$ ($f'$ undefined, but $f(0)$ is defined). || Both kinds count. || [[Critical points|5:5b:pf-fdt]]
st: Signs: $x<0$: $\frac{-}{-}>0$. $0<x<2$: $\frac{-}{+}<0$. $x>2$: $\frac{+}{+}>0$. || Test points. || Sign chart
st: Relative max at $x=0$ (a cusp), relative min at $x=2$. || $+\to-$ at $0$, $-\to+$ at $2$. || [[First derivative test|5:5b:pf-fdt]]
chk: $f(0)=0$ and $f(2)=2^{2/3}(-3)\approx-4.76$. The graph has a sharp point at the origin. ✓
ex: Extrema on an implicit curve || On the curve $x^2+xy+y^2=27$, find the points with a horizontal tangent, where $y$ could have a max or min.
plan: Differentiate implicitly, set $\frac{dy}{dx}=0$, and solve together with the curve.
st: $2x+y+x\frac{dy}{dx}+2y\frac{dy}{dx}=0$, so $\frac{dy}{dx}=-\frac{2x+y}{x+2y}$. || Implicit differentiation with the product rule on $xy$. || [[Implicit differentiation|3:3b:pf-imp]]
st: $\frac{dy}{dx}=0$ when $y=-2x$. Then $x^2-2x^2+4x^2=27$, so $x^2=9$ and $x=\pm3$. || Top equals $0$; then substitute into the curve. || Algebra
st: Points $(3,-6)$ and $(-3,6)$. The curve is a closed oval, so $y=6$ is its highest point and $y=-6$ its lowest. || A closed curve's top and bottom have horizontal tangents. || [[The EVT|5:thm-0]]
chk: At both points $x+2y\ne0$, so the slope really is $0$, not $\frac00$. ✓
ex: A peak and a valley with $e^x$ || $f(x)=x\,e^{-x^2/2}$. Find where $f$ increases and decreases, and classify the critical points.
plan: Use the product rule, factor out the exponential (it is never $0$), and make a sign chart from what is left.
st: $f'(x)=e^{-x^2/2}+x\cdot e^{-x^2/2}\cdot(-x)=\left(1-x^2\right)e^{-x^2/2}$. || Product rule. The chain rule gives $\frac{d}{dx}e^{-x^2/2}=-x\,e^{-x^2/2}$. || [[Product rule|2:der-1]]
st: $e^{-x^2/2}>0$ always, so $f'=0$ only when $1-x^2=0$: $x=-1$ and $x=1$. $f'$ exists everywhere. || An exponential is never $0$ and never negative, so it can't make $f'=0$ and it never changes the sign. || [[Critical points|5:5b:pf-fdt]]
st: Sign of $1-x^2$: negative for $x<-1$, positive for $-1<x<1$, negative for $x>1$. || Test $x=-2$, $0$ and $2$: you get $-3$, $1$ and $-3$. || Sign chart
st: Decreasing on $(-\infty,-1)$ and $(1,\infty)$, increasing on $(-1,1)$. Relative min at $x=-1$, relative max at $x=1$. || $f'$ goes $-\to+$ at $-1$ and $+\to-$ at $1$. || [[First derivative test|5:5b:pf-fdt]]
chk: $f(1)=e^{-1/2}\approx0.607$ and $f(-1)\approx-0.607$. $f$ is odd, so its max and min are mirror images. ✓
ap: "$f$ has a relative maximum at $x=1$ because $f'$ changes from positive to negative there."
ex: A trig sign chart on an interval || $f(x)=x-2\sin x$ on $[0,2\pi]$. Find where $f$ is increasing and decreasing, and classify the critical points.
plan: Solve $f'=0$ inside the interval, then test one point in each piece.
st: $f'(x)=1-2\cos x$. || The derivative of $\sin x$ is $\cos x$. || [[Trig derivatives|2:der-3]]
st: $f'=0$ when $\cos x=\frac12$: $x=\frac\pi3$ and $x=\frac{5\pi}{3}$ in $(0,2\pi)$. || The two angles on the unit circle whose $x$-coordinate is $\frac12$. || Unit circle
st: Test $x=\frac\pi6$: $1-2\cdot\frac{\sqrt3}{2}=1-\sqrt3<0$. Test $x=\pi$: $1-2(-1)=3>0$. Test $x=\frac{11\pi}{6}$: $1-\sqrt3<0$. || $f'$ is continuous, so it can only change sign at its zeros. One test point per piece is enough. || Sign chart
st: Increasing on $\left(\frac\pi3,\frac{5\pi}{3}\right)$, decreasing on $\left(0,\frac\pi3\right)$ and $\left(\frac{5\pi}{3},2\pi\right)$. Relative min at $x=\frac\pi3$, relative max at $x=\frac{5\pi}{3}$. || $f'$ goes $-\to+$ at $\frac\pi3$ and $+\to-$ at $\frac{5\pi}{3}$. || [[First derivative test|5:5b:pf-fdt]]
chk: $f\left(\frac\pi3\right)=\frac\pi3-\sqrt3\approx-0.685$ and $f\left(\frac{5\pi}{3}\right)=\frac{5\pi}{3}+\sqrt3\approx6.968$: low, then high. ✓
ex: Critical points that aren't extrema || $f(x)=\sqrt[3]{x^2-4}$. Find all the critical points and classify each one.
plan: Write $f'$ as one fraction. The top gives $f'=0$; the bottom gives $f'$ undefined. Then check the sign of $f'$ on each side.
st: $f(x)=\left(x^2-4\right)^{1/3}$, so $f'(x)=\frac13\left(x^2-4\right)^{-2/3}\cdot2x=\frac{2x}{3\left(x^2-4\right)^{2/3}}$. || Power rule with the chain rule: the inside $x^2-4$ has derivative $2x$. || [[Chain rule|3:der-0]]
st: Critical points: $x=0$ (the top is $0$), and $x=-2$ and $x=2$ (the bottom is $0$, but $f(\pm2)=0$ is defined). || Both kinds count as critical points. || [[Critical points|5:5b:pf-fdt]]
st: The bottom is a cube root squared, so it is never negative. The sign of $f'$ is the sign of $2x$: negative for $x<0$, positive for $x>0$. || Only the top decides the sign. || Sign chart
st: Relative min at $x=0$, where $f(0)=\sqrt[3]{-4}\approx-1.587$. At $x=\pm2$ there is no extremum, because $f'$ has the same sign on both sides. || $-\to+$ at $0$. At $-2$ it is $-\to-$, and at $2$ it is $+\to+$. || [[First derivative test|5:5b:pf-fdt]]
chk: At $x=\pm2$ the graph crosses the $x$-axis with a vertical tangent and keeps going the same way. A critical point is only a candidate. ✓
link: Back to Topic 1: the MVT is the proof behind the increasing test.
link: Ahead to Topic 3: the second derivative test is a shortcut for this test.
link: Ahead to Unit 6: an accumulation function $\int_a^xf(t)\,dt$ has derivative $f(x)$, so you read its extrema from the sign of $f$.
quiz: $f'(x)=(x-1)^2(x+2)$. Where does $f$ have a relative minimum? || $x=1$ || *$x=-2$ || $x=1$ and $x=-2$ || Nowhere || $f'$ changes from $-$ to $+$ at $x=-2$. At $x=1$, $(x-1)^2\ge0$ doesn't change sign, so $f'$ stays positive on both sides: no extremum there.
myth: "If $f'(c)=0$, then $f$ has a max or min at $c$." || Peaks and valleys do have flat tangents, so a flat tangent feels like their signature. || Flat is necessary but not enough. $f(x)=x^3$ has $f'(0)=0$ but keeps rising through $0$. You need $f'$ to change sign.
myth: "Critical points only come from $f'=0$." || Setting the derivative to $0$ is the first step you learn. || Points where $f'$ doesn't exist count too: $|x|$ has its min at a corner, and $x^{2/3}(x-5)$ has its max at a cusp.
sum: Critical points: $f'=0$ or $f'$ undefined (with $f$ defined). ¶ $f'>0$: increasing. $f'<0$: decreasing. Proved with the MVT. ¶ First derivative test: $+\to-$ max, $-\to+$ min, no change neither. ¶ Justify with the sign change of $f'$.
check: Can a function have $f'(c)=0$ and no max or min there? Why? || Yes: $f(x)=x^3$ at $0$. The slope is $0$ for an instant but nonnegative on both sides, so the function keeps increasing.
check: Can a function have a max at a point where $f'(c)$ doesn't exist? || Yes. $f(x)=-|x|$ has a max at $0$, a sharp corner with no derivative. That's why "critical point" includes points where $f'$ is undefined.

### 5c
book: 4.2 What Derivatives Tell Us · 4.3 Graphing Functions
line: $f''>0$ bends up, $f''<0$ bends down; inflection points are where it switches.
goal: Find intervals of concavity from the sign of $f''$ ¶ Find inflection points ¶ Use the second derivative test ¶ Sketch a graph from $f'$ and $f''$
words: concave up || $f'$ increasing; the graph bends up like a cup
words: concave down || $f'$ decreasing; the graph bends down like a cap
words: inflection point || a point where $f$ is continuous and the concavity changes
words: second derivative test || at a critical point with $f'(c)=0$, the sign of $f''(c)$ tells max or min
ih: How the slope changes
ip: The second derivative reports how the slope itself changes. $f''>0$ means the slopes are increasing, so the graph bends up like a cup. $f''<0$ means the slopes are decreasing, so it bends down like a cap. An inflection point is where the bending switches. ¶ This also gives a quick test at a flat spot. At the bottom of a cup the slope is $0$ and increasing: a minimum. At the top of a cap it's $0$ and decreasing: a maximum.
box: Concavity and inflection points || $f''>0$ on an interval: $f$ is concave up there. $f''<0$: concave down. ¶ An inflection point is where $f$ is continuous and $f''$ changes sign. Candidates: where $f''=0$ or $f''$ doesn't exist.
id: pf-conc
prf: Concave up is defined as $f'$ increasing. || The picture: slopes climb from left to right.
prf: $f'$ is increasing where its derivative, $f''$, is positive. || [[Increasing and decreasing test|5:thm-2]] applied to $f'$.
prf: An inflection point is where $f'$ switches from increasing to decreasing (or back), which is where $f''$ changes sign. || The first derivative test idea, one level up.
exam: Justify inflection points with a sign change: "$f$ has an inflection point at $x=2$ because $f''$ changes sign there." Or, from a graph of $f'$: "because $f'$ changes from increasing to decreasing."
box: Second derivative test || If $f'(c)=0$ and $f''(c)<0$, then $f$ has a relative max at $c$. ¶ If $f'(c)=0$ and $f''(c)>0$, then $f$ has a relative min at $c$. ¶ If $f''(c)=0$, the test says nothing; use the first derivative test.
id: der-0
ph: Why it works
prf: Suppose $f'(c)=0$ and $f''(c)<0$. Then $f'$ is decreasing as it passes through $c$. || $f''$ is the derivative of $f'$.
prf: A decreasing $f'$ that equals $0$ at $c$ must be positive just before $c$ and negative just after. || It passes down through $0$.
prf: That's the first derivative test for a max. So the second derivative test is a shortcut for the first. || [[First derivative test|5:5b:pf-fdt]]
prf: When $f''(c)=0$ the shortcut says nothing: $x^3$, $x^4$ and $-x^4$ all have $f'(0)=f''(0)=0$, but they have neither, a min and a max. || Three different answers, same test result.
ex: Concavity and inflection || $f(x)=x^3-6x^2+5$. Find the intervals of concavity and the inflection point.
plan: Find $f''$, find where it is $0$, test its sign.
st: $f'(x)=3x^2-12x$, $f''(x)=6x-12$. || Power rule twice. || [[Higher derivatives|3:3d:pf-high]]
st: $f''=0$ at $x=2$. $f''<0$ for $x<2$, $f''>0$ for $x>2$. || A line through $(2,0)$ with positive slope. || [[Concavity|5:5c:pf-conc]]
st: Concave down on $(-\infty,2)$, concave up on $(2,\infty)$. Inflection point at $(2,f(2))=(2,-11)$. || $f''$ changes sign at $2$. || [[Concavity|5:5c:pf-conc]]
chk: A cubic with positive leading coefficient bends down then up, with its inflection halfway between its critical points $0$ and $4$. ✓
ex: Second derivative test || Classify the critical points of $f(x)=x^3-6x^2+5$ with the second derivative test.
plan: Critical points from $f'=0$, then the sign of $f''$ there.
st: $f'(x)=3x(x-4)=0$ at $x=0$ and $x=4$. || Factor. || [[Critical points|5:5b:pf-fdt]]
st: $f''(0)=-12<0$: relative max. $f''(4)=12>0$: relative min. || Concave down at a flat spot is a peak; concave up is a valley. || [[Second derivative test|5:der-0]]
chk: $f(0)=5$ and $f(4)=-27$: a high point then a low point. ✓
ap: "$f$ has a relative maximum at $x=0$ because $f'(0)=0$ and $f''(0)<0$."
ex: When the test fails || Classify the critical point $x=0$ of $f(x)=x^4-2x^3$, and of $g(x)=x^4$.
plan: Try the second derivative test; if $f''=0$ fall back to the first derivative test.
st: $f'(x)=4x^3-6x^2=2x^2(2x-3)$, so $f'(0)=0$. $f''(x)=12x^2-12x$, so $f''(0)=0$: no conclusion. || The second derivative test says nothing when $f''=0$. || [[Second derivative test|5:der-0]]
st: Signs of $f'$ near $0$: $2x^2\ge0$ and $2x-3<0$, so $f'\le0$ on both sides. Neither max nor min. || $f'$ doesn't change sign. || [[First derivative test|5:5b:pf-fdt]]
st: For $g=x^4$: $g''(0)=0$ too, but $g'=4x^3$ goes $-\to+$: a min. || Same test result, different answer. || [[First derivative test|5:5b:pf-fdt]]
chk: $f''$ changes sign at $0$ ($12x(x-1)$: positive then negative), so $x=0$ is an inflection point of $f$, a flat one. ✓
ex: Concavity of $x\,e^x$ || $f(x)=x\,e^x$. Find the intervals of concavity and the inflection point.
plan: Differentiate twice with the product rule, factor out $e^x$, and look at the sign of what is left.
st: $f'(x)=e^x+xe^x=(x+1)e^x$. || Product rule. || [[Product rule|2:der-1]]
st: $f''(x)=e^x+(x+1)e^x=(x+2)e^x$. || Product rule again, on $(x+1)e^x$. || [[Higher derivatives|3:3d:pf-high]]
st: $e^x>0$, so $f''$ has the sign of $x+2$: negative for $x<-2$, positive for $x>-2$. || The exponential never changes the sign. || [[Concavity|5:5c:pf-conc]]
st: Concave down on $(-\infty,-2)$, concave up on $(-2,\infty)$. Inflection point at $\left(-2,-2e^{-2}\right)\approx(-2,-0.271)$. || $f''$ changes sign at $-2$, and $f$ is continuous there. || [[Concavity|5:5c:pf-conc]]
chk: The minimum of $f$ is at $x=-1$, where $f'=0$. The inflection point is to its left, where the graph starts to flatten out toward the $x$-axis. ✓
ex: Second derivative test with a fraction || $f(x)=x+\frac4x$. Find the critical points and classify them with the second derivative test.
plan: Solve $f'=0$, then use the sign of $f''$ at each critical point. Keep in mind that $x=0$ is not in the domain.
st: $f'(x)=1-\frac{4}{x^2}=0$ when $x^2=4$: $x=-2$ and $x=2$. || $f'$ is undefined at $x=0$, but so is $f$, so $0$ is not a critical point. || [[Critical points|5:5b:pf-fdt]]
st: $f''(x)=\frac{8}{x^3}$. || $\frac{d}{dx}\left(-4x^{-2}\right)=8x^{-3}$. || [[Power rule|2:der-0]]
st: $f''(2)=1>0$: relative min, $f(2)=4$. $f''(-2)=-1<0$: relative max, $f(-2)=-4$. || A flat spot where the graph is concave up is a valley; concave down is a peak. || [[Second derivative test|5:der-0]]
chk: The relative max ($-4$) is lower than the relative min ($4$). That can happen because the graph breaks at $x=0$: "relative" only compares nearby points. ✓
ap: "$f$ has a relative minimum at $x=2$ because $f'(2)=0$ and $f''(2)>0$."
ex: An inflection point where $f''$ doesn't exist || $f(x)=x^{1/3}(x+4)$. Find the inflection points.
plan: The candidates are where $f''=0$ and where $f''$ is undefined but $f$ is defined. Test the sign of $f''$ around each one.
st: $f(x)=x^{4/3}+4x^{1/3}$, so $f'(x)=\frac43x^{1/3}+\frac43x^{-2/3}$. || Distribute first, then use the power rule term by term. || [[Power rule|2:der-0]]
st: $f''(x)=\frac49x^{-2/3}-\frac89x^{-5/3}=\frac{4(x-2)}{9x^{5/3}}$. || Common denominator $9x^{5/3}$: $\frac49x^{-2/3}=\frac{4x}{9x^{5/3}}$. || Algebra
st: Candidates: $x=2$ (the top is $0$) and $x=0$ (the bottom is $0$, but $f(0)=0$ is defined). || Both kinds of candidate count, just as for critical points. || [[Concavity|5:5c:pf-conc]]
st: Signs: for $x<0$, $\frac{-}{-}>0$. For $0<x<2$, $\frac{-}{+}<0$. For $x>2$, $\frac{+}{+}>0$. || $x^{5/3}$ has the same sign as $x$, because a cube root keeps the sign. || Sign chart
st: Inflection points at $(0,0)$ and at $\left(2,6\sqrt[3]2\right)\approx(2,7.56)$. || $f''$ changes sign at both, and $f$ is continuous at both. || [[Concavity|5:5c:pf-conc]]
chk: At $x=0$, $f'$ is undefined too (because of the $x^{-2/3}$ term). The graph has a vertical tangent there and switches from a cup to a cap as it passes through. ✓
link: Back to Unit 4: concavity decides whether a tangent-line estimate is too high or too low.
link: Ahead to Topic 5: on a graph of $f'$, inflection points of $f$ are its peaks and valleys.
link: Ahead to Unit 7: logistic growth is fastest at its inflection point.
quiz: $f''(x)=x^2(x-1)$. At which $x$ does $f$ have an inflection point? || $x=0$ || *$x=1$ || $x=0$ and $x=1$ || Nowhere || $f''$ changes sign only at $x=1$. At $x=0$, $x^2\ge0$, so $f''$ is negative on both sides: no change in concavity.
myth: "An inflection point is wherever $f''=0$." || That's where you look for candidates, so the two ideas blur. || $f''$ has to change sign. $f(x)=x^4$ has $f''(0)=0$, but it's concave up on both sides, so no inflection.
myth: "Concave up means increasing." || Both sound like going up. || Concave up means the slope is increasing. A curve can fall while concave up: $e^{-x}$ falls everywhere and bends up everywhere.
sum: $f''>0$: concave up. $f''<0$: concave down. ¶ Inflection point: $f''$ changes sign (and $f$ is continuous). ¶ Second derivative test: $f'(c)=0$ with $f''(c)<0$ is a max, $f''(c)>0$ a min, $f''(c)=0$ no conclusion.
check: Why doesn't $f''(c)=0$ tell you anything in the second derivative test? || $x^3$, $x^4$ and $-x^4$ all have $f'(0)=f''(0)=0$, yet give neither, a min and a max. The test has nothing to go on.
check: Can a graph be decreasing and concave up? Sketch one. || Yes. $e^{-x}$ or $\frac1x$ for $x>0$: falling, but less and less steeply.

### 5d
book: 4.1 Maxima and Minima · 4.4 Optimization Problems
line: Find the largest or smallest value: compare candidates on a closed interval, or use one critical point on an open one.
goal: Find absolute extrema with the candidates test ¶ Set up an optimization problem: objective, constraint, domain ¶ Justify an absolute extremum on an open interval ¶ Interpret the answer in context
words: absolute (global) max || the largest value over the whole domain or interval
words: candidates test || on $[a,b]$, compare $f$ at critical points and endpoints
words: objective function || the quantity to make as large or small as possible
words: constraint || an equation that ties the variables together
ih: Biggest and smallest
ip: On a closed interval, the EVT promises an absolute max and min, and they can only be at critical points or endpoints. So you list those candidates, evaluate $f$ at each, and pick the largest and smallest. ¶ Optimization is the same thing dressed in a story. You want the largest area, or the cheapest can. Write the quantity as a function of one variable, find its domain, and find its absolute max or min.
box: The candidates test || If $f$ is continuous on $[a,b]$: ¶ 1. Find the critical points in $(a,b)$. ¶ 2. Evaluate $f$ at each critical point and at $a$ and $b$. ¶ 3. The largest value is the absolute max; the smallest is the absolute min.
id: pf-cand
prf: The absolute max and min exist. || [[The EVT|5:thm-0]]
prf: If one is at an interior point, $f'$ there is $0$ or undefined, so it is a critical point. Otherwise it's at an endpoint. || A max where $f'\ne0$ isn't a max: $f$ is rising or falling there.
prf: So the max and min are among the candidates, and comparing values finds them. || The list is short and complete.
exam: Free response: "Justify your answer." Show a table of the candidates and their values, then name the largest.
box: Optimization || 1. Name the quantity to optimize and the variables. Draw a picture. ¶ 2. Use the constraint to write the quantity as a function of one variable. ¶ 3. Find the domain that makes sense. ¶ 4. Find critical points; use the candidates test (closed domain) or show that the only critical point is a max or min (open domain).
id: pf-opt
prf: Reducing to one variable turns the problem into the extrema of a single function. || The constraint lets you substitute.
prf: On an open interval with exactly one critical point, a relative max is also the absolute max: if the function went higher somewhere else, it would have to turn back down, which needs another critical point. || [[First derivative test|5:5b:pf-fdt]]
prf: Alternatively, if $f''<0$ on the whole domain, any critical point is the absolute max, since the graph is concave down everywhere. || [[Concavity|5:5c:pf-conc]]
ex: Candidates on a closed interval || Find the absolute max and min of $f(x)=x^3-3x^2-9x+4$ on $[-2,4]$.
plan: Critical points in $(-2,4)$, then a table of values.
st: $f'(x)=3x^2-6x-9=3(x-3)(x+1)$, zero at $x=-1$ and $x=3$. Both are in the interval. || Power rule, then factor. || [[Candidates test|5:5d:pf-cand]]
st: $f(-2)=-8-12+18+4=2$, $f(-1)=-1-3+9+4=9$, $f(3)=27-27-27+4=-23$, $f(4)=64-48-36+4=-16$. || Evaluate at every candidate. || [[Candidates test|5:5d:pf-cand]]
st: Absolute max $9$ at $x=-1$. Absolute min $-23$ at $x=3$. || Largest and smallest values. || [[Candidates test|5:5d:pf-cand]]
chk: An endpoint could have won, but here both winners are critical points. ✓
ap: Write the table of $x$ and $f(x)$, then: "The absolute maximum is $9$, at $x=-1$."
ex: A fence || You have $600$ m of fencing for a rectangular field along a river (no fence on the river side). What dimensions give the largest area?
plan: Area is the objective; the fence length is the constraint.
st: Let $x$ be each side perpendicular to the river and $y$ the side parallel. Constraint: $2x+y=600$, so $y=600-2x$. || Three sides need fence. || [[Optimization|5:5d:pf-opt]]
st: $A(x)=x(600-2x)=600x-2x^2$, with $0<x<300$. || Area, one variable, sensible domain. || [[Optimization|5:5d:pf-opt]]
st: $A'(x)=600-4x=0$ at $x=150$. $A''=-4<0$, so it's the absolute max. || Concave down on the whole domain. || [[Optimization|5:5d:pf-opt]]
st: $150$ m by $300$ m, area $45{,}000$ m². || $y=600-300$. || Interpret
chk: Try $x=140$: $140\cdot320=44{,}800$, less. ✓
ex: The cheapest can || A can must hold $500$ cm³. Find the radius that uses the least metal (surface area including top and bottom).
plan: Minimize $S=2\pi r^2+2\pi rh$ with $\pi r^2h=500$.
st: $h=\frac{500}{\pi r^2}$, so $S(r)=2\pi r^2+\frac{1000}{r}$, $r>0$. || Substitute the constraint. || [[Optimization|5:5d:pf-opt]]
st: $S'(r)=4\pi r-\frac{1000}{r^2}=0$ gives $r^3=\frac{250}{\pi}$, so $r=\sqrt[3]{\frac{250}{\pi}}\approx4.30$ cm. || Solve. || [[Optimization|5:5d:pf-opt]]
st: $S'<0$ for smaller $r$ and $S'>0$ for larger $r$: the only critical point is a min, so it's the absolute min. || One critical point on an open interval. || [[Optimization|5:5d:pf-opt]]
chk: Then $h=\frac{500}{\pi r^2}=2r\approx8.60$ cm: the cheapest can is as tall as it is wide. ✓
ex: Candidates with trig || Find the absolute max and min of $f(x)=x+2\cos x$ on $[0,\pi]$.
plan: Find the critical points inside the interval, then compare $f$ at those points and at both endpoints.
st: $f'(x)=1-2\sin x=0$ when $\sin x=\frac12$: $x=\frac\pi6$ and $x=\frac{5\pi}{6}$. || Both are in $(0,\pi)$, and $f'$ exists everywhere. || [[Candidates test|5:5d:pf-cand]]
st: $f(0)=2$, $f\left(\frac\pi6\right)=\frac\pi6+\sqrt3\approx2.256$, $f\left(\frac{5\pi}{6}\right)=\frac{5\pi}{6}-\sqrt3\approx0.886$, $f(\pi)=\pi-2\approx1.142$. || $\cos\frac\pi6=\frac{\sqrt3}{2}$ and $\cos\frac{5\pi}{6}=-\frac{\sqrt3}{2}$, so $2\cos x$ gives $\pm\sqrt3$. || [[Candidates test|5:5d:pf-cand]]
st: Absolute max $\frac\pi6+\sqrt3$ at $x=\frac\pi6$. Absolute min $\frac{5\pi}{6}-\sqrt3$ at $x=\frac{5\pi}{6}$. || The largest and smallest of the four values. || [[Candidates test|5:5d:pf-cand]]
chk: The endpoint $f(0)=2$ came close to winning ($2.256$ against $2$). That's why every endpoint goes in the table. ✓
ex: The closest point on a curve || Find the point on $y=\sqrt x$ that is closest to $(3,0)$.
plan: Minimize the distance. Its square has its minimum at the same point and has no square root, so minimize the square instead.
st: A point on the curve is $\left(x,\sqrt x\right)$. Its squared distance to $(3,0)$ is $D(x)=(x-3)^2+\left(\sqrt x\right)^2=x^2-5x+9$, for $x\ge0$. || The distance formula, squared. The curve gives $y$ in terms of $x$, so there is only one variable. || [[Optimization|5:5d:pf-opt]]
st: $D'(x)=2x-5=0$ at $x=\frac52$. || With the square root gone, the derivative is easy. || [[Optimization|5:5d:pf-opt]]
st: $D''(x)=2>0$ on the whole domain, so $x=\frac52$ is the absolute min. || Concave up everywhere: the only critical point is the lowest point. || [[Optimization|5:5d:pf-opt]]
st: The point is $\left(\frac52,\sqrt{\frac52}\right)\approx(2.5,1.581)$, at distance $\sqrt{D\left(\frac52\right)}=\sqrt{\frac{11}{4}}=\frac{\sqrt{11}}{2}\approx1.658$. || Take the square root at the end to get the distance itself. || Interpret
chk: The point at $x=0$ is $3$ away, and the point at $x=3$ is $\sqrt3\approx1.732$ away. Both are farther than $1.658$. ✓
ex: An open box || Cut equal squares of side $x$ from the corners of a $12$ in by $12$ in sheet, and fold up the sides to make an open box. What $x$ gives the largest volume?
plan: Volume is the objective. The size of the sheet limits $x$, which gives a closed interval for the candidates test.
st: The base is $(12-2x)$ by $(12-2x)$ and the height is $x$, so $V(x)=x(12-2x)^2$, with $0\le x\le6$. || Each side loses a square at both ends, and $x$ can't be more than half of $12$. || [[Optimization|5:5d:pf-opt]]
st: $V'(x)=(12-2x)^2+x\cdot2(12-2x)(-2)=(12-2x)(12-2x-4x)=(12-2x)(12-6x)$. || Product rule (with the chain rule on $(12-2x)^2$), then factor out $(12-2x)$. || [[Product rule|2:der-1]]
st: $V'=0$ at $x=6$ and $x=2$. Only $x=2$ is inside $(0,6)$. || $x=6$ is an endpoint, so it goes in the table as an endpoint. || [[Candidates test|5:5d:pf-cand]]
st: $V(0)=0$, $V(2)=2\cdot8^2=128$, $V(6)=0$. The largest volume is $128$ in³, at $x=2$. || Compare the critical point with both endpoints. || [[Candidates test|5:5d:pf-cand]]
chk: Try $x=1.9$: $1.9\cdot8.2^2\approx127.8$. Try $x=2.1$: $2.1\cdot7.8^2\approx127.8$. Both are a little less than $128$. ✓
link: Back to Topic 1: the EVT guarantees the absolute extrema exist on a closed interval.
link: Ahead to Unit 6: absolute extrema of an accumulation function, from a graph of its rate.
link: Ahead to Unit 8: optimization problems with areas and volumes.
quiz: On $[0,3]$, $f(x)=x^2-4x+1$. What is the absolute maximum? || $-3$ || $-2$ || *$1$ || $4$ || Critical point $x=2$, where $f=-3$. Endpoints: $f(0)=1$, $f(3)=-2$. The max is $1$ at the endpoint $x=0$, a reminder to always check the endpoints.
myth: "The absolute max is always at a critical point." || Critical points are where the action is. || On a closed interval, endpoints are candidates too, and often win, especially for monotonic functions.
myth: "In optimization, $f'=0$ is the answer." || It's the main calculation. || $f'=0$ gives candidates. You still need to show it's a max (or min), check the domain, and answer the question that was asked, with units.
sum: Closed interval: compare $f$ at critical points and endpoints. ¶ Optimization: objective, constraint, one variable, domain, critical points, justify. ¶ One critical point on an open interval, or a constant concavity sign, makes a local extremum absolute.
check: Why must you check the endpoints in the candidates test? || An absolute extremum can sit at an endpoint, where $f'$ needn't be $0$. A rising function on $[a,b]$ has its max at $b$.
check: Why can one critical point on an open interval prove an absolute max? || To go higher elsewhere, the graph would have to come back down and turn again, which needs another critical point.

### 5e
book: 4.2 What Derivatives Tell Us · 4.3 Graphing Functions
line: Read $f$, $f'$ and $f''$ from each other's graphs.
goal: Read increasing, extrema, concavity and inflection of $f$ from a graph of $f'$ ¶ Match graphs of $f$, $f'$ and $f''$ ¶ Sketch $f$ from information about its derivatives
words: graph of $f'$ || a graph whose heights are the slopes of $f$
words: sign chart || a number line showing where a function is positive and negative
ih: Three graphs, one function
ip: The most common AP graph question shows you the graph of $f'$ and asks about $f$. The trap is reading it as if it were $f$. ¶ On a graph of $f'$, what matters is where it's above or below the axis (that's $f$ rising or falling), where it crosses the axis (extrema of $f$), and where it rises or falls (that's $f$'s concavity). Its own peaks and valleys are inflection points of $f$.
box: Reading $f$ from the graph of $f'$ || $f'$ above the axis: $f$ increasing. Below: decreasing. ¶ $f'$ crosses from above to below: relative max of $f$. Below to above: relative min. ¶ $f'$ increasing: $f$ concave up. $f'$ decreasing: $f$ concave down. ¶ $f'$ has a peak or valley: inflection point of $f$.
id: pf-read
prf: The height of the $f'$ graph is the slope of $f$. || [[Derivative as a function|2:2a:pf-func]]
prf: Its sign gives rising or falling, and its sign changes give extrema. || [[Increasing test|5:thm-2]], [[first derivative test|5:5b:pf-fdt]]
prf: Its slope is $f''$, which gives concavity, and where its slope changes sign, $f$ has an inflection. || [[Concavity|5:5c:pf-conc]]
exam: Justify from the graph of $f'$, not from $f$: "because $f'$ changes from positive to negative at $x=3$" or "because $f'$ is decreasing on $(1,4)$."
box: Matching $f$, $f'$, $f''$ || Zeros of $f'$ line up with the flat spots (peaks, valleys, flat inflections) of $f$. ¶ Zeros of $f''$ line up with the peaks and valleys of $f'$ and the inflection points of $f$. ¶ A polynomial's derivative has degree one less.
id: pf-match
prf: Flat spots of a graph are where its derivative is $0$. || [[Horizontal tangents|2:2c:pf-tan]]
prf: Apply that to $f'$: its flat spots are zeros of $f''$. || The same rule one level up.
prf: The power rule lowers degree by $1$, which helps tell the graphs apart. || [[Power rule|2:der-0]]
ex: Read a graph of $f'$ || The graph of $f'$ on $[0,6]$ starts at $f'(0)=-2$, rises to cross the axis at $x=1$, peaks at $x=3$ with height $4$, falls to cross the axis at $x=5$, and ends at $f'(6)=-1$. Describe $f$.
plan: Use the sign of $f'$ for increase and extrema, and its rise and fall for concavity.
st: $f$ decreases on $(0,1)$, increases on $(1,5)$, decreases on $(5,6)$. || Sign of $f'$. || [[Reading $f$ from $f'$|5:5e:pf-read]]
st: Relative min at $x=1$ ($f'$: $-\to+$), relative max at $x=5$ ($f'$: $+\to-$). || Sign changes of $f'$. || [[First derivative test|5:5b:pf-fdt]]
st: $f$ concave up on $(0,3)$, concave down on $(3,6)$, inflection at $x=3$. || $f'$ rises, then falls; its peak is $f$'s inflection. || [[Reading $f$ from $f'$|5:5e:pf-read]]
chk: The peak of $f'$ at $x=3$ is the point where $f$ climbs most steeply, not a max of $f$. ✓
ap: "$f$ has a relative maximum at $x=5$ because $f'$ changes from positive to negative at $x=5$."
ex: Sketch from a chart || Sketch a continuous $f$ with: $f(0)=1$; $f'<0$ for $x<0$, $f'>0$ for $x>0$; $f''>0$ for $|x|<2$, $f''<0$ for $|x|>2$.
plan: Put the sign information together interval by interval.
st: Min at $x=0$, value $1$. || $f'$ goes $-\to+$. || [[First derivative test|5:5b:pf-fdt]]
st: Concave up on $(-2,2)$, concave down outside. Inflections at $x=\pm2$. || Sign of $f''$. || [[Concavity|5:5c:pf-conc]]
st: The graph: a cup at the bottom near $0$ that rises on both sides, then bends into caps beyond $x=\pm2$, still rising away from $0$ but leveling off. || Combine the two charts. || [[Matching graphs|5:5e:pf-match]]
chk: One function that fits is $f(x)=3-2e^{-x^2/8}$: $f(0)=1$, a minimum at $0$, and inflection points at $x=\pm2$. ✓
ex: Which is which? || Three graphs are labeled A, B, C. A is a cubic with peaks at $x=-1$ and $x=1$. B is a parabola crossing the axis at $x=\pm1$. C is a line crossing at $x=0$. Which is $f$, $f'$, $f''$?
plan: Match zeros of each graph to flat spots of another, and use degrees.
st: A's flat spots are at $x=\pm1$, exactly B's zeros. So B is A's derivative. || Zeros of a derivative sit under flat spots of the function. || [[Matching graphs|5:5e:pf-match]]
st: B's flat spot (its vertex) is at $x=0$, exactly C's zero. So C is B's derivative. || The same rule. || [[Matching graphs|5:5e:pf-match]]
st: $f$ = A, $f'$ = B, $f''$ = C. || Degrees $3,2,1$ agree. || [[Power rule|2:der-0]]
chk: A cubic's inflection is halfway between its extrema, at $x=0$, which is C's zero. ✓
ex: A graph of $f'$ that touches the axis || The graph of $f'$ on $[-3,4]$ is below the axis on $(-3,-1)$ and crosses up through the axis at $x=-1$. It rises to a peak at $x=0$, then falls and touches the axis at $x=2$ without crossing, and rises again on $(2,4)$. Find the relative extrema and the inflection points of $f$.
plan: Sign changes of $f'$ give the extrema of $f$. Places where $f'$ switches between rising and falling give the inflection points.
st: $f'<0$ on $(-3,-1)$, and $f'>0$ on $(-1,2)$ and on $(2,4)$. || Above the axis means $f$ rises; below means it falls. || [[Reading $f$ from $f'$|5:5e:pf-read]]
st: Relative min at $x=-1$, because $f'$ changes from negative to positive there. || A sign change from $-$ to $+$. || [[First derivative test|5:5b:pf-fdt]]
st: At $x=2$, $f'=0$, but $f'$ is positive on both sides: no extremum. || Touching the axis is not crossing it, so $f$ keeps rising. || [[First derivative test|5:5b:pf-fdt]]
st: $f'$ rises on $(-3,0)$, falls on $(0,2)$ and rises on $(2,4)$. So $f$ is concave up, then down, then up, with inflection points at $x=0$ and $x=2$. || The peak and the valley of the $f'$ graph are where $f'$ switches between rising and falling. || [[Reading $f$ from $f'$|5:5e:pf-read]]
chk: At $x=2$, $f$ has a flat tangent and an inflection point at the same time, like $x^3$ at $0$. ✓
ap: "$f$ has a point of inflection at $x=0$ because $f'$ changes from increasing to decreasing there."
ex: From words to the derivative graphs || On an interval $(a,b)$, $f$ is decreasing and concave down. What do the graphs of $f'$ and $f''$ look like there? Give one function that fits on $(0,2)$.
plan: Turn each word about $f$ into a statement about $f'$, then go one level down to $f''$.
st: Decreasing means $f'<0$: the graph of $f'$ is below the axis. || The height of the $f'$ graph is the slope of $f$. || [[Increasing and decreasing test|5:thm-2]]
st: Concave down means $f'$ is decreasing: the graph of $f'$ falls as you go right. || That is the definition of concave down. || [[Concavity|5:5c:pf-conc]]
st: $f'$ decreasing means $f''<0$: the graph of $f''$ is below the axis. || The same test, one level up. || [[Matching graphs|5:5e:pf-match]]
st: Example: $f(x)=-x^2$ on $(0,2)$. Then $f'(x)=-2x$ is negative and falling, and $f''(x)=-2<0$. || A cap that is already past its top. || Check each condition
chk: So on $(a,b)$, $f'$ is negative and getting more negative: the graph of $f$ falls faster and faster. ✓
link: Back to Topics 2 and 3: all the tests at once.
link: Ahead to Unit 6: given a graph of $f$, read $g(x)=\int_0^xf(t)\,dt$ the same way, with $f$ playing the role of $g'$.
quiz: On the graph of $f'$, where does $f$ have a relative maximum? || Where the graph of $f'$ has a peak || Where $f'$ is largest || *Where $f'$ crosses the axis from above to below || Where $f'$ crosses from below to above || A max of $f$ is where $f$ stops rising and starts falling: $f'$ from positive to negative. A peak of $f'$ is an inflection point of $f$.
myth: "On a graph of $f'$, a peak means a max of $f$." || You're trained to look for peaks. || On an $f'$ graph, a peak is where $f$ is climbing most steeply: an inflection point of $f$. Maxima of $f$ are where the $f'$ graph crosses the axis going from above to below.
myth: "Where $f'$ is negative, $f$ is negative." || Signs seem to carry over. || $f'$ negative means $f$ is decreasing. $f$ can be falling while it is still positive.
sum: From a graph of $f'$: its sign gives rising or falling; its zero crossings give extrema; its slope gives concavity; its peaks and valleys give inflection points. ¶ Zeros of a derivative line up with flat spots of the function above it.
check: On a graph of $f'$, how do you see where $f$ is concave down? || Where the graph of $f'$ is falling.
check: The graph of $f'$ touches the axis at $x=2$ without crossing. What happens to $f$ there? || $f$ has a horizontal tangent but no max or min, since $f'$ doesn't change sign. Since $f'$ has a low or high point there, $f''$ changes sign: it's a flat inflection point.

## 6
book: Chapter 5 (5.1–5.7) and 7.1–7.4
q: You know how fast something is changing at every moment. How much does it change in total?
map: This unit has three parts. First you learn what an integral is: add up rate × time in thin slices (Topic 1), then let the slices get infinitely thin and use the Fundamental Theorem to get exact answers (Topic 2). The theorem needs antiderivatives, so the middle of the unit is a toolkit for finding them (Topics 3–6). Last, you stretch integrals to infinite intervals (Topic 7).
group: What an integral is || 6a 6b
group: The antiderivative toolkit || 6c 6d 6e 6f
group: Integrals that go to infinity || 6g
notap: In your book but not on the AP exam: 7.5 Trigonometric Substitutions. Your book's 5.5 also covers average value, and 6.1 covers velocity and net change; the lab teaches those in Unit 8.
link: Back to Unit 2: every derivative rule becomes an antiderivative rule. The product rule becomes integration by parts; the chain rule becomes substitution.
link: Back to Unit 5: the FTC proof uses "zero derivative means constant", which is also why there's a $+C$.
link: Ahead to Unit 7: solving a differential equation means integrating a rate to recover the function.
link: Ahead to Unit 8: area, volume, arc length and distance all use the same move, slice and add up, so Riemann sums turn into integrals.
link: Ahead to Unit 10: the integral test compares an infinite series with an improper integral.

### 6a
book: 5.2 Approximating Areas under Curves · 5.7 Numerical Integration
line: Estimate a total from a rate using rectangles and trapezoids.
goal: Build left, right, midpoint and trapezoidal sums from a formula or a table ¶ Tell whether an estimate is too big or too small ¶ Say what the sum means, with units
words: rate || how fast an amount changes, for example liters per minute
words: Riemann sum || an estimate of a total: add up (width $\times$ height) over thin pieces
words: subinterval (piece) || one of the small parts you cut $[a,b]$ into; $\Delta x$ is its width
words: overestimate / underestimate || an estimate that is too big / too small
words: concave up || the graph bends upward, like a cup
ih: Start with a car trip
ip: A car drives at a steady $30$ miles per hour for $2$ hours. It goes $30\times2=60$ miles. On a graph of speed against time, that's the area of a rectangle: height $30$, width $2$. Rate $\times$ time is an area. ¶ Now the speed changes, and you only have three readings: $20$ mph at $t=0$, $30$ mph at $t=1$ and $50$ mph at $t=2$ hours. During the first hour the car sped up from $20$ to $30$. If it had stayed at $20$ all hour, it would have gone $20$ miles. If it had gone $30$ all hour, $30$ miles. The truth is in between. The second hour is somewhere between $30$ and $50$ miles. ¶ So the whole trip is between $20+30=50$ and $30+50=80$ miles. The average of the two ends of each hour gives a better guess: $\frac{20+30}{2}+\frac{30+50}{2}=25+40=65$ miles.
ih: See it
viz: riemann
cap: Rectangles estimate the area under $f(x)=2+\sin x$ on $[0,6]$. The exact area is $13-\cos6\approx12.0398$.
guide: The blue curve is $f(x)=2+\sin x$, for $x$ from $0$ to $6$. Each yellow box is one piece of the sum. ¶ The slider $n$ sets the number of pieces. The Method menu sets the height of each piece: the left edge, the right edge, the middle, or a trapezoid. ¶ The line under the picture gives the sum, the exact area, and the error (sum minus exact). || Choose Left and move $n$ slowly from $1$ to $60$ (or press Play). Then set $n=4$ and switch between the four methods. || With a small $n$, the four methods give different numbers. Where the curve goes up, the left boxes stay under the curve and the right boxes stick out above it. ¶ When $n$ gets large, every method gets very close to the same number, $12.04$. The error goes to $0$. || A Riemann sum adds width $\times$ height. More pieces that are thinner give a better estimate, and in the limit you get the exact area: [[Riemann sums|6:6a:pf-sums]], [[over or under|6:6a:pf-over]], [[from a sum to an integral|6:6a:pf-rlim]].
ih: The general recipe
ip: Every estimate above follows the same four steps. ¶ 1. Cut $[a,b]$ into $n$ pieces. With equal pieces, each has width $\Delta x=\frac{b-a}{n}$, and the cut points are $x_0=a,\;x_1=a+\Delta x,\;\dots,\;x_n=b$. ¶ 2. On each piece, pretend the rate is constant: pick one height. ¶ 3. Each piece contributes height $\times$ width. ¶ 4. Add up the pieces. ¶ The only choice is which height to use. The left edge gives a left sum, the right edge a right sum, the middle a midpoint sum. Averaging both edges gives a trapezoidal sum. In the car trip, $50$ miles was the left sum, $80$ the right sum and $65$ the trapezoidal sum.
ih: Too big or too small?
ip: The car kept speeding up. So in each hour the left end was the slowest moment and the right end the fastest. That's why the left sum came out too small and the right sum too big. ¶ For trapezoids, what matters is how the graph bends. If it bends upward (concave up), the straight top of each trapezoid is above the curve. So the trapezoids include a little extra area.
box: Riemann sums || With $n$ equal pieces, $\Delta x=\frac{b-a}{n}$ and $x_i=a+i\,\Delta x$: ¶ Left: $L_n=\Delta x\,[f(x_0)+f(x_1)+\dots+f(x_{n-1})]$ ¶ Right: $R_n=\Delta x\,[f(x_1)+f(x_2)+\dots+f(x_n)]$ ¶ Midpoint: $M_n=\Delta x\,[f(m_1)+f(m_2)+\dots+f(m_n)]$, where $m_i=\frac{x_{i-1}+x_i}{2}$ is the middle of piece $i$. ¶ Unequal widths (common in AP tables): add (width of the piece) $\times$ (its height), one piece at a time.
id: pf-sums
ph: Where these formulas come from
prf: Over a piece of width $w$, a constant rate $h$ gives a total of $h\cdot w$. || Rate $\times$ time is the total when the rate doesn't change. On the graph it's a rectangle: height $\times$ width.
prf: The total over $[a,b]$ is the sum of the totals over the pieces. || The pieces don't overlap and together they cover $[a,b]$, so their totals add up to the whole.
prf: Piece $i$ runs from $x_{i-1}$ to $x_i$. A left sum uses $h=f(x_{i-1})$, a right sum $h=f(x_i)$ and a midpoint sum $h=f(m_i)$. || That choice of height is what each name means.
prf: The left edges are $x_0,\dots,x_{n-1}$ and the right edges are $x_1,\dots,x_n$. || There are $n$ pieces, so $n$ left edges and $n$ right edges. The left list never uses $x_n=b$; the right list never uses $x_0=a$.
prf: With equal widths, every term has the factor $\Delta x$, so it comes out front: $f(x_0)\Delta x+\dots+f(x_{n-1})\Delta x=\Delta x\,[f(x_0)+\dots+f(x_{n-1})]$. || The distributive law, $ab+ac=a(b+c)$.
box: Trapezoidal sum || One piece: $\dfrac{\Delta x}{2}\,[f(x_{i-1})+f(x_i)]$, the width times the average of the two edge heights. ¶ $n$ equal pieces: $T_n=\dfrac{\Delta x}{2}\,[f(x_0)+2f(x_1)+2f(x_2)+\dots+2f(x_{n-1})+f(x_n)]$ ¶ It's also the average of the left and right sums: $T_n=\dfrac{L_n+R_n}{2}$.
id: pf-trap
prf: A trapezoid with parallel sides $h_1$ and $h_2$, a distance $w$ apart, has area $w\cdot\frac{h_1+h_2}{2}$. || Cut it along a diagonal into two triangles, with bases $h_1$ and $h_2$ and the same height $w$: $\frac12wh_1+\frac12wh_2=w\cdot\frac{h_1+h_2}{2}$.
prf: On piece $i$ the parallel sides are the heights at its two edges, so its area is $\frac{\Delta x}{2}[f(x_{i-1})+f(x_i)]$. || The trapezoid stands on the $x$-axis, with vertical sides at $x_{i-1}$ and $x_i$.
prf: Add the $n$ pieces. Each inside point $x_1,\dots,x_{n-1}$ is the right edge of one piece and the left edge of the next, so its height appears twice. The ends $x_0$ and $x_n$ appear once. || Factor out the common $\frac{\Delta x}{2}$, then collect equal terms.
prf: $L_n+R_n=\Delta x\,[f(x_0)+2f(x_1)+\dots+2f(x_{n-1})+f(x_n)]$, so half of it is $T_n$. || The left and right lists share every inside point, and each list has one of the two ends.
box: Over or under? || If $f$ is increasing on $[a,b]$, the left sum is too small and the right sum is too big. If $f$ is decreasing, it's the other way around. ¶ If the graph of $f$ is concave up on $[a,b]$, the trapezoidal sum is too big. If it's concave down, the trapezoidal sum is too small. ¶ "Too big" means larger than the exact area, which Topic 2 names the definite integral.
id: pf-over
prf: Take one piece $[x_{i-1},x_i]$ and an increasing $f$. For every $x$ in the piece, $f(x_{i-1})\le f(x)\le f(x_i)$. || Increasing means a larger input gives a larger output. So the left edge has the smallest value on the piece and the right edge the largest.
prf: So the left rectangle fits under the graph, and the right rectangle covers the region under the graph on that piece. || The left rectangle's top is never above the curve, and the right rectangle's top is never below it.
prf: Area of the left rectangle $\le$ exact area of the strip $\le$ area of the right rectangle. || A region that fits inside another has a smaller area.
prf: Add over all the pieces: $L_n\le\text{exact area}\le R_n$. || Adding inequalities piece by piece keeps them true.
prf: For a decreasing $f$ the left edge has the largest value, so every inequality flips. || The same argument with "smallest" and "largest" swapped.
prf: Trapezoids: concave up means the slope keeps increasing. From the left edge, the graph starts out flatter than the straight top and ends steeper, so the curve stays below the straight top. || A concave-up graph lies below each of its chords. (Concave down: the graph bulges above each chord, so each trapezoid misses some area.)
prf: So each trapezoid covers its strip, and $T_n\ge\text{exact area}$. || The same adding-up step as before.
break: If $f$ rises and then falls on $[a,b]$, these rules say nothing: a left sum can be too big on some pieces and too small on others.
exam: AP asks "Is this an overestimate or an underestimate? Explain." The explanation must name the property and the interval: "because $f$ is increasing on $[0,2]$" or "because the graph of $f$ is concave up on $[0,2]$". From a table alone you usually can't tell, unless the problem says $f$ is increasing or concave up.
box: From a limit of sums to an integral || $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}f(a+k\,\Delta x)\,\Delta x=\int_a^bf(x)\,dx$, where $\Delta x=\dfrac{b-a}{n}$. ¶ To read a sum like this, find three things: ¶ 1. $\Delta x$: the factor that goes to $0$, like $\frac3n$. ¶ 2. $a$ and $x$: write the inside as $a+k\,\Delta x$. That expression is $x$, and $a$ is where the pieces start. ¶ 3. $b=a+n\,\Delta x$: the start plus the total length. ¶ What is left, written with $x$, is $f(x)$.
id: pf-rlim
ph: Why the limit is an integral
prf: In the sum, $x_k=a+k\,\Delta x$ is the right edge of piece $k$. || Piece $k$ ends $k$ widths to the right of $a$. The last edge is $x_n=a+n\Delta x=b$.
prf: So the sum adds $f(x_k)\cdot\Delta x$ over $n$ equal pieces of $[a,b]$. That is a right Riemann sum. || Height at the right edge $\times$ width, added up. [[Riemann sums|6:6a:pf-sums]]
prf: As $n\to\infty$, $\Delta x\to0$, and the right sums of a continuous $f$ go to the definite integral. || That is the definition of the integral. [[The definite integral|6:6b:pf-def]]
exam: AP gives a limit of a sum and four integrals. More than one form can be correct. For example, $\lim\sum\frac3n\sqrt{1+\frac{3k}{n}}$ is $\int_1^4\sqrt x\,dx$ (with $x=1+\frac{3k}{n}$) and also $\int_0^3\sqrt{1+x}\,dx$ (with $x=\frac{3k}{n}$). Check that $b-a$ equals $n\cdot\Delta x$.
ex: A table with unequal widths || Water flows into a tank at $R(t)$ liters per minute. $R(0)=4$, $R(3)=7$, $R(5)=6$, $R(9)=10$. Estimate the total water that flows in from $t=0$ to $t=9$, written $\int_0^9R(t)\,dt$, with a left sum and with a trapezoidal sum.
plan: We only know $R$ at four times, so we can't find the exact total. We estimate it with sums. The widths aren't equal, so we work one piece at a time instead of using the $\Delta x$ formulas.
st: The pieces are $[0,3]$, $[3,5]$ and $[5,9]$, with widths $3$, $2$ and $4$ minutes. || Each width is the end time minus the start time of its piece. || [[Riemann sums, unequal widths|6:6a:pf-sums]]
st: Left sum: $3\cdot R(0)+2\cdot R(3)+4\cdot R(5)$. || A left sum uses the rate at the start of each piece, times that piece's own width. || [[Left sum|6:6a:pf-sums]]
st: $=3(4)+2(7)+4(6)=12+14+24=50$. || Multiply each width by its height first, then add. || Order of operations
st: Trapezoidal sum: $3\cdot\frac{4+7}{2}+2\cdot\frac{7+6}{2}+4\cdot\frac{6+10}{2}$. || Each piece uses the average of its two edge rates, times its own width. || [[Trapezoid area|6:6a:pf-trap]]
st: $=3(5.5)+2(6.5)+4(8)=16.5+13+32=61.5$. || Average first, then multiply, then add. || Order of operations
st: Units: $\frac{\text{liters}}{\text{minute}}\times\text{minutes}=\text{liters}$. || Each term is a rate times a length of time. || Units of a product multiply
chk: The trapezoidal sum should be the average of the left and right sums. Right sum: $3(7)+2(6)+4(10)=21+12+40=73$. Average: $\frac{50+73}{2}=61.5$. ✓ This shortcut works with unequal widths too, because each trapezoid is the average of its own left and right rectangles.
ap: "Using a trapezoidal sum, $\int_0^9R(t)\,dt\approx61.5$. About $61.5$ liters of water flowed into the tank from $t=0$ to $t=9$ minutes."
ex: Too big or too small? || $f(x)=x^2$ on $[0,2]$ with two equal pieces. Find the left sum and the trapezoidal sum, and say whether each is an overestimate or an underestimate.
plan: Over or under depends on the shape of $f$: increasing or decreasing decides the left sum, and concavity decides the trapezoids. So compute each sum, then use $f'$ and $f''$ to find the shape.
st: $\Delta x=\frac{2-0}{2}=1$, so $x_0=0$, $x_1=1$, $x_2=2$. || Equal pieces: the length of the interval divided by the number of pieces. || [[$\Delta x=\frac{b-a}{n}$|6:6a:pf-sums]]
st: Left sum: $1\cdot[f(0)+f(1)]=1\cdot(0+1)=1$. || The left edges of the two pieces are $x_0$ and $x_1$. || [[Left sum|6:6a:pf-sums]]
st: $f'(x)=2x$, which is positive on $(0,2]$, so $f$ is increasing on $[0,2]$. || A positive derivative means the function is rising. || [[Increasing/decreasing test|5:thm-2]]
st: So the left sum, $1$, is an underestimate. || On an increasing function, each left height is the lowest point of its piece. || [[Over or under|6:6a:pf-over]]
st: Trapezoidal sum: $\frac12[f(0)+2f(1)+f(2)]=\frac12(0+2+4)=3$. || The inside point $x_1$ counts twice; the two ends count once. || [[Trapezoidal sum|6:6a:pf-trap]]
st: $f''(x)=2>0$, so the graph is concave up, and $3$ is an overestimate. || A concave-up graph stays below the straight top of each trapezoid. || $f''>0$ means concave up (Unit 5); [[over or under|6:6a:pf-over]]
chk: In Topic 2 you'll find the exact area: $\int_0^2x^2\,dx=\frac83\approx2.67$. It lies between $1$ and $3$, as predicted. ✓ The picture agrees too: the two left rectangles have heights $0$ and $1$, and they clearly miss the steep part of the curve near $x=2$.
ap: "The left Riemann sum is an underestimate because $f$ is increasing on $[0,2]$." "The trapezoidal sum is an overestimate because the graph of $f$ is concave up on $[0,2]$."
ex: From a limit of sums to an integral || Write $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\frac2n\left(1+\frac{2k}{n}\right)^3$ as a definite integral, and find its value.
plan: This is a limit of a Riemann sum. Find $\Delta x$, then $x$ and $a$, then $b$. Then the sum becomes an integral, and FTC part 2 (Topic 2) gives the value.
st: $\Delta x=\frac2n$. || It is the factor outside that goes to $0$ as $n$ grows. || [[From a sum to an integral|6:6a:pf-rlim]]
st: The inside is $1+\frac{2k}{n}=1+k\cdot\frac2n=a+k\,\Delta x$ with $a=1$. So $x=1+\frac{2k}{n}$. || The pieces start at $a=1$ and move $\frac2n$ each step. || [[From a sum to an integral|6:6a:pf-rlim]]
st: $b=a+n\,\Delta x=1+n\cdot\frac2n=3$. || $n$ pieces of width $\frac2n$ have total length $2$. || [[From a sum to an integral|6:6a:pf-rlim]]
st: With $x$ in place of $1+\frac{2k}{n}$, the term is $x^3$. So the limit is $\displaystyle\int_1^3x^3\,dx$. || $f(x)$ is the rest of the term, written with $x$. || [[From a sum to an integral|6:6a:pf-rlim]]
st: $\displaystyle\int_1^3x^3\,dx=\left[\frac{x^4}{4}\right]_1^3=\frac{81}{4}-\frac14=20$. || Find an antiderivative, then subtract. || [[FTC part 2|6:6b:thm-1]]
chk: Another correct reading is $x=\frac{2k}{n}$ on $[0,2]$ with $f(x)=(1+x)^3$. Then $\int_0^2(1+x)^3\,dx=\left[\frac{(1+x)^4}{4}\right]_0^2=\frac{81}{4}-\frac14=20$. The same number. ✓
ap: "$\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\frac2n\left(1+\frac{2k}{n}\right)^3=\int_1^3x^3\,dx=20$."
ex: A midpoint sum from a table || A runner's speed is $v(t)$ meters per second: $\begin{array}{c|ccccccc}t&0&2&4&6&8&10&12\\\hline v(t)&5&9&12&14&13&10&6\end{array}$ Estimate $\int_0^{12}v(t)\,dt$ with a midpoint sum that uses three equal pieces. Say what the number means.
plan: Three equal pieces on $[0,12]$ are wider than the gaps in the table. That is on purpose: the middle of each piece has to be a time that is in the table. So find the pieces first, then the middles.
st: Each piece has width $\Delta t=\frac{12-0}{3}=4$: the pieces are $[0,4]$, $[4,8]$ and $[8,12]$. || The question says three pieces, so divide the length by $3$. Don't use the table's own gap of $2$. || [[$\Delta x=\frac{b-a}{n}$|6:6a:pf-sums]]
st: The middles are $t=2$, $t=6$ and $t=10$, with speeds $9$, $14$ and $10$. || The middle of $[0,4]$ is $\frac{0+4}{2}=2$, and so on. Use the speed there as the height of the whole piece. || [[Midpoint sum|6:6a:pf-sums]]
st: $M_3=4\,[9+14+10]=4\cdot33=132$. || All widths are equal, so the $4$ comes out front. || [[Midpoint sum|6:6a:pf-sums]]
st: The runner goes about $132$ meters from $t=0$ to $t=12$ seconds. || $\frac{\text{meters}}{\text{second}}\times\text{seconds}=\text{meters}$, and speed added up over time is distance. || Units of a product multiply
chk: Compare with another estimate. A trapezoidal sum with all six small pieces gives $\frac22\,[5+2(9+12+14+13+10)+6]=127$ meters. The two estimates are close, as they should be. ✓
ap: "$\int_0^{12}v(t)\,dt\approx4\,[v(2)+v(6)+v(10)]=132$. The runner travels about $132$ meters from $t=0$ to $t=12$ seconds."
ex: A limit of sums that gives a log || Write $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\frac{3}{n}\cdot\frac{1}{2+\frac{3k}{n}}$ as a definite integral, and find its value.
plan: Match the sum to $\sum f(a+k\,\Delta x)\,\Delta x$. Find $\Delta x$ first, because it tells you what to look for inside.
st: $\Delta x=\frac3n$. || This factor goes to $0$ as $n$ grows, so it is the width of each piece. || [[From a sum to an integral|6:6a:pf-rlim]]
st: $2+\frac{3k}{n}=2+k\,\Delta x$, so $a=2$ and $x=2+\frac{3k}{n}$. || At $k=0$ you would be at the start, $2$. Each step moves $\frac3n$ to the right. || [[From a sum to an integral|6:6a:pf-rlim]]
st: $b=a+n\,\Delta x=2+3=5$. || The $n$ pieces have total length $n\cdot\frac3n=3$. || [[From a sum to an integral|6:6a:pf-rlim]]
st: The rest of the term is $\frac1x$, so the limit is $\displaystyle\int_2^5\frac1x\,dx$. || Replace the whole expression $2+\frac{3k}{n}$ with $x$. What is left is $f(x)$. || [[From a sum to an integral|6:6a:pf-rlim]]
st: $\Big[\ln|x|\Big]_2^5=\ln5-\ln2=\ln\frac52$. || The power rule fails for $x^{-1}$, so use the log rule. || [[The $\ln$ rule|6:6c:der-2]], [[FTC part 2|6:6b:thm-1]]
chk: $\ln\frac52\approx0.916$. On $[2,5]$ the height $\frac1x$ is between $0.2$ and $0.5$ and the width is $3$, so the area must be between $0.6$ and $1.5$. ✓
ex: A limit of sums with a sine || Write $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\frac{\pi}{n}\sin\left(\frac{k\pi}{n}\right)$ as a definite integral, and find its value.
plan: Match the sum to $\sum f(a+k\,\Delta x)\,\Delta x$. The factor that goes to $0$ is the width. Then read off where the pieces start and what function is being added up.
st: $\Delta x=\frac\pi n$. || $\frac\pi n$ shrinks to $0$ as $n$ grows, so it is the width of each piece. || [[From a sum to an integral|6:6a:pf-rlim]]
st: $\frac{k\pi}{n}=0+k\cdot\frac\pi n$, so $a=0$ and $x=\frac{k\pi}{n}$. || With nothing added in front, the pieces start at $0$ and move $\frac\pi n$ each step. || [[From a sum to an integral|6:6a:pf-rlim]]
st: $b=a+n\,\Delta x=0+n\cdot\frac\pi n=\pi$. || $n$ pieces of width $\frac\pi n$ have total length $\pi$. || [[From a sum to an integral|6:6a:pf-rlim]]
st: The rest of the term is $\sin x$, so the limit is $\displaystyle\int_0^\pi\sin x\,dx$. || Replace $\frac{k\pi}{n}$ with $x$. What is left is $f(x)$. || [[From a sum to an integral|6:6a:pf-rlim]]
st: $\displaystyle\int_0^\pi\sin x\,dx=\Big[-\cos x\Big]_0^\pi=-\cos\pi-(-\cos0)=1+1=2$. || An antiderivative of $\sin x$ is $-\cos x$. Watch both minus signs: $-\cos\pi=+1$. || [[Trig integrals|6:6c:pf-trig]], [[FTC part 2|6:6b:thm-1]]
chk: A computer sum with $n=200{,}000$ pieces gives $1.99999999996$. ✓ The picture agrees too: one arch of $\sin x$ fits inside a $\pi$-by-$1$ rectangle (area about $3.14$) and holds more than the triangle under it (area about $1.57$). $2$ is between them. ✓
ap: "$\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\frac\pi n\sin\left(\frac{k\pi}{n}\right)=\int_0^\pi\sin x\,dx=2$."
ex: A right sum on a decreasing table || A car slows down. Its velocity $v(t)$, in feet per second, is decreasing on $[0,6]$: $\begin{array}{c|cccc}t&0&2&5&6\\\hline v(t)&60&48&30&24\end{array}$ Use a right Riemann sum with these three pieces to estimate $\int_0^6v(t)\,dt$. Is the estimate too big or too small? Say what the number means.
plan: The widths are not equal, so work one piece at a time. A right sum uses the value at the end of each piece. Then "decreasing" decides over or under.
st: The pieces are $[0,2]$, $[2,5]$ and $[5,6]$, with widths $2$, $3$ and $1$ seconds. || Each width is the end time minus the start time of that piece. || [[Riemann sums|6:6a:pf-sums]]
st: Right sum: $2\cdot v(2)+3\cdot v(5)+1\cdot v(6)$. || A right sum uses the height at the right end of each piece, times that piece's own width. Never use $v(0)$ in a right sum. || [[Right sum|6:6a:pf-sums]]
st: $=2(48)+3(30)+1(24)=96+90+24=210$. || Multiply each width by its height, then add. || Order of operations
st: $v$ is decreasing, so the right end of each piece is its lowest point. The right sum, $210$, is an underestimate. || Each rectangle sits below the curve on its piece, so the total is too small. || [[Over or under|6:6a:pf-over]]
st: The car travels about $210$ feet from $t=0$ to $t=6$ seconds (and really a bit more). || $\frac{\text{feet}}{\text{second}}\times\text{seconds}=\text{feet}$. The car never goes backward ($v>0$), so the integral is the distance. || Units of a product multiply
chk: The left sum is $2(60)+3(48)+1(30)=294$. For a decreasing function the left sum is too big, so the true distance is between $210$ and $294$. Their average, $252$, is the trapezoidal sum, and it is between them as it should be. ✓
ap: "$\int_0^6v(t)\,dt\approx2v(2)+3v(5)+1v(6)=210$ feet. This is an underestimate because $v$ is decreasing on $[0,6]$."
link: Ahead to Topic 2: the exact area is the number that these sums get closer and closer to as the pieces get thinner. That number is the definite integral.
link: Back to Unit 5: the over-or-under rules use what $f'$ and $f''$ say about the shape of a graph.
link: Ahead to Unit 8: area, volume and distance all use the same move: slice, treat each slice as simple, add up.
link: Ahead to Unit 10: the integral test compares a series with exactly these rectangles.
quiz: $g$ is increasing and concave down on $[0,4]$. What is the trapezoidal sum for $\int_0^4g(x)\,dx$? || An overestimate || *An underestimate || Exactly right || You can't tell without numbers || Trapezoids depend on concavity, not on increasing or decreasing. When the graph is concave down, each straight top cuts under the curve, so every trapezoid misses a sliver of area. "Increasing" is what decides left and right sums.
myth: "More rectangles always make a left Riemann sum bigger." || More detail feels like more area. || For an increasing function, left sums underestimate and grow toward the true value. For a decreasing function, left sums overestimate and shrink toward it. They come closer to the integral from below or from above. The shape of $f$ decides which.
myth: "Left sums are always too small." || The first picture you see is usually an increasing curve. || It depends on the function. A left sum underestimates when $f$ is increasing and overestimates when $f$ is decreasing.
sum: A Riemann sum adds width $\times$ height over the pieces. ¶ The limit of a Riemann sum is a definite integral: find $\Delta x$, $a$ and $b$, and $f$. ¶ Left and right sums: increasing or decreasing decides over or under. Trapezoids: concavity decides. ¶ Unequal widths in a table: use each piece's own width. ¶ Always say what the number means, with units.
check: Why do left and right Riemann sums of a continuous function have the same limit, even though they use different heights? || As the rectangles get thinner, the left and right heights of each one get closer together (because $f$ is continuous). So the gap between the two sums goes to $0$.
check: A function is decreasing. Is the trapezoidal sum an overestimate or an underestimate? || You can't tell from "decreasing". It depends on concavity. Trapezoids overestimate when the function is concave up (each chord lies above the curve) and underestimate when it's concave down.

### 6b
book: 5.3 Definite Integrals · 5.4 Fundamental Theorem of Calculus · 5.5 Properties of Integrals
line: The exact total: what an integral means, and the two theorems that compute it and differentiate it.
goal: Read $\int_a^bf(x)\,dx$ as signed area and as net change ¶ Integrate across a hole or a jump ¶ Compute a definite integral with an antiderivative (FTC part 2) ¶ Differentiate $g(x)=\int_a^xf(t)\,dt$, including a moving limit like $x^2$ (FTC part 1) ¶ Tell where $g$ increases, peaks or bends, using only the graph of $f$
words: definite integral || the exact total $\int_a^bf(x)\,dx$: the limit of Riemann sums
words: signed area || area above the $x$-axis counts as positive, area below counts as negative
words: net change || the final amount minus the starting amount
words: accumulation function || a function like $g(x)=\int_a^xf(t)\,dt$: the total collected from $a$ up to $x$
words: inflection point || a point where the graph changes from concave up to concave down, or the reverse
ih: From estimates to an exact number
ip: In Topic 1, with two pieces, the area under $f(x)=x^2$ on $[0,2]$ was somewhere between the left sum $1$ and the right sum $1\cdot[f(1)+f(2)]=5$. Use more pieces and the gap closes: ¶ $4$ pieces: left $1.75$, right $3.75$. $\;100$ pieces: left $2.6268$, right $2.7068$. ¶ Both sums get closer and closer to one number, $\frac83\approx2.6667$. That number is the definite integral, $\int_0^2x^2\,dx$: the exact area, not an estimate.
ih: Signed area and net change
ip: If the graph dips below the axis, the heights there are negative, so those rectangles count as negative. The integral is signed area: area above the axis minus area below. ¶ For a rate, that is exactly right. If $v(t)$ is a velocity, the rectangles below the axis are times when you moved backward, and they should subtract. So $\int_a^bv(t)\,dt$ is your net change in position.
ih: The shortcut: watch the area grow
ip: Taking $n\to\infty$ by hand is slow. Instead, let the right edge move. Call $A(x)$ the area under $f$ from the left end up to $x$, and look at two easy cases. ¶ Constant height: $f(t)=3$, starting at $0$. The area is a rectangle, $A(x)=3x$. Its slope is $3$, the height of $f$. ¶ A slanted line: $f(t)=t$, starting at $0$. The area is a triangle, $A(x)=\frac12\cdot x\cdot x=\frac{x^2}{2}$. Its slope is $x$, again the height of $f$ at the moving edge.
viz: ftc1
cap: Top: the area under $f$ from $0$ to $x$. Bottom: that area as a function, $A(x)=\int_0^xf(t)\,dt$.
guide: Top graph: the function $f$. The colored region goes from $0$ to the moving edge $x$: yellow above the axis, red below it. ¶ Bottom graph: $A(x)$, the size of that region (red counts as negative), drawn as a function of $x$. ¶ The green line touches the bottom graph at $x$. Its slope is how fast the area is growing right now. || Move the slider slowly, or press Play. Stop at three places: where $f(x)$ is large, where $f(x)=0$, and where $f(x)$ is negative. || The slope of the green line is always the same number as the height $f(x)$ in the top graph (the line under the picture shows both). ¶ Where $f(x)=0$, the green line is flat: $A$ has a peak or a valley. ¶ Where $f(x)<0$, the area shrinks, so $A$ goes down. || FTC part 1: $A'(x)=f(x)$. The area grows at a rate equal to the height at the moving edge. [[FTC part 1|6:6b:thm-0]], [[reading $g$ from the graph of $f$|6:6b:pf-accum]].
ip: The pattern is always true: the area grows at a rate equal to the height at the moving edge. So $A'(x)=f(x)$. That's the Fundamental Theorem, part 1. ¶ It turns areas into antiderivatives. $A$ is an antiderivative of $f$, and any other antiderivative $F$ differs from $A$ by a constant, which cancels when you subtract. So $\int_a^bf(x)\,dx=F(b)-F(a)$. That's part 2. ¶ Try it on the opening example: $F(x)=\frac{x^3}{3}$ has $F'(x)=x^2$, so $\int_0^2x^2\,dx=\frac83-0=\frac83$, the number the sums were getting closer to.
box: The definite integral || $\displaystyle\int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i^*)\,\Delta x$, with $\Delta x=\frac{b-a}{n}$ and any point $x_i^*$ in piece $i$. ¶ It is signed area: area above the $x$-axis minus area below. For a rate, it is the net change in the amount. ¶ For a continuous $f$ on $[a,b]$ the limit exists, and every way of choosing the points (left, right, midpoint) gives the same answer.
id: pf-def
ph: Why left, right and midpoint sums have the same limit
pi: Here is the argument for an increasing $f$. For a continuous $f$ that goes up and down, split $[a,b]$ into stretches where it's increasing or decreasing and use the same argument on each.
prf: $R_n-L_n=\Delta x\,[f(x_n)-f(x_0)]=\Delta x\,[f(b)-f(a)]$. || The two lists share $f(x_1),\dots,f(x_{n-1})$, which cancel. Only the last right height and the first left height are left.
prf: As $n\to\infty$, $\Delta x=\frac{b-a}{n}\to0$, so $R_n-L_n\to0$. || $f(b)-f(a)$ is a fixed number, and a fixed number times something going to $0$ goes to $0$.
prf: For a continuous $f$, $L_n$ has a limit. Call it $I$. || This is the one fact that is beyond AP. It is proved in a college analysis course.
prf: $R_n=L_n+(R_n-L_n)\to I+0=I$. || The limit of a sum is the sum of the limits. [[Limit laws|1:1b:pf-laws]]
prf: Any other Riemann sum $S_n$ is trapped: $L_n\le S_n\le R_n$. Both sides go to $I$, so $S_n\to I$. || $f$ is increasing, so on each piece any height is between the left height and the right height. Then the [[Squeeze Theorem|1:thm-1]].
box: Properties of the definite integral || $\displaystyle\int_a^af(x)\,dx=0\qquad\int_b^af(x)\,dx=-\int_a^bf(x)\,dx$ ¶ Adding intervals: $\displaystyle\int_a^bf(x)\,dx+\int_b^cf(x)\,dx=\int_a^cf(x)\,dx$ ¶ Sums and constant multiples: $\displaystyle\int_a^b[k\,f(x)+g(x)]\,dx=k\int_a^bf(x)\,dx+\int_a^bg(x)\,dx$
id: pf-props
prf: From $a$ to $a$, every piece has width $\Delta x=\frac{a-a}{n}=0$. So every Riemann sum is $0$, and so is the limit. || Each term is a height times $0$.
prf: From $b$ back to $a$, $\Delta x=\frac{a-b}{n}=-\frac{b-a}{n}$. Every term of every Riemann sum changes sign, so the limit changes sign. || The definition uses $\Delta x=\frac{\text{end}-\text{start}}{n}$, so going backward makes the widths negative.
prf: Adding intervals, for $a<b<c$: the region from $a$ to $c$ is the region from $a$ to $b$ followed by the region from $b$ to $c$. || Areas of regions that don't overlap add up. (Other orders of $a$, $b$, $c$ follow from the reversal rule.)
prf: In a Riemann sum, $\sum[k\,f(x_i)+g(x_i)]\Delta x=k\sum f(x_i)\Delta x+\sum g(x_i)\Delta x$. || Distribute in each term, then regroup the terms.
prf: Take the limit of both sides. || The limit of a sum is the sum of the limits, and a constant factor comes out of a limit. [[Limit laws|1:1b:pf-laws]]
box: Fundamental Theorem of Calculus, part 1 || If $f$ is continuous on $[a,b]$ and $g(x)=\displaystyle\int_a^xf(t)\,dt$, then $g'(x)=f(x)$. ¶ With a moving upper limit: $\dfrac{d}{dx}\displaystyle\int_a^{u(x)}f(t)\,dt=f(u(x))\,u'(x)$.
id: thm-0
prf: Take $h>0$. Then $g(x+h)-g(x)=\displaystyle\int_a^{x+h}f(t)\,dt-\int_a^xf(t)\,dt=\int_x^{x+h}f(t)\,dt$. || The area up to $x+h$ minus the area up to $x$ leaves the thin strip from $x$ to $x+h$. [[Adding intervals|6:6b:pf-props]]
prf: Let $m$ and $M$ be the smallest and largest values of $f$ on $[x,x+h]$. || A continuous function on a closed interval has a smallest and a largest value. [[Extreme Value Theorem|5:thm-0]]
prf: $m\cdot h\le\displaystyle\int_x^{x+h}f(t)\,dt\le M\cdot h$. || The strip fits between a rectangle of height $m$ and a rectangle of height $M$, both of width $h$.
prf: Divide by $h$: $m\le\dfrac{g(x+h)-g(x)}{h}\le M$. || Dividing by a positive number keeps the inequalities.
prf: As $h\to0^+$, both $m$ and $M$ approach $f(x)$. || $f$ is continuous at $x$, so every value of $f$ on the shrinking interval gets close to $f(x)$.
prf: So the difference quotient approaches $f(x)$, which means $g'(x)=f(x)$. For $h<0$ the same argument works on $[x+h,x]$. || The [[Squeeze Theorem|1:thm-1]], and a derivative is the limit of the difference quotient.
prf: Moving limit: $\displaystyle\int_a^{u(x)}f(t)\,dt=g(u(x))$, so its derivative is $g'(u(x))\,u'(x)=f(u(x))\,u'(x)$. || The [[chain rule|3:der-0]], then part 1 for $g'$.
break: $f$ has to be continuous at $x$. If $f$ jumps from $0$ to $1$ at $t=0$, then $A(x)=\int_{-1}^xf(t)\,dt$ is $0$ for $x<0$ and $x$ for $x\ge0$. It has a corner at $0$, so $A'(0)$ doesn't exist.
exam: Every year: $g(x)=\int_a^xf(t)\,dt$ with $f$ given as a graph. Then $g'=f$ and $g''=f'$. So $g$ increases where the graph of $f$ is above the axis, and $g$ has inflection points where the graph of $f$ peaks or bottoms out. A moving limit like $x^2$ needs the chain rule.
box: Fundamental Theorem of Calculus, part 2 || If $f$ is continuous on $[a,b]$ and $F'=f$, then $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$. ¶ Said another way: $\displaystyle\int_a^bF'(x)\,dx=F(b)-F(a)$. The integral of a rate of change is the net change.
id: thm-1
prf: Let $A(x)=\int_a^xf(t)\,dt$. Then $A'(x)=f(x)$. || [[FTC part 1|6:6b:thm-0]]
prf: $(F-A)'=f-f=0$ on $[a,b]$, so $F-A$ is a constant $C$. That is, $F(x)=A(x)+C$. || A function whose derivative is $0$ on an interval is constant. That follows from the [[Mean Value Theorem|5:thm-1]].
prf: $F(b)-F(a)=[A(b)+C]-[A(a)+C]=A(b)-A(a)$. || The $C$'s cancel. That's why a definite integral never needs $+C$.
prf: $A(a)=\int_a^af(t)\,dt=0$ and $A(b)=\int_a^bf(t)\,dt$, so $F(b)-F(a)=\int_a^bf(x)\,dx$. || [[Zero-width property|6:6b:pf-props]]
break: $f$ has to be integrable on the whole interval, with no blow-ups. $\int_{-1}^1\frac{1}{x^2}\,dx$ "evaluated" naively gives $\left[-\frac1x\right]_{-1}^1=-1-1=-2$: a negative area for a positive function. The blow-up at $0$ breaks the theorem. This is really an improper integral (Topic 7), and it diverges.
exam: Net change: $\int_a^bR(t)\,dt$ is the amount gained. Classic FRQ setup: amount at time $t$ = starting amount + $\int_0^t$(rate in $-$ rate out). Calculator parts apply it directly with numerical integration.
box: Holes and jumps || If $f$ has a hole (a removable discontinuity) or a jump at $x=c$, the integral $\int_a^bf(x)\,dx$ still exists. ¶ A hole changes nothing: one point has no width, so it adds no area. ¶ At a jump, split the integral at $c$ and use the right formula on each side: $\displaystyle\int_a^bf(x)\,dx=\int_a^cf(x)\,dx+\int_c^bf(x)\,dx$.
id: pf-jump
ph: Why a hole or a jump doesn't matter
prf: Change the value of $f$ at one point. In a Riemann sum, at most one term (or two, if the point is a cut point) uses that value. || Only a piece that contains the point can use its height.
prf: Each of those terms is a height times $\Delta x$. As $n\to\infty$, $\Delta x\to0$, so the change in the sum goes to $0$. The limit, the integral, does not change. || A fixed height times a width that goes to $0$ goes to $0$.
prf: A jump at $c$: on $[a,c]$, $f$ is equal to a continuous formula except maybe at the one point $c$. The same is true on $[c,b]$. So both integrals exist, and they add up to $\int_a^bf$. || The step before, then [[adding intervals|6:6b:pf-props]].
break: An infinite discontinuity (a vertical asymptote) is different: the area near it can be infinite. That is an improper integral (Topic 7).
exam: AP gives a piecewise $f$ or a graph with a jump or an open circle. Split at the jump and add. The value at one single point never changes the integral.
box: Reading $g$ from the graph of $f$ || Let $g(x)=\displaystyle\int_a^xf(t)\,dt$. Then $g'(x)=f(x)$ and $g''(x)=f'(x)$. So: ¶ $g$ increases where $f>0$ and decreases where $f<0$. ¶ $g$ has a relative maximum where $f$ changes from positive to negative, and a relative minimum where $f$ changes from negative to positive. ¶ $g$ is concave up where $f$ is increasing, and concave down where $f$ is decreasing. ¶ $g$ has an inflection point where $f$ changes from increasing to decreasing (or the reverse): at a peak or a valley of the graph of $f$. ¶ Values: $g(a)=0$, and $g(x)$ is the signed area from $a$ to $x$.
id: pf-accum
ph: Why each rule is true
prf: $g'(x)=f(x)$. || [[FTC part 1|6:6b:thm-0]]
prf: $g''(x)=f'(x)$, where $f$ has a derivative. || Differentiate both sides of $g'=f$.
prf: The sign of $g'$ is the sign of $f$. A positive derivative means rising, a negative one means falling, and a change from $+$ to $-$ is a peak. || [[Increasing/decreasing and the first derivative test|5:thm-2]]
prf: Concave up means the slope $g'$ is increasing. Since $g'=f$, this happens where $f$ is increasing. || The meaning of concavity (Unit 5): the slope gets larger.
prf: An inflection point is where the concavity changes. So it is where $f$ changes from increasing to decreasing, or from decreasing to increasing. || The step before, used on both sides of the point.
break: A zero of $f$ is not always a maximum or minimum of $g$. If $f$ touches $0$ and stays positive, like $f(t)=(t-2)^2$ at $t=2$, then $g$ keeps increasing.
exam: Write the reason with $g'$: "$g$ has a relative maximum at $x=4$ because $g'(x)=f(x)$ changes from positive to negative at $x=4$." For concavity: "$g$ is concave down on $(2,6)$ because $g'=f$ is decreasing there." Saying only "$f$ changes sign" can lose the point.
ex: Compute with part 2 || Find $\int_1^3(2x+1)\,dx$.
plan: It's a definite integral, and $2x+1$ has an easy antiderivative. So use FTC part 2: find an antiderivative, then subtract. No sums needed.
st: An antiderivative of $2x+1$ is $F(x)=x^2+x$. || $x^2$ has derivative $2x$, and $x$ has derivative $1$. || [[Power rule for integrals|6:6c:pf-power]] and the [[sum rule|6:6b:pf-props]]
st: $\int_1^3(2x+1)\,dx=F(3)-F(1)$. || Any antiderivative works. No $+C$: it would cancel. || [[FTC part 2|6:6b:thm-1]]
st: $F(3)=9+3=12$ and $F(1)=1+1=2$. || Substitute each limit into $F$. || Evaluate the function
st: $12-2=10$. || Upper limit's value minus lower limit's value. || [[FTC part 2|6:6b:thm-1]]
chk: Picture: under $y=2x+1$ from $x=1$ to $x=3$ is a trapezoid with heights $3$ and $7$ and width $2$. Its area is $2\cdot\frac{3+7}{2}=10$. ✓ Also, $F'(x)=2x+1$. ✓
ex: Differentiate with part 1 || Find $\dfrac{d}{dx}\displaystyle\int_0^{x^2}\cos t\,dt$.
plan: It's the derivative of an integral whose upper limit moves, so FTC part 1 applies. The upper limit is $x^2$, not $x$, so the chain rule is needed too.
st: Let $g(u)=\int_0^u\cos t\,dt$. Our function is $g(x^2)$. || Naming the inner part shows it's a composition: $g$ applied to $x^2$. || Composition of functions
st: $g'(u)=\cos u$. || The accumulated area grows at a rate equal to the height at the edge. || [[FTC part 1|6:6b:thm-0]]
st: $\dfrac{d}{dx}g(x^2)=g'(x^2)\cdot\dfrac{d}{dx}(x^2)=\cos(x^2)\cdot2x$. So the answer is $2x\cos(x^2)$. || The edge sits at $x^2$, which moves at rate $2x$, so area comes in $2x$ times as fast. || [[Chain rule|3:der-0]]
chk: Do it the long way. By part 2, $\int_0^{x^2}\cos t\,dt=\sin(x^2)-\sin0=\sin(x^2)$. Its derivative is $\cos(x^2)\cdot2x$. ✓
ex: Read $g$ from the graph of $f$ || $g(x)=\int_0^xf(t)\,dt$. The graph of $f$ is above the axis on $(0,3)$ and below it on $(3,5)$. Where does $g$ have a relative maximum on $(0,5)$?
plan: $g$ is an accumulation function, and the question is about its maximum. So find $g'$ with FTC part 1, then use the sign of $g'$.
st: $g'(x)=f(x)$. || $g$ accumulates area under $f$, so its rate of change is the height of $f$. || [[FTC part 1|6:6b:thm-0]]
st: On $(0,3)$, $g'=f>0$, so $g$ is increasing. On $(3,5)$, $g'=f<0$, so $g$ is decreasing. || The sign of a derivative says whether the function rises or falls. || [[Increasing/decreasing test|5:thm-2]]
st: $g'$ changes from positive to negative at $x=3$, so $g$ has a relative maximum at $x=3$. || Rising and then falling makes a peak. || [[First derivative test|5:thm-2]]
chk: Picture it: up to $x=3$, each step to the right adds area above the axis, so $g$ grows. After $x=3$, each step adds negative area, so $g$ shrinks. Its largest value near $3$ is at $3$. ✓
ap: "$g$ has a relative maximum at $x=3$ because $g'(x)=f(x)$ changes sign from positive to negative at $x=3$."
ex: Concavity and inflection from the graph of $f$ || The graph of $f$ is two line segments: from $(0,-1)$ to $(2,3)$, and from $(2,3)$ to $(6,-3)$. Let $g(x)=\int_0^xf(t)\,dt$. On $(0,6)$, where is $g$ concave up, where does it have an inflection point, and where does it have relative extrema?
plan: $g'=f$ and $g''=f'$. Concavity comes from the slope of $f$. Maximums and minimums come from the sign of $f$, so we need the zeros of $f$.
st: $f$ is increasing on $(0,2)$ and decreasing on $(2,6)$, so $g''=f'$ is positive on $(0,2)$ and negative on $(2,6)$. || The first segment goes up, the second goes down. || [[Reading $g$ from the graph of $f$|6:6b:pf-accum]]
st: So $g$ is concave up on $(0,2)$ and concave down on $(2,6)$. It has an inflection point at $x=2$. || Concave up where $g'=f$ is increasing; the concavity changes at $x=2$. || [[Reading $g$ from the graph of $f$|6:6b:pf-accum]]
st: Zeros of $f$: the first segment goes from $-1$ to $3$ over a width of $2$, so it rises $2$ per unit and is $0$ at $x=0.5$. The second segment falls from $3$ to $-3$ over a width of $4$, so it falls $1.5$ per unit and is $0$ at $x=2+\frac{3}{1.5}=4$. || A line's zero: start value divided by how fast it changes. || Slope of a line
st: $f<0$ on $(0,0.5)$, $f>0$ on $(0.5,4)$, $f<0$ on $(4,6)$. So $g$ has a relative minimum at $x=0.5$ and a relative maximum at $x=4$. || $g'=f$ changes from $-$ to $+$ at $0.5$, and from $+$ to $-$ at $4$. || [[First derivative test|5:thm-2]]
chk: Find values with areas. $g(0.5)=-\frac12(0.5)(1)=-0.25$ (a small triangle below the axis). $g(4)=-0.25+\frac12(3.5)(3)=-0.25+5.25=5$ (a triangle above the axis from $0.5$ to $4$, height $3$). So $g$ dips a little below $g(0)=0$ at $0.5$, then climbs to $5$ at $4$. ✓
ap: "$g$ has an inflection point at $x=2$ because $g'=f$ changes from increasing to decreasing at $x=2$."
ex: An integral across a jump || $f(x)=3$ for $x<1$ and $f(x)=2x$ for $x\ge1$. Find $\int_0^3f(x)\,dx$.
plan: $f$ jumps at $x=1$ (from $3$ to $2$). An integral still works across a jump: split at $x=1$ and use the right formula on each side.
st: $\displaystyle\int_0^3f(x)\,dx=\int_0^1f(x)\,dx+\int_1^3f(x)\,dx$. || Split at the jump. || [[Holes and jumps|6:6b:pf-jump]]
st: $\displaystyle\int_0^13\,dx=3$. || On $[0,1)$, $f(x)=3$. The value at $x=1$ alone adds no area. || [[Holes and jumps|6:6b:pf-jump]]
st: $\displaystyle\int_1^32x\,dx=\big[x^2\big]_1^3=9-1=8$. || On $[1,3]$, $f(x)=2x$. || [[FTC part 2|6:6b:thm-1]]
st: Total: $3+8=11$. || Add the two parts. || [[Adding intervals|6:6b:pf-props]]
chk: Geometry: a rectangle $1\times3$ (area $3$) and a trapezoid from $x=1$ to $x=3$ with heights $2$ and $6$: $2\cdot\frac{2+6}{2}=8$. Total $11$. ✓
ex: A tangent line to an accumulation function || $h(x)=x\displaystyle\int_2^x\sqrt{t^3+1}\,dt$. Find the equation of the line tangent to the graph of $h$ at $x=2$.
plan: A tangent line needs a point, $h(2)$, and a slope, $h'(2)$. $h$ is a product: $x$ times an integral. So use the product rule, with FTC part 1 for the integral's derivative. You never need an antiderivative of $\sqrt{t^3+1}$.
st: $h(2)=2\displaystyle\int_2^2\sqrt{t^3+1}\,dt=2\cdot0=0$. || An integral from $2$ to $2$ has no width, so it is $0$. || [[Zero-width property|6:6b:pf-props]]
st: $h'(x)=1\cdot\displaystyle\int_2^x\sqrt{t^3+1}\,dt+x\cdot\sqrt{x^3+1}$. || Product rule: (derivative of the first)(second) + (first)(derivative of the second). The derivative of the integral is the integrand at $x$. || [[Product rule|2:der-1]] and [[FTC part 1|6:6b:thm-0]]
st: $h'(2)=0+2\sqrt{2^3+1}=2\cdot3=6$. || The integral part is $0$ again, so only the second term is left. || [[Zero-width property|6:6b:pf-props]]
st: The tangent line is $y-0=6(x-2)$, that is $y=6x-12$. || Point-slope form with the point $(2,0)$ and slope $6$. || Equation of a line
chk: Just to the right of $2$, at $x=2.01$, the integral is about $0.01\cdot3=0.03$ (a thin strip of height about $3$). So $h(2.01)\approx2.01\cdot0.03\approx0.0603$. The tangent line gives $6(0.01)=0.06$. ✓
ap: "$h(2)=0$ and $h'(2)=\int_2^2\sqrt{t^3+1}\,dt+2\sqrt9=6$, so the tangent line is $y=6(x-2)$."
ex: Find the limit that makes an integral zero || For which $k>0$ is $\displaystyle\int_0^k(3x^2-4x)\,dx=0$? What does that say about the graph of $y=3x^2-4x$?
plan: The unknown is a limit of the integral. Use FTC part 2 as usual, with $k$ as the upper limit. Then you have an ordinary equation for $k$.
st: $\displaystyle\int_0^k(3x^2-4x)\,dx=\Big[x^3-2x^2\Big]_0^k=k^3-2k^2$. || $\int3x^2\,dx=x^3$ and $\int4x\,dx=2x^2$. The lower limit gives $0$. || [[FTC part 2|6:6b:thm-1]], [[power rule|6:6c:pf-power]]
st: $k^3-2k^2=0$, so $k^2(k-2)=0$, and $k=0$ or $k=2$. || Factor out $k^2$. Don't divide by $k$ without thinking about $k=0$. || Zero-product property
st: We need $k>0$, so $k=2$. || $k=0$ only gives an integral with no width. || The condition in the question
st: $3x^2-4x=x(3x-4)$ is negative on $\left(0,\frac43\right)$ and positive on $\left(\frac43,2\right)$. So the area below the axis on $\left[0,\frac43\right]$ equals the area above it on $\left[\frac43,2\right]$. || An integral is signed area. A total of $0$ does not mean there is no area. It means the two parts cancel. || [[The definite integral|6:6b:pf-def]]
chk: Find each part. At $x=\frac43$, $x^3-2x^2=\frac{64}{27}-\frac{96}{27}=-\frac{32}{27}$. So the first part is $-\frac{32}{27}$, and the second is $0-\left(-\frac{32}{27}\right)=\frac{32}{27}$. They cancel. ✓
ex: Both limits move || Find $\dfrac{d}{dx}\displaystyle\int_x^{x^3}\frac{1}{1+t^2}\,dt$.
plan: FTC part 1 only handles a fixed lower limit. So split the integral at a fixed number, flip the piece whose variable is on the bottom, and use part 1 with the chain rule on each piece.
st: $\displaystyle\int_x^{x^3}\frac{dt}{1+t^2}=\int_0^{x^3}\frac{dt}{1+t^2}-\int_0^{x}\frac{dt}{1+t^2}$. || Adding intervals: $\int_x^0+\int_0^{x^3}=\int_x^{x^3}$, and $\int_x^0=-\int_0^x$. Any fixed number works in place of $0$. || [[Properties of the definite integral|6:6b:pf-props]]
st: $\dfrac{d}{dx}\displaystyle\int_0^{x^3}\frac{dt}{1+t^2}=\frac{1}{1+(x^3)^2}\cdot3x^2=\frac{3x^2}{1+x^6}$. || Put the upper limit into the integrand, then multiply by the derivative of that limit. || [[FTC part 1|6:6b:thm-0]], [[chain rule|3:der-0]]
st: $\dfrac{d}{dx}\displaystyle\int_0^{x}\frac{dt}{1+t^2}=\frac{1}{1+x^2}$. || Plain part 1: the limit is $x$, whose derivative is $1$. || [[FTC part 1|6:6b:thm-0]]
st: The answer is $\dfrac{3x^2}{1+x^6}-\dfrac{1}{1+x^2}$. || Upper limit's term minus lower limit's term, because the lower piece was subtracted. || [[FTC part 1|6:6b:thm-0]]
chk: Do it the long way. $\int\frac{dt}{1+t^2}=\arctan t$, so the integral is $\arctan(x^3)-\arctan x$. Its derivative is $\frac{3x^2}{1+x^6}-\frac{1}{1+x^2}$. ✓
ap: "$\dfrac{d}{dx}\displaystyle\int_x^{x^3}\frac{dt}{1+t^2}=\frac{1}{1+x^6}\cdot3x^2-\frac{1}{1+x^2}\cdot1$."
ex: An absolute value inside the integral || Find $\displaystyle\int_0^3\left|x^2-2x\right|dx$.
plan: There is no antiderivative rule for an absolute value. But on each interval where $x^2-2x$ keeps one sign, $|x^2-2x|$ is just $x^2-2x$ or its opposite. So find where it is zero and split there.
st: $x^2-2x=x(x-2)$ is $0$ at $x=0$ and $x=2$. It is negative on $(0,2)$ and positive on $(2,3)$. || Test a point in each part: at $x=1$ it is $-1$, at $x=2.5$ it is $1.25$. || Sign chart
st: $\displaystyle\int_0^3\left|x^2-2x\right|dx=\int_0^2\left(2x-x^2\right)dx+\int_2^3\left(x^2-2x\right)dx$. || Where the inside is negative, $|x^2-2x|=-(x^2-2x)=2x-x^2$. Then add the two intervals. || [[Adding intervals|6:6b:pf-props]]
st: $\displaystyle\int_0^2\left(2x-x^2\right)dx=\left[x^2-\frac{x^3}{3}\right]_0^2=4-\frac83=\frac43$. || Power rule, then upper minus lower. || [[Power rule|6:6c:pf-power]], [[FTC part 2|6:6b:thm-1]]
st: $\displaystyle\int_2^3\left(x^2-2x\right)dx=\left[\frac{x^3}{3}-x^2\right]_2^3=(9-9)-\left(\frac83-4\right)=\frac43$. || Subtract the whole lower value in parentheses: $-\left(-\frac43\right)=+\frac43$. || [[FTC part 2|6:6b:thm-1]]
st: Total: $\frac43+\frac43=\frac83$. || Both parts are positive, because an absolute value is never negative. || [[Adding intervals|6:6b:pf-props]]
chk: A computer estimate of the integral gives $2.6667$, and $\frac83\approx2.6667$. ✓ Compare with $\int_0^3(x^2-2x)\,dx=9-9=0$: without the absolute value, the part below the axis cancels the part above. With it, the two parts add.
ap: "$\displaystyle\int_0^3|x^2-2x|\,dx=\int_0^2(2x-x^2)\,dx+\int_2^3(x^2-2x)\,dx=\frac43+\frac43=\frac83$."
link: Back to Topic 1: the definite integral is the number that Riemann sums close in on.
link: Back to Unit 5: the proof of part 2 uses "zero derivative means constant", from the Mean Value Theorem.
link: Ahead to Topics 3–6: part 2 needs an antiderivative, so the next topics are a toolkit for finding them.
link: Ahead to Unit 7: part 1 says $y=\int_a^xf(t)\,dt$ solves $y'=f(x)$ with $y(a)=0$.
link: Ahead to Unit 8: "starting amount $+\int$ rate" is the setup for most accumulation free-response questions.
quiz: A particle's velocity is $v(t)$ meters per second, and $\int_0^5v(t)\,dt=-3$. What does this tell you? || It traveled a total of $3$ meters || *At $t=5$ it is $3$ meters to the left of (behind) where it started || Its velocity at $t=5$ is $-3$ || Something is wrong: an area can't be negative || The integral of velocity is the net change in position (displacement). Backward motion counts as negative, so $-3$ means it ended up $3$ meters behind its start. Total distance would need $\int_0^5|v(t)|\,dt$, which could be much larger.
myth: "The integral is just the area under the curve." || Area is the main picture you're taught. || It's signed area: regions below the axis count as negative. That's what makes $\int v\,dt$ the displacement (backward motion subtracts). For total distance or geometric area you need $|v|$, or top minus bottom.
myth: "$\frac{d}{dx}\int_a^{x^2}f(t)\,dt=f(x^2)$." || FTC 1 says to plug in the upper limit. || When the edge moves at a rate other than $1$, the area grows faster or slower. The edge $x^2$ moves at rate $2x$, so the answer is $f(x^2)\cdot2x$.
sum: $\int_a^bf(x)\,dx$ is the limit of Riemann sums: signed area, or the net change of an amount. ¶ A hole or a jump doesn't stop an integral: split at the jump and add. ¶ Part 2: find an antiderivative and subtract, $F(b)-F(a)$. ¶ Part 1: if $g(x)=\int_a^xf(t)\,dt$, then $g'=f$. A moving limit adds a chain-rule factor. ¶ Read $g$ from $f$: $g$ increases where $f>0$, has a maximum where $f$ changes from $+$ to $-$, is concave up where $f$ increases, and has an inflection point where $f$ turns around.
check: Water flows into a tank at $R(t)$ liters per minute. What does $\int_0^{10}R(t)\,dt$ mean, and what are its units? || The total liters that flowed in during the first 10 minutes. Units: (liters per minute) $\times$ minutes = liters.
check: $g(x)=\int_0^xf(t)\,dt$, and the graph of $f$ is above the axis on $(0,3)$. What is $g$ doing there? || Increasing, because $g'=f>0$. Each step to the right adds positive area.
check: Why is there no $+C$ in a definite integral? || The constant appears in both $F(b)$ and $F(a)$, and it cancels when you subtract.

### 6c
book: 5.1 Antiderivatives
line: Run the derivative rules backwards, and remember the $+C$.
goal: Turn each derivative rule into an integral rule ¶ Rewrite an integrand into a form you recognize ¶ Use a starting value to find the $C$ ¶ Check any answer by differentiating it
words: antiderivative || a function $F$ whose derivative is $f$
words: indefinite integral || $\int f(x)\,dx$: all the antiderivatives of $f$, written $F(x)+C$
words: integrand || the function inside the integral
words: constant of integration || the $+C$: any number, because a constant has derivative $0$
ih: Run a derivative backwards
ip: Which function has derivative $2x$? You know one: $x^2$. But $x^2+5$ and $x^2-1$ also have derivative $2x$, because a constant has slope $0$. So the answer is really a whole family: $x^2+C$. ¶ Try a few more. Derivative $\cos x$: $\sin x+C$. Derivative $3x^2$: $x^3+C$. Derivative $x^2$: you need something like $x^3$, but $(x^3)'=3x^2$ is $3$ times too big, so use $\frac{x^3}{3}+C$.
ih: See it
viz: family
cap: Five members of the family $y=\frac{x^3}{3}-x+C$, for $C=-2,-1,0,1,2$.
guide: Five curves $y=\frac{x^3}{3}-x+C$. The dark curve is the one you choose with the slider Highlight C. ¶ The short black lines are tangent lines at the same $x$ on every curve. The dots show where they touch. || Move the slider $x$ left and right. Then change Highlight C. || At any $x$, the five tangent lines are parallel: they have the same slope, $x^2-1$. ¶ Changing $C$ only moves a curve up or down. It never changes a slope. || All five curves have the same derivative, $x^2-1$. So each one is an antiderivative, and $\int(x^2-1)\,dx=\frac{x^3}{3}-x+C$. A starting value picks one curve. [[Antiderivatives and $+C$|6:6c:pf-plusc]]
ih: The general idea
ip: An antiderivative of $f$ is any function $F$ with $F'=f$. Every derivative rule you know, read backwards, is an integral rule. The notation $\int f(x)\,dx=F(x)+C$ means "all the antiderivatives of $f$". ¶ A starting value, like $f(0)=5$, chooses one curve from the family: the one that goes through that point. ¶ Most of the work is rewriting into a form you recognize: roots become powers, and a fraction with a single term on the bottom splits apart. You can always check an answer by differentiating it.
box: Antiderivatives and $+C$ || If $F'=f$ on an interval, then every antiderivative of $f$ there is $F(x)+C$ for some constant $C$. We write $\int f(x)\,dx=F(x)+C$. ¶ Sums and constant multiples: $\displaystyle\int[k\,f(x)+g(x)]\,dx=k\int f(x)\,dx+\int g(x)\,dx$.
id: pf-plusc
prf: Suppose $G$ is another antiderivative of $f$. Then $(G-F)'=f-f=0$. || The derivative of a difference is the difference of the derivatives.
prf: So $G-F$ is a constant $C$, and $G=F+C$. || A function whose derivative is $0$ on an interval is constant: if it took two different values, the [[Mean Value Theorem|5:thm-1]] would give a point where its slope isn't $0$.
prf: Sums and multiples: if $F'=f$ and $G'=g$, then $(kF+G)'=kf+g$. So $kF+G$ is an antiderivative of $kf+g$. || The derivative rules for constant multiples and sums ([[Unit 2|2:der-0]]).
box: Power rule for integrals || $\displaystyle\int x^n\,dx=\frac{x^{n+1}}{n+1}+C$ for any $n\ne-1$: raise the power by one, then divide by the new power. ¶ It works for negative and fractional powers too, like $x^{-2}$ and $x^{1/2}=\sqrt x$.
id: pf-power
prf: Differentiate the answer: $\dfrac{d}{dx}\,\dfrac{x^{n+1}}{n+1}=\dfrac{(n+1)\,x^{n}}{n+1}=x^n$. || The [[power rule for derivatives|2:der-0]], and a constant factor $\frac{1}{n+1}$ passes through the derivative.
prf: So $\frac{x^{n+1}}{n+1}$ is an antiderivative of $x^n$, and all of them are $\frac{x^{n+1}}{n+1}+C$. || [[Antiderivatives and $+C$|6:6c:pf-plusc]]
prf: At $n=-1$ the formula would divide by $n+1=0$, so it says nothing there. That gap is filled by $\ln|x|$, the next rule. || Division by zero is undefined.
box: $\int\frac1x\,dx=\ln|x|+C$ || This fills the one gap in the power rule, $n=-1$. The absolute value makes it work for negative $x$ too.
id: der-2
prf: For $x>0$: $\frac{d}{dx}\ln x=\frac1x$. || The [[derivative of $\ln x$|3:der-1]]
prf: For $x<0$: $\frac{d}{dx}\ln(-x)=\frac{1}{-x}\cdot(-1)=\frac1x$. || The [[chain rule|3:der-0]] with inside function $-x$, whose derivative is $-1$.
prf: $\ln|x|$ is $\ln x$ when $x>0$ and $\ln(-x)$ when $x<0$, so its derivative is $\frac1x$ on both sides. || The definition of absolute value.
box: Exponentials || $\displaystyle\int e^x\,dx=e^x+C$ ¶ $\displaystyle\int a^x\,dx=\frac{a^x}{\ln a}+C$ for $a>0$, $a\ne1$
id: pf-exp
prf: $\frac{d}{dx}e^x=e^x$, so $e^x$ is its own antiderivative. || The [[derivative of $e^x$|2:der-4]]
prf: $\frac{d}{dx}a^x=a^x\ln a$. || $a^x=e^{x\ln a}$, so by the [[chain rule|3:der-0]] its derivative is $e^{x\ln a}\cdot\ln a=a^x\ln a$.
prf: Divide by the constant $\ln a$: $\frac{d}{dx}\,\frac{a^x}{\ln a}=a^x$. || $\ln a\ne0$ because $a\ne1$, so dividing is allowed.
box: Trig integrals || $\displaystyle\int\cos x\,dx=\sin x+C\qquad\int\sin x\,dx=-\cos x+C$ ¶ $\displaystyle\int\sec^2x\,dx=\tan x+C\qquad\int\csc^2x\,dx=-\cot x+C$ ¶ $\displaystyle\int\sec x\tan x\,dx=\sec x+C\qquad\int\csc x\cot x\,dx=-\csc x+C$
id: pf-trig
pi: Differentiate each answer, and you get the integrand back.
prf: $(\sin x)'=\cos x$ and $(-\cos x)'=-(-\sin x)=\sin x$. || The [[derivatives of sine and cosine|2:der-3]]
prf: $(\tan x)'=\sec^2x$ and $(-\cot x)'=-(-\csc^2x)=\csc^2x$. || The [[quotient rule|2:der-2]] on $\frac{\sin x}{\cos x}$ and $\frac{\cos x}{\sin x}$, with $\sin^2x+\cos^2x=1$.
prf: $(\sec x)'=\sec x\tan x$ and $(-\csc x)'=-(-\csc x\cot x)=\csc x\cot x$. || The [[chain rule|3:der-0]] on $(\cos x)^{-1}$ and $(\sin x)^{-1}$.
prf: The minus signs come from the "co" functions: the derivatives of $\cos$, $\cot$ and $\csc$ each have a minus sign, so the formulas that undo them do too. || The pattern in the three lines above.
box: Integrals that give inverse trig functions || $\displaystyle\int\frac{dx}{\sqrt{1-x^2}}=\arcsin x+C$ ¶ $\displaystyle\int\frac{dx}{1+x^2}=\arctan x+C$ ¶  For versions with a constant $a>0$ in place of $1$, see Topic 4.
id: pf-invtrig
prf: Let $y=\arcsin x$. Then $\sin y=x$, with $-\frac\pi2\le y\le\frac\pi2$. || The definition of arcsine: the angle in that range whose sine is $x$.
prf: Differentiate both sides with respect to $x$: $\cos y\cdot y'=1$, so $y'=\frac{1}{\cos y}$. || Implicit differentiation, which uses the [[chain rule|3:der-0]].
prf: $\cos y=\sqrt{1-\sin^2y}=\sqrt{1-x^2}$. || $\sin^2y+\cos^2y=1$, and $\cos y\ge0$ when $y$ is in $[-\frac\pi2,\frac\pi2]$, so take the positive root.
prf: So $(\arcsin x)'=\frac{1}{\sqrt{1-x^2}}$. Read backwards, that's the first formula. || An antiderivative is a derivative read backwards.
prf: The same steps for $y=\arctan x$: $\sec^2y\cdot y'=1$, and $\sec^2y=1+\tan^2y=1+x^2$, so $(\arctan x)'=\frac{1}{1+x^2}$. || $1+\tan^2y=\sec^2y$. See also the [[derivative of $\arctan x$|3:der-2]].
ex: Rewrite, then use the power rule || Find $\int\left(3\sqrt x-\frac{4}{x^2}\right)dx$.
plan: The integrand is really a sum of powers, written in another form. Rewrite the root and the fraction as powers of $x$, then use the power rule term by term.
st: $3\sqrt x-\frac{4}{x^2}=3x^{1/2}-4x^{-2}$. || The power rule only works on $x^n$, so roots and fractions must become powers first. || Exponent rules: $\sqrt x=x^{1/2}$, $\frac{1}{x^n}=x^{-n}$
st: $\int\left(3x^{1/2}-4x^{-2}\right)dx=3\int x^{1/2}\,dx-4\int x^{-2}\,dx$. || Constants come out front, and the integral splits over the difference. || [[Sums and constant multiples|6:6c:pf-plusc]]
st: $\int x^{1/2}\,dx=\frac{x^{3/2}}{3/2}=\frac23x^{3/2}$. || Raise the power by one ($\frac12+1=\frac32$) and divide by the new power. Here $n=\frac12\ne-1$. || [[Power rule for integrals|6:6c:pf-power]]
st: $\int x^{-2}\,dx=\frac{x^{-1}}{-1}=-x^{-1}$. || Same rule: $-2+1=-1$, and $n=-2\ne-1$. || [[Power rule for integrals|6:6c:pf-power]]
st: $3\cdot\frac23x^{3/2}-4\cdot\left(-x^{-1}\right)+C=2x^{3/2}+\frac4x+C$. || Multiply out the constants. One $+C$ covers every constant. || [[$+C$|6:6c:pf-plusc]]
chk: Differentiate the answer: $(2x^{3/2})'=2\cdot\frac32x^{1/2}=3\sqrt x$ and $\left(4x^{-1}\right)'=-4x^{-2}=-\frac{4}{x^2}$. That's the integrand. ✓
ex: Split the fraction || Find $\int\frac{x^2+1}{x}\,dx$.
plan: The bottom is a single term, so the fraction splits into pieces that are already on the basic list.
st: $\frac{x^2+1}{x}=\frac{x^2}{x}+\frac1x=x+\frac1x$. || A fraction with one term on the bottom splits over the terms on top. || $\frac{a+b}{c}=\frac ac+\frac bc$
st: $\int x\,dx=\frac{x^2}{2}$. || Power rule with $n=1$. || [[Power rule for integrals|6:6c:pf-power]]
st: $\int\frac1x\,dx=\ln|x|$. || The power rule would divide by zero here, so use the log rule. || [[The $\ln$ rule|6:6c:der-2]]
st: Answer: $\frac{x^2}{2}+\ln|x|+C$. || Add the pieces, with one $+C$. || [[Sums and $+C$|6:6c:pf-plusc]]
chk: $\left(\frac{x^2}{2}+\ln|x|\right)'=x+\frac1x=\frac{x^2+1}{x}$. ✓
ex: Use a starting value || $f'(x)=6x^2+\cos x$ and $f(0)=5$. Find $f(x)$.
plan: We know the derivative and one value. So antidifferentiate, keeping the $+C$, then use $f(0)=5$ to find $C$.
st: $f(x)=\int(6x^2+\cos x)\,dx=2x^3+\sin x+C$. || $6\cdot\frac{x^3}{3}=2x^3$, and $\sin x$ has derivative $\cos x$. || [[Power rule|6:6c:pf-power]] and [[trig integrals|6:6c:pf-trig]]
st: $f(0)=2\cdot0^3+\sin0+C=C$. || Substitute $x=0$. || Evaluate the function
st: $C=5$, so $f(x)=2x^3+\sin x+5$. || We were told $f(0)=5$. || The starting value picks one member of the [[family|6:6c:pf-plusc]]
chk: $f'(x)=6x^2+\cos x$ ✓ and $f(0)=0+0+5=5$ ✓.
ex: Use an identity first || Find $\displaystyle\int\left(\tan^2x+\frac{3}{1+x^2}\right)dx$.
plan: $\tan^2x$ is not on the basic list, but $\sec^2x$ is. The identity $1+\tan^2x=\sec^2x$ connects them. The other term is already an $\arctan$ form.
st: $\tan^2x=\sec^2x-1$. || Solve $1+\tan^2x=\sec^2x$ for $\tan^2x$. Now each term is one you know. || Pythagorean identity
st: $\displaystyle\int(\sec^2x-1)\,dx=\tan x-x$. || $\tan x$ has derivative $\sec^2x$, and $x$ has derivative $1$. || [[Trig integrals|6:6c:pf-trig]]
st: $\displaystyle\int\frac{3}{1+x^2}\,dx=3\arctan x$. || The constant $3$ comes out front. || [[Inverse trig integrals|6:6c:pf-invtrig]]
st: Answer: $\tan x-x+3\arctan x+C$. || Add the pieces, with one $+C$. || [[Sums and $+C$|6:6c:pf-plusc]]
chk: $(\tan x-x+3\arctan x)'=\sec^2x-1+\frac{3}{1+x^2}=\tan^2x+\frac{3}{1+x^2}$. ✓ A common wrong answer is $\frac{\tan^3x}{3}$. Its derivative is $\tan^2x\sec^2x$, so it fails this check.
ex: Go back two derivatives || For $x>0$, $f''(x)=12x+\dfrac{6}{x^3}$, with $f'(1)=4$ and $f(1)=5$. Find $f(x)$.
plan: We have the second derivative, so antidifferentiate twice. Each time a new constant appears, and each time one given value finds it. Find the first constant before you integrate again.
st: $f'(x)=\displaystyle\int\left(12x+6x^{-3}\right)dx=6x^2-3x^{-2}+C$. || $12\cdot\frac{x^2}{2}=6x^2$ and $6\cdot\frac{x^{-2}}{-2}=-3x^{-2}$. || [[Power rule for integrals|6:6c:pf-power]]
st: $f'(1)=6-3+C=4$, so $C=1$ and $f'(x)=6x^2-3x^{-2}+1$. || Use the value of $f'$ here, not the value of $f$. || [[A starting value finds $C$|6:6c:pf-plusc]]
st: $f(x)=\displaystyle\int\left(6x^2-3x^{-2}+1\right)dx=2x^3+3x^{-1}+x+D$. || $-3\cdot\frac{x^{-1}}{-1}=+3x^{-1}$. The constant $1$ became $x$. That is why $C$ had to be found first. || [[Power rule for integrals|6:6c:pf-power]]
st: $f(1)=2+3+1+D=5$, so $D=-1$ and $f(x)=2x^3+\frac3x+x-1$. || The second constant is a new number, so give it a new letter. || [[A starting value finds $C$|6:6c:pf-plusc]]
chk: $f'(x)=6x^2-\frac{3}{x^2}+1$ and $f''(x)=12x+\frac{6}{x^3}$ ✓. Also $f'(1)=6-3+1=4$ ✓ and $f(1)=2+3+1-1=5$ ✓.
ex: Multiply out, then match a trig rule || Find $\displaystyle\int\sec x\,(\sec x+\tan x)\,dx$.
plan: A product has no rule of its own, so multiply it out first. Each piece that comes out is a derivative you already know.
st: $\sec x\,(\sec x+\tan x)=\sec^2x+\sec x\tan x$. || Distribute $\sec x$ to both terms. || Algebra
st: $\displaystyle\int\sec^2x\,dx=\tan x$. || $\frac{d}{dx}\tan x=\sec^2x$. || [[Trig integrals|6:6c:pf-trig]]
st: $\displaystyle\int\sec x\tan x\,dx=\sec x$. || $\frac{d}{dx}\sec x=\sec x\tan x$. || [[Trig integrals|6:6c:pf-trig]]
st: $\displaystyle\int\sec x\,(\sec x+\tan x)\,dx=\tan x+\sec x+C$. || Integrate term by term, and add one $+C$ at the end. || [[$+C$|6:6c:pf-plusc]]
chk: $(\tan x+\sec x)'=\sec^2x+\sec x\tan x=\sec x\,(\sec x+\tan x)$. ✓ A common wrong answer is $\int\sec x\,dx\cdot\int(\sec x+\tan x)\,dx$: the integral of a product is not the product of the integrals.
ex: A starting value with $2^x$ || $f'(x)=2^x+\dfrac{1}{\sqrt{1-x^2}}$ for $-1<x<1$, and $f(0)=1$. Find $f(x)$.
plan: Find every antiderivative of $f'$ (one $+C$), then use $f(0)=1$ to pick the right $C$. The $2^x$ term is the one to watch: its base is not $e$.
st: $\displaystyle\int2^x\,dx=\frac{2^x}{\ln2}$. || $\frac{d}{dx}2^x=2^x\ln2$, so dividing by $\ln2$ undoes that factor. It is not $\frac{2^{x+1}}{x+1}$: the power rule is for a variable base. || [[Exponentials|6:6c:pf-exp]]
st: $\displaystyle\int\frac{dx}{\sqrt{1-x^2}}=\arcsin x$. || That is the derivative of $\arcsin x$, read backwards. || [[Inverse trig integrals|6:6c:pf-invtrig]]
st: $f(x)=\dfrac{2^x}{\ln2}+\arcsin x+C$. || All antiderivatives differ by a constant. || [[$+C$|6:6c:pf-plusc]]
st: $f(0)=\dfrac{1}{\ln2}+0+C=1$, so $C=1-\dfrac{1}{\ln2}$. || $2^0=1$ and $\arcsin0=0$. Don't forget the $\frac{1}{\ln2}$: $C$ is not just $1$. || Use the starting value
st: $f(x)=\dfrac{2^x}{\ln2}+\arcsin x+1-\dfrac{1}{\ln2}$. || Put $C$ back into the general answer. || [[$+C$|6:6c:pf-plusc]]
chk: $f'(x)=\frac{2^x\ln2}{\ln2}+\frac{1}{\sqrt{1-x^2}}=2^x+\frac{1}{\sqrt{1-x^2}}$ ✓, and $f(0)=\frac{1}{\ln2}+0+1-\frac{1}{\ln2}=1$. ✓
link: Back to Units 2 and 3: every formula here is a derivative rule read backwards.
link: Back to Unit 5: "zero derivative means constant" is why every antiderivative is $F+C$.
link: Ahead to Topics 4–6: when an integrand isn't on these lists, substitution, parts and partial fractions turn it into one that is.
link: Ahead to Unit 7: a differential equation with a starting value is this same "find $f$, then find $C$" problem.
check: Why does an indefinite integral need $+C$, but a definite integral doesn't? || An indefinite integral names every antiderivative, and they differ by constants. In a definite integral you compute $F(b)-F(a)$, and the constant cancels.
check: How can you check an antiderivative without looking anything up? || Differentiate it. If you get the integrand back, it's right.
quiz: What is $\int\frac{1}{x^3}\,dx$? || $\ln|x^3|+C$ || *$-\dfrac{1}{2x^2}+C$ || $-\dfrac{3}{x^4}+C$ || $\dfrac{1}{2x^2}+C$ || Rewrite as $x^{-3}$, then raise the power: $\frac{x^{-2}}{-2}=-\frac{1}{2x^2}$. The $\ln$ rule is only for $x^{-1}$. $-\frac3{x^4}$ is the derivative, not the antiderivative. Check by differentiating: $\left(-\frac12x^{-2}\right)'=x^{-3}$. ✓
myth: "$\int f(x)g(x)\,dx=\int f(x)\,dx\cdot\int g(x)\,dx$." || It works for sums, so it feels like it should work for products. || There's no product rule for integrals. $\int x\cdot x\,dx=\frac{x^3}{3}$, but $\frac{x^2}{2}\cdot\frac{x^2}{2}=\frac{x^4}{4}$. Products need a technique: substitution or integration by parts.
myth: "The $+C$ is just decoration." || It disappears in definite integrals, so it seems unimportant. || It stands for the whole family of answers. In a starting-value problem or a differential equation, dropping it before you use the given value gives the wrong function. On AP free response that costs points.
sum: An antiderivative is a derivative rule read backwards. ¶ Indefinite integrals get $+C$. A starting value tells you the value of $C$. ¶ Rewrite first: powers instead of roots, split single-term fractions. ¶ Check by differentiating.

### 6d
book: 5.6 Substitution Rule · 7.1 Basic Approaches
line: Undo the chain rule: spot an inside function and its derivative.
goal: Spot an inside function whose derivative is also in the integrand ¶ Fix a missing constant factor ¶ Change the limits in a definite integral
words: inside function || the part inside another function, like $x^2$ in $\cos(x^2)$
words: substitution || replacing the inside function by one letter, $u$, so the integral becomes simpler
words: $du$ || the small change in $u$: $du=u'(x)\,dx$
words: limits of integration || the numbers $a$ and $b$ in $\int_a^b$; they are values of the variable
ih: The chain rule, read backwards
ip: By the chain rule, $\frac{d}{dx}\sin(x^2)=\cos(x^2)\cdot2x$. Read it backwards: $\int\cos(x^2)\cdot2x\,dx=\sin(x^2)+C$. ¶ Two more pairs. $\frac{d}{dx}(x^3+1)^4=4(x^3+1)^3\cdot3x^2$, so $\int4(x^3+1)^3\cdot3x^2\,dx=(x^3+1)^4+C$. And $\frac{d}{dx}e^{5x}=e^{5x}\cdot5$, so $\int5e^{5x}\,dx=e^{5x}+C$. ¶ Every one of these integrands has the same shape: a function of an inside piece, times the derivative of that inside piece.
ih: See it
viz: subst
cap: With $u=x^2$, the integral $\int_0^b2x\cos(x^2)\,dx$ becomes $\int_0^{b^2}\cos u\,du$. Both graphs use the same scale, so you can compare the areas by eye.
guide: Left ($x$-world): the graph of $y=2x\cos(x^2)$, shaded yellow from $x=0$ to $x=b$. Right ($u$-world): the graph of $y=\cos u$, shaded yellow from $u=0$ to $u=b^2$. (On a phone, the $x$-world is on top.) ¶ The blue strip is one thin piece. On the left it starts at $x$ and has width $dx=0.08$. On the right it is the matching piece: it starts at $u=x^2$. ¶ Slider 1 moves $b$. Slider 2 moves the strip. The line under the picture gives both yellow areas and the strip sizes. || Move $b$ and compare the two yellow areas in the line under the picture. Then press Play to move the blue strip from left to right, and watch its width on the right. || 1. The two yellow areas are always the same number, $\sin(b^2)$. ¶ 2. The right picture ends at $b^2$, not at $b$. ¶ 3. The right strip has height $\cos(x^2)$ and width $du\approx2x\,dx$. The left strip has height $2x\cos(x^2)$ and width $dx$. The factor $2x$ moved from the height to the width, so the two strips have the same area. || $u=x^2$ gives $du=2x\,dx$: the $2x$ in the integral becomes the change in width. The limits change from $x$-values ($0$ and $b$) to $u$-values ($0$ and $b^2$): $\int_0^b2x\cos(x^2)\,dx=\int_0^{b^2}\cos u\,du$. [[Substitution with limits|6:6d:pf-subdef]]
ih: The general method
ip: 1. Choose $u$ = the inside piece (the inside function). ¶ 2. Differentiate it: $du=u'(x)\,dx$. ¶ 3. Rewrite the whole integrand in terms of $u$ and $du$. No $x$ may be left over. ¶ 4. Integrate in $u$, then put $x$ back. ¶ If the derivative is off by a constant, like $x\,dx$ when $du=2x\,dx$, write $x\,dx=\frac12du$. Only constants can be fixed this way. A missing $x$ can't be.
box: $u$-substitution || If $u=g(x)$, then $du=g'(x)\,dx$ and $\displaystyle\int f(g(x))\,g'(x)\,dx=\int f(u)\,du=F(u)+C=F(g(x))+C$, where $F'=f$.
id: der-1
prf: Let $F$ be an antiderivative of $f$. Then $\frac{d}{dx}F(g(x))=F'(g(x))\,g'(x)=f(g(x))\,g'(x)$. || The [[chain rule|3:der-0]]
prf: So $F(g(x))$ is an antiderivative of $f(g(x))\,g'(x)$: $\int f(g(x))\,g'(x)\,dx=F(g(x))+C$. || An antiderivative is a derivative read backwards. [[Antiderivatives and $+C$|6:6c:pf-plusc]]
prf: Writing $u=g(x)$ and $du=g'(x)\,dx$ is bookkeeping that makes the pattern easy to see: the integral becomes $\int f(u)\,du=F(u)+C$. || $du=g'(x)\,dx$ is the differential of $u$: how much $u$ changes when $x$ changes by a small $dx$.
box: Substitution with limits || $\displaystyle\int_a^bf(g(x))\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$ ¶ Change the limits to $u$-values, and you never have to switch back to $x$.
id: pf-subdef
prf: Left side: $F(g(x))$ is an antiderivative of the integrand, so the left side equals $F(g(b))-F(g(a))$. || [[FTC part 2|6:6b:thm-1]], with the antiderivative from the rule above.
prf: Right side: $F$ is an antiderivative of $f$, so the right side equals $F(g(b))-F(g(a))$ too. || [[FTC part 2|6:6b:thm-1]]
prf: Both sides are the same number. || They were computed to the same expression.
box: Logs from substitution || $\displaystyle\int\frac{f'(x)}{f(x)}\,dx=\ln|f(x)|+C$ ¶ $\displaystyle\int\tan x\,dx=-\ln|\cos x|+C\qquad\int\cot x\,dx=\ln|\sin x|+C$
id: pf-logderiv
prf: Let $u=f(x)$, so $du=f'(x)\,dx$. Then $\int\frac{f'(x)}{f(x)}\,dx=\int\frac{du}{u}=\ln|u|+C=\ln|f(x)|+C$. || [[$u$-substitution|6:6d:der-1]] and [[the $\ln$ rule|6:6c:der-2]]
prf: $\tan x=\frac{\sin x}{\cos x}$, and $(\cos x)'=-\sin x$. The top is minus the derivative of the bottom, so $\int\tan x\,dx=-\ln|\cos x|+C$. || The first line with $f(x)=\cos x$, and a factor of $-1$ outside.
prf: $\cot x=\frac{\cos x}{\sin x}$, and $(\sin x)'=\cos x$, so $\int\cot x\,dx=\ln|\sin x|+C$. || The first line with $f(x)=\sin x$.
box: Inverse trig with a constant $a>0$ || $\displaystyle\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C$ ¶ $\displaystyle\int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa+C$
id: pf-aform
prf: Let $u=\frac xa$. Then $x=au$ and $dx=a\,du$. || Scaling $x$ by the constant $a$; the differential scales the same way.
prf: $a^2+x^2=a^2+a^2u^2=a^2(1+u^2)$, so $\displaystyle\int\frac{dx}{a^2+x^2}=\int\frac{a\,du}{a^2(1+u^2)}=\frac1a\int\frac{du}{1+u^2}$. || Factor out $a^2$, then cancel one $a$.
prf: $=\frac1a\arctan u+C=\frac1a\arctan\frac xa+C$. || [[Inverse trig integrals|6:6c:pf-invtrig]], then put $x$ back.
prf: $\sqrt{a^2-x^2}=\sqrt{a^2(1-u^2)}=a\sqrt{1-u^2}$, so $\displaystyle\int\frac{dx}{\sqrt{a^2-x^2}}=\int\frac{a\,du}{a\sqrt{1-u^2}}=\arcsin u+C=\arcsin\frac xa+C$. || $\sqrt{a^2}=a$ because $a>0$, and then the $a$'s cancel. [[Inverse trig integrals|6:6c:pf-invtrig]]
ex: Fix a constant || Find $\int x(x^2+1)^5\,dx$.
plan: There's a power of an inside piece, $x^2+1$, and almost its derivative, $x$, outside. That's the substitution shape. The derivative is off by a factor of $2$, which we can fix.
st: Let $u=x^2+1$. || It's the inside of the power, and its derivative $2x$ appears in the integrand (up to a constant). || [[$u$-substitution|6:6d:der-1]]
st: $du=2x\,dx$, so $x\,dx=\frac12\,du$. || Differentiate $u$, then solve for the piece the integrand actually has. Dividing by the constant $2$ is allowed. || Differentials
st: $\int x(x^2+1)^5\,dx=\int u^5\cdot\frac12\,du=\frac12\int u^5\,du$. || Replace every $x$-piece; no $x$ is left. The constant $\frac12$ comes out front. || [[Constant multiples|6:6c:pf-plusc]]
st: $=\frac12\cdot\frac{u^6}{6}+C=\frac{u^6}{12}+C$. || Raise the power by one, divide by the new power. || [[Power rule for integrals|6:6c:pf-power]]
st: $=\frac{(x^2+1)^6}{12}+C$. || The question was in $x$, so the answer must be too. || Substitute back
chk: $\frac{d}{dx}\frac{(x^2+1)^6}{12}=\frac{6(x^2+1)^5\cdot2x}{12}=x(x^2+1)^5$. ✓ (chain rule)
ex: Change the limits || Find $\int_1^e\frac{\ln x}{x}\,dx$.
plan: $\ln x$ and its derivative $\frac1x$ are both in the integrand, so let $u=\ln x$. It's a definite integral, so change the limits to $u$-values as well.
st: $u=\ln x$, so $du=\frac1x\,dx$. || $\frac1x\,dx$ is exactly what's left in the integrand. || [[$u$-substitution|6:6d:der-1]]
st: New limits: $x=1$ gives $u=\ln1=0$, and $x=e$ gives $u=\ln e=1$. || The old limits were $x$-values; the new variable is $u$. || [[Substitution with limits|6:6d:pf-subdef]]
st: $\int_1^e\frac{\ln x}{x}\,dx=\int_0^1u\,du$. || Rewrite the integrand and the limits. || [[Substitution with limits|6:6d:pf-subdef]]
st: $=\left[\frac{u^2}{2}\right]_0^1=\frac12-0=\frac12$. || Power rule, then upper minus lower. || [[Power rule|6:6c:pf-power]], [[FTC part 2|6:6b:thm-1]]
chk: Do it in $x$ instead: an antiderivative is $\frac{(\ln x)^2}{2}$, since its derivative is $\ln x\cdot\frac1x$. Then $\frac{(\ln e)^2}{2}-\frac{(\ln1)^2}{2}=\frac12-0$. ✓
ex: A classic: $\tan x$ || Find $\int\tan x\,dx$.
plan: $\tan x$ isn't on the basic list. Rewrite it as $\frac{\sin x}{\cos x}$: the top is (minus) the derivative of the bottom, which is the log pattern.
st: $\tan x=\frac{\sin x}{\cos x}$. || Write it with sines and cosines to see an inside piece and its derivative. || Definition of tangent
st: Let $u=\cos x$. Then $du=-\sin x\,dx$, so $\sin x\,dx=-du$. || The derivative of $\cos x$ is $-\sin x$, which is the top up to a sign. || [[Derivatives of sine and cosine|2:der-3]]
st: $\int\frac{\sin x}{\cos x}\,dx=\int\frac{-du}{u}=-\ln|u|+C$. || Replace the pieces; the minus sign comes out front. || [[The $\ln$ rule|6:6c:der-2]]
st: $=-\ln|\cos x|+C$. || Put $x$ back. || Substitute back
chk: $\frac{d}{dx}\left(-\ln|\cos x|\right)=-\frac{1}{\cos x}\cdot(-\sin x)=\frac{\sin x}{\cos x}=\tan x$. ✓
ex: An $\arcsin$ with $a=2$ || Find $\displaystyle\int_0^1\frac{dx}{\sqrt{4-x^2}}$.
plan: The bottom is $\sqrt{a^2-x^2}$ with $a=2$, so it matches the arcsine form. Find the antiderivative, then use FTC part 2.
st: $4-x^2=2^2-x^2$, so $a=2$. || Match the integrand to a known form. || [[Inverse trig with a constant|6:6d:pf-aform]]
st: An antiderivative is $\arcsin\frac x2$. || The arcsine form with $a=2$. || [[Inverse trig with a constant|6:6d:pf-aform]]
st: $\left[\arcsin\frac x2\right]_0^1=\arcsin\frac12-\arcsin0=\frac\pi6-0=\frac\pi6$. || $\sin\frac\pi6=\frac12$ and $\sin0=0$. || [[FTC part 2|6:6b:thm-1]]
chk: On $[0,1]$ the integrand is between $\frac{1}{\sqrt4}=0.5$ and $\frac{1}{\sqrt3}\approx0.577$, and the width is $1$, so the area must be between $0.5$ and $0.577$. $\frac\pi6\approx0.524$. ✓
ex: When an $x$ is left over || Find $\displaystyle\int_1^6x\sqrt{x+3}\,dx$.
plan: The inside piece is $x+3$, and its derivative is just $1$. After you substitute, the $x$ in front is still there. It isn't part of $du$, but you can write it with $u$: $x=u-3$.
st: $u=x+3$, so $du=dx$ and $x=u-3$. || Solving $u=x+3$ for $x$ is the new move. It lets you replace every $x$. || [[$u$-substitution|6:6d:der-1]]
st: New limits: $x=1$ gives $u=4$, and $x=6$ gives $u=9$. || Limits are values of the variable, and the variable is now $u$. || [[Substitution with limits|6:6d:pf-subdef]]
st: $\displaystyle\int_1^6x\sqrt{x+3}\,dx=\int_4^9(u-3)\,u^{1/2}\,du=\int_4^9\left(u^{3/2}-3u^{1/2}\right)du$. || Now the root is on a single letter, so you can multiply out. With $\sqrt{x+3}$ you couldn't. || Exponent rules
st: $=\left[\frac25u^{5/2}-2u^{3/2}\right]_4^9$. || $\frac{u^{5/2}}{5/2}=\frac25u^{5/2}$ and $3\cdot\frac{u^{3/2}}{3/2}=2u^{3/2}$. || [[Power rule for integrals|6:6c:pf-power]]
st: $=\left(\frac25\cdot243-54\right)-\left(\frac25\cdot32-16\right)=\frac{216}{5}+\frac{16}{5}=\frac{232}{5}$. || $9^{1/2}=3$, so $9^{5/2}=3^5=243$ and $9^{3/2}=27$. In the same way $4^{5/2}=32$ and $4^{3/2}=8$. || [[FTC part 2|6:6b:thm-1]]
chk: $\frac{232}{5}=46.4$. Integration by parts gives the same number: with $u=x$ and $dv=\sqrt{x+3}\,dx$, it is $\left[\frac23x(x+3)^{3/2}\right]_1^6-\frac23\int_1^6(x+3)^{3/2}\,dx=\frac{308}{3}-\frac{844}{15}=\frac{232}{5}$. ✓
ex: A hidden square gives $\arctan$ || Find $\displaystyle\int\frac{e^{2x}}{1+e^{4x}}\,dx$.
plan: The top is not the derivative of the bottom: $(1+e^{4x})'=4e^{4x}$. So it isn't the log pattern. But $e^{4x}=(e^{2x})^2$, so the bottom is $1+(\text{something})^2$, and the top is almost the derivative of that something.
st: $\displaystyle\frac{e^{2x}}{1+e^{4x}}=\frac{e^{2x}}{1+(e^{2x})^2}$. || Rewriting the square shows the inside piece. || Exponent rules: $(e^{2x})^2=e^{4x}$
st: $u=e^{2x}$, so $du=2e^{2x}\,dx$ and $e^{2x}\,dx=\frac12\,du$. || The top $e^{2x}\,dx$ is $du$ up to the constant $2$, and a constant can be fixed. || [[$u$-substitution|6:6d:der-1]]
st: The integral is $\displaystyle\frac12\int\frac{du}{1+u^2}=\frac12\arctan u+C$. || This is now a basic form. || [[Inverse trig integrals|6:6c:pf-invtrig]]
st: $=\frac12\arctan\left(e^{2x}\right)+C$. || The question was in $x$. || Substitute back
chk: $\frac{d}{dx}\,\frac12\arctan\left(e^{2x}\right)=\frac12\cdot\frac{1}{1+(e^{2x})^2}\cdot2e^{2x}=\frac{e^{2x}}{1+e^{4x}}$. ✓ (chain rule)
ex: A substitution that flips the limits || Find $\displaystyle\int_0^{\pi/3}\frac{\sin x}{\cos^2x}\,dx$.
plan: The inside piece is $\cos x$, and its derivative $-\sin x$ is on top up to a sign. So let $u=\cos x$ and change the limits. The new limits come out in the "wrong" order, and that is fine.
st: $u=\cos x$, so $du=-\sin x\,dx$, and $\sin x\,dx=-du$. || The minus sign is the only constant to fix. || [[$u$-substitution|6:6d:der-1]]
st: $x=0$ gives $u=\cos0=1$, and $x=\frac\pi3$ gives $u=\cos\frac\pi3=\frac12$. || Turn each $x$-limit into a $u$-limit. || [[Substitution with limits|6:6d:pf-subdef]]
st: $\displaystyle\int_0^{\pi/3}\frac{\sin x}{\cos^2x}\,dx=\int_1^{1/2}\frac{-du}{u^2}=\int_{1/2}^{1}u^{-2}\,du$. || Keep the limits in the order they come: $1$ on the bottom. Then flipping them cancels the minus sign. || [[Properties of the definite integral|6:6b:pf-props]]
st: $\displaystyle\int_{1/2}^1u^{-2}\,du=\left[-\frac1u\right]_{1/2}^1=-1-(-2)=1$. || Power rule with $n=-2$, then upper minus lower. || [[Power rule|6:6c:pf-power]], [[FTC part 2|6:6b:thm-1]]
chk: Second method: $\frac{\sin x}{\cos^2x}=\frac{1}{\cos x}\cdot\frac{\sin x}{\cos x}=\sec x\tan x$, whose antiderivative is $\sec x$. So the integral is $\sec\frac\pi3-\sec0=2-1=1$. ✓
ex: The inside piece is a whole $\arctan$ || Find $\displaystyle\int_0^1\frac{(\arctan x)^2}{1+x^2}\,dx$.
plan: The $\frac{1}{1+x^2}$ looks like an $\arctan$ answer, but there is more on top. Look for an inside piece whose derivative is also there: $\arctan x$ has derivative $\frac{1}{1+x^2}$. So the whole $\arctan x$ is $u$.
st: $u=\arctan x$, so $du=\frac{1}{1+x^2}\,dx$. || The leftover factor $\frac{dx}{1+x^2}$ is exactly $du$, with no constant to fix. || [[$u$-substitution|6:6d:der-1]], [[derivative of $\arctan x$|3:der-2]]
st: $x=0$ gives $u=0$, and $x=1$ gives $u=\arctan1=\frac\pi4$. || Change the limits to $u$-values. || [[Substitution with limits|6:6d:pf-subdef]]
st: $\displaystyle\int_0^{\pi/4}u^2\,du=\left[\frac{u^3}{3}\right]_0^{\pi/4}=\frac13\left(\frac\pi4\right)^3=\frac{\pi^3}{192}$. || After the substitution it is only a power. $4^3\cdot3=192$. || [[Power rule|6:6c:pf-power]], [[FTC part 2|6:6b:thm-1]]
chk: $\frac{\pi^3}{192}\approx0.1615$, and a computer estimate of the integral gives $0.16149$. ✓ Also, without limits the antiderivative is $\frac13(\arctan x)^3$, and its derivative is $(\arctan x)^2\cdot\frac{1}{1+x^2}$. ✓
link: Back to Unit 3: substitution is the chain rule read backwards.
link: Back to Topic 2: substitution with limits rests on FTC part 2.
link: Ahead to Topic 6: completing the square turns a quadratic bottom into $u^2+k^2$, and the $\arctan$ form here finishes the job.
link: Ahead to Unit 7: separating variables often leaves an integral you finish with substitution.
check: Why can you fix a missing $2$, but not a missing $x$? || A constant can move in and out of an integral, so $x\,dx=\frac12(2x\,dx)$ is fine. A variable can't move outside, because it changes along the way.
check: In a definite integral, why do the limits change when you substitute? || The limits are values of the variable. After substituting, the variable is $u$, so the limits must be $u$-values: $g(a)$ and $g(b)$.
quiz: Which substitution makes $\int x^2\cos(x^3)\,dx$ simple? || $u=x^2$ || *$u=x^3$ || $u=\cos(x^3)$ || $u=x^2\cos(x^3)$ || The inside piece is $x^3$, and its derivative $3x^2$ is already there up to a constant. Then $x^2\,dx=\frac13du$, and the answer is $\frac13\sin(x^3)+C$. Picking $u=\cos(x^3)$ is tempting because it's the "outside" function, but its derivative isn't in the integrand.
myth: "After substituting, the limits stay the same." || It's the same integral, just in new letters. || The original limits are $x$-values. Either change them to $u$-values, or switch back to $x$ before plugging in. Mixing $u$ with $x$-limits gives a wrong number.
myth: "I can fix a missing $x$ the same way I fix a missing $2$." || You just fixed a missing $\frac12$, so it seems you can fix anything. || Only constants can move outside the integral. $\int\cos(x^2)\,dx$ can't be done with $u=x^2$, because there's no $x$ to make $du=2x\,dx$.
sum: Substitution is the chain rule backwards. ¶ Look for an inside piece whose derivative is also in the integrand. ¶ Fix constants by multiplying and dividing. Never move a variable outside. ¶ Definite integral: change the limits to $u$-values.

### 6e
book: 7.2 Integration by Parts
line: Undo the product rule: trade one integral for an easier one.
goal: Choose $u$ and $dv$ so the new integral is simpler ¶ Use the formula once, or twice when needed ¶ Do it with limits for a definite integral
words: integration by parts || the product rule, read backwards: $\int u\,dv=uv-\int v\,du$
words: $u$ and $dv$ || the two parts you split the integrand into: you differentiate $u$ and integrate $dv$
words: LIATE || a memory aid for choosing $u$: Logs, Inverse trig, Algebraic, Trig, Exponentials
ih: The product rule, read backwards
ip: By the product rule, $\frac{d}{dx}(x\sin x)=\sin x+x\cos x$. Integrate both sides: $x\sin x=\int\sin x\,dx+\int x\cos x\,dx$. ¶ Now solve for the integral you couldn't do on its own: $\int x\cos x\,dx=x\sin x-\int\sin x\,dx=x\sin x+\cos x+C$. ¶ Check: $(x\sin x+\cos x)'=\sin x+x\cos x-\sin x=x\cos x$. ✓ The product rule traded a hard integral ($x\cos x$) for an easy one ($\sin x$).
ih: See it
viz: parts
cap: The curve $v=\ln u$ for $u$ from $1$ to $b$, and the rectangle with corners $(0,0)$ and $(b,\ln b)$.
vopt: Extra picture (optional): integration by parts as areas
guide: The curve $v=\ln u$. Here the horizontal axis is $u$ and the vertical axis is $v$. ¶ Yellow: the region under the curve, from $u=1$ to $u=b$. Its area is $\int v\,du$. ¶ Blue: the region to the left of the curve, between the curve and the $v$-axis. Its area is $\int u\,dv$. ¶ The dashed box is the rectangle with corners $(0,0)$ and $(b,\ln b)$. The slider moves $b$. || Move $b$ (or press Play) and read the three numbers under the picture. || Yellow and blue together always fill the dashed box exactly. The box has area width $\times$ height $=u\cdot v=b\ln b$. || So $\int v\,du=uv-\int u\,dv$: that is integration by parts. Here it gives $\int_1^b\ln u\,du=b\ln b-(b-1)$. You don't need this picture on the AP exam; the formula is enough. [[Integration by parts|6:6e:der-0]]
ih: The general method
ip: Name one factor $u$ and the rest $dv$. Then $\int u\,dv=uv-\int v\,du$. The formula doesn't finish the integral. It trades it for a new one, $\int v\,du$. ¶ The trade helps when $u$ gets simpler when you differentiate it ($x\to1$, $\ln x\to\frac1x$) and $dv$ is easy to integrate. ¶ A guide for picking $u$: LIATE. Logs, Inverse trig, Algebraic (powers of $x$), Trig, Exponentials. Choose $u$ from earlier in the list.
box: Integration by parts || $\displaystyle\int u\,dv=uv-\int v\,du$ ¶ Pick $u$ to get simpler when you differentiate it (LIATE). Pick $dv$ to be something you can integrate.
id: der-0
prf: $\frac{d}{dx}[uv]=u'v+uv'$. || The [[product rule|2:der-1]]
prf: Integrate both sides: $uv=\int u'v\,dx+\int uv'\,dx$. || $uv$ is an antiderivative of $(uv)'$, and an integral splits over a sum. [[Sums|6:6c:pf-plusc]]
prf: Write $du=u'\,dx$ and $dv=v'\,dx$: $uv=\int v\,du+\int u\,dv$. || Differential notation, as in substitution.
prf: Subtract $\int v\,du$ from both sides: $\int u\,dv=uv-\int v\,du$. || Algebra. The $+C$ is carried by the integral that remains.
box: Integration by parts with limits || $\displaystyle\int_a^bu\,dv=\Big[uv\Big]_a^b-\int_a^bv\,du$
id: pf-ibpdef
prf: $\displaystyle\int_a^b(uv)'\,dx=\Big[uv\Big]_a^b$. || The integral of a derivative is the net change. [[FTC part 2|6:6b:thm-1]]
prf: $(uv)'=u'v+uv'$, so $\Big[uv\Big]_a^b=\displaystyle\int_a^bv\,du+\int_a^bu\,dv$. || The [[product rule|2:der-1]], then split the integral. [[Sums|6:6b:pf-props]]
prf: Subtract $\int_a^bv\,du$ from both sides. || Algebra.
ex: The standard case || Find $\int x\,e^x\,dx$.
plan: It's a product of a power of $x$ and $e^x$, with no inside piece for substitution. So use parts, with $u=x$ because it gets simpler when differentiated.
st: $u=x$ and $dv=e^x\,dx$. || $x$ becomes $1$ when differentiated, and $e^x$ is easy to integrate. || LIATE: Algebraic comes before Exponential
st: $du=dx$ and $v=e^x$. || Differentiate $u$; integrate $dv$. (No $+C$ needed for $v$.) || [[$\int e^x\,dx$|6:6c:pf-exp]]
st: $\int x\,e^x\,dx=x\,e^x-\int e^x\,dx$. || Substitute into $uv-\int v\,du$. || [[Integration by parts|6:6e:der-0]]
st: $=x\,e^x-e^x+C$. || The new integral is a basic one. || [[$\int e^x\,dx$|6:6c:pf-exp]]
chk: $(xe^x-e^x)'=(e^x+xe^x)-e^x=xe^x$. ✓ (product rule)
ex: When $dv$ is just $dx$ || Find $\int\ln x\,dx$.
plan: $\ln x$ isn't on the basic list, but its derivative $\frac1x$ is simple. Parts with $dv=dx$ lets us differentiate $\ln x$ instead of integrating it.
st: $u=\ln x$ and $dv=dx$. || We can differentiate $\ln x$, but we don't know its integral yet. || LIATE: Logs come first
st: $du=\frac1x\,dx$ and $v=x$. || $(\ln x)'=\frac1x$ and $\int dx=x$. || The [[derivative of $\ln x$|3:der-1]]
st: $\int\ln x\,dx=x\ln x-\int x\cdot\frac1x\,dx$. || Substitute into $uv-\int v\,du$. || [[Integration by parts|6:6e:der-0]]
st: $=x\ln x-\int1\,dx=x\ln x-x+C$. || $x\cdot\frac1x=1$ (here $x>0$). || [[Power rule|6:6c:pf-power]]
chk: $(x\ln x-x)'=\ln x+x\cdot\frac1x-1=\ln x$. ✓ The optional picture above shows the same result with areas.
ex: With limits || Find $\int_0^\pi x\sin x\,dx$.
plan: A definite integral of $x$ times a trig function: use parts with $u=x$, in the version with limits.
st: $u=x$ and $dv=\sin x\,dx$, so $du=dx$ and $v=-\cos x$. || $x$ gets simpler, and $\int\sin x\,dx=-\cos x$. || LIATE; [[trig integrals|6:6c:pf-trig]]
st: $\displaystyle\int_0^\pi x\sin x\,dx=\Big[-x\cos x\Big]_0^\pi-\int_0^\pi(-\cos x)\,dx=\Big[-x\cos x\Big]_0^\pi+\int_0^\pi\cos x\,dx$. || Parts with limits: evaluate $uv$ at both ends. Two minus signs make a plus. || [[Integration by parts with limits|6:6e:pf-ibpdef]]
st: $\Big[-x\cos x\Big]_0^\pi=(-\pi\cos\pi)-(-0\cdot\cos0)=-\pi(-1)-0=\pi$. || $\cos\pi=-1$. || [[FTC part 2|6:6b:thm-1]]
st: $\displaystyle\int_0^\pi\cos x\,dx=\Big[\sin x\Big]_0^\pi=0-0=0$, so the answer is $\pi+0=\pi$. || $\sin\pi=\sin0=0$. || [[FTC part 2|6:6b:thm-1]]
chk: Differentiate the antiderivative: $(-x\cos x+\sin x)'=-\cos x+x\sin x+\cos x=x\sin x$. ✓ And $x\sin x\ge0$ on $[0,\pi]$, so the answer must be positive. ✓
ex: Parts twice || Find $\int x^2e^x\,dx$.
plan: Parts with $u=x^2$ lowers the power to $x$. A second round of parts lowers it to $1$, and that round is Example 1.
st: $u=x^2$ and $dv=e^x\,dx$, so $du=2x\,dx$ and $v=e^x$. || $x^2$ gets simpler, and $e^x$ integrates to itself. || LIATE
st: $\int x^2e^x\,dx=x^2e^x-\int2xe^x\,dx=x^2e^x-2\int xe^x\,dx$. || Substitute into the formula, then pull out the constant $2$. || [[Integration by parts|6:6e:der-0]]
st: $\int xe^x\,dx=xe^x-e^x$. || That's Example 1. || [[Integration by parts|6:6e:der-0]]
st: $x^2e^x-2(xe^x-e^x)+C=e^x(x^2-2x+2)+C$. || Distribute the $-2$ carefully: $-2\cdot(-e^x)=+2e^x$. Then factor out $e^x$. || Algebra
chk: $\frac{d}{dx}\left[e^x(x^2-2x+2)\right]=e^x(x^2-2x+2)+e^x(2x-2)=x^2e^x$. ✓ (product rule)
ex: Parts twice, with $\cos(3x)$ || Find $\displaystyle\int x^2\cos(3x)\,dx$.
plan: A power of $x$ times a trig function: take $u=x^2$. Each round of parts lowers the power by one, so $x^2$ needs two rounds. The new difficulty is the $3$: every time you integrate $\cos(3x)$ or $\sin(3x)$, you divide by $3$.
st: Round 1: $u=x^2$, $dv=\cos(3x)\,dx$, so $du=2x\,dx$ and $v=\frac13\sin(3x)$. || $x^2$ gets simpler when differentiated. The $\frac13$ undoes the chain rule's factor $3$. || LIATE; [[$u$-substitution|6:6d:der-1]] for $v$
st: $\displaystyle\int x^2\cos(3x)\,dx=\frac{x^2}{3}\sin(3x)-\frac23\int x\sin(3x)\,dx$. || $\int v\,du=\int\frac13\sin(3x)\cdot2x\,dx$, and the constants $\frac13\cdot2$ come out front. || [[Integration by parts|6:6e:der-0]]
st: Round 2: $u=x$, $dv=\sin(3x)\,dx$, so $du=dx$ and $v=-\frac13\cos(3x)$. Then $\displaystyle\int x\sin(3x)\,dx=-\frac x3\cos(3x)+\frac13\int\cos(3x)\,dx=-\frac x3\cos(3x)+\frac19\sin(3x)$. || Keep the same kind of choice: $u$ is the power of $x$ again. If you switch, round 2 undoes round 1. || [[Integration by parts|6:6e:der-0]]
st: Put round 2 into round 1: $\frac{x^2}{3}\sin(3x)-\frac23\left(-\frac x3\cos(3x)+\frac19\sin(3x)\right)+C$. || Keep round 2 in parentheses, because $-\frac23$ multiplies all of it. || Algebra
st: $=\frac{x^2}{3}\sin(3x)+\frac{2x}{9}\cos(3x)-\frac{2}{27}\sin(3x)+C$. || $-\frac23\cdot\left(-\frac x3\right)=+\frac{2x}{9}$ and $-\frac23\cdot\frac19=-\frac{2}{27}$. || Algebra
chk: Differentiate each term. First: $\frac{2x}{3}\sin(3x)+x^2\cos(3x)$. Second: $\frac29\cos(3x)-\frac{2x}{3}\sin(3x)$. Third: $-\frac29\cos(3x)$. Add them: only $x^2\cos(3x)$ is left. ✓
ex: One factor that you can't integrate || Find $\displaystyle\int_0^1\arctan x\,dx$.
plan: $\arctan x$ has no rule on the basic list, but its derivative is simple. So let $u=\arctan x$ and $dv=dx$. That is the same move as for $\int\ln x\,dx$.
st: $u=\arctan x$ and $dv=dx$, so $du=\frac{1}{1+x^2}\,dx$ and $v=x$. || Differentiating turns $\arctan x$ into a fraction, which is easier to work with. || LIATE: Inverse trig is early in the list; [[derivative of $\arctan x$|3:der-2]]
st: $\displaystyle\int_0^1\arctan x\,dx=\Big[x\arctan x\Big]_0^1-\int_0^1\frac{x}{1+x^2}\,dx$. || Evaluate $uv$ at both ends, and keep the limits on the new integral. || [[Integration by parts with limits|6:6e:pf-ibpdef]]
st: $\Big[x\arctan x\Big]_0^1=1\cdot\frac\pi4-0=\frac\pi4$. || $\arctan1=\frac\pi4$ because $\tan\frac\pi4=1$. || [[FTC part 2|6:6b:thm-1]]
st: $\displaystyle\int_0^1\frac{x}{1+x^2}\,dx=\frac12\Big[\ln(1+x^2)\Big]_0^1=\frac12\ln2$. || The top $x$ is half the derivative of the bottom, so this is a log, not another $\arctan$. || [[Logs from substitution|6:6d:pf-logderiv]]
st: The answer is $\frac\pi4-\frac12\ln2$. || Parts subtracts the new integral. || [[Integration by parts with limits|6:6e:pf-ibpdef]]
chk: $\frac\pi4-\frac12\ln2\approx0.785-0.347=0.439$. On $[0,1]$, $\arctan x$ rises from $0$ to about $0.785$ and is concave down. So the area is more than the triangle below it, $\frac12(0.785)\approx0.393$, and less than the rectangle, $0.785$. ✓
ex: A log over a root, with limits || Find $\displaystyle\int_1^4\frac{\ln x}{\sqrt x}\,dx$.
plan: Try a substitution first. $u=\ln x$ needs a $\frac1x$, but the integrand has $\frac{1}{\sqrt x}$, so it doesn't fit. Written as $x^{-1/2}\ln x$, this is a power times a log, which is a job for parts with $u=\ln x$.
st: $u=\ln x$ and $dv=x^{-1/2}\,dx$, so $du=\frac1x\,dx$ and $v=2x^{1/2}$. || Logs come first in LIATE, and $x^{-1/2}$ is easy to integrate. || LIATE; [[power rule|6:6c:pf-power]]
st: $\displaystyle\int_1^4\frac{\ln x}{\sqrt x}\,dx=\Big[2\sqrt x\ln x\Big]_1^4-\int_1^42x^{1/2}\cdot\frac1x\,dx$. || Put the four pieces into the formula. || [[Integration by parts with limits|6:6e:pf-ibpdef]]
st: $2x^{1/2}\cdot\frac1x=2x^{-1/2}$, so the new integral is $\Big[4\sqrt x\Big]_1^4=8-4=4$. || Simplify before you integrate: $\frac12-1=-\frac12$. The log is gone, which was the goal. || Exponent rules; [[power rule|6:6c:pf-power]]
st: $\Big[2\sqrt x\ln x\Big]_1^4=4\ln4-0$, so the answer is $4\ln4-4=8\ln2-4$. || $\ln1=0$, and $\ln4=2\ln2$. || [[FTC part 2|6:6b:thm-1]]
chk: Differentiate the antiderivative: $\left(2\sqrt x\ln x-4\sqrt x\right)'=\frac{\ln x}{\sqrt x}+\frac{2}{\sqrt x}-\frac{2}{\sqrt x}=\frac{\ln x}{\sqrt x}$. ✓ The value is $8\ln2-4\approx1.545$, which is positive, as it must be because $\ln x\ge0$ on $[1,4]$. ✓
ex: Parts with a table instead of a formula || $f$ has a continuous derivative. $f(0)=3$, $f(2)=5$ and $\displaystyle\int_0^2f(x)\,dx=7$. Find $\displaystyle\int_0^2x\,f'(x)\,dx$.
plan: There is no formula for $f$, and you don't need one. The integrand is a product, and one factor is a derivative. That factor is easy to integrate: $\int f'(x)\,dx=f(x)$. So use parts with $dv=f'(x)\,dx$.
st: $u=x$ and $dv=f'(x)\,dx$, so $du=dx$ and $v=f(x)$. || $x$ becomes $1$, and $f'$ becomes $f$, whose integral is given. || LIATE; an antiderivative of $f'$ is $f$
st: $\displaystyle\int_0^2x\,f'(x)\,dx=\Big[x\,f(x)\Big]_0^2-\int_0^2f(x)\,dx$. || Put the pieces into the formula. || [[Integration by parts with limits|6:6e:pf-ibpdef]]
st: $\Big[x\,f(x)\Big]_0^2=2f(2)-0\cdot f(0)=2\cdot5=10$. || The value $f(0)=3$ is multiplied by $0$, so it isn't needed. AP questions often give extra information. || Evaluate at both ends
st: $10-7=3$. || Subtract the given integral. || [[Integration by parts with limits|6:6e:pf-ibpdef]]
chk: Test with one function that fits the data: $f(x)=\frac34x^2-\frac12x+3$. It has $f(0)=3$, $f(2)=3-1+3=5$ and $\int_0^2f(x)\,dx=2-1+6=7$. Then $\int_0^2x\left(\frac32x-\frac12\right)dx=4-1=3$. ✓
ap: "$\displaystyle\int_0^2x\,f'(x)\,dx=2f(2)-0\cdot f(0)-\int_0^2f(x)\,dx=10-7=3$."
ex: The integral that comes back || Find $\displaystyle\int e^{2x}\cos x\,dx$.
plan: Neither factor ever disappears: $e^{2x}$ stays an exponential, and $\cos x$ turns into $\sin x$ and back. So two rounds of parts bring back the integral you started with. Call it $I$, and solve for it like an unknown in algebra.
st: Let $I=\displaystyle\int e^{2x}\cos x\,dx$. Round 1: $u=\cos x$, $dv=e^{2x}\,dx$, so $du=-\sin x\,dx$ and $v=\frac12e^{2x}$. || In LIATE, Trig comes before Exponential. || LIATE
st: $I=\frac12e^{2x}\cos x+\frac12\displaystyle\int e^{2x}\sin x\,dx$. || The minus sign in the formula and the minus sign in $du$ make a plus. || [[Integration by parts|6:6e:der-0]]
st: Round 2: $u=\sin x$, $dv=e^{2x}\,dx$, so $\displaystyle\int e^{2x}\sin x\,dx=\frac12e^{2x}\sin x-\frac12\int e^{2x}\cos x\,dx=\frac12e^{2x}\sin x-\frac12I$. || Choose the trig function for $u$ again. If you switch, you only get $I=I$. || [[Integration by parts|6:6e:der-0]]
st: So $I=\frac12e^{2x}\cos x+\frac14e^{2x}\sin x-\frac14I$. || Put round 2 into round 1. The same $I$ is now on both sides. || Algebra
st: Add $\frac14I$ to both sides: $\frac54I=\frac12e^{2x}\cos x+\frac14e^{2x}\sin x$. || Collect the $I$ terms, as in any equation. || Algebra
st: Multiply by $\frac45$: $I=\frac15e^{2x}\left(2\cos x+\sin x\right)+C$. || $\frac45\cdot\frac12=\frac25$ and $\frac45\cdot\frac14=\frac15$. Add the $+C$ at the end. || [[$+C$|6:6c:pf-plusc]]
chk: $\frac{d}{dx}\left[\frac15e^{2x}(2\cos x+\sin x)\right]=\frac15e^{2x}\left(4\cos x+2\sin x-2\sin x+\cos x\right)=\frac15e^{2x}\cdot5\cos x=e^{2x}\cos x$. ✓
ex: Parts that ends in $\int\tan x\,dx$ || Find $\displaystyle\int x\sec^2x\,dx$.
plan: There is no inside piece for substitution: the derivative of $x$ is not $\sec^2x$ or the other way around. It is a power of $x$ times a trig function, so use parts with $u=x$. $\sec^2x$ is easy to integrate.
st: $u=x$ and $dv=\sec^2x\,dx$, so $du=dx$ and $v=\tan x$. || $x$ becomes $1$, and $\int\sec^2x\,dx=\tan x$. || LIATE; [[trig integrals|6:6c:pf-trig]]
st: $\displaystyle\int x\sec^2x\,dx=x\tan x-\int\tan x\,dx$. || Substitute into $uv-\int v\,du$. || [[Integration by parts|6:6e:der-0]]
st: $\displaystyle\int\tan x\,dx=-\ln|\cos x|$. || $\tan x=\frac{\sin x}{\cos x}$, and the top is minus the derivative of the bottom. || [[Logs from substitution|6:6d:pf-logderiv]]
st: $\displaystyle\int x\sec^2x\,dx=x\tan x+\ln|\cos x|+C$. || Minus a minus is a plus. || Algebra
chk: $\left(x\tan x+\ln|\cos x|\right)'=\tan x+x\sec^2x+\frac{-\sin x}{\cos x}=\tan x+x\sec^2x-\tan x=x\sec^2x$. ✓
ex: Substitute first, then parts || Find $\displaystyle\int_0^1e^{\sqrt x}\,dx$.
plan: Neither parts nor a plain substitution fits at first: there is no $\frac{1}{\sqrt x}$ to go with $e^{\sqrt x}$. So substitute $w=\sqrt x$ to get rid of the root. That leaves a power times $e^w$, which is a job for parts.
st: $w=\sqrt x$, so $x=w^2$ and $dx=2w\,dw$. $x=0$ gives $w=0$, and $x=1$ gives $w=1$. || Solve for $x$ and differentiate. That way $dx$ is written in $w$, and nothing with $x$ is left. || [[Substitution with limits|6:6d:pf-subdef]]
st: $\displaystyle\int_0^1e^{\sqrt x}\,dx=\int_0^12w\,e^w\,dw$. || $e^{\sqrt x}=e^w$, and $dx=2w\,dw$. || [[$u$-substitution|6:6d:der-1]]
st: Parts: $u=2w$, $dv=e^w\,dw$, so $du=2\,dw$ and $v=e^w$. Then $\displaystyle\int_0^12we^w\,dw=\Big[2we^w\Big]_0^1-\int_0^12e^w\,dw$. || A power times an exponential: let the power be $u$. || [[Integration by parts with limits|6:6e:pf-ibpdef]]
st: $\Big[2we^w\Big]_0^1=2e$ and $\displaystyle\int_0^12e^w\,dw=\Big[2e^w\Big]_0^1=2e-2$. || Evaluate each piece at both ends. || [[FTC part 2|6:6b:thm-1]]
st: $2e-(2e-2)=2$. || The $e$ terms cancel. || Algebra
chk: A computer estimate of $\int_0^1e^{\sqrt x}\,dx$ gives $2.0000$. ✓ Without limits, the antiderivative is $2(\sqrt x-1)e^{\sqrt x}$, and its derivative is $\frac{1}{\sqrt x}e^{\sqrt x}+2(\sqrt x-1)e^{\sqrt x}\cdot\frac{1}{2\sqrt x}=e^{\sqrt x}$. ✓
link: Back to Unit 2: integration by parts is the product rule read backwards.
link: Back to Topic 4: substitution undoes the chain rule, and parts undoes the product rule. Look for a substitution first; use parts when there isn't one.
link: Ahead to Unit 8: parts comes back when an area or volume integral is a product, like $\int xe^x\,dx$.
check: Why does integration by parts give you another integral instead of an answer? || It comes from the product rule, which has two terms. Integrating gives $uv$ and two integrals, and you solve for one of them in terms of the other.
check: In $\int xe^x\,dx$, what goes wrong if you choose $u=e^x$? || Then $dv=x\,dx$ and $v=\frac{x^2}{2}$, and the new integral is $\int\frac{x^2}{2}e^x\,dx$, which is harder than the one you started with.
quiz: What's the best choice for $\int x^2\ln x\,dx$? || $u=x^2$, $dv=\ln x\,dx$ || *$u=\ln x$, $dv=x^2\,dx$ || $u=x^2\ln x$, $dv=dx$ || Parts won't work; use $u$-substitution || $\ln x$ turns into $\frac1x$ when differentiated, and $x^2$ is easy to integrate. You'd get $\frac{x^3}{3}\ln x-\int\frac{x^2}{3}\,dx=\frac{x^3}{3}\ln x-\frac{x^3}{9}+C$. The first choice is tempting because $x^2$ is first, but then you'd have to integrate $\ln x$ as $dv$, which is harder.
myth: "Choose $u$ to be whatever comes first in the integrand." || The order on the page feels like an instruction. || Choose by what gets simpler. In $\int x\,e^x\,dx$, $u=x$ works. Choosing $u=e^x$ and $dv=x\,dx$ gives $\int\frac{x^2}{2}e^x\,dx$, which is worse than where you started.
sum: Integration by parts is the product rule backwards: $\int u\,dv=uv-\int v\,du$. ¶ It trades one integral for another. Pick $u$ to get simpler (LIATE). ¶ With limits, evaluate $uv$ at both ends too.

### 6f
book: 7.3 Partial Fractions · 7.1 Basic Approaches
line: Break a fraction into simple pieces that integrate to $\ln$ and $\arctan$.
goal: Divide first when the top's degree is at least the bottom's ¶ Split $\frac{1}{(x-a)(x-b)}$ into simple fractions ¶ Complete the square to reach $\arctan$
words: partial fractions || splitting one fraction into a sum of simpler fractions
words: degree || the highest power of $x$ in a polynomial
words: linear factor || a factor like $(x-a)$, with power $1$
words: completing the square || rewriting $x^2+bx+c$ as $(x+\frac b2)^2+k$
ih: Adding fractions, backwards
ip: Add two simple fractions over a common denominator: $\frac{1}{x-2}-\frac{1}{x+1}=\frac{(x+1)-(x-2)}{(x-2)(x+1)}=\frac{3}{x^2-x-2}$. ¶ Each piece on the left is easy to integrate, because $\int\frac{dx}{x-2}=\ln|x-2|+C$. The combined fraction on the right looks hard. So to integrate $\frac{3}{x^2-x-2}$, run the addition backwards and split it into the two simple pieces: ¶ $\int\frac{3}{x^2-x-2}\,dx=\ln|x-2|-\ln|x+1|+C$.
ih: The general method
ip: 1. Compare degrees. If the top's degree is at least the bottom's, divide first, the way $\frac73$ becomes $2+\frac13$. ¶ 2. Factor the bottom into different linear factors $(x-a)(x-b)$. ¶ 3. Write the fraction as $\frac{A}{x-a}+\frac{B}{x-b}$ and find $A$ and $B$. ¶ 4. Integrate each piece to a log. ¶ If the bottom is a quadratic that won't factor, complete the square instead and aim for $\arctan$.
box: Partial fractions || For $a\ne b$ and a top of degree $0$ or $1$: $\dfrac{px+q}{(x-a)(x-b)}=\dfrac{A}{x-a}+\dfrac{B}{x-b}$. ¶ To find $A$ and $B$: clear denominators, then plug in $x=a$ and $x=b$. ¶ Each piece integrates to a log: $\displaystyle\int\frac{A}{x-a}\,dx=A\ln|x-a|+C$. ¶ AP Calc BC only uses bottoms that factor into different linear pieces.
id: pf-pf
ph: Why the split always works
prf: We want $A$ and $B$ with $\frac{px+q}{(x-a)(x-b)}=\frac{A}{x-a}+\frac{B}{x-b}$. Multiply both sides by $(x-a)(x-b)$: $px+q=A(x-b)+B(x-a)$. || Clearing denominators: multiplying both sides by the same quantity keeps them equal.
prf: Put $x=a$: $pa+q=A(a-b)$, so $A=\frac{pa+q}{a-b}$. || The $B$ term becomes $B\cdot0$. Dividing by $a-b$ is fine because $a\ne b$.
prf: Put $x=b$: $pb+q=B(b-a)$, so $B=\frac{pb+q}{b-a}$. || The same reason, with the $A$ term vanishing.
prf: With these $A$ and $B$, both sides of $px+q=A(x-b)+B(x-a)$ are lines (degree at most $1$) that agree at $x=a$ and at $x=b$. Two lines through the same two points are the same line, so they agree for every $x$. || Two points determine a line. That's why plugging in just two values is enough.
prf: For each piece, let $u=x-a$, so $du=dx$: $\int\frac{A}{x-a}\,dx=A\int\frac{du}{u}=A\ln|x-a|+C$. || [[$u$-substitution|6:6d:der-1]] and [[the $\ln$ rule|6:6c:der-2]]
box: Divide first || If the top's degree is at least the bottom's, long division gives $\dfrac{\text{top}}{\text{bottom}}=q(x)+\dfrac{r(x)}{\text{bottom}}$, where the remainder $r$ has lower degree than the bottom. ¶ Integrate $q$ with the power rule, then split the leftover fraction.
id: pf-div
prf: Long division of polynomials works like long division of numbers: $\text{top}=q(x)\cdot\text{bottom}+r(x)$, with $\deg r<\deg(\text{bottom})$. || Keep subtracting multiples of the bottom until what's left has a lower degree.
prf: Divide both sides by the bottom: $\frac{\text{top}}{\text{bottom}}=q(x)+\frac{r(x)}{\text{bottom}}$. || Algebra.
prf: Why you must divide first: $\frac{A}{x-a}+\frac{B}{x-b}\to0$ as $x\to\infty$, but a fraction whose top has degree at least the bottom's does not go to $0$. So no $A$ and $B$ could ever work. || Only the leading terms matter for limits at infinity. [[Limits at infinity|1:der-1]]
box: Completing the square || $x^2+bx+c=\left(x+\frac b2\right)^2+\left(c-\frac{b^2}{4}\right)$ ¶ If $c-\frac{b^2}{4}=k^2>0$, the bottom doesn't factor, and $\displaystyle\int\frac{dx}{\left(x+\frac b2\right)^2+k^2}=\frac1k\arctan\frac{x+\frac b2}{k}+C$.
id: pf-sq
prf: $\left(x+\frac b2\right)^2=x^2+bx+\frac{b^2}{4}$. || Expand $(x+h)^2=x^2+2hx+h^2$ with $h=\frac b2$.
prf: So $x^2+bx+c=\left(x+\frac b2\right)^2-\frac{b^2}{4}+c$. || Take away the extra $\frac{b^2}{4}$ the square added, then add the $c$.
prf: If $c-\frac{b^2}{4}=k^2>0$, the bottom is a square plus a positive number, so it is never $0$ and has no linear factors. || A square is never negative.
prf: Let $u=x+\frac b2$, so $du=dx$. The integral becomes $\int\frac{du}{u^2+k^2}=\frac1k\arctan\frac uk+C$. || [[$u$-substitution|6:6d:der-1]], then the [[$\arctan$ form with a constant|6:6d:pf-aform]]
ex: Split into two logs || Find $\int\frac{1}{x^2-x-2}\,dx$.
plan: The bottom is a quadratic that factors, and the top has lower degree. That's exactly the partial-fractions case.
st: $x^2-x-2=(x-2)(x+1)$. || Find two numbers that multiply to $-2$ and add to $-1$: $-2$ and $1$. || Factoring
st: $\frac{1}{(x-2)(x+1)}=\frac{A}{x-2}+\frac{B}{x+1}$, so $1=A(x+1)+B(x-2)$. || Clear denominators by multiplying both sides by $(x-2)(x+1)$. || [[Partial fractions|6:6f:pf-pf]]
st: $x=2$: $1=3A$, so $A=\frac13$. $\;x=-1$: $1=-3B$, so $B=-\frac13$. || Each choice of $x$ makes one term vanish. || [[Partial fractions|6:6f:pf-pf]]
st: $\displaystyle\int\left(\frac{1/3}{x-2}-\frac{1/3}{x+1}\right)dx=\frac13\ln|x-2|-\frac13\ln|x+1|+C$. || Each piece is a constant over a linear factor, which integrates to a log. || [[Partial fractions, the log step|6:6f:pf-pf]]
chk: Recombine the pieces: $\frac13\left(\frac{1}{x-2}-\frac{1}{x+1}\right)=\frac13\cdot\frac{(x+1)-(x-2)}{(x-2)(x+1)}=\frac13\cdot\frac{3}{x^2-x-2}=\frac{1}{x^2-x-2}$. ✓ (You may also write the answer as $\frac13\ln\left|\frac{x-2}{x+1}\right|+C$.)
ex: Divide first || Find $\int\frac{x^2+1}{x-1}\,dx$.
plan: The top has degree $2$ and the bottom degree $1$, so partial fractions can't start yet. Divide first, then integrate the pieces.
st: $x^2+1=(x-1)(x+1)+2$. || Long division of $x^2+1$ by $x-1$ gives $x+1$ with remainder $2$. Check: $(x-1)(x+1)=x^2-1$, and adding $2$ gives $x^2+1$. || [[Divide first|6:6f:pf-div]]
st: $\frac{x^2+1}{x-1}=x+1+\frac{2}{x-1}$. || Divide both sides by $x-1$. || [[Divide first|6:6f:pf-div]]
st: $\displaystyle\int\left(x+1+\frac{2}{x-1}\right)dx=\frac{x^2}{2}+x+2\ln|x-1|+C$. || The power rule handles $x+1$, and the last piece is a log. || [[Power rule|6:6c:pf-power]] and [[the log step|6:6f:pf-pf]]
chk: Differentiate: $x+1+\frac{2}{x-1}=\frac{(x+1)(x-1)+2}{x-1}=\frac{x^2+1}{x-1}$. ✓
ex: Complete the square || Find $\int\frac{1}{x^2+2x+5}\,dx$.
plan: The bottom $x^2+2x+5$ doesn't factor: no two numbers multiply to $5$ and add to $2$. So complete the square and aim for $\arctan$.
st: $x^2+2x+5=(x^2+2x+1)+4=(x+1)^2+4$. || Half of $2$ is $1$, and $1^2=1$. Split the $5$ as $1+4$. || [[Completing the square|6:6f:pf-sq]]
st: Let $u=x+1$, so $du=dx$. The integral is $\int\frac{du}{u^2+4}$. || Substitute the squared piece. || [[$u$-substitution|6:6d:der-1]]
st: $=\frac12\arctan\frac u2+C$. || $u^2+4=u^2+2^2$, so $k=2$. || [[$\arctan$ form with a constant|6:6d:pf-aform]]
st: $=\frac12\arctan\frac{x+1}{2}+C$. || Put $x$ back. || Substitute back
chk: $\frac{d}{dx}\,\frac12\arctan\frac{x+1}{2}=\frac12\cdot\frac{1/2}{1+\left(\frac{x+1}{2}\right)^2}=\frac14\cdot\frac{4}{4+(x+1)^2}=\frac{1}{x^2+2x+5}$. ✓
ex: A top with an $x$ in it || Find $\displaystyle\int\frac{7x+1}{x^2+x-6}\,dx$.
plan: First check for the log pattern: the derivative of the bottom is $2x+1$, and the top is not a multiple of it. The bottom factors and the top has lower degree, so use partial fractions.
st: $x^2+x-6=(x+3)(x-2)$. || Two numbers that multiply to $-6$ and add to $1$: $3$ and $-2$. || Factoring
st: $\frac{7x+1}{(x+3)(x-2)}=\frac{A}{x+3}+\frac{B}{x-2}$, so $7x+1=A(x-2)+B(x+3)$. || Multiply both sides by the bottom. Each letter ends up next to the other factor. || [[Partial fractions|6:6f:pf-pf]]
st: $x=2$: $15=5B$, so $B=3$. $\;x=-3$: $-20=-5A$, so $A=4$. || Pick the $x$ that makes one term $0$. Put it into the top, $7x+1$, as well. || [[Partial fractions|6:6f:pf-pf]]
st: $\displaystyle\int\left(\frac{4}{x+3}+\frac{3}{x-2}\right)dx=4\ln|x+3|+3\ln|x-2|+C$. || Each piece is a constant over a linear factor. || [[Partial fractions, the log step|6:6f:pf-pf]]
chk: Recombine: $4(x-2)+3(x+3)=4x-8+3x+9=7x+1$. ✓
ex: Divide, then split || Find $\displaystyle\int\frac{2x^2-5x}{x^2-3x+2}\,dx$.
plan: Top and bottom both have degree $2$, so partial fractions can't start yet. Equal degrees also count: divide first. Then split what is left.
st: $2x^2-5x=2(x^2-3x+2)+(x-4)$. || The bottom goes in $2$ times: $2x^2-6x+4$. Subtract: $(2x^2-5x)-(2x^2-6x+4)=x-4$. || [[Divide first|6:6f:pf-div]]
st: $\frac{2x^2-5x}{x^2-3x+2}=2+\frac{x-4}{(x-1)(x-2)}$. || The leftover top has degree $1$, lower than $2$, so now it can be split. || [[Divide first|6:6f:pf-div]]
st: $x-4=A(x-2)+B(x-1)$. $\;x=1$: $-3=-A$, so $A=3$. $\;x=2$: $-2=B$. || Use the remainder $x-4$ here, not the original top. || [[Partial fractions|6:6f:pf-pf]]
st: $\displaystyle\int\left(2+\frac{3}{x-1}-\frac{2}{x-2}\right)dx=2x+3\ln|x-1|-2\ln|x-2|+C$. || Don't lose the $2$ from the division. It integrates to $2x$. || [[Power rule|6:6c:pf-power]] and [[the log step|6:6f:pf-pf]]
chk: Test one value, $x=3$. The original integrand is $\frac{18-15}{9-9+2}=\frac32$. The split form is $2+\frac32-\frac21=\frac32$. ✓ And for every $x$: $2(x^2-3x+2)+3(x-2)-2(x-1)=2x^2-5x$. ✓
ex: Complete the square under a root || Find $\displaystyle\int\frac{dx}{\sqrt{5+4x-x^2}}$.
plan: A quadratic under a root with $-x^2$ suggests the arcsine form, $\sqrt{a^2-u^2}$. Complete the square to reach it. Take out the minus sign first, because that is where most mistakes happen.
st: $5+4x-x^2=5-(x^2-4x)$. || Factor $-1$ out of both $x$-terms. The sign of $4x$ changes inside. || Algebra
st: $=5-\left[(x-2)^2-4\right]=9-(x-2)^2$. || $(x-2)^2=x^2-4x+4$, so $x^2-4x=(x-2)^2-4$. The minus in front turns $-4$ into $+4$, and $5+4=9$. || [[Completing the square|6:6f:pf-sq]]
st: Let $u=x-2$, so $du=dx$. The integral is $\displaystyle\int\frac{du}{\sqrt{3^2-u^2}}$. || Now it matches the form with $a=3$. || [[$u$-substitution|6:6d:der-1]]
st: $=\arcsin\frac u3+C=\arcsin\frac{x-2}{3}+C$. || The arcsine form has no $\frac1a$ in front. Only the arctangent form does. || [[Inverse trig with a constant|6:6d:pf-aform]]
chk: $\frac{d}{dx}\arcsin\frac{x-2}{3}=\frac{1/3}{\sqrt{1-\frac{(x-2)^2}{9}}}=\frac{1}{\sqrt{9-(x-2)^2}}=\frac{1}{\sqrt{5+4x-x^2}}$. ✓
ex: A factor with a $2$ in front || Find $\displaystyle\int_0^1\frac{dx}{2x^2+5x+2}$.
plan: The bottom factors, and the top has lower degree, so use partial fractions. The new difficulty is the factor $2x+1$: integrating $\frac{1}{2x+1}$ gives a $\frac12$, just like a substitution.
st: $2x^2+5x+2=(2x+1)(x+2)$. || Check: $(2x+1)(x+2)=2x^2+4x+x+2$. || Factoring
st: $\dfrac{1}{(2x+1)(x+2)}=\dfrac{A}{2x+1}+\dfrac{B}{x+2}$, so $1=A(x+2)+B(2x+1)$. || Multiply both sides by the bottom to clear the fractions. || [[Partial fractions|6:6f:pf-pf]]
st: $x=-\frac12$: $1=\frac32A$, so $A=\frac23$. $\;x=-2$: $1=-3B$, so $B=-\frac13$. || Choose the $x$ that makes each factor zero, so one term disappears. || [[Partial fractions|6:6f:pf-pf]]
st: $\displaystyle\int\frac{2/3}{2x+1}\,dx=\frac23\cdot\frac12\ln|2x+1|=\frac13\ln|2x+1|$, and $\displaystyle\int\frac{-1/3}{x+2}\,dx=-\frac13\ln|x+2|$. || With $u=2x+1$, $du=2\,dx$, so a $\frac12$ comes out. Forgetting it is the most common mistake here. || [[$u$-substitution|6:6d:der-1]], [[the log step|6:6f:pf-pf]]
st: $\left[\frac13\ln|2x+1|-\frac13\ln|x+2|\right]_0^1=\frac13(\ln3-\ln3)-\frac13(\ln1-\ln2)=\frac13\ln2$. || At $x=1$ both logs are $\ln3$ and cancel. At $x=0$ it is $\frac13(0-\ln2)$, and subtracting it gives $+\frac13\ln2$. || [[FTC part 2|6:6b:thm-1]]
chk: $\frac13\ln2\approx0.2310$, and a computer estimate of the integral gives $0.23105$. ✓ Recombine: $\frac{2/3}{2x+1}-\frac{1/3}{x+2}=\frac{\frac23(x+2)-\frac13(2x+1)}{(2x+1)(x+2)}=\frac{1}{(2x+1)(x+2)}$. ✓
ex: A logistic-style split || Find $\displaystyle\int\frac{6}{y(6-y)}\,dy$.
plan: This is the fraction that shows up when you solve a logistic differential equation. The bottom is already factored, so go straight to $A$ and $B$. Watch the sign in $6-y$: its derivative is $-1$.
st: $\dfrac{6}{y(6-y)}=\dfrac{A}{y}+\dfrac{B}{6-y}$, so $6=A(6-y)+By$. || Clear the fractions. || [[Partial fractions|6:6f:pf-pf]]
st: $y=0$: $6=6A$, so $A=1$. $\;y=6$: $6=6B$, so $B=1$. || Each choice makes one term vanish. || [[Partial fractions|6:6f:pf-pf]]
st: $\displaystyle\int\left(\frac1y+\frac{1}{6-y}\right)dy=\ln|y|-\ln|6-y|+C$. || With $u=6-y$, $du=-dy$, so $\int\frac{dy}{6-y}=-\ln|6-y|$. The minus sign is easy to lose. || [[$u$-substitution|6:6d:der-1]], [[the log step|6:6f:pf-pf]]
st: You may also write it as $\ln\left|\dfrac{y}{6-y}\right|+C$. || A difference of logs is the log of a quotient. || Log rules
chk: $\frac{d}{dy}\left(\ln|y|-\ln|6-y|\right)=\frac1y-\frac{-1}{6-y}=\frac1y+\frac{1}{6-y}=\frac{(6-y)+y}{y(6-y)}=\frac{6}{y(6-y)}$. ✓
link: Back to Topic 3: every piece ends up as $\ln$ or $\arctan$, both on the basic list.
link: Back to Topic 4: completing the square sets up a substitution.
link: Ahead to Unit 7: the logistic equation is solved with exactly this kind of split: $\frac{1}{P(L-P)}=\frac1L\left(\frac1P+\frac{1}{L-P}\right)$.
check: Why do two values of $x$, like $x=a$ and $x=b$, find $A$ and $B$ for every $x$? || After you clear denominators, both sides are lines. Two lines that agree at two points are the same line.
check: Why can't $\frac{1}{x^2+1}$ be split into partial fractions? || $x^2+1$ is never $0$, so it has no linear factors. It's already basic: $\arctan x+C$.
quiz: You want $\int\frac{x^3}{x^2-1}\,dx$ with partial fractions. What do you do first? || Split it into $\frac{A}{x-1}+\frac{B}{x+1}$ || *Divide, because the top's degree is higher than the bottom's || Complete the square in the bottom || Use integration by parts with $u=x^3$ || Partial fractions only works when the top's degree is lower. Division gives $\frac{x^3}{x^2-1}=x+\frac{x}{x^2-1}$. Then the leftover fraction splits (or, here, a $u$-substitution also works).
myth: "$\frac{1}{x^2+1}$ splits into partial fractions too." || It has a quadratic bottom, like the others. || $x^2+1$ doesn't factor over the real numbers, so there's nothing to split. It's already a basic integral: $\arctan x+C$.
sum: Divide first if the top's degree is at least the bottom's. ¶ Factor the bottom and split into $\frac{A}{x-a}+\frac{B}{x-b}$. Each piece integrates to a log. ¶ Bottom won't factor: complete the square and aim for $\arctan$.

### 6g
book: 7.4 Improper Integrals
line: Integrals over an infinite interval or across a blow-up, defined as limits.
goal: Recognize the two kinds: an infinite limit, or a function that blows up ¶ Write the limit correctly, the way the AP exam wants it ¶ Decide whether the integral converges ¶ Know when $\int_1^\infty\frac{dx}{x^p}$ converges
words: improper integral || an integral over an infinite interval, or of a function that blows up (goes to $\pm\infty$) somewhere in the interval
words: converges || the limit is a finite number
words: diverges || the limit is infinite or does not exist
words: $p$-integral || $\int_1^\infty\frac{dx}{x^p}$, the standard example
ih: Start with a table
ip: Find the area under $y=\frac{1}{x^2}$ from $x=1$ to $x=b$, for bigger and bigger $b$. An antiderivative is $-\frac1x$, so the area is $1-\frac1b$: ¶ $b=10$: $0.9$. $\;b=100$: $0.99$. $\;b=1000$: $0.999$. The area levels off at $1$. ¶ Now do the same under $y=\frac1x$, where the area is $\ln b$: ¶ $b=10$: $2.30$. $\;b=100$: $4.61$. $\;b=1000$: $6.91$. It keeps growing, slowly but without bound.
ih: See it
viz: improper
cap: The shaded area is $\int_1^b\frac{dx}{x^p}$.
guide: The curve $y=\frac{1}{x^p}$. The yellow area goes from $x=1$ to $x=b$. ¶ Slider 1 sets the power $p$. Slider 2 moves $b$. The line under the picture gives the area for this $b$, and also for $b=100$ and $b=10{,}000$ (far outside the picture). || Set $p=2$ and press Play. Then try $p=1$, and then $p=0.6$. || With $p=2$, the area stops growing: it gets close to $1$. With $p=1$ or $p=0.6$, the area keeps growing when $b$ grows. ¶ The curves look alike, but $\frac{1}{x^2}$ goes to $0$ much faster than $\frac1x$. || $\int_1^\infty\frac{dx}{x^p}$ converges when $p>1$ and diverges when $p\le1$. [[$p$-integrals|6:6g:pf-pint]], [[improper integrals|6:6g:pf-impdef]]
ih: The general idea
ip: An integral is improper when the interval goes to infinity, or when the function blows up (goes to $\pm\infty$) somewhere in the interval. You can't plug in $\infty$, or a point where the function blows up. So integrate up to a safe point $b$, then take a limit, as in Unit 1. If the limit is a finite number, the integral converges. Otherwise it diverges. ¶ So an infinitely long region can have a finite area. Under $\frac1{x^2}$ the height falls fast enough; under $\frac1x$ it doesn't.
box: Improper integrals || Infinite interval: $\displaystyle\int_a^\infty f(x)\,dx=\lim_{b\to\infty}\int_a^bf(x)\,dx$ ¶ Blow-up at an endpoint, for example at $x=a$: $\displaystyle\int_a^cf(x)\,dx=\lim_{t\to a^+}\int_t^cf(x)\,dx$ ¶ A blow-up inside the interval: split the integral there. Both halves must converge. ¶ If the limit is a finite number, the integral converges. If not, it diverges.
id: pf-impdef
ph: Why it's defined this way
prf: FTC part 2 needs $f$ continuous on a closed interval with finite endpoints. || That's the condition in the theorem. [[FTC part 2|6:6b:thm-1]]
prf: On $[a,b]$ with $b$ finite, or on $[t,c]$ stopping short of the blow-up, $f$ is continuous, so the integral there is an ordinary one. || The bad point has been cut off.
prf: Letting $b\to\infty$ (or $t\to a^+$) asks whether those ordinary areas settle on one number. If they do, that number is the only sensible value for the whole area. || That's exactly what a limit measures.
prf: At a blow-up inside the interval, split there: each side approaches the bad point from one direction and may behave differently, so each needs its own limit. || [[Adding intervals|6:6b:pf-props]] lets you split the integral.
box: $p$-integrals || $\displaystyle\int_1^\infty\frac{dx}{x^p}$ converges to $\dfrac{1}{p-1}$ when $p>1$, and diverges when $p\le1$.
id: pf-pint
prf: For $p\ne1$: $\displaystyle\int_1^bx^{-p}\,dx=\left[\frac{x^{1-p}}{1-p}\right]_1^b=\frac{b^{1-p}-1}{1-p}$. || The [[power rule|6:6c:pf-power]] (allowed because $-p\ne-1$), then [[FTC part 2|6:6b:thm-1]]. Note $1^{1-p}=1$.
prf: If $p>1$, then $1-p<0$, so $b^{1-p}=\frac{1}{b^{p-1}}\to0$ as $b\to\infty$. The limit is $\frac{0-1}{1-p}=\frac{1}{p-1}$. || A positive power of $b$ in the denominator grows without bound, so the fraction shrinks to $0$.
prf: If $p<1$, then $1-p>0$, so $b^{1-p}\to\infty$, and the integral diverges. || A positive power of $b$ grows without bound.
prf: If $p=1$: $\int_1^b\frac{dx}{x}=\ln b-\ln1=\ln b\to\infty$, so it diverges. || [[The $\ln$ rule|6:6c:der-2]]; $\ln b$ grows without bound.
exam: The $p$-integral is the model for the $p$-series test in Unit 10. On free response, show the limit; don't just quote the rule.
ex: An infinite interval || Find $\int_1^\infty\frac{1}{x^2}\,dx$.
plan: The interval goes to infinity, so the integral is improper. Replace $\infty$ with $b$, integrate, then take the limit.
st: $\displaystyle\int_1^\infty\frac{dx}{x^2}=\lim_{b\to\infty}\int_1^bx^{-2}\,dx$. || You can't plug in $\infty$, so integrate to a finite $b$ first. || [[Improper integral|6:6g:pf-impdef]]
st: $\displaystyle\int_1^bx^{-2}\,dx=\Big[-x^{-1}\Big]_1^b=-\frac1b-(-1)=1-\frac1b$. || Raising $-2$ by one gives $\frac{x^{-1}}{-1}$. Then upper minus lower. || [[Power rule|6:6c:pf-power]], [[FTC part 2|6:6b:thm-1]]
st: $\displaystyle\lim_{b\to\infty}\left(1-\frac1b\right)=1-0=1$. The integral converges to $1$. || $\frac1b\to0$ as $b$ grows. || Limit at infinity
chk: It's a $p$-integral with $p=2$, so it should converge to $\frac{1}{2-1}=1$. ✓ It also matches the table at the top of this topic.
ap: Write the limit, don't plug in $\infty$: "$\displaystyle\int_1^\infty\frac{dx}{x^2}=\lim_{b\to\infty}\left(1-\frac1b\right)=1$."
ex: An exponential || Find $\int_0^\infty e^{-2x}\,dx$.
plan: Another infinite interval, so take a limit. The antiderivative of $e^{-2x}$ needs a small substitution.
st: $\displaystyle\int_0^\infty e^{-2x}\,dx=\lim_{b\to\infty}\int_0^be^{-2x}\,dx$. || The interval is infinite. || [[Improper integral|6:6g:pf-impdef]]
st: An antiderivative of $e^{-2x}$ is $-\frac12e^{-2x}$. || With $u=-2x$, $du=-2\,dx$: $\int e^u\cdot\left(-\frac12\right)du=-\frac12e^u$. || [[$u$-substitution|6:6d:der-1]]
st: $\Big[-\frac12e^{-2x}\Big]_0^b=-\frac12e^{-2b}-\left(-\frac12\right)=\frac12-\frac12e^{-2b}$. || $e^0=1$. || [[FTC part 2|6:6b:thm-1]]
st: As $b\to\infty$, $e^{-2b}=\frac{1}{e^{2b}}\to0$, so the integral converges to $\frac12$. || $e^{2b}$ grows without bound. || Limit at infinity
chk: $\frac{d}{dx}\left(-\frac12e^{-2x}\right)=-\frac12\cdot e^{-2x}\cdot(-2)=e^{-2x}$. ✓ The answer is positive, as the area under a positive function must be. ✓
ex: A blow-up at an endpoint || Find $\int_0^1\frac{1}{\sqrt x}\,dx$.
plan: The interval is finite, but $\frac{1}{\sqrt x}$ blows up at $x=0$. So the integral is improper at the left end: replace $0$ with $t$ and let $t\to0^+$.
st: $\displaystyle\int_0^1\frac{dx}{\sqrt x}=\lim_{t\to0^+}\int_t^1x^{-1/2}\,dx$. || The function isn't defined at $0$, so stop short and take a limit. || [[Improper integral|6:6g:pf-impdef]]
st: $\displaystyle\int_t^1x^{-1/2}\,dx=\Big[2x^{1/2}\Big]_t^1=2-2\sqrt t$. || $\frac{x^{1/2}}{1/2}=2\sqrt x$. || [[Power rule|6:6c:pf-power]], [[FTC part 2|6:6b:thm-1]]
st: $\displaystyle\lim_{t\to0^+}\left(2-2\sqrt t\right)=2$. It converges to $2$, even though the region is infinitely tall. || $\sqrt t\to0$ as $t\to0^+$. || Limit
chk: On $(0,1]$, $\frac{1}{\sqrt x}\ge1$, so the area must be at least the area of the $1\times1$ square. $2\ge1$. ✓ And $(2\sqrt x)'=\frac{1}{\sqrt x}$. ✓
ex: A substitution inside a limit || Find $\displaystyle\int_2^\infty\frac{dx}{x(\ln x)^2}$, or show that it diverges.
plan: The interval is infinite, so write a limit first. Inside, $\ln x$ and its derivative $\frac1x$ are both there, so substitute $u=\ln x$.
st: $\displaystyle\int_2^\infty\frac{dx}{x(\ln x)^2}=\lim_{b\to\infty}\int_2^b\frac{dx}{x(\ln x)^2}$. || Replace $\infty$ with $b$ before you do anything else. || [[Improper integral|6:6g:pf-impdef]]
st: $u=\ln x$, $du=\frac1x\,dx$. The limits become $u=\ln2$ and $u=\ln b$. || Change the limits too. The lower limit is $\ln2$, not $2$. || [[Substitution with limits|6:6d:pf-subdef]]
st: $\displaystyle\int_{\ln2}^{\ln b}u^{-2}\,du=\left[-\frac1u\right]_{\ln2}^{\ln b}=\frac{1}{\ln2}-\frac{1}{\ln b}$. || Power rule with $n=-2$, then upper minus lower. || [[Power rule|6:6c:pf-power]], [[FTC part 2|6:6b:thm-1]]
st: As $b\to\infty$, $\ln b\to\infty$, so $\frac{1}{\ln b}\to0$. The integral converges to $\frac{1}{\ln2}$. || $\ln b$ grows slowly, but it does grow without bound. || Limit at infinity
chk: In $u$ the integral is $\int_{\ln2}^\infty\frac{du}{u^2}$, which is like a $p$-integral with $p=2>1$, so it should converge. ✓ The value is $\frac{1}{\ln2}\approx1.443$, and it is positive. ✓
ap: "$\displaystyle\int_2^\infty\frac{dx}{x(\ln x)^2}=\lim_{b\to\infty}\left(\frac{1}{\ln2}-\frac{1}{\ln b}\right)=\frac{1}{\ln2}$."
ex: Parts, then a limit that needs L'Hôpital || Find $\displaystyle\int_1^\infty\frac{\ln x}{x^2}\,dx$, or show that it diverges.
plan: Three tools in order. The infinite interval needs a limit. The product $x^{-2}\ln x$ needs parts with $u=\ln x$. Then the limit has a form $\frac\infty\infty$, which needs L'Hôpital's Rule.
st: $\displaystyle\int_1^\infty\frac{\ln x}{x^2}\,dx=\lim_{b\to\infty}\int_1^bx^{-2}\ln x\,dx$. || The interval is infinite. || [[Improper integral|6:6g:pf-impdef]]
st: $u=\ln x$ and $dv=x^{-2}\,dx$, so $du=\frac1x\,dx$ and $v=-\frac1x$. || The log gets simpler when differentiated. || LIATE; [[power rule|6:6c:pf-power]]
st: $\displaystyle\int_1^bx^{-2}\ln x\,dx=\left[-\frac{\ln x}{x}\right]_1^b+\int_1^b\frac{1}{x^2}\,dx$. || $-\int v\,du=-\int\left(-\frac1x\right)\frac1x\,dx$, and two minus signs make a plus. || [[Integration by parts with limits|6:6e:pf-ibpdef]]
st: $=-\frac{\ln b}{b}+\left(1-\frac1b\right)$. || $\ln1=0$, and $\int_1^bx^{-2}\,dx=1-\frac1b$. || [[FTC part 2|6:6b:thm-1]]
st: $\displaystyle\lim_{b\to\infty}\frac{\ln b}{b}=\lim_{b\to\infty}\frac{1/b}{1}=0$. || Both $\ln b$ and $b$ go to $\infty$, so you may use L'Hôpital's Rule: differentiate the top and the bottom separately. || [[L'Hôpital's Rule|4:thm-0]]
st: So the limit is $-0+(1-0)=1$. The integral converges to $1$. || Each piece has a finite limit, so you can add them. || [[Limit laws|1:1b:pf-laws]]
chk: Differentiate the antiderivative: $\left(-\frac{\ln x+1}{x}\right)'=-\frac{\frac1x\cdot x-(\ln x+1)}{x^2}=\frac{\ln x}{x^2}$. ✓ At $b=1000$ the area is already $1-\frac{\ln1000+1}{1000}\approx0.992$, close to $1$. ✓
ex: A blow-up in the middle that still converges || Find $\displaystyle\int_0^9\frac{dx}{\sqrt[3]{x-1}}$, or show that it diverges.
plan: Look for a blow-up before you integrate. The bottom is $0$ at $x=1$, which is inside $[0,9]$. So split there and take a limit from each side. Both halves must converge.
st: $\displaystyle\int_0^9\frac{dx}{\sqrt[3]{x-1}}=\lim_{s\to1^-}\int_0^s(x-1)^{-1/3}\,dx+\lim_{t\to1^+}\int_t^9(x-1)^{-1/3}\,dx$. || Two different letters, because the two sides are separate limits. || [[Improper integrals|6:6g:pf-impdef]]
st: An antiderivative is $\frac32(x-1)^{2/3}$. || With $u=x-1$: $-\frac13+1=\frac23$, and dividing by $\frac23$ is multiplying by $\frac32$. || [[Power rule|6:6c:pf-power]]
st: Left half: $\displaystyle\lim_{s\to1^-}\left[\frac32(s-1)^{2/3}-\frac32(-1)^{2/3}\right]=0-\frac32=-\frac32$. || $(-1)^{2/3}=\left(\sqrt[3]{-1}\right)^2=1$. The answer is negative because $\sqrt[3]{x-1}$ is negative for $x<1$. || [[FTC part 2|6:6b:thm-1]]
st: Right half: $\displaystyle\lim_{t\to1^+}\left[\frac32\cdot8^{2/3}-\frac32(t-1)^{2/3}\right]=\frac32\cdot4-0=6$. || $8^{2/3}=\left(\sqrt[3]8\right)^2=4$. || [[FTC part 2|6:6b:thm-1]]
st: Both limits are finite, so the integral converges to $-\frac32+6=\frac92$. || You may add the halves only after you know that each one converges. || [[Improper integrals|6:6g:pf-impdef]]
chk: Differentiate: $\left(\frac32(x-1)^{2/3}\right)'=(x-1)^{-1/3}$. ✓ Compare with $\int_{-1}^1\frac{dx}{x^2}$, which diverges. There the power is $2$, so the curve rises too fast. Here the power is only $\frac13$, less than $1$, so the area near the blow-up is finite. ✓
ex: A blow-up at the top end, with $\arcsin$ || Find $\displaystyle\int_0^3\frac{dx}{\sqrt{9-x^2}}$, or show that it diverges.
plan: At $x=3$ the bottom is $\sqrt0=0$, so the integrand blows up at the upper limit. That makes it improper even though the interval is finite. Replace $3$ with $b$ and let $b\to3^-$.
st: $\displaystyle\int_0^3\frac{dx}{\sqrt{9-x^2}}=\lim_{b\to3^-}\int_0^b\frac{dx}{\sqrt{9-x^2}}$. || Approach $3$ from the left, because the interval is to the left of $3$. || [[Improper integral|6:6g:pf-impdef]]
st: $\displaystyle\int_0^b\frac{dx}{\sqrt{9-x^2}}=\left[\arcsin\frac x3\right]_0^b=\arcsin\frac b3-0$. || $9-x^2=3^2-x^2$, so $a=3$ in the arcsine form. || [[Inverse trig with a constant|6:6d:pf-aform]]
st: $\displaystyle\lim_{b\to3^-}\arcsin\frac b3=\arcsin1=\frac\pi2$. The integral converges to $\frac\pi2$. || $\arcsin$ is continuous at $1$, so you may put in $b=3$ once the limit is written. || Limit of a continuous function
chk: A computer estimate gives $1.5708$, and $\frac\pi2\approx1.5708$. ✓ Near $x=3$, $9-x^2=(3-x)(3+x)\approx6(3-x)$, so the integrand acts like $\frac{1}{\sqrt6\sqrt{3-x}}$: a power $\frac12<1$ at a blow-up, which converges, like $\int_0^1\frac{dx}{\sqrt x}$. ✓
ap: "$\displaystyle\int_0^3\frac{dx}{\sqrt{9-x^2}}=\lim_{b\to3^-}\arcsin\frac b3=\frac\pi2$."
ex: The height goes to $0$, but the area doesn't stop || Find $\displaystyle\int_1^\infty\frac{x}{x^2+1}\,dx$, or show that it diverges.
plan: The interval is infinite, so write a limit first. Inside, the top $x$ is half the derivative of the bottom, so the antiderivative is a log. Logs grow without bound, so watch for divergence.
st: $\displaystyle\int_1^\infty\frac{x}{x^2+1}\,dx=\lim_{b\to\infty}\int_1^b\frac{x}{x^2+1}\,dx$. || Replace $\infty$ with $b$ before integrating. || [[Improper integral|6:6g:pf-impdef]]
st: $\displaystyle\int_1^b\frac{x}{x^2+1}\,dx=\left[\frac12\ln(x^2+1)\right]_1^b=\frac12\ln(b^2+1)-\frac12\ln2$. || $u=x^2+1$, $du=2x\,dx$, so $x\,dx=\frac12du$. No absolute value is needed: $x^2+1>0$. || [[Logs from substitution|6:6d:pf-logderiv]]
st: As $b\to\infty$, $\ln(b^2+1)\to\infty$. So the integral diverges. || A log grows slowly, but it grows without bound. || Limit at infinity
chk: For large $x$, $\frac{x}{x^2+1}\approx\frac{x}{x^2}=\frac1x$, and $\int_1^\infty\frac{dx}{x}$ diverges ($p=1$). So divergence is what we should expect. ✓ The height does go to $0$, but like $\frac1x$, not fast enough.
ap: "$\displaystyle\lim_{b\to\infty}\left(\frac12\ln(b^2+1)-\frac12\ln2\right)=\infty$, so $\displaystyle\int_1^\infty\frac{x}{x^2+1}\,dx$ diverges."
link: Back to Unit 1: improper integrals are limits, and the same limit rules apply.
link: Back to Topic 2: improper integrals exist because FTC part 2 needs a closed, finite interval.
link: Ahead to Unit 10: the integral test says $\sum\frac1{n^p}$ converges exactly when $\int_1^\infty\frac{dx}{x^p}$ does.
quiz: What is $\int_1^\infty\frac1x\,dx$? || It converges to $0$, because $\frac1x\to0$ || It converges to $1$ || *It diverges || You can't tell without a calculator || $\int_1^b\frac1x\,dx=\ln b$, which grows without bound as $b\to\infty$. The height going to $0$ isn't enough. It has to fall fast enough, like $\frac{1}{x^2}$ does.
myth: "If $f(x)\to0$ as $x\to\infty$, the integral converges." || The height vanishes, so it seems the area must stop growing. || $\frac1x\to0$, but $\int_1^\infty\frac1x\,dx$ diverges. The height must shrink fast enough. $p$-integrals show where the line is: $p>1$.
myth: "If the FTC gives a number, the integral is fine." || You got an answer, so it must be right. || $\int_{-1}^1\frac{1}{x^2}\,dx$ "evaluates" to $-2$: a negative answer for a positive function. The blow-up at $x=0$ makes it improper, and it actually diverges. Check for vertical asymptotes inside $[a,b]$ first.
sum: Improper means an infinite interval, or a blow-up inside or at the edge. ¶ Replace the bad spot with a letter, integrate, and take the limit. Write the limit on the AP exam. ¶ A finite limit means it converges. Otherwise it diverges. ¶ $\int_1^\infty\frac{dx}{x^p}$ converges exactly when $p>1$.
check: Why can an infinitely long region have a finite area? || The extra area past $b$ can shrink fast enough that the totals level off, like $1+\frac12+\frac14+\dots=2$. Under $\frac{1}{x^2}$, the area from $1$ to $b$ is $1-\frac1b$, which never passes $1$.

## 7
book: Chapter 8 (8.1–8.4)
q: Many laws of nature describe how things change rather than what they are. "A population grows in proportion to its size." "Hot coffee cools in proportion to how much hotter it is than the room." If you know the rule for the rate, can you recover the function?
map: A differential equation is a rule for a rate. First you learn to read one: what a solution is, how to check one, and how a slope field draws the rule (Topic 1). When you can't solve it, Euler's method follows the rule in small straight steps (Topic 2). Separable equations can be solved exactly by integrating (Topic 3). Two famous ones, exponential and logistic growth, model most of what the AP exam asks about (Topic 4).
group: Reading a differential equation || 7a 7b
group: Solving exactly || 7c
group: Growth and decay models || 7d
link: Back to Unit 4: Euler's method is the tangent-line approximation used over and over.
link: Back to Unit 6: solving $\frac{dy}{dx}=f(x)$ is just finding an antiderivative. Separable equations need integration on both sides.
link: Ahead to Unit 10: the series for $e^x$ is built so that differentiating it term by term gives the same series back, so it solves $y'=y$.

### 7a
book: 8.1 Basic Ideas · 8.2 Slope Fields and Euler's Method
line: A differential equation gives a slope at every point. A solution is a curve that follows those slopes everywhere.
goal: Turn a sentence about a rate into a differential equation ¶ Check whether a function is a solution ¶ Sketch a slope field and a solution curve through a point ¶ Read a slope field: flat spots, equilibrium solutions, concavity ¶ Match a slope field to its equation
words: differential equation || an equation that involves a derivative, like $\frac{dy}{dt}=ky$
words: solution || a function that makes the equation true for every $x$ in an interval
words: general solution || the whole family of solutions, written with a constant $C$
words: initial condition || a known point $y(x_0)=y_0$ that picks one solution out of the family
words: slope field || short segments at grid points, each with the slope the equation gives at that point
words: equilibrium solution || a constant solution $y=c$; it happens where $\frac{dy}{dx}=0$ for every $x$
ih: A rule for a rate
ip: "The population grows at a rate proportional to its size" is a sentence about $\frac{dP}{dt}$, not about $P$. "Proportional to" means "equals a constant times", so it says $\frac{dP}{dt}=kP$. ¶ "A cup of coffee cools at a rate proportional to the difference between its temperature and the room's" says $\frac{dT}{dt}=-k(T-A)$, where $A$ is the room temperature and $k>0$. The minus sign is there because a hotter cup loses heat. ¶ An equation like this doesn't name the function. It names the rule the function's slope must follow. A solution is a whole function that obeys the rule at every instant.
box: Checking a solution || To check that $y=f(x)$ solves a differential equation: compute $f'(x)$ (and $f''(x)$ if needed), substitute $y$ and its derivatives into both sides, and simplify. It's a solution if the two sides agree for every $x$ in an interval. ¶ A general solution has a constant $C$. An initial condition $y(x_0)=y_0$ fixes $C$, and so picks one particular solution.
id: pf-verify
prf: A solution has to make the equation true at every $x$, not at one point. || That's what "solution" means.
prf: Substituting $y$ and $y'$ and getting the same expression on both sides shows exactly that. || The check is the definition, done directly.
prf: Example: $y=Ae^{kt}$ has $y'=kAe^{kt}=ky$, so every member of the family solves $y'=ky$. Different $A$'s give different solutions. || [[The exponential derivative|2:2d:der-4]]
exam: "Verify that $y=\dots$ is a solution" needs the derivative written out and both sides shown equal. Plugging in one point is not enough.
ih: Drawing the rule
ip: The equation $\frac{dy}{dx}=x-y$ gives a slope at every point of the plane. At $(2,1)$ the slope is $1$; at $(0,3)$ it is $-3$. Draw a short segment with that slope at each grid point and you have a slope field. ¶ A solution curve has to be tangent to the segment at every point it passes through. So you can sketch a solution without solving anything: start at the initial point and follow the segments, like a leaf drifting on a current.
ih: See it
viz: slope
cap: Click or tap anywhere to start a solution there. The curve follows the segments both ways from your point.
guide: Gray segments show the slope the equation gives at each grid point. The blue curve is the solution through the dot. The Equation menu has three equations: $\frac{dy}{dx}=x-y$, a logistic equation, and $\frac{dy}{dx}=-xy$. || Click several places in the field for $\frac{dy}{dx}=x-y$. Then switch equations and do the same. || For $x-y$, as $x$ increases, every curve bends toward the straight line $y=x-1$ and then runs alongside it. For the logistic equation, curves level off at $y=0$ and $y=4$, the equilibrium solutions. || A solution curve is tangent to the field at every point: [[checking a solution|7:7a:pf-verify]].
box: Reading a slope field || Segments are flat where $\frac{dy}{dx}=0$. If $\frac{dy}{dx}$ depends only on $x$, every column of segments is parallel; if only on $y$, every row is. ¶ A horizontal line $y=c$ along which every segment is flat is an equilibrium solution. ¶ For concavity, find $\frac{d^2y}{dx^2}$ by differentiating the equation with the chain rule, using $\frac{dy}{dx}$ wherever $y'$ appears.
id: pf-field
prf: The segment at $(x,y)$ is drawn with slope $F(x,y)$, so it's flat exactly where $F=0$. || The definition of the field.
prf: If $F$ has no $y$ in it, moving up or down a column doesn't change the slope. The same holds for rows when $F$ has no $x$. || Nothing in the formula changes.
prf: If $F(x,c)=0$ for every $x$, then $y=c$ has $y'=0=F(x,c)$, so it's a solution. || [[Checking a solution|7:7a:pf-verify]]
prf: For $\frac{dy}{dx}=x-y$: $\frac{d^2y}{dx^2}=1-\frac{dy}{dx}=1-(x-y)$. Differentiate $y$ as a function of $x$. || [[Implicit differentiation|3:3b:pf-imp]]
exam: Slope-field sketches are graded on the points they ask for: right sign, roughly right steepness, flat where the slope is $0$. A solution curve must pass through the given point and follow the segments; it should not cross an equilibrium line.
viz: slopematch
cap: A matching game. Read the field: where are the segments flat? Are columns or rows parallel? Then pick the equation that made it.
guide: A slope field with no labels and four equations to choose from. || Pick an equation, read the explanation, then press Next field. Play until you get five in a row. || The fastest clues are where the field is flat and whether columns or rows are parallel. || Flat spots and parallel rows or columns: [[reading a slope field|7:7a:pf-field]].
ex: Check a solution and fit an initial condition || Show that $y=x-1+Ce^{-x}$ solves $\frac{dy}{dx}=x-y$ for every $C$. Then find the solution with $y(0)=2$.
plan: Differentiate, substitute both sides, then use the point.
st: $\frac{dy}{dx}=1-Ce^{-x}$. || Differentiate term by term. || [[The exponential derivative|2:2d:der-4]]
st: $x-y=x-\left(x-1+Ce^{-x}\right)=1-Ce^{-x}$. || The right side, with $y$ substituted. || [[Checking a solution|7:7a:pf-verify]]
st: Both sides equal $1-Ce^{-x}$ for every $x$, so it's a solution for every $C$. || They agree as functions, not just at a point. || [[Checking a solution|7:7a:pf-verify]]
st: $y(0)=0-1+C=2$, so $C=3$ and $y=x-1+3e^{-x}$. || The initial condition picks one member. || [[Checking a solution|7:7a:pf-verify]]
chk: With $C=0$, $y=x-1$ is a line of slope $1$, and $x-y=1$ along it. That's the line the other curves approach in the picture above. ✓
ex: Sketch and read a field || For $\frac{dy}{dx}=x+y$, find the slopes at the nine points with $x$ and $y$ in $\{-1,0,1\}$. Where is the field flat? Is the solution through $(0,1)$ concave up or down there?
plan: Evaluate $x+y$ at each point, find where it's $0$, then find $\frac{d^2y}{dx^2}$.
st: Row $y=1$: slopes $0,1,2$. Row $y=0$: $-1,0,1$. Row $y=-1$: $-2,-1,0$ (for $x=-1,0,1$). || Plug each point into $x+y$. || [[Reading a slope field|7:7a:pf-field]]
st: Flat where $x+y=0$: along the line $y=-x$. || Set the slope to $0$. || [[Reading a slope field|7:7a:pf-field]]
st: $\frac{d^2y}{dx^2}=1+\frac{dy}{dx}=1+x+y$. At $(0,1)$ that's $2>0$: concave up. || Differentiate the equation and substitute. || [[Reading a slope field|7:7a:pf-field]]
chk: Slopes grow toward the upper right, the pattern the matching game describes for $x+y$. ✓
ap: "$\frac{d^2y}{dx^2}=1+\frac{dy}{dx}=1+x+y$, so at $(0,1)$, $\frac{d^2y}{dx^2}=2>0$ and the solution curve is concave up there."
link: Back to Unit 3: finding $\frac{d^2y}{dx^2}$ from a differential equation is implicit differentiation.
link: Back to Unit 5: concavity of a solution comes from the sign of $\frac{d^2y}{dx^2}$, as for any function.
link: Ahead to Topic 2: Euler's method follows the slope field in straight steps.
quiz: Which is an equilibrium solution of $\frac{dy}{dx}=(y-2)(x+1)$? || $x=-1$ || *$y=2$ || $y=-1$ || $y=x+1$ || $y=2$ makes $\frac{dy}{dx}=0$ for every $x$, and a constant has derivative $0$, so it solves the equation. $x=-1$ is a vertical line, not a function of $x$.
myth: "Solution curves in a slope field can cross." || Curves on a graph cross all the time. || At each point the equation gives one slope. For the equations on the AP exam, two solutions through the same point follow the same slope from there on, so they're the same solution. Solution curves don't cross, and they don't cross an equilibrium line either.
myth: "To verify a solution, plug in the initial point." || The initial point is the number you're given. || A point checks only one value. A solution must satisfy the equation at every $x$, so you substitute the whole function and its derivative.
sum: A differential equation gives a slope at every point; a solution follows it everywhere. ¶ Verify by substituting $y$ and $y'$ and showing both sides agree for every $x$. ¶ An initial condition fixes $C$. ¶ Slope fields: flat where $\frac{dy}{dx}=0$; equilibrium lines where the slope is $0$ for every $x$; concavity from $\frac{d^2y}{dx^2}$.
check: In the slope field for $\frac{dy}{dx}=y-x$, what do the segments look like along the line $y=x$? || Horizontal. The slope there is $0$.
check: Why does a differential equation have many solutions, and what picks one out? || The equation only fixes the slope at each point, and a curve can start anywhere. An initial condition picks the starting point, and that fixes the whole curve.

### 7b
book: 8.2 Slope Fields and Euler's Method
line: When you can't solve the equation, walk along the slope field in short straight steps.
goal: Use Euler's method to approximate a solution value ¶ Organize Euler's method in a table ¶ Tell whether Euler's method over- or underestimates from concavity ¶ Explain why smaller steps help
words: Euler's method || from a known point, step along the tangent line, recompute the slope, and repeat
words: step size $\Delta x$ || how far you move in $x$ on each step (often called $h$)
words: local linearity || near a point, a smooth curve looks like its tangent line
ih: Steps along tangent lines
ip: You know where the solution starts and you know its slope there, because the equation tells you. For a short distance the curve looks like its tangent line, so move along that line. ¶ Now you're at a new point. The equation gives the slope there, so take another short step along that slope. Keep going. ¶ That's Euler's method. It's the Unit 4 tangent-line estimate repeated, recomputing the slope after every step.
box: Euler's method is repeated linearization || Start at $(x_0,y_0)$ with $\frac{dy}{dx}=F(x,y)$ and step $\Delta x$. Repeat: ¶ $\displaystyle y_{n+1}=y_n+F(x_n,y_n)\,\Delta x,\qquad x_{n+1}=x_n+\Delta x$.
id: der-3
prf: At $(x_0,y_0)$ the differential equation gives the tangent slope $F(x_0,y_0)$. || A solution through the point has that slope.
prf: Walk along that tangent line for a step $\Delta x$: $y_1=y_0+F(x_0,y_0)\,\Delta x$. || [[The tangent-line approximation|4:4d:der-0]]
prf: Recompute the slope at the new point and repeat. || $(x_1,y_1)$ is the best point you have.
prf: Errors pile up because each step uses a slope that's slightly out of date. Smaller steps update the slope more often, so the error shrinks. || Roughly, halving the step halves the error.
exam: Show each step: the slope used and the new $y$. A table with columns $x$, $y$, $\frac{dy}{dx}$, $\Delta y$ keeps it clear. Leave unrounded numbers in the calculator until the end.
ih: See it
viz: slope
cap: Turn on Euler's method to watch straight steps chase the true curve. Smaller steps follow it more closely.
guide: The blue curve is the true solution through the dot. Tick Euler's method to add orange straight-line steps from the same point; the Step menu sets $\Delta x$. The readout compares Euler's last value with the true value. || With $\frac{dy}{dx}=x-y$, tick Euler's method and try steps $1$, $0.5$, $0.25$ and $0.1$. Then click a new starting point. || Step $1$ drifts far from the curve; step $0.1$ nearly sits on it. When the true curve is concave up, the steps stay below it. || Each step follows a tangent line: [[Euler's method|7:7b:der-3]].
box: Over or under? || If solution curves are concave up along the way, every tangent step lands below the curve, so Euler's method underestimates. Concave down: it overestimates. ¶ Find concavity from $\frac{d^2y}{dx^2}$, computed from the differential equation.
id: pf-euler-over
prf: A concave-up curve lies above its tangent lines. || [[Over or under?|4:4d:pf-over]]
prf: The first Euler step lands on the tangent line, so below the curve. Each later step starts from that low point and again lands below the solution through it. || In AP problems the concavity keeps its sign over the steps, so the estimate stays low.
prf: Get $\frac{d^2y}{dx^2}$ by differentiating $F(x,y)$ with respect to $x$, using $\frac{dy}{dx}=F$. || [[Reading a slope field|7:7a:pf-field]]
ex: Two steps || $\frac{dy}{dx}=x+y$ with $y(0)=1$. Use Euler's method with two equal steps to approximate $y(1)$. Is it an over- or underestimate?
plan: Step size $0.5$; slope, then new $y$, twice. Then concavity.
st: Step 1: slope at $(0,1)$ is $0+1=1$. $y(0.5)\approx1+1(0.5)=1.5$. || $y_1=y_0+F(x_0,y_0)\Delta x$. || [[Euler's method|7:7b:der-3]]
st: Step 2: slope at $(0.5,1.5)$ is $2$. $y(1)\approx1.5+2(0.5)=2.5$. || Recompute the slope at the new point. || [[Euler's method|7:7b:der-3]]
st: $\frac{d^2y}{dx^2}=1+\frac{dy}{dx}=1+x+y>0$ along the way, so the curve is concave up and $2.5$ is an underestimate. || Tangent steps stay below a concave-up curve. || [[Over or under?|7:7b:pf-euler-over]]
chk: The exact solution is $y=2e^x-x-1$, so $y(1)=2e-2\approx3.44$. Euler's $2.5$ is low, as predicted. ✓
ex: Euler on a growth model || $\frac{dP}{dt}=0.8P\left(1-\frac P4\right)$ with $P(0)=1$. Use two steps of size $1$ to approximate $P(2)$.
plan: Two steps; keep track of the slope each time.
st: Slope at $P=1$: $0.8(1)(0.75)=0.6$. $P(1)\approx1+0.6(1)=1.6$. || The first step. || [[Euler's method|7:7b:der-3]]
st: Slope at $P=1.6$: $0.8(1.6)(0.6)=0.768$. $P(2)\approx1.6+0.768=2.368$. || The second step. || [[Euler's method|7:7b:der-3]]
chk: The true value is about $2.49$ (Topic 4 has the formula). The estimate is low and the steps are large, so the error is big. ✓
ap: "$y(1)\approx y(0.5)+\left.\frac{dy}{dx}\right|_{(0.5,\,1.5)}(0.5)=1.5+2(0.5)=2.5$."
link: Back to Unit 4: each Euler step is a tangent-line approximation.
link: Ahead to Topic 4: the logistic model in the second example has an exact formula to compare with.
quiz: $\frac{dy}{dx}=2y$, $y(0)=3$. Euler's method with one step of $0.1$ gives $y(0.1)\approx$ || $3.2$ || *$3.6$ || $3.66$ || $6$ || Slope at $(0,3)$ is $2(3)=6$. $y(0.1)\approx3+6(0.1)=3.6$. The true value is $3e^{0.2}\approx3.66$.
myth: "Euler's method gives the exact value if you're careful." || It's a formula, so it looks exact. || Each step uses a tangent line, which leaves the curve unless the solution is a line. It's an approximation; only smaller steps make it better.
myth: "Use the same slope for every step." || The first slope is the one you know. || The slope changes from point to point. Recompute it at each new point with the differential equation.
sum: $y_{n+1}=y_n+F(x_n,y_n)\Delta x$; recompute the slope at every step. ¶ Concave up: underestimate. Concave down: overestimate. ¶ Smaller steps give better estimates.
check: Euler's method with step $0.1$ or step $0.01$: which is more accurate, and why? || Step $0.01$. Each step follows a tangent line that drifts away from the true curve; shorter steps correct the slope more often.
check: How is one Euler step the same as a tangent-line approximation? || Both use $y\approx y_0+(\text{slope at }x_0)(x-x_0)$. Euler just repeats it from each new point.

### 7c
book: 8.3 Separable Differential Equations
line: Put every $y$ on one side and every $x$ on the other, then integrate both sides.
goal: Recognize a separable equation ¶ Find the general solution by separating and integrating ¶ Use an initial condition to find the particular solution ¶ State the domain of the particular solution
words: separable || can be written as $\frac{dy}{dx}=g(x)h(y)$: a function of $x$ times a function of $y$
words: particular solution || the one solution that passes through the given point
words: domain of a solution || the largest open interval containing the initial $x$ on which the solution is defined and differentiable
ih: Separate, then integrate
ip: $\frac{dy}{dx}=xy^2$ mixes $x$ and $y$, so you can't just antidifferentiate the right side. But it's a product: something in $x$ times something in $y$. Divide by $y^2$ and you have $\frac{1}{y^2}\frac{dy}{dx}=x$. ¶ Now integrate both sides with respect to $x$. The left side turns into an integral in $y$ alone. That's the whole method: separate, integrate both sides, add $C$ once, use the initial condition, solve for $y$.
box: Why separation of variables works || If $\frac{dy}{dx}=g(x)h(y)$, then ¶ $\displaystyle\int\frac{1}{h(y)}\,dy=\int g(x)\,dx$.
id: der-0
prf: Start with $\frac{dy}{dx}=g(x)h(y)$. Divide: $\frac{1}{h(y)}\frac{dy}{dx}=g(x)$. || Wherever $h(y)\ne0$.
prf: Integrate both sides with respect to $x$: $\int\frac{1}{h(y)}\frac{dy}{dx}\,dx=\int g(x)\,dx$. || Equal functions have the same antiderivatives, up to a constant.
prf: The left side is a substitution with $u=y$, $du=\frac{dy}{dx}dx$. It becomes $\int\frac1{h(y)}\,dy$. || [[$u$-substitution|6:6d:der-1]]
prf: So "multiplying both sides by $dx$" is shorthand for this substitution, not illegal fraction magic. || The chain rule backwards.
break: Not separable: $\frac{dy}{dx}=x+y$ can't be written as a product of a function of $x$ and a function of $y$. Use a slope field or Euler's method instead.
box: Finding the particular solution || 1. Separate. 2. Integrate both sides; write one $+C$ right away. 3. Substitute the initial point to find $C$. 4. Solve for $y$. 5. If a square root or a log appears, use the initial point to pick the sign, and state the domain.
id: pf-ivp
prf: Two antiderivatives give two constants, but they combine into one. || $C_2-C_1$ is just a constant.
prf: Finding $C$ before solving for $y$ is usually easier, because $C$ hasn't been tangled up in exponents or roots yet. || The algebra is simpler.
prf: The solution must pass through the initial point, so the sign of a square root is whatever makes that true. || $y(0)=-3$ means the negative branch.
prf: The domain is the interval around the initial $x$ where the formula works: no dividing by $0$, no square root of a negative, no log of $0$. || The solution has to be differentiable to solve the equation.
exam: The AP exam scores a separable equation step by step: separating, the two antiderivatives, the constant of integration used with the initial condition, and solving for $y$. Without the $+C$ at the integration step, most of the remaining points are lost.
ex: Separate and find the domain || Solve $\frac{dy}{dx}=xy^2$ with $y(0)=1$.
plan: Divide by $y^2$, integrate, find $C$, solve.
st: $\frac{1}{y^2}\,dy=x\,dx$. || Separate the variables. || [[Separation of variables|7:7c:der-0]]
st: $-\frac1y=\frac{x^2}{2}+C$. || Integrate both sides; one $+C$. || [[Power rule for integrals|6:6c:pf-power]]
st: At $(0,1)$: $-1=0+C$, so $C=-1$. || Use the initial point now. || [[Finding the particular solution|7:7c:pf-ivp]]
st: $-\frac1y=\frac{x^2}{2}-1=\frac{x^2-2}{2}$, so $y=\frac{2}{2-x^2}$. || Solve for $y$. || Flip both sides and change the sign.
st: Domain: $2-x^2\ne0$, and the interval must contain $0$: $-\sqrt2<x<\sqrt2$. || The solution can't pass through a vertical asymptote. || [[Finding the particular solution|7:7c:pf-ivp]]
chk: $y'=\frac{4x}{(2-x^2)^2}$ and $xy^2=\frac{4x}{(2-x^2)^2}$. They match, and $y(0)=1$. ✓
ex: Exponentials on both sides || Solve $\frac{dy}{dx}=e^{x-y}$ with $y(0)=1$.
plan: Rewrite $e^{x-y}=e^xe^{-y}$, then separate.
st: $\frac{dy}{dx}=e^xe^{-y}$, so $e^y\,dy=e^x\,dx$. || Multiply both sides by $e^y$. || [[Separation of variables|7:7c:der-0]]
st: $e^y=e^x+C$. || Integrate both sides; one $+C$. || [[Exponentials|6:6c:pf-exp]]
st: At $(0,1)$: $e=1+C$, so $C=e-1$. || Initial condition. || [[Finding the particular solution|7:7c:pf-ivp]]
st: $y=\ln\!\left(e^x+e-1\right)$. || Take $\ln$ of both sides. || [[The natural log derivative|2:2d:pf-ln]]
chk: $y'=\frac{e^x}{e^x+e-1}$ and $e^{x-y}=\frac{e^x}{e^x+e-1}$. They match, and $y(0)=\ln e=1$. ✓
ex: Choosing the sign || Solve $\frac{dy}{dx}=-\frac xy$ with $y(0)=-3$.
plan: Separate, integrate, then use the point to choose the square root's sign.
st: $y\,dy=-x\,dx$, so $\frac{y^2}{2}=-\frac{x^2}{2}+C$. || Separate and integrate. || [[Separation of variables|7:7c:der-0]]
st: At $(0,-3)$: $\frac92=C$. So $x^2+y^2=9$. || Initial condition, then multiply by $2$. || [[Finding the particular solution|7:7c:pf-ivp]]
st: $y=-\sqrt{9-x^2}$ on $-3<x<3$. || $y(0)=-3$ is negative, so take the negative root. At $x=\pm3$, $y=0$ and $\frac{dy}{dx}$ is undefined. || [[Finding the particular solution|7:7c:pf-ivp]]
chk: The solution is the lower half of a circle of radius $3$. The slope field of $-\frac xy$ circles the origin, as the matching game says. ✓
ap: "$\frac{dy}{y^2}=x\,dx\;\Rightarrow\;-\frac1y=\frac{x^2}{2}+C$; $-1=0+C\Rightarrow C=-1$; $y=\frac{2}{2-x^2}$ for $-\sqrt2<x<\sqrt2$."
link: Back to Unit 6: each side is an antiderivative, and the left side is $u$-substitution in disguise.
link: Ahead to Topic 4: exponential and logistic growth are both separable.
quiz: Which equation is NOT separable? || $\frac{dy}{dx}=\frac{x^2}{y}$ || $\frac{dy}{dx}=y\sin x$ || *$\frac{dy}{dx}=x^2+y$ || $\frac{dy}{dx}=e^{x+y}$ || $x^2+y$ is a sum that can't be written as (something in $x$)$\cdot$(something in $y$). $e^{x+y}=e^xe^y$ is a product, so it separates.
myth: "$e^{x+C}=e^x+C$." || You're used to tacking $+C$ on at the end. || $e^{x+C}=e^x\cdot e^C$: the constant becomes a multiplier. That's why exponential solutions look like $y=Ae^{kt}$, not $e^{kt}+C$.
myth: "The $+C$ can wait until the very end." || You usually tidy up constants last. || The $+C$ belongs at the moment you integrate. Adding it later puts it in the wrong place: $\ln y=x^2$ then $y=e^{x^2}+C$ is not the same as $y=Ae^{x^2}$. On AP free-response questions, a missing $+C$ at the integration step costs most of the remaining points.
myth: "Dividing by $h(y)$ is always safe." || It's one line of algebra. || If $h(c)=0$, then $y=c$ is an equilibrium solution, and dividing by $h(y)$ can lose it. For $\frac{dy}{dx}=xy^2$, $y=0$ is a solution that the formula $y=\frac{2}{C'-x^2}$ never gives.
sum: Separable: $\frac{dy}{dx}=g(x)h(y)$. ¶ $\int\frac1{h(y)}dy=\int g(x)dx$; one $+C$ at once. ¶ Use the initial point to find $C$ and to choose signs. ¶ State the domain: the interval around the initial $x$ where the formula is defined.
check: Why is "multiply both sides by $dx$" allowed? || It's shorthand for integrating both sides with respect to $x$ and using $u$-substitution with $u=y$ on the left. No fraction is really split.
check: Why does the domain of $y=\frac{2}{2-x^2}$ stop at $\sqrt2$, even though the formula works again for $x>\sqrt2$? || A solution has to be differentiable on an interval containing the initial point. At $x=\sqrt2$ it blows up, so the piece past $\sqrt2$ is a different curve that doesn't pass through $(0,1)$.

### 7d
book: 8.3 Separable Differential Equations · 8.4 Exponential Models
line: Growth proportional to size gives exponentials. Growth that slows near a limit gives the logistic curve.
goal: Write and solve $\frac{dy}{dt}=ky$ and interpret $k$ ¶ Model Newton's law of cooling ¶ Read the carrying capacity and the fastest growth from a logistic equation ¶ Answer limit and concavity questions without solving
words: exponential growth or decay || $\frac{dy}{dt}=ky$; growth if $k>0$, decay if $k<0$
words: half-life || the time for a decaying amount to drop to half; $t=\frac{\ln2}{|k|}$
words: Newton's law of cooling || $\frac{dT}{dt}=-k(T-A)$, with $A$ the surrounding temperature and $k>0$
words: logistic equation || $\frac{dP}{dt}=kP\left(1-\frac PL\right)$
words: carrying capacity || $L$, the value every positive logistic solution approaches
ih: Growth proportional to size
ip: Bacteria, money with continuous interest, a radioactive sample: in each, the rate of change is proportional to how much there is. Twice as much grows twice as fast. ¶ That one sentence, $\frac{dy}{dt}=ky$, forces the answer to be an exponential. And it means the amount multiplies by the same factor over every equal stretch of time.
box: Exponential growth: $\frac{dy}{dt}=ky$ gives $y=y_0e^{kt}$ || If $\frac{dy}{dt}=ky$ and $y(0)=y_0$, then $y=y_0e^{kt}$. ¶ $k>0$: growth, doubling time $\frac{\ln2}{k}$. $k<0$: decay, half-life $\frac{\ln2}{|k|}$.
id: der-1
prf: Separate: $\frac{dy}{y}=k\,dt$. Integrate: $\ln|y|=kt+C$. || [[Separation of variables|7:7c:der-0]]
prf: Exponentiate: $|y|=e^{kt+C}=e^C\cdot e^{kt}$. Call $\pm e^C$ a new constant $A$: $y=Ae^{kt}$. || $e^{a+b}=e^ae^b$.
prf: At $t=0$, $y=A$, so $A=y_0$. || The initial condition.
prf: Doubling: $2y_0=y_0e^{kt}$ gives $t=\frac{\ln2}{k}$, whatever $y_0$ is. || The same factor over every equal time.
box: Newton's law of cooling || If $\frac{dT}{dt}=-k(T-A)$ with $T(0)=T_0$, then ¶ $\displaystyle T=A+(T_0-A)e^{-kt}$.
id: pf-cool
prf: Let $u=T-A$, the difference from room temperature. Since $A$ is constant, $\frac{du}{dt}=\frac{dT}{dt}=-ku$. || A constant has derivative $0$.
prf: That's exponential decay: $u=u_0e^{-kt}$ with $u_0=T_0-A$. || [[Exponential growth|7:7d:der-1]]
prf: So $T=A+(T_0-A)e^{-kt}$, and $T\to A$ as $t\to\infty$. || The difference decays to $0$.
ih: Growth that runs out of room
ip: Real populations can't grow exponentially forever. Food or space runs out. The logistic equation multiplies the growth rate by $\left(1-\frac PL\right)$: close to $1$ when $P$ is small, close to $0$ as $P$ nears $L$. ¶ You can answer most logistic questions without solving: the long-run value is $L$, and the population grows fastest at $\frac L2$.
box: Why logistic growth is fastest at $P=\frac L2$ || For $\frac{dP}{dt}=kP\left(1-\frac PL\right)$ with $k>0$: ¶ If $0<P(0)<L$, then $P$ increases toward $L$. If $P(0)>L$, it decreases toward $L$. Either way, $\displaystyle\lim_{t\to\infty}P(t)=L$. ¶ $P$ grows fastest when $P=\frac L2$, and the graph has an inflection point there.
id: der-2
prf: The growth rate is $R(P)=kP\left(1-\frac PL\right)=kP-\frac kLP^2$, a downward parabola in $P$. || Expand the product.
prf: It's $0$ at $P=0$ (no one to reproduce) and at $P=L$ (no room left). A parabola peaks halfway between its zeros: at $P=\frac L2$. || Symmetry of a parabola.
prf: $\frac{dP}{dt}>0$ when $0<P<L$ and $\frac{dP}{dt}<0$ when $P>L$, so every positive solution heads to $L$. || $P=0$ and $P=L$ are equilibrium solutions. [[Reading a slope field|7:7a:pf-field]]
prf: $\frac{d^2P}{dt^2}=k\left(1-\frac{2P}{L}\right)\frac{dP}{dt}$. For $0<P<L$ this changes sign at $P=\frac L2$: concave up below, concave down above. || The chain rule on $R(P)$.
prf: Solving by separation (with partial fractions) gives $P=\frac{L}{1+Ae^{-kt}}$, where $A=\frac{L-P_0}{P_0}$. || [[Partial fractions|6:6f:pf-pf]]
exam: The equation may come as $\frac{dP}{dt}=cP(L-P)$. It's the same shape: the carrying capacity is still the nonzero value that makes the right side $0$.
ih: See it
viz: slope
cap: Choose the logistic equation, then click below $4$, between $2$ and $4$, and above $4$.
guide: The second option in the Equation menu is $\frac{dy}{dx}=0.8y\left(1-\frac y4\right)$, logistic with $L=4$. Segments are flat along $y=0$ and $y=4$. || Click a start near $y=0.5$, then near $y=3$, then near $y=5.5$. || Low starts make an S-shaped curve that bends at $y=2$; starts above $4$ fall toward $4$. Every positive curve ends near $4$. || The limit is $L$ and the bend is at $\frac L2$: [[logistic growth|7:7d:der-2]].
ex: Half-life || A sample has $100$ grams, and $80$ grams remain after $5$ years. It decays at a rate proportional to the amount present. When will $25$ grams remain?
plan: Use $y=100e^{kt}$, find $k$ from the second point, then solve.
st: $y=100e^{kt}$. || Rate proportional to amount. || [[Exponential growth|7:7d:der-1]]
st: $80=100e^{5k}$, so $k=\frac{\ln0.8}{5}\approx-0.04463$. || Take $\ln$ of both sides. || [[The natural log derivative|2:2d:pf-ln]]
st: $25=100e^{kt}$ gives $t=\frac{\ln0.25}{k}=\frac{5\ln0.25}{\ln0.8}\approx31.1$ years. || Solve for $t$. || [[Exponential growth|7:7d:der-1]]
chk: $25$ grams is two halvings. The half-life is $\frac{\ln2}{0.04463}\approx15.5$ years, and $2(15.5)=31.1$. ✓
ex: Cooling coffee || Coffee at $90^\circ$C sits in a $20^\circ$C room. After $10$ minutes it is $60^\circ$C. When will it reach $30^\circ$C?
plan: Use $T=20+70e^{-kt}$; find $k$ from the second reading.
st: $T=20+(90-20)e^{-kt}=20+70e^{-kt}$. || Substitute $A=20$ and $T_0=90$. || [[Newton's law of cooling|7:7d:pf-cool]]
st: $60=20+70e^{-10k}$, so $e^{-10k}=\frac47$ and $k=\frac{\ln(7/4)}{10}\approx0.05596$. || Isolate the exponential, then take $\ln$. || [[The natural log derivative|2:2d:pf-ln]]
st: $30=20+70e^{-kt}$ gives $e^{-kt}=\frac17$, so $t=\frac{\ln7}{k}\approx34.8$ minutes. || The same steps. || [[Newton's law of cooling|7:7d:pf-cool]]
chk: Cooling from $90$ to $60$ takes $10$ minutes, but $60$ to $30$ takes about $25$: the closer to room temperature, the slower it cools. ✓
ex: Logistic without solving || $\frac{dP}{dt}=0.002P(500-P)$ with $P(0)=100$. Find $\lim_{t\to\infty}P(t)$, the population when it grows fastest, and that fastest rate.
plan: Read $L$ from the equation; the fastest growth is at $\frac L2$.
st: $0.002P(500-P)=P\left(1-\frac P{500}\right)$, so $L=500$ and $\lim_{t\to\infty}P(t)=500$. || $0<P(0)<L$. || [[Logistic growth|7:7d:der-2]]
st: Fastest at $P=250$. || Halfway between the zeros. || [[Logistic growth|7:7d:der-2]]
st: The rate there is $0.002(250)(250)=125$ per unit time. || Substitute into the equation. || [[Logistic growth|7:7d:der-2]]
chk: At $P=100$ the rate is $0.002(100)(400)=80$, less than $125$, as it should be below $\frac L2$. ✓
ap: "Since $0<P(0)<500$, $\lim_{t\to\infty}P(t)=500$. $P$ is growing fastest when $P=250$, because $\frac{dP}{dt}$ is a quadratic in $P$ with its maximum halfway between its zeros $0$ and $500$."
link: Back to Unit 2: $e^{kt}$ is the function that is its own derivative, up to the factor $k$.
link: Back to Topic 2: the second Euler example used this logistic equation; its exact value at $t=2$ is $\frac{4}{1+3e^{-1.6}}\approx2.49$.
quiz: $\frac{dP}{dt}=3P\left(1-\frac{P}{80}\right)$ and $P(0)=100$. Which is true? || $P$ increases to $80$ || $P$ grows fastest at $P=40$ || *$P$ decreases toward $80$ || $P\to\infty$ || $P(0)=100>L=80$, so $\frac{dP}{dt}<0$ and $P$ falls toward $80$. It never reaches $40$.
myth: "Exponential growth means doubling." || Doubling is the familiar example. || It means the same factor over every equal time. The factor can be anything, and with $k<0$ it's a shrinking factor.
myth: "A logistic population can pass its carrying capacity." || Growth has momentum in everyday life. || With $0<P(0)<L$, it approaches $L$ but never reaches it: $P=L$ is an equilibrium solution, and solution curves don't cross.
sum: $\frac{dy}{dt}=ky\Rightarrow y=y_0e^{kt}$; half-life or doubling time $\frac{\ln2}{|k|}$. ¶ Cooling: $T=A+(T_0-A)e^{-kt}$. ¶ Logistic $kP(1-\frac PL)$: $P\to L$; fastest growth and inflection at $\frac L2$.
check: A logistic population starts at $P(0)=0.8L$. Is the graph of $P$ concave up or down? || Concave down. Above $\frac L2$, the growth rate shrinks as $P$ grows, so $P$ increases at a slowing rate.
check: Why does the half-life of a substance not depend on how much you start with? || $y_0e^{kt}=\frac12y_0$ gives $e^{kt}=\frac12$; $y_0$ cancels.

## 8
book: 5.5 and Chapter 6 (6.1–6.3, 6.5)
q: How do you measure shapes that aren't rectangles: the area between two curves, the volume of a vase, the length of a hanging cable, the average temperature over a day?
map: Every problem in this unit uses one recipe: slice the thing into thin pieces, measure one piece with a simple shape, add up the pieces, and let them get thin. The sum becomes an integral. You use it for the average value of a function (Topic 1), for motion and amounts that build up from a rate (Topic 2), for the area between curves (Topic 3), for volumes made by slicing and spinning (Topic 4), and for the length of a curve (Topic 5).
group: Averages and accumulation || 8a 8b
group: Area || 8c
group: Volume and length || 8d 8e
notap: In your book but not on the AP exam: 6.4 Volume by Shells and 6.6 Physical Applications (mass, work, force).
link: Back to Unit 6: every formula here is a Riemann sum turned into an integral, and FTC 2 evaluates it.
link: Back to Unit 4: displacement is $\int v\,dt$ and distance is $\int|v|\,dt$. Motion again, now with accumulation.
link: Ahead to Unit 9: arc length and speed in the plane use the same Pythagorean triangle, and polar area uses wedges instead of rectangles.

### 8a
book: 5.5 Properties of Integrals and Average Value
line: The average value of $f$ is the height of the rectangle with the same area: $\frac{1}{b-a}\int_a^bf(x)\,dx$.
goal: Compute the average value of a function on an interval ¶ Explain average value as an average of infinitely many samples ¶ Use the Mean Value Theorem for integrals to find where the average is reached ¶ Tell average value apart from average rate of change
words: average value || $\frac{1}{b-a}\int_a^bf(x)\,dx$, the mean height of the graph over $[a,b]$
words: Mean Value Theorem for integrals || a continuous $f$ equals its average value at some $c$ in $[a,b]$
words: average rate of change || $\frac{f(b)-f(a)}{b-a}$, the slope of a secant line; a different thing
ih: An average with infinitely many numbers
ip: To average five test scores, add them and divide by $5$. To average a temperature over a whole day, you'd want every instant, not five readings. ¶ Take more and more evenly spaced samples. The sum of the samples times their spacing is a Riemann sum, and dividing by the length of the interval turns it into an average. In the limit, the average is an integral divided by the length.
box: Average value is an ordinary average with infinitely many samples || The average value of $f$ on $[a,b]$ is ¶ $\displaystyle f_{\text{avg}}=\frac{1}{b-a}\int_a^bf(x)\,dx$.
id: der-0
prf: Take $n$ equally spaced samples: average $=\frac{f(x_1)+\dots+f(x_n)}{n}$. || The everyday average.
prf: Since $\Delta x=\frac{b-a}{n}$, we have $\frac1n=\frac{\Delta x}{b-a}$, so the average equals $\frac{1}{b-a}\sum f(x_i)\Delta x$. || Multiply and divide by $b-a$.
prf: As $n\to\infty$, the sum becomes $\int_a^bf(x)\,dx$. || [[From a limit of sums to an integral|6:6a:pf-rlim]]
prf: In pictures: $f_{\text{avg}}\cdot(b-a)=\int_a^bf$, so a rectangle of height $f_{\text{avg}}$ has the same signed area as the region under $f$. || Multiply both sides by $b-a$.
box: Mean Value Theorem for integrals (average value) || If $f$ is continuous on $[a,b]$, then there is a $c$ in $[a,b]$ with ¶ $\displaystyle f(c)=\frac{1}{b-a}\int_a^bf(x)\,dx$.
id: thm-0
ph: Why it's true
prf: Picture the area under $f$ as water in a tank of width $b-a$. Let it settle flat: the water level is the average value. || The idea.
prf: The curve has to be above that level somewhere and below it somewhere, or equal to it everywhere. Being continuous, it crosses the level. || [[The IVT|1:1e:thm-0]]
prf: A proof: let $F(x)=\int_a^xf(t)\,dt$, so $F'=f$. The MVT for $F$ gives $F'(c)=\frac{F(b)-F(a)}{b-a}$, which says $f(c)=\frac{1}{b-a}\int_a^bf$. || [[FTC part 1|6:6b:thm-0]] and [[the MVT|5:5a:thm-1]]
break: Not continuous: $f=0$ on $[0,1)$ and $f=1$ on $[1,2]$ has average value $\frac12$ but never equals $\frac12$.
exam: Watch the wording. "Average value of $f$" means $\frac{1}{b-a}\int_a^bf(x)\,dx$. "Average rate of change of $f$" means $\frac{f(b)-f(a)}{b-a}$. If you're given a rate $r(t)$, the average value of $r$ is the average rate: $\frac{1}{b-a}\int_a^br(t)\,dt$.
ex: Average value and where it's reached || Find the average value of $f(x)=x^2$ on $[1,3]$ and a $c$ where $f(c)$ equals it. Compare with the average rate of change.
plan: Integrate and divide; then solve $f(c)=f_{\text{avg}}$.
st: $\frac{1}{3-1}\int_1^3x^2\,dx=\frac12\cdot\frac{27-1}{3}=\frac{13}{3}$. || The average value formula. || [[Average value|8:8a:der-0]]
st: $c^2=\frac{13}{3}$, so $c=\sqrt{13/3}\approx2.08$, which is in $[1,3]$. || The MVT for integrals promises such a $c$. || [[MVT for integrals|8:8a:thm-0]]
st: The average rate of change is $\frac{9-1}{3-1}=4$, a different number. || A secant slope, not a mean height. || [[The derivative at a point|2:2a:pf-def]]
chk: $\frac{13}3\approx4.33$ is between the smallest value $f(1)=1$ and the largest $f(3)=9$. ✓
ex: Average temperature || The temperature, in degrees, $t$ hours after midnight is $T(t)=20+10\sin\frac{\pi t}{12}$. Find the average temperature from $t=0$ to $t=12$.
plan: Average value over $[0,12]$; use $u$-substitution for the sine.
st: $\frac{1}{12}\int_0^{12}\left(20+10\sin\frac{\pi t}{12}\right)dt=20+\frac{10}{12}\int_0^{12}\sin\frac{\pi t}{12}\,dt$. || Split the integral; the constant averages to itself. || [[Properties of the definite integral|6:6b:pf-props]]
st: $\int_0^{12}\sin\frac{\pi t}{12}\,dt=\frac{12}{\pi}\left[-\cos\frac{\pi t}{12}\right]_0^{12}=\frac{12}{\pi}(1+1)=\frac{24}{\pi}$. || Substitution with $u=\frac{\pi t}{12}$. || [[$u$-substitution|6:6d:der-1]]
st: Average $=20+\frac{10}{12}\cdot\frac{24}{\pi}=20+\frac{20}{\pi}\approx26.4$ degrees. || Put it together. || [[Average value|8:8a:der-0]]
chk: Over $[0,12]$ the temperature runs from $20$ up to $30$ and back, so an average between $20$ and $30$ is right. ✓
ap: "The average temperature over $0\le t\le12$ is $\frac{1}{12}\int_0^{12}T(t)\,dt\approx26.4$ degrees."
link: Back to Unit 5: the MVT for integrals is the ordinary MVT applied to an accumulation function.
link: Back to Unit 6: the average value is a Riemann sum divided by the length of the interval.
quiz: The average value of $f(x)=6x$ on $[0,2]$ is || $3$ || *$6$ || $12$ || $\frac12$ || $\frac12\int_0^26x\,dx=\frac12\cdot12=6$. That's $f(1)$, the value at the midpoint, because $f$ is linear.
myth: "The average value is $\frac{f(a)+f(b)}{2}$." || It works for straight lines. || It ignores everything between the endpoints. For $x^2$ on $[1,3]$ it gives $5$, but the true average is $\frac{13}{3}$.
myth: "Average value and average rate of change are the same thing." || Both are called average. || One averages the heights of $f$; the other is the slope of a secant line. For $x^2$ on $[1,3]$ they're $\frac{13}3$ and $4$.
sum: $f_{\text{avg}}=\frac{1}{b-a}\int_a^bf(x)\,dx$. ¶ It's the height of the rectangle with the same area. ¶ A continuous $f$ reaches its average value somewhere (MVT for integrals). ¶ Average rate of change is $\frac{f(b)-f(a)}{b-a}$: a different idea.
check: Why divide by $b-a$ and not by the number of samples? || In the limit there are infinitely many samples. Each one gets weight $\frac{\Delta x}{b-a}$, and those weights add up to $1$.
check: A continuous $f$ has $\int_2^6f(x)\,dx=20$. What must be true? || Its average value on $[2,6]$ is $5$, so $f(c)=5$ for some $c$ in $[2,6]$.

### 8b
book: 6.1 Velocity and Net Change
line: Add up a rate to get the change. Add up the absolute value of a velocity to get distance.
goal: Find position from velocity and an initial position ¶ Tell displacement from total distance ¶ Find an amount from a rate in and a rate out ¶ Explain what an integral of a rate means, with units
words: displacement || $\int_a^bv(t)\,dt$, the change in position; backward motion counts as negative
words: total distance || $\int_a^b|v(t)|\,dt$, every bit of motion counted as positive
words: net change || $\int_a^bf'(t)\,dt=f(b)-f(a)$
words: rate in, rate out || an amount changes at (rate in) $-$ (rate out)
ih: A rate, added up
ip: If you know how fast water pours into a tank at every moment, you know how much went in: add up rate times time over thin slices. That's an integral, and FTC 2 says it equals the change in the amount. ¶ The same idea gives position from velocity. The one twist is direction. A car that drives $3$ miles forward and $3$ back has a displacement of $0$ but has driven $6$ miles. The integral of $v$ gives the $0$; the integral of $|v|$ gives the $6$.
box: Position from velocity || $\displaystyle x(t)=x(a)+\int_a^tv(s)\,ds$. ¶ Displacement on $[a,b]$: $\int_a^bv(t)\,dt$. Total distance: $\int_a^b|v(t)|\,dt$. ¶ To find total distance by hand, find where $v$ changes sign, integrate $v$ on each piece, and add the absolute values.
id: pf-motion
prf: Position is an antiderivative of velocity, so $\int_a^tv(s)\,ds=x(t)-x(a)$. || [[FTC part 2|6:6b:thm-1]]
prf: Where $v<0$, the integral counts the motion as negative, so backward motion cancels forward motion. || The integral is signed area.
prf: $|v|$ is the speed, always $\ge0$. Its integral adds up all motion, so it gives distance. || [[Position, velocity, acceleration|4:4b:pf-pva]]
exam: "Find the position at $t=4$" needs the starting position: $x(4)=x(0)+\int_0^4v(t)\,dt$. Forgetting $x(0)$ is the most common error. With a calculator, total distance is just $\int_a^b|v(t)|\,dt$; you don't need to split it.
box: Amount from a rate || $\displaystyle A(t)=A(a)+\int_a^t\big(\text{rate in}-\text{rate out}\big)\,ds$. ¶ The amount is largest or smallest when rate in $-$ rate out changes sign, or at an endpoint. ¶ Units: an integral of (liters per minute) over minutes is liters.
id: pf-rate
prf: $A'(t)=$ rate in $-$ rate out, so the integral of that is the net change in $A$. || [[FTC part 2|6:6b:thm-1]]
prf: $A$ is increasing while more comes in than goes out. Its max is where that switches. || [[First derivative test|5:5b:pf-fdt]]
prf: On a closed interval, compare the critical points with the endpoints. || [[The candidates test|5:5d:pf-cand]]
ex: Displacement and distance || A particle moves with $v(t)=t^2-4t+3$ for $0\le t\le4$, and $x(0)=2$. Find its position at $t=4$ and the total distance it travels.
plan: Integrate $v$ for the displacement; split at the zeros of $v$ for the distance.
st: An antiderivative is $F(t)=\frac{t^3}{3}-2t^2+3t$. $F(0)=0$, $F(1)=\frac43$, $F(3)=0$, $F(4)=\frac43$. || Antidifferentiate each term. || [[Power rule for integrals|6:6c:pf-power]]
st: Displacement $=F(4)-F(0)=\frac43$, so $x(4)=2+\frac43=\frac{10}{3}$. || Start plus change. || [[Position from velocity|8:8b:pf-motion]]
st: $v=(t-1)(t-3)$ changes sign at $t=1$ and $t=3$. Pieces: $\frac43-0$, $0-\frac43$, $\frac43-0$. || Integrate on each piece. || [[Position from velocity|8:8b:pf-motion]]
st: Distance $=\frac43+\frac43+\frac43=4$. || Add the absolute values. || [[Position from velocity|8:8b:pf-motion]]
chk: The particle goes forward $\frac43$, back $\frac43$, forward $\frac43$. Net $\frac43$, total $4$. ✓
ex: Water in a tank || Water flows into a tank at $R(t)=20e^{-0.1t}$ liters per minute and leaks out at $2$ liters per minute. At $t=0$ there are $50$ liters. How much is there at $t=10$? When is the amount largest?
plan: Start plus the integral of (in $-$ out); the max is where in $-$ out changes sign.
st: $W(10)=50+\int_0^{10}\left(20e^{-0.1t}-2\right)dt$. || Start plus net change. || [[Amount from a rate|8:8b:pf-rate]]
st: $\int_0^{10}20e^{-0.1t}\,dt=\left[-200e^{-0.1t}\right]_0^{10}=200(1-e^{-1})\approx126.4$, and $\int_0^{10}2\,dt=20$. || Integrate each rate. || [[Exponentials|6:6c:pf-exp]]
st: $W(10)\approx50+126.4-20=156.4$ liters. || Add it up. || [[Amount from a rate|8:8b:pf-rate]]
st: $20e^{-0.1t}-2=0$ when $t=10\ln10\approx23.0$ minutes. In $>$ out before, in $<$ out after, so that's the max. || The sign change of $W'$. || [[First derivative test|5:5b:pf-fdt]]
chk: The inflow starts at $20$ and shrinks; once it drops below the leak, the tank starts to empty. ✓
ap: "$x(4)=x(0)+\int_0^4v(t)\,dt=2+\frac43=\frac{10}{3}$. Total distance $=\int_0^4|v(t)|\,dt=4$."
link: Back to Unit 4: velocity, speed and the sign of $v$ come from there.
link: Back to Unit 6: $\int_a^bf'(t)\,dt=f(b)-f(a)$ is FTC 2 read as net change.
link: Ahead to Unit 9: in the plane, distance traveled is the integral of speed $\sqrt{(x')^2+(y')^2}$.
quiz: $v(t)=\cos t$ on $[0,\pi]$. The total distance traveled is || $0$ || $1$ || *$2$ || $\pi$ || $\int_0^{\pi}\cos t\,dt=0$ is the displacement. $\cos t$ changes sign at $\frac\pi2$: distance $=1+1=2$.
myth: "$\int_a^bv(t)\,dt$ is the distance traveled." || It's the integral of velocity, and velocity sounds like distance per time. || It's the displacement. When the particle moves backward, that part is subtracted. Distance needs $|v|$.
myth: "$\int_0^4v(t)\,dt$ is the position at $t=4$." || The integral gives position. || It gives the change in position. Add the starting position $x(0)$.
sum: $x(t)=x(a)+\int_a^tv$. ¶ Displacement $\int v$; distance $\int|v|$. ¶ Amount $=$ start $+\int$(in $-$ out); extremes where in $-$ out changes sign or at endpoints. ¶ Units of $\int r\,dt$: units of $r$ times units of $t$.
check: A particle's velocity is negative for part of $[0,5]$. Which is bigger: $\int_0^5v(t)\,dt$ or $\int_0^5|v(t)|\,dt$? || The second. Absolute value stops backward motion from canceling forward motion.
check: $r(t)$ is in people per hour. What does $\int_8^{12}r(t)\,dt$ mean, with units? || The number of people who arrived between hour $8$ and hour $12$, in people.

### 8c
book: 6.2 Regions Between Curves
line: Area between curves: add up thin strips of height (top $-$ bottom), or width (right $-$ left).
goal: Find the area between two curves with vertical strips ¶ Find it with horizontal strips when that's simpler ¶ Handle curves that cross ¶ Choose the better variable
words: vertical strip || a thin rectangle of height (top $-$ bottom) and width $dx$
words: horizontal strip || a thin rectangle of width (right $-$ left) and height $dy$
words: points of intersection || where the curves meet; they're usually the limits of integration
ih: Strips
ip: Slice the region into thin vertical strips. Each one is nearly a rectangle with height (top curve $-$ bottom curve) and width $dx$. Add them up and you have an integral. ¶ Sometimes the strips are awkward: the top or bottom curve changes partway across. Turn the strips sideways. Then each strip has width (right curve $-$ left curve) and height $dy$, and you write the curves as $x$ in terms of $y$.
box: Area between curves || If $f(x)\ge g(x)$ on $[a,b]$: ¶ $\displaystyle A=\int_a^b\big(f(x)-g(x)\big)\,dx$ (top minus bottom). ¶ With horizontal strips, if $p(y)\ge q(y)$ on $[c,d]$: $\displaystyle A=\int_c^d\big(p(y)-q(y)\big)\,dy$ (right minus left).
id: pf-area
prf: A strip at $x$ has height $f(x)-g(x)$ and width $\Delta x$, so area $\approx\big(f(x)-g(x)\big)\Delta x$. || The recipe: one slice.
prf: Adding the strips gives a Riemann sum, and its limit is the integral. || [[From a limit of sums to an integral|6:6a:pf-rlim]]
prf: The difference $f-g$ is a height whether the curves are above the axis or below it, so no extra care is needed for negative values. || Only the order matters.
prf: Horizontal strips use the same reasoning with $x$ and $y$ swapped. || Right minus left is the width.
box: Curves that cross || If the top and bottom curves switch, split the integral at each crossing and use top $-$ bottom on each piece. Equivalently: $A=\int_a^b|f(x)-g(x)|\,dx$.
id: pf-cross
prf: Past a crossing, $f-g$ is negative, and its integral would subtract area. || The integral is signed.
prf: Splitting and flipping the order on each piece makes every piece positive. || That's what $|f-g|$ does.
exam: Find the intersection points first; they are your limits. On a calculator problem, store them in memory to avoid rounding errors in the answer. Write the integral before you evaluate it: the setup earns its own point.
ex: Parabola and line || Find the area between $y=4-x^2$ and $y=x+2$.
plan: Intersections, decide which is on top, integrate top minus bottom.
st: $4-x^2=x+2$ gives $x^2+x-2=0$, so $x=-2$ or $x=1$. || The limits. || Factor $(x+2)(x-1)$.
st: At $x=0$: $4>2$, so the parabola is on top. || Test one point between the intersections. || [[Area between curves|8:8c:pf-area]]
st: $A=\int_{-2}^{1}\left(2-x-x^2\right)dx=\left[2x-\frac{x^2}{2}-\frac{x^3}{3}\right]_{-2}^{1}=\frac76-\left(-\frac{10}{3}\right)=\frac92$. || Top minus bottom, then FTC 2. || [[FTC part 2|6:6b:thm-1]]
chk: The region spans $3$ units with a height up to about $2.25$; $\frac92=4.5$ is a sensible fraction of $3\times2.25$. ✓
ex: Horizontal strips || Find the area between $x=y^2$ and $x=y+2$.
plan: Both curves are functions of $y$: right minus left, in $y$.
st: $y^2=y+2$ gives $y=-1$ or $y=2$. || The limits, in $y$. || Factor $(y-2)(y+1)$.
st: At $y=0$: $2>0$, so $x=y+2$ is on the right. || Test a point. || [[Area between curves|8:8c:pf-area]]
st: $A=\int_{-1}^{2}\left(y+2-y^2\right)dy=\left[\frac{y^2}{2}+2y-\frac{y^3}{3}\right]_{-1}^{2}=\frac{10}{3}-\left(-\frac76\right)=\frac92$. || Right minus left. || [[FTC part 2|6:6b:thm-1]]
chk: With vertical strips, the bottom curve changes at $x=1$, so you'd need two integrals. One integral in $y$ is simpler. ✓
ex: Curves that cross || Find the area between $y=\sin x$ and $y=\cos x$ on $\left[0,\frac\pi2\right]$.
plan: They cross at $\frac\pi4$; split there.
st: On $\left[0,\frac\pi4\right]$, $\cos x\ge\sin x$; on $\left[\frac\pi4,\frac\pi2\right]$, $\sin x\ge\cos x$. || Check a point on each side. || [[Curves that cross|8:8c:pf-cross]]
st: $\int_0^{\pi/4}(\cos x-\sin x)\,dx=\left[\sin x+\cos x\right]_0^{\pi/4}=\sqrt2-1$. || The cosine is on top here. || [[Trig integrals|6:6c:pf-trig]]
st: $\int_{\pi/4}^{\pi/2}(\sin x-\cos x)\,dx=\left[-\cos x-\sin x\right]_{\pi/4}^{\pi/2}=-1+\sqrt2$. || The same, with the order flipped. || [[Trig integrals|6:6c:pf-trig]]
st: $A=2\sqrt2-2\approx0.83$. || Add the pieces. || [[Curves that cross|8:8c:pf-cross]]
chk: Without splitting, $\int_0^{\pi/2}(\cos x-\sin x)\,dx=0$: the two pieces cancel. Area can't be $0$ here. ✓
ap: "$A=\int_{-2}^{1}\big[(4-x^2)-(x+2)\big]\,dx=\frac92$."
link: Back to Unit 6: each strip is a Riemann-sum rectangle.
link: Ahead to Topic 4: the same slices, spun around an axis, become disks and washers.
quiz: The area between $y=x$ and $y=x^2$ is || $\frac12$ || $\frac13$ || *$\frac16$ || $\frac56$ || They meet at $0$ and $1$, with $x$ on top: $\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16$.
myth: "Area between curves: just integrate $f-g$." || Usually one curve stays on top. || If the curves cross, top and bottom switch and $f-g$ turns negative, canceling part of the area. Split at the intersections, or integrate $|f-g|$.
myth: "Regions below the $x$-axis need a minus sign." || Area under a curve below the axis is negative. || Between two curves, the height is top $-$ bottom, which is positive wherever the region sits.
sum: Vertical strips: $\int(\text{top}-\text{bottom})\,dx$. ¶ Horizontal strips: $\int(\text{right}-\text{left})\,dy$. ¶ Intersections give the limits. ¶ If curves cross, split, or use $|f-g|$.
check: When are horizontal strips better? || When the left and right boundaries are single curves but the top or bottom changes partway, or when the curves are easier to write as $x$ in terms of $y$.
check: Why does top $-$ bottom work even when both curves are below the axis? || A strip's height is the distance between the curves, which is top $-$ bottom wherever they are.

### 8d
book: 6.3 Volume by Slicing
line: Volume is the sum of thin slices: area of a slice's face times its thickness.
goal: Find volumes with known cross-sections ¶ Use the disk method for a solid of revolution ¶ Use the washer method when there is a hole ¶ Rotate around lines other than the axes
words: cross-section || the face you see when you cut a solid with a plane
words: disk || a thin solid cylinder: volume $\pi R^2\,\Delta x$
words: washer || a disk with a hole: volume $\pi\left(R^2-r^2\right)\Delta x$
words: axis of rotation || the line the region spins around; radii are measured from it
ih: Slices
ip: Slice a loaf of bread. Each slice is nearly a flat prism: the area of its face times its thickness. Add up the slices and you have the volume of the loaf. ¶ If you know the shape of each face, the volume is the integral of the face's area. Spin a region around an axis and every face is a circle, or a circle with a hole.
box: The disk and washer methods from slicing || Known cross-sections perpendicular to the $x$-axis: $\displaystyle V=\int_a^bA(x)\,dx$. ¶ Disks (spinning around the $x$-axis): $\displaystyle V=\pi\int_a^b[R(x)]^2\,dx$. ¶ Washers: $\displaystyle V=\pi\int_a^b\left([R(x)]^2-[r(x)]^2\right)dx$.
id: der-1
prf: A slice of thickness $\Delta x$ is nearly a prism whose face is $A(x)$: volume $\approx A(x)\Delta x$. Add them and let $\Delta x\to0$: $\int_a^bA(x)\,dx$. || [[From a limit of sums to an integral|6:6a:pf-rlim]]
prf: Spin the region under $y=R(x)$ around the $x$-axis. Each face is a circle of radius $R(x)$, so $A(x)=\pi R(x)^2$. || Area of a circle.
prf: With a hole of radius $r(x)$, each face is a big circle minus a small one: $A(x)=\pi R^2-\pi r^2$. || Subtract the hole's area.
prf: Common faces: square with side $s$: $s^2$. Semicircle with diameter $s$: $\frac\pi8s^2$. Equilateral triangle with side $s$: $\frac{\sqrt3}{4}s^2$. Isosceles right triangle with leg $s$: $\frac12s^2$. || Write $s$ in terms of $x$, then integrate.
ih: See it
viz: disks
cap: The region under $y=\sqrt x$ on $[0,4]$, spun around the $x$-axis. Each slice becomes a thin disk with volume $\pi r^2\Delta x$ (radius taken at the slice's left edge). Add more disks and the total closes in on the exact volume, $8\pi\approx25.13$.
guide: The shaded bars are slices of the region under $\sqrt x$; the ellipses show each slice spun into a disk. The slider sets how many disks, from $1$ to $40$, and Play runs through them. The readout gives the total of the disk volumes, the exact $8\pi$, and the error. || Drag the slider from $1$ to $40$, or press Play. || The error is always negative, because each radius is taken at the left edge where $\sqrt x$ is lowest. It shrinks as the disks get thinner. || The sum becomes $\pi\int_0^4(\sqrt x)^2\,dx$: [[the disk method|8:8d:der-1]].
box: Rotating about another line || Measure each radius from the axis of rotation. ¶ About $y=k$: $R$ and $r$ are vertical distances, like $|f(x)-k|$; integrate in $x$. ¶ About $x=h$ or the $y$-axis: radii are horizontal distances; write the curves as $x$ in terms of $y$ and integrate in $y$.
id: pf-axis
prf: A slice perpendicular to the axis is a disk or washer centered on the axis. || The axis is the center of every circle.
prf: Its radius is how far the curve is from the axis, not from the $x$-axis. || Distance from the center.
prf: The slices must be perpendicular to the axis, so a vertical axis means horizontal slices, thickness $dy$. || The thickness runs along the axis.
exam: Draw the region, the axis and one slice. Write $R$ and $r$ as distances from the axis before you write the integral. Most lost points come from radii measured from the wrong line.
ex: Disk method || Find the volume when the region under $y=\sqrt x$ on $[0,4]$ is spun around the $x$-axis.
plan: Disks with $R=\sqrt x$.
st: $V=\pi\int_0^4(\sqrt x)^2\,dx=\pi\int_0^4x\,dx$. || Each slice is a disk of radius $\sqrt x$. || [[The disk method|8:8d:der-1]]
st: $=\pi\left[\frac{x^2}{2}\right]_0^4=8\pi\approx25.1$. || FTC 2. || [[FTC part 2|6:6b:thm-1]]
chk: That's the number the disks above close in on. ✓
ex: Washers, two axes || $R$ is the region between $y=x$ and $y=x^2$. Find the volume when $R$ is spun around the $x$-axis, and around the line $y=-1$.
plan: Washers; outer radius from the curve farther from the axis.
st: On $[0,1]$, $x\ge x^2$. Around the $x$-axis: $R=x$, $r=x^2$. || The line is farther from the axis. || [[Washers|8:8d:der-1]]
st: $V=\pi\int_0^1\left(x^2-x^4\right)dx=\pi\left(\frac13-\frac15\right)=\frac{2\pi}{15}$. || Integrate term by term. || [[Power rule for integrals|6:6c:pf-power]]
st: Around $y=-1$: $R=x-(-1)=x+1$ and $r=x^2+1$. || Distances from $y=-1$. || [[Rotating about another line|8:8d:pf-axis]]
st: $V=\pi\int_0^1\left[(x+1)^2-(x^2+1)^2\right]dx=\pi\int_0^1\left(2x-x^2-x^4\right)dx=\pi\left(1-\frac13-\frac15\right)=\frac{7\pi}{15}$. || Expand and integrate. || [[Power rule for integrals|6:6c:pf-power]]
chk: Moving the axis farther away makes every washer wider, so the second volume is bigger. ✓
ex: Known cross-sections || The base of a solid is the region under $y=\sqrt x$ on $[0,4]$. Cross-sections perpendicular to the $x$-axis are squares. Find the volume. What if they were semicircles?
plan: The side of each square is the height of the region.
st: Side $s=\sqrt x$, so $A(x)=x$. || A square's area is $s^2$. || [[Known cross-sections|8:8d:der-1]]
st: $V=\int_0^4x\,dx=8$. || Integrate the area. || [[Known cross-sections|8:8d:der-1]]
st: Semicircles with diameter $\sqrt x$: $A(x)=\frac\pi8x$, so $V=\frac\pi8\cdot8=\pi$. || A semicircle with diameter $s$ has area $\frac12\pi\left(\frac s2\right)^2$. || [[Known cross-sections|8:8d:der-1]]
chk: A semicircle with diameter $s$ is smaller than a square with side $s$, and $\pi<8$. ✓
ap: "$V=\pi\int_0^1\left[(x+1)^2-(x^2+1)^2\right]dx=\frac{7\pi}{15}$."
link: Back to Topic 3: the region and its intersection points come first, just as for area.
link: Ahead to Topic 5: arc length is the same recipe with a different slice.
quiz: The region under $y=2$ on $[0,3]$ is spun around the $x$-axis. Its volume is || $6\pi$ || *$12\pi$ || $18\pi$ || $36\pi$ || A cylinder: $\pi\int_0^32^2\,dx=12\pi$.
myth: "A washer's volume is $\pi(R-r)^2\,dx$." || You take the difference of the radii and treat it like a radius. || A washer is a big disk with a small disk removed: $\pi R^2-\pi r^2$. A ring $1$ unit thick near the axis has much less area than one far from it, and $\pi(R-r)^2$ can't tell them apart.
myth: "When the axis is $y=-1$, the radius is still $f(x)$." || The formula you memorized says $R=f(x)$. || The radius is the distance from the axis: $f(x)+1$ for $y=-1$. Draw the slice and measure.
sum: Cross-sections: $V=\int A(x)\,dx$. ¶ Disks: $\pi\int R^2$. Washers: $\pi\int(R^2-r^2)$. ¶ Radii are distances from the axis. ¶ Vertical axis: slice horizontally and integrate in $y$.
check: Without computing: which has more volume, spinning $y=x$ on $[0,1]$ around the $x$-axis, or spinning $y=1$ on $[0,1]$? || Spinning $y=1$ gives a cylinder; spinning $y=x$ gives a cone inside it, which is smaller (exactly a third of the cylinder).
check: Why does a volume slice have the form (area of its face) $\times$ (thickness)? || Over a tiny thickness, the cross-section barely changes, so the slice is nearly a flat prism or cylinder, whose volume is base area times height.

### 8e
book: 6.5 Length of Curves
line: A tiny piece of curve is the hypotenuse of a tiny right triangle. Add them up.
goal: Set up the arc length of $y=f(x)$ ¶ Evaluate it exactly when the algebra allows ¶ Evaluate it with a calculator otherwise ¶ Use the version for $x=g(y)$
words: arc length || the length of a curve between two points
words: smooth || $f'$ is continuous, so the curve has no corners or breaks
ih: A curve made of tiny segments
ip: Zoom in on a smooth curve and it looks straight. So break the curve into many tiny pieces and treat each one as a straight segment. ¶ Each segment is the hypotenuse of a right triangle with legs $\Delta x$ and $\Delta y$. Pythagoras gives its length, and adding the lengths gives an integral.
box: Arc length from the Pythagorean theorem || If $f'$ is continuous on $[a,b]$, the length of $y=f(x)$ from $x=a$ to $x=b$ is ¶ $\displaystyle L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx$. ¶ For $x=g(y)$ from $y=c$ to $y=d$: $\displaystyle L=\int_c^d\sqrt{1+[g'(y)]^2}\,dy$.
id: der-2
prf: A tiny piece of the curve is nearly a straight segment: the hypotenuse of a right triangle with legs $\Delta x$ and $\Delta y$. || Local linearity.
prf: Its length is $\sqrt{(\Delta x)^2+(\Delta y)^2}=\sqrt{1+\left(\frac{\Delta y}{\Delta x}\right)^2}\,\Delta x$. || Factor $\Delta x$ out of the root.
prf: As the pieces shrink, $\frac{\Delta y}{\Delta x}\to f'(x)$, so the sum becomes $\int_a^b\sqrt{1+[f'(x)]^2}\,dx$. || [[The MVT|5:5a:thm-1]] makes $\frac{\Delta y}{\Delta x}$ exactly $f'(c_i)$ on each piece.
prf: The same triangle, with $\Delta x$ and $\Delta y$ both coming from time $t$, gives the parametric formula in Unit 9. || Swap the roles of the variables.
exam: Most arc lengths need a calculator. Full credit needs the integral written out, then the value. The exact ones on tests are built so that $1+[f'(x)]^2$ is a perfect square or a simple power.
ex: An exact arc length || Find the length of $y=\frac23x^{3/2}$ from $x=0$ to $x=3$.
plan: $f'(x)=x^{1/2}$, so $1+[f'(x)]^2=1+x$.
st: $f'(x)=\frac23\cdot\frac32x^{1/2}=\sqrt x$. || Bring the power down and subtract $1$. || [[The power rule|2:2c:der-0]]
st: $L=\int_0^3\sqrt{1+x}\,dx$. || Substitute into the formula. || [[Arc length|8:8e:der-2]]
st: $=\left[\frac23(1+x)^{3/2}\right]_0^3=\frac23(8-1)=\frac{14}{3}$. || $u=1+x$. || [[$u$-substitution|6:6d:der-1]]
chk: The straight line from $(0,0)$ to $(3,2\sqrt3)$ has length $\sqrt{9+12}\approx4.58$, a bit less than $\frac{14}{3}\approx4.67$. ✓
ex: With a calculator || Find the length of $y=x^2$ from $x=0$ to $x=1$.
plan: Set up, then evaluate numerically.
st: $f'(x)=2x$, so $L=\int_0^1\sqrt{1+4x^2}\,dx$. || Square the derivative, not the function. || [[Arc length|8:8e:der-2]]
st: $L\approx1.479$. || A calculator's numerical integral. || [[Arc length|8:8e:der-2]]
chk: The chord from $(0,0)$ to $(1,1)$ is $\sqrt2\approx1.414$, a bit shorter. ✓
ap: "$L=\int_0^1\sqrt{1+(2x)^2}\,dx\approx1.479$."
link: Back to Unit 4: local linearity is why a tiny piece of curve is nearly straight.
link: Ahead to Unit 9: the parametric arc length $\int\sqrt{(x')^2+(y')^2}\,dt$ comes from the same triangle.
quiz: Which integral gives the length of $y=\sin x$ from $0$ to $\pi$? || $\int_0^\pi\sqrt{1+\sin^2x}\,dx$ || *$\int_0^\pi\sqrt{1+\cos^2x}\,dx$ || $\int_0^\pi(1+\cos x)\,dx$ || $\int_0^\pi\sqrt{1+\cos x}\,dx$ || The formula uses the square of the derivative: $(\cos x)^2$.
myth: "Arc length is $\int\sqrt{1+f(x)^2}\,dx$." || You remember a square and a square root. || The triangle's legs are $dx$ and $dy$, so the slope $f'(x)$ goes inside, not the height. A horizontal line high above the axis has plenty of height but no extra length.
myth: "$\sqrt{1+[f'(x)]^2}=1+f'(x)$." || Square roots of sums feel like they should split. || $\sqrt{a^2+b^2}\ne a+b$. The legs of a $3$-$4$-$5$ triangle add to $7$, not $5$.
sum: $L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx$. ¶ It comes from Pythagoras on tiny segments. ¶ The derivative goes inside, squared. ¶ Most arc lengths are done with a calculator.
check: Why is the arc length of $y=f(x)$ from $a$ to $b$ always at least $b-a$? || The integrand $\sqrt{1+(f')^2}$ is always at least $1$. A curve is never shorter than the horizontal distance it spans.
check: What is the arc length of $y=3x+1$ from $x=0$ to $x=2$, without the formula? || It's a straight segment from $(0,1)$ to $(2,7)$: $\sqrt{4+36}=\sqrt{40}=2\sqrt{10}$. The formula gives $\int_0^2\sqrt{10}\,dx$, the same.

## 9
book: Chapter 11 (11.1–11.4, 11.6, 11.7)
q: A thrown ball, a planet's orbit, a spiral: some paths aren't graphs of $y=f(x)$. How do you describe a path that loops back on itself, and how do you find its slope, speed, length and the area it encloses?
map: Parametric equations give a point's position as a function of time, so a path can loop, cross itself and change direction. You find slopes and concavity with the chain rule (Topic 1), then speed, distance and motion with vectors (Topic 2). Polar coordinates describe a point by its distance and angle from the origin; slopes of polar curves come from treating them as parametric curves (Topic 3). Areas in polar are built from thin wedges instead of rectangles (Topic 4).
group: Parametric curves and motion || 9a 9b
group: Polar curves || 9c 9d
notap: Background in your book: 11.5 Vectors in the Plane (components and length) supports Topic 2. Its other tools, such as dot products, aren't on the AP exam.
link: Back to Unit 3: the parametric slope is the chain rule. The polar slope uses the product rule on $x=r\cos\theta$, $y=r\sin\theta$.
link: Back to Unit 4: motion along a line becomes motion in the plane. Velocity and acceleration are now vectors, and speed is a length.
link: Back to Unit 8: arc length uses the same Pythagorean triangle, and polar area is the same slice-and-add recipe with wedges.

### 9a
book: 11.1 Parametric Equations · 11.2 Calculus with Parametric Equations
line: When $x$ and $y$ both depend on $t$, the slope is $\frac{dy/dt}{dx/dt}$.
goal: Read a parametric curve: where it is, when, and in which direction ¶ Find $\frac{dy}{dx}$ and the tangent line at a value of $t$ ¶ Find horizontal and vertical tangents ¶ Find $\frac{d^2y}{dx^2}$ and use it for concavity
words: parametric equations || $x=x(t)$, $y=y(t)$: both coordinates given as functions of a parameter $t$
words: parameter || the input $t$, often time
words: orientation || the direction the point moves as $t$ increases
words: eliminating the parameter || combining the two equations into one equation in $x$ and $y$
ih: Where and when
ip: A graph $y=f(x)$ says where the curve is. Parametric equations also say when the point is at each place and which way it's going. The path $x=\cos t$, $y=\sin t$ is the unit circle traced counterclockwise; $x=\cos2t$, $y=\sin2t$ is the same circle, traced twice as fast. ¶ The calculus questions are the familiar ones: how steep is the path, and which way does it bend? The new part is that every derivative starts as a derivative with respect to $t$.
box: Reading a parametric curve || To plot: make a table of $t$, $x$, $y$ and connect the points in order of $t$; mark the direction. ¶ To eliminate the parameter: solve one equation for $t$ and substitute, or use an identity such as $\cos^2t+\sin^2t=1$. The result shows the shape but loses the timing and direction.
id: pf-param
prf: Each $t$ gives one point $(x(t),y(t))$, and increasing $t$ moves the point along the path. || The definition.
prf: $x=2\cos t$, $y=3\sin t$: $\left(\frac x2\right)^2+\left(\frac y3\right)^2=\cos^2t+\sin^2t=1$, an ellipse. At $t=0$ it's at $(2,0)$; at $t=\frac\pi2$, at $(0,3)$: counterclockwise. || Use the identity, then check two times for direction.
prf: Many different parametrizations give the same shape, so the equation in $x$ and $y$ can't recover the timing. || $\cos2t$ and $\cos t$ trace the same circle.
box: Parametric slope $\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$ || If $x(t)$ and $y(t)$ are differentiable and $\frac{dx}{dt}\ne0$, ¶ $\displaystyle\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$. ¶ Horizontal tangent: $\frac{dy}{dt}=0$ and $\frac{dx}{dt}\ne0$. Vertical tangent: $\frac{dx}{dt}=0$ and $\frac{dy}{dt}\ne0$.
id: der-0
prf: Both $x$ and $y$ depend on $t$. Chain rule: $\frac{dy}{dt}=\frac{dy}{dx}\cdot\frac{dx}{dt}$. || [[The chain rule|3:3a:der-0]]
prf: Divide (when $\frac{dx}{dt}\ne0$): $\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$. || Solve for the slope.
prf: In words: in a tiny time, the point moves $dx$ across and $dy$ up, and the slope is their ratio. || Rise over run.
prf: If both $\frac{dx}{dt}$ and $\frac{dy}{dt}$ are $0$, the formula says nothing; look at a limit or at the curve. || $\frac00$ is not a slope.
box: The second derivative $\frac{d^2y}{dx^2}$ || $\displaystyle\frac{d^2y}{dx^2}=\frac{\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)}{dx/dt}$. ¶ Find $\frac{dy}{dx}$ as a function of $t$, differentiate it with respect to $t$, then divide by $\frac{dx}{dt}$.
id: der-1
prf: $\frac{d^2y}{dx^2}$ means the derivative of $\frac{dy}{dx}$ with respect to $x$. || The definition of the second derivative.
prf: But $\frac{dy}{dx}$ is written in terms of $t$. Apply the parametric slope rule to the function $\frac{dy}{dx}$ in place of $y$. || [[Parametric slope|9:9a:der-0]]
prf: You divide by $\frac{dx}{dt}$ because you need the change per unit of $x$, not per unit of $t$. || The same chain rule step as before.
exam: A common error is to divide by $\frac{dx}{dt}$ in the first derivative and forget to divide again in the second. Another is to take $\frac{y''(t)}{x''(t)}$, which doesn't measure anything.
ex: Slope, tangent line and special tangents || For $x=t^2$, $y=t^3-3t$: find the tangent line at $t=2$, and every point with a horizontal or vertical tangent.
plan: Differentiate both, divide, and look at where each derivative is $0$.
st: $\frac{dx}{dt}=2t$, $\frac{dy}{dt}=3t^2-3$, so $\frac{dy}{dx}=\frac{3t^2-3}{2t}$. || Differentiate each coordinate. || [[Parametric slope|9:9a:der-0]]
st: At $t=2$: point $(4,2)$, slope $\frac{9}{4}$. Tangent: $y-2=\frac94(x-4)$. || Point-slope form. || [[Tangent lines|2:2c:pf-tan]]
st: Horizontal: $3t^2-3=0$, $t=\pm1$, where $\frac{dx}{dt}=\pm2\ne0$. Points $(1,-2)$ and $(1,2)$. || Rise is $0$, run is not. || [[Parametric slope|9:9a:der-0]]
st: Vertical: $2t=0$, $t=0$, where $\frac{dy}{dt}=-3\ne0$. Point $(0,0)$. || Run is $0$, rise is not. || [[Parametric slope|9:9a:der-0]]
chk: The curve passes through $(1,2)$ at $t=-1$ and through $(1,-2)$ at $t=1$; between them it swings left to the origin, where it goes straight down for an instant. ✓
ex: Concavity || For the same curve, find $\frac{d^2y}{dx^2}$ and decide whether it is concave up or down at $t=2$.
plan: Differentiate $\frac{dy}{dx}$ with respect to $t$, then divide by $\frac{dx}{dt}$.
st: $\frac{dy}{dx}=\frac32t-\frac32t^{-1}$, so $\frac{d}{dt}\left(\frac{dy}{dx}\right)=\frac32+\frac32t^{-2}$. || Split the fraction first; the power rule is easier than the quotient rule. || [[The power rule|2:2c:der-0]]
st: $\frac{d^2y}{dx^2}=\frac{\frac32\left(1+t^{-2}\right)}{2t}=\frac{3(t^2+1)}{4t^3}$. || Divide by $\frac{dx}{dt}=2t$. || [[The second derivative|9:9a:der-1]]
st: At $t=2$: $\frac{3\cdot5}{32}=\frac{15}{32}>0$, so concave up. || The sign gives concavity. || [[Concavity|5:5c:pf-conc]]
chk: For $t>0$ the result is positive, and for $t<0$ negative. The two halves of the curve, $t>0$ and $t<0$, bend opposite ways. ✓
ap: "$\frac{dy}{dx}=\frac{dy/dt}{dx/dt}=\frac{3t^2-3}{2t}$. At $t=2$, $\frac{dy}{dx}=\frac94$, so the tangent line is $y-2=\frac94(x-4)$."
link: Back to Unit 3: the slope formula is the chain rule solved for $\frac{dy}{dx}$.
link: Back to Unit 5: concavity comes from the sign of $\frac{d^2y}{dx^2}$.
link: Ahead to Topic 3: a polar curve is a parametric curve with parameter $\theta$.
quiz: $x=e^t$, $y=t^2$. What is $\frac{dy}{dx}$ at $t=0$? || $2$ || $1$ || *$0$ || undefined || $\frac{dy}{dt}=2t=0$ and $\frac{dx}{dt}=e^0=1$, so the slope is $\frac01=0$.
myth: "$\frac{d^2y}{dx^2}=\frac{y''(t)}{x''(t)}$." || The first derivative was a ratio of $t$-derivatives, so the second seems like it should be too. || You need the rate of change of the slope per unit of $x$. Differentiate $\frac{dy}{dx}$ with respect to $t$, then divide by $\frac{dx}{dt}$.
myth: "Eliminating the parameter tells you everything." || You get an ordinary equation you know how to graph. || You lose when and which way. A particle on $x^2+y^2=1$ could go around once, twice, or back and forth.
sum: $\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$. ¶ Horizontal tangent: $y'(t)=0$, $x'(t)\ne0$. Vertical: $x'(t)=0$, $y'(t)\ne0$. ¶ $\frac{d^2y}{dx^2}=\frac{d}{dt}\left(\frac{dy}{dx}\right)\Big/\frac{dx}{dt}$. ¶ Parametric equations carry time and direction.
check: At some instant a particle has $\frac{dx}{dt}=0$ and $\frac{dy}{dt}=3$. Describe its motion. || Moving straight up at speed $3$. The path has a vertical tangent there.
check: Why does a parametric description carry more information than a picture of the path? || It also says when and in which direction the point passes each place. The same path traced fast, slow or backwards has different parametric equations.

### 9b
book: 11.2 Calculus with Parametric Equations · 11.6 Calculus of Vector-Valued Functions · 11.7 Two-Dimensional Motion
line: Velocity is the vector $\langle x',y'\rangle$. Its length is the speed, and the integral of speed is distance.
goal: Find velocity, acceleration and speed of a particle in the plane ¶ Find the length of a parametric curve ¶ Find position from velocity and a starting point ¶ Integrate a vector-valued function
words: vector-valued function || $\vec r(t)=\langle x(t),y(t)\rangle$, a position given as a vector
words: velocity vector || $\vec v(t)=\langle x'(t),y'(t)\rangle$; it points along the path, in the direction of motion
words: acceleration vector || $\vec a(t)=\langle x''(t),y''(t)\rangle$
words: speed || $|\vec v(t)|=\sqrt{x'(t)^2+y'(t)^2}$, the length of the velocity vector
words: arc length || $\int_a^b\sqrt{x'(t)^2+y'(t)^2}\,dt$, the distance traveled along the path
ih: Two motions at once
ip: A particle in the plane moves sideways and up at the same time. Each coordinate has its own velocity, just like the motion on a line in Unit 4. Put the two together as a vector $\langle x'(t),y'(t)\rangle$ and you have the velocity in the plane. ¶ How fast is it going? The two parts are perpendicular, so they combine like the legs of a right triangle. Moving $3$ east and $4$ north each second is a speed of $5$.
box: Speed and arc length in the plane || Speed: $\displaystyle|\vec v(t)|=\sqrt{x'(t)^2+y'(t)^2}$. ¶ Distance traveled from $t=a$ to $t=b$ (the arc length, if the path isn't retraced): $\displaystyle\int_a^b\sqrt{x'(t)^2+y'(t)^2}\,dt$.
id: der-2
prf: In a tiny time $dt$, the point moves $dx=x'(t)\,dt$ across and $dy=y'(t)\,dt$ up. || Local linearity in each coordinate.
prf: By Pythagoras, the distance moved is $\sqrt{dx^2+dy^2}=\sqrt{x'(t)^2+y'(t)^2}\,dt$. || [[Arc length|8:8e:der-2]] uses the same triangle.
prf: So speed (distance per unit time) is $\sqrt{x'^2+y'^2}$, and total distance traveled is $\int_a^b\sqrt{x'^2+y'^2}\,dt$. || Add the tiny distances.
prf: With $x=t$, the formula becomes $\int\sqrt{1+y'(x)^2}\,dx$, the Unit 8 formula. || A graph is a special parametric curve.
box: Velocity, acceleration and position as vectors || $\vec v(t)=\langle x'(t),y'(t)\rangle$ and $\vec a(t)=\langle x''(t),y''(t)\rangle$. ¶ Position from velocity: $\displaystyle\langle x(b),y(b)\rangle=\left\langle x(a)+\int_a^bx'(t)\,dt,\;y(a)+\int_a^by'(t)\,dt\right\rangle$. ¶ Vectors are differentiated and integrated one component at a time.
id: pf-vec
prf: Each coordinate is a motion along a line, so its derivative is its velocity. || [[Position, velocity, acceleration|4:4b:pf-pva]]
prf: The vector $\langle x',y'\rangle$ points along the path because its slope is $\frac{y'}{x'}=\frac{dy}{dx}$. || [[Parametric slope|9:9a:der-0]]
prf: Each coordinate's position is its start plus the integral of its velocity. || [[Position from velocity|8:8b:pf-motion]]
exam: "Find the position at $t=b$" needs both starting coordinates. "Find the speed" means a number, the length of the velocity vector. "Is the particle moving up or down?" means the sign of $y'(t)$; "left or right?" means the sign of $x'(t)$.
ex: Speed and length || $x=t^2$, $y=\frac23t^3$ for $0\le t\le\sqrt3$. Find the speed at $t=1$ and the length of the path.
plan: Differentiate, use the speed formula, then integrate it.
st: $x'(t)=2t$, $y'(t)=2t^2$. At $t=1$: speed $=\sqrt{4+4}=2\sqrt2$. || Length of the velocity vector. || [[Speed|9:9b:der-2]]
st: Speed in general: $\sqrt{4t^2+4t^4}=2t\sqrt{1+t^2}$ for $t\ge0$. || Factor $4t^2$ out of the root. || [[Speed|9:9b:der-2]]
st: $L=\int_0^{\sqrt3}2t\sqrt{1+t^2}\,dt=\left[\frac23(1+t^2)^{3/2}\right]_0^{\sqrt3}=\frac23(8-1)=\frac{14}{3}$. || $u=1+t^2$. || [[$u$-substitution|6:6d:der-1]]
chk: Since $x=t^2$, $y=\frac23x^{3/2}$, and $x$ runs from $0$ to $3$: this is the curve from the Unit 8 arc length example, and the answer matches. ✓
ex: Position and motion || A particle has $\vec v(t)=\langle2t,\cos(\pi t)\rangle$ and is at $(1,0)$ at $t=0$. Find its position at $t=2$, its speed and acceleration at $t=1$, and the distance it travels from $t=0$ to $t=2$.
plan: Integrate each component; evaluate $\vec v$ and $\vec a$ at $t=1$; integrate the speed.
st: $x(2)=1+\int_0^22t\,dt=1+4=5$. $y(2)=0+\int_0^2\cos(\pi t)\,dt=\left[\frac{\sin\pi t}{\pi}\right]_0^2=0$. Position $(5,0)$. || Start plus the integral, for each coordinate. || [[Position as a vector|9:9b:pf-vec]]
st: $\vec v(1)=\langle2,-1\rangle$, so the speed is $\sqrt5$. $\vec a(t)=\langle2,-\pi\sin\pi t\rangle$, so $\vec a(1)=\langle2,0\rangle$. || Differentiate each component. || [[Velocity and acceleration|9:9b:pf-vec]]
st: Distance $=\int_0^2\sqrt{4t^2+\cos^2(\pi t)}\,dt\approx4.36$. || A calculator integral of the speed. || [[Arc length|9:9b:der-2]]
chk: The particle moves $4$ units to the right, so a distance a bit more than $4$ makes sense: the up-and-down motion adds a little. ✓
ap: "Speed $=\sqrt{x'(1)^2+y'(1)^2}=\sqrt{2^2+(-1)^2}=\sqrt5$."
link: Back to Unit 4: each coordinate's velocity and acceleration work as they did on a line.
link: Back to Unit 8: the length formula is the Unit 8 arc length with time as the variable.
quiz: A particle has $\vec v(t)=\langle3,4t\rangle$. What is its speed at $t=1$? || $7$ || *$5$ || $\sqrt7$ || $25$ || $\sqrt{3^2+4^2}=5$. Speeds in perpendicular directions combine like the legs of a right triangle.
myth: "Speed is $x'(t)+y'(t)$." || Velocity has two parts, so add them. || The two parts are perpendicular, so they combine like the legs of a right triangle. Moving $3$ units east and $4$ units north each second is a speed of $5$, not $7$.
myth: "Arc length always equals distance traveled." || Both are lengths along the path. || If the particle goes over part of the path twice, the integral of speed counts it twice. That's the distance traveled, which can be more than the length of the path.
sum: $\vec v=\langle x',y'\rangle$, $\vec a=\langle x'',y''\rangle$. ¶ Speed $=\sqrt{x'^2+y'^2}$. ¶ Distance $=\int_a^b\sqrt{x'^2+y'^2}\,dt$. ¶ Position: start plus $\int$ of each velocity component.
check: Two particles go once around the same circle, one twice as fast as the other. How do their arc length integrals compare? || They give the same distance, one circumference. The faster particle's speed is doubled, but its time interval is halved.
check: Can a particle have speed $0$ while its acceleration is not $\vec 0$? || Yes. A ball thrown straight up has speed $0$ at the top, but gravity still accelerates it downward.

### 9c
book: 11.3 Polar Coordinates · 11.4 Calculus in Polar Coordinates
line: A polar curve is a parametric curve with parameter $\theta$: $x=r\cos\theta$, $y=r\sin\theta$.
goal: Convert between polar and rectangular coordinates ¶ Sketch basic polar curves ¶ Find $\frac{dy}{dx}$ on a polar curve ¶ Interpret $\frac{dr}{d\theta}$ as moving toward or away from the origin
words: polar coordinates || $(r,\theta)$: distance $r$ from the origin (the pole) and angle $\theta$ from the positive $x$-axis
words: pole || the origin, where $r=0$
words: negative $r$ || the point is plotted in the opposite direction from angle $\theta$
words: $\frac{dr}{d\theta}$ || how fast the distance from the origin changes as $\theta$ increases
ih: Distance and direction
ip: To tell someone where something is, you can say "3 blocks east and 4 blocks north" or "5 blocks away, a bit north of east". The second way is polar coordinates. ¶ Curves built around a center are simple in polar. $r=2$ is a circle. $r=1+\cos\theta$ is a heart-shaped cardioid. $r=\cos2\theta$ is a four-petal rose. And since $x=r\cos\theta$ and $y=r\sin\theta$, a polar curve is a parametric curve whose parameter is the angle.
box: Polar to rectangular || $x=r\cos\theta$, $y=r\sin\theta$. ¶ Back: $r^2=x^2+y^2$ and $\tan\theta=\frac yx$ (pick the $\theta$ in the right quadrant).
id: pf-polar
prf: Drop a perpendicular from the point to the $x$-axis: a right triangle with hypotenuse $r$ and angle $\theta$. || Right-triangle trig.
prf: Its legs are $r\cos\theta$ and $r\sin\theta$, and Pythagoras gives $x^2+y^2=r^2$. || The definitions of sine and cosine.
prf: $\tan\theta=\frac yx$ doesn't tell quadrant I from III, or II from IV. Look at the signs of $x$ and $y$. || $\arctan$ only returns angles in $\left(-\frac\pi2,\frac\pi2\right)$.
prf: Example: $r=3\sin\theta$. Multiply by $r$: $x^2+y^2=3y$, a circle of radius $\frac32$ centered at $\left(0,\frac32\right)$. || Complete the square in $y$.
box: Polar slope $\frac{dy}{dx}$ || For $r=f(\theta)$, use $x=f(\theta)\cos\theta$ and $y=f(\theta)\sin\theta$: ¶ $\displaystyle\frac{dy}{dx}=\frac{dy/d\theta}{dx/d\theta}=\frac{f'(\theta)\sin\theta+f(\theta)\cos\theta}{f'(\theta)\cos\theta-f(\theta)\sin\theta}$.
id: pf-polslope
prf: A polar curve is a parametric curve with parameter $\theta$. || [[Parametric slope|9:9a:der-0]]
prf: $x$ and $y$ are products of $f(\theta)$ with $\cos\theta$ or $\sin\theta$, so differentiate each with the product rule. || [[The product rule|2:2e:der-1]]
prf: Horizontal tangent where $\frac{dy}{d\theta}=0$ and $\frac{dx}{d\theta}\ne0$; vertical where $\frac{dx}{d\theta}=0$ and $\frac{dy}{d\theta}\ne0$. || The same tests as for parametric curves.
box: Reading $\frac{dr}{d\theta}$ || If $\frac{dr}{d\theta}>0$ and $r>0$, the point moves away from the origin as $\theta$ increases; if $\frac{dr}{d\theta}<0$ and $r>0$, toward it. ¶ When $r<0$ the point is on the opposite side, so the distance is $|r|$: it moves away when $r$ and $\frac{dr}{d\theta}$ have the same sign.
id: pf-drdt
prf: The distance from the origin is $|r|$. || The definition of $r$.
prf: $|r|$ grows when $r$ is moving away from $0$: positive and increasing, or negative and decreasing. || Same signs mean moving away from $0$.
prf: $\frac{dr}{d\theta}$ is not the slope of the curve: it measures distance from the origin, not height. || [[Polar slope|9:9c:pf-polslope]] is a different formula.
exam: The AP exam often asks "is the curve moving toward or away from the origin at $\theta=\dots$?" Answer with the signs of $r$ and $\frac{dr}{d\theta}$, and say which is which.
ih: See it
viz: polar
cap: The cardioid $r=1+\cos\theta$. Drag $\beta$ to sweep around it from $\theta=0$.
guide: The blue curve is the cardioid $r=1+\cos\theta$. The green ray points at angle $\beta$; the shaded wedges fill the curve from $\theta=0$ up to $\beta$. || Drag $\beta$ slowly from $0$ to $2\pi$, or press Play, and watch where the ray meets the curve. || At $\beta=0$ the curve is $2$ units out; it pulls in to the origin at $\beta=\pi$ and comes back out. That's $\frac{dr}{d\theta}=-\sin\theta$: negative on $(0,\pi)$, positive on $(\pi,2\pi)$. || The sign of $\frac{dr}{d\theta}$ says toward or away: [[reading $\frac{dr}{d\theta}$|9:9c:pf-drdt]].
ex: Converting || Convert $\left(2,\frac{2\pi}3\right)$ to rectangular, and $(-3,3)$ to polar.
plan: Use the triangle both ways; watch the quadrant.
st: $x=2\cos\frac{2\pi}3=-1$, $y=2\sin\frac{2\pi}3=\sqrt3$: the point $(-1,\sqrt3)$. || $x=r\cos\theta$, $y=r\sin\theta$. || [[Polar to rectangular|9:9c:pf-polar]]
st: $r=\sqrt{9+9}=3\sqrt2$; $\tan\theta=-1$, and $(-3,3)$ is in quadrant II, so $\theta=\frac{3\pi}4$. || $\arctan(-1)=-\frac\pi4$ is in the wrong quadrant. || [[Polar to rectangular|9:9c:pf-polar]]
chk: $3\sqrt2\cos\frac{3\pi}4=3\sqrt2\cdot\left(-\frac{\sqrt2}2\right)=-3$. ✓
ex: Slope of a cardioid || Find the tangent line to $r=1+\cos\theta$ at $\theta=\frac\pi2$.
plan: Write $x$ and $y$ in $\theta$, differentiate both, divide.
st: $x=(1+\cos\theta)\cos\theta$, $y=(1+\cos\theta)\sin\theta$. || Polar to rectangular. || [[Polar to rectangular|9:9c:pf-polar]]
st: $\frac{dx}{d\theta}=-\sin\theta-2\sin\theta\cos\theta$ and $\frac{dy}{d\theta}=\cos\theta+\cos^2\theta-\sin^2\theta$. || The product rule on each. || [[Polar slope|9:9c:pf-polslope]]
st: At $\frac\pi2$: $\frac{dx}{d\theta}=-1$, $\frac{dy}{d\theta}=-1$, so $\frac{dy}{dx}=1$. The point is $r=1$: $(0,1)$. || Divide. || [[Parametric slope|9:9a:der-0]]
st: Tangent line: $y=x+1$. || Point-slope form. || [[Tangent lines|2:2c:pf-tan]]
chk: Both derivatives are $-1$: as $\theta$ passes $\frac\pi2$, the point heads down and to the left toward the origin, along a line of slope $1$. ✓
ex: Toward or away || For $r=1+\cos\theta$, is the curve moving toward or away from the origin at $\theta=\frac\pi3$?
plan: Check the signs of $r$ and $\frac{dr}{d\theta}$.
st: $r\left(\frac\pi3\right)=\frac32>0$ and $\frac{dr}{d\theta}=-\sin\frac\pi3=-\frac{\sqrt3}2<0$. || Evaluate both. || [[Reading $\frac{dr}{d\theta}$|9:9c:pf-drdt]]
st: $r$ is positive and decreasing, so the point is moving toward the origin. || Opposite signs. || [[Reading $\frac{dr}{d\theta}$|9:9c:pf-drdt]]
chk: The cardioid reaches the origin at $\theta=\pi$, so on the way there it must be closing in. ✓
ap: "At $\theta=\frac\pi3$, $r>0$ and $\frac{dr}{d\theta}<0$, so the curve is moving toward the origin."
link: Back to Unit 2: the product rule gives $\frac{dx}{d\theta}$ and $\frac{dy}{d\theta}$.
link: Ahead to Topic 4: the same picture, cut into wedges, gives polar area.
quiz: For $r=f(\theta)$, $\frac{dr}{d\theta}$ is || the slope of the curve || *the rate the distance from the origin changes || the $y$-coordinate || the area swept out || $\frac{dr}{d\theta}$ is about $r$, the distance from the origin. The slope needs $\frac{dy/d\theta}{dx/d\theta}$.
myth: "$\frac{dr}{d\theta}$ is the slope of a polar curve." || For $y=f(x)$, the derivative is the slope. || $r$ is a distance from the origin, not a height. The slope is $\frac{dy/d\theta}{dx/d\theta}$, which mixes $r$, $\frac{dr}{d\theta}$ and the angle.
myth: "$\theta=\arctan\frac yx$ always." || It's the formula. || $\arctan$ only returns angles between $-\frac\pi2$ and $\frac\pi2$. For points with $x<0$, add $\pi$.
sum: $x=r\cos\theta$, $y=r\sin\theta$, $r^2=x^2+y^2$. ¶ Slope: $\frac{dy/d\theta}{dx/d\theta}$, with the product rule. ¶ $r$ and $\frac{dr}{d\theta}$ with the same sign: moving away from the origin; opposite signs: toward.
check: On a polar curve, what does $r=0$ mean geometrically, and why does it matter for area? || The curve passes through the origin (the pole). Those $\theta$ values often mark where a petal or loop starts and ends, so they're the bounds of an area integral.
check: Where is the point $\left(-2,\frac\pi4\right)$? || Two units from the origin in the direction opposite to $\frac\pi4$: at $\left(-\sqrt2,-\sqrt2\right)$.

### 9d
book: 11.4 Calculus in Polar Coordinates
line: Polar area adds thin wedges: $A=\frac12\int_\alpha^\beta r^2\,d\theta$.
goal: Find the area inside a polar curve ¶ Find the right $\theta$ interval for a petal or loop ¶ Find the area between two polar curves ¶ Find intersection points to use as limits
words: sector || a slice of a circle between two radii; area $\frac12r^2\theta$
words: petal || one loop of a rose curve, traced between two zeros of $r$
ih: Wedges, not rectangles
ip: Rectangles fit regions under graphs. A polar region fans out from the origin, so slice it like a pizza: thin wedges, each with its point at the origin. ¶ A thin wedge is almost a sector of a circle, and a sector of radius $r$ and angle $\Delta\theta$ has area $\frac12r^2\Delta\theta$. Add the wedges and you have an integral.
box: Polar area from wedges || The area of the region bounded by $r=f(\theta)$ for $\alpha\le\theta\le\beta$ is ¶ $\displaystyle A=\frac12\int_\alpha^\beta r^2\,d\theta$.
id: der-3
prf: A circular sector with radius $r$ and angle $\theta$ has area $\frac12r^2\theta$: it's the fraction $\frac{\theta}{2\pi}$ of the full circle's area $\pi r^2$. || Proportion.
prf: On a polar curve, a thin wedge with angle $\Delta\theta$ has a nearly constant radius, so its area is about $\frac12r^2\Delta\theta$. || The radius barely changes over a thin wedge.
prf: Add the wedges and let them shrink: $A=\frac12\int_\alpha^\beta r^2\,d\theta$. The $\frac12$ comes from the sector formula, which is why you can't drop it. || [[From a limit of sums to an integral|6:6a:pf-rlim]]
prf: $r^2\ge0$ even where $r<0$, so the integral counts area, not signed area. || Squaring removes the sign.
ih: See it
viz: polar
cap: Drag $\beta$ to sweep wedges from $\theta=0$ to $\beta$. Each wedge is almost a sector with area $\frac12r^2\Delta\theta$, and the running total matches $\frac12\int_0^\beta r^2\,d\theta$.
guide: The shaded wedges fill the cardioid $r=1+\cos\theta$ from $\theta=0$ to the green ray at $\beta$. The second slider sets how many wedges make a full turn. The readout compares the wedge total with the exact integral and with the full area $\frac{3\pi}{2}$. || Leave $\beta$ near $2.2$ and drag the wedge slider from $6$ to $120$. Then press Play. || With few wedges the total is a little off; with $120$ it matches the integral to several decimals. Each wedge uses the radius at its middle angle. || More, thinner wedges turn the sum into $\frac12\int r^2\,d\theta$: [[polar area|9:9d:der-3]].
box: Area between two polar curves || If $R(\theta)\ge r(\theta)\ge0$ for $\alpha\le\theta\le\beta$, the area between them is ¶ $\displaystyle A=\frac12\int_\alpha^\beta\left(R^2-r^2\right)d\theta$. ¶ Find the limits by setting the two equations equal.
id: pf-polar2
prf: Each wedge of the outer curve minus the wedge of the inner one leaves a thin piece with area $\frac12\left(R^2-r^2\right)\Delta\theta$. || Subtract the sectors.
prf: Add the pieces. || [[Polar area|9:9d:der-3]]
prf: Not $\frac12\int(R-r)^2\,d\theta$: like a washer, you subtract the areas, not the radii. || [[Washers|8:8d:der-1]]
exam: Write the integral with its limits and the $\frac12$ before evaluating. Most region questions on the AP exam allow a calculator; the points are in the setup. Find where the curves cross by solving $R(\theta)=r(\theta)$, but check the origin too: two curves can both pass through it at different angles.
ex: Area of a cardioid || Find the area inside $r=1+\cos\theta$.
plan: It's traced once on $[0,2\pi]$; square and use $\cos^2\theta=\frac{1+\cos2\theta}{2}$.
st: $A=\frac12\int_0^{2\pi}\left(1+2\cos\theta+\cos^2\theta\right)d\theta$. || Square $r$. || [[Polar area|9:9d:der-3]]
st: Over a full turn, $\int\cos\theta\,d\theta=0$ and $\int\cos^2\theta\,d\theta=\pi$. || The half-angle identity. || [[Trig integrals|6:6c:pf-trig]]
st: $A=\frac12(2\pi+0+\pi)=\frac{3\pi}{2}$. || Add. || [[Polar area|9:9d:der-3]]
chk: That's the full-cardioid number in the readout above. ✓
ex: One petal || Find the area of one petal of $r=\cos2\theta$.
plan: A petal runs between two zeros of $r$.
st: $\cos2\theta=0$ at $\theta=\pm\frac\pi4$, and $r>0$ between them: one petal. || The petal starts and ends at the origin. || [[Polar area|9:9d:der-3]]
st: $A=\frac12\int_{-\pi/4}^{\pi/4}\cos^22\theta\,d\theta=\frac12\int_{-\pi/4}^{\pi/4}\frac{1+\cos4\theta}{2}\,d\theta=\frac12\cdot\frac\pi4=\frac\pi8$. || The half-angle identity; $\sin4\theta$ is $0$ at both ends. || [[Trig integrals|6:6c:pf-trig]]
chk: Four petals give $\frac\pi2$, and the curve fits inside the unit circle of area $\pi$. ✓
ex: Between two curves || Find the area inside $r=3\cos\theta$ and outside $r=1+\cos\theta$.
plan: Intersections, then outer squared minus inner squared.
st: $3\cos\theta=1+\cos\theta$ gives $\cos\theta=\frac12$, so $\theta=\pm\frac\pi3$. || The limits. || [[Area between two polar curves|9:9d:pf-polar2]]
st: $A=\frac12\int_{-\pi/3}^{\pi/3}\left[9\cos^2\theta-(1+\cos\theta)^2\right]d\theta=\frac12\int_{-\pi/3}^{\pi/3}\left(8\cos^2\theta-2\cos\theta-1\right)d\theta$. || Outer squared minus inner squared. || [[Area between two polar curves|9:9d:pf-polar2]]
st: $\int_{-\pi/3}^{\pi/3}8\cos^2\theta\,d\theta=\frac{8\pi}3+2\sqrt3$, $\int2\cos\theta\,d\theta=2\sqrt3$, $\int1\,d\theta=\frac{2\pi}3$. So $A=\frac12\cdot2\pi=\pi$. || Integrate each piece. || [[Trig integrals|6:6c:pf-trig]]
chk: The circle $r=3\cos\theta$ has area $\frac{9\pi}4\approx7.07$; the part outside the cardioid is $\pi\approx3.14$, a reasonable share. ✓
ap: "$A=\frac12\int_{-\pi/3}^{\pi/3}\left[(3\cos\theta)^2-(1+\cos\theta)^2\right]d\theta=\pi$."
link: Back to Unit 8: polar area is the slice-and-add recipe with wedges, and two curves work like washers.
link: Back to Unit 6: the half-angle identity is how $\cos^2\theta$ gets integrated.
quiz: The area inside $r=2$ from $\theta=0$ to $\theta=\frac\pi2$ is || $\frac\pi2$ || *$\pi$ || $2\pi$ || $4\pi$ || $\frac12\int_0^{\pi/2}4\,d\theta=\pi$: a quarter of a circle of radius $2$.
myth: "Polar area always runs from $0$ to $2\pi$." || A full turn seems to cover everything. || Many curves trace themselves fully in less than a full turn. $r=3\sin\theta$ traces its circle once on $[0,\pi]$, so going to $2\pi$ counts it twice. Find the $\theta$ range that traces the region exactly once.
myth: "Area between polar curves is $\frac12\int(R-r)^2\,d\theta$." || It looks like the one-curve formula with $R-r$ as the radius. || Each piece is a big wedge minus a small wedge, so you subtract the squares: $\frac12\int(R^2-r^2)\,d\theta$.
sum: $A=\frac12\int_\alpha^\beta r^2\,d\theta$. ¶ Limits: where the region starts and ends, often zeros of $r$. ¶ Between curves: $\frac12\int(R^2-r^2)\,d\theta$, with limits from the intersections. ¶ Don't drop the $\frac12$.
check: Where does the $\frac12$ in the polar area formula come from? || From the area of a sector: $\frac12r^2\theta$, the fraction $\frac{\theta}{2\pi}$ of $\pi r^2$.
check: Why can two polar curves meet at the origin without the equations $R(\theta)=r(\theta)$ showing it? || The origin is $r=0$ at any angle. One curve can reach it at one $\theta$ and the other at a different $\theta$, so setting the equations equal misses it.

## 10
book: Chapters 9 and 10
q: Can you add infinitely many numbers and get a finite answer? And can a function like $\sin x$ or $e^x$, which your calculator computes in an instant, be built from nothing but adding and multiplying?
map: An infinite series converges when its running totals settle on one number. The first tools are the $n$th term test and the geometric series (Topic 1). Then come tests that compare a series with one you understand: the integral test and $p$-series (Topic 2), the comparison tests (Topic 3), the alternating series test with its error bound (Topic 4), and the ratio test, with absolute and conditional convergence (Topic 5). The payoff is Taylor polynomials and their error (Topic 6), power series and where they converge (Topic 7), and the famous series and how to build new ones from them (Topic 8).
group: Does it converge? || 10a 10b 10c 10d 10e
group: Taylor and power series || 10f 10g 10h
notap: In your book but not on the AP exam: the root test (in 9.5). Sections 9.1 An Overview and 9.2 Sequences are background for Topic 1.
link: Back to Unit 1: a series is the limit of its partial sums, so convergence is a limit question.
link: Back to Unit 4: the tangent line is $P_1$. Taylor polynomials extend linearization to match curvature and beyond.
link: Back to Unit 6: the integral test turns a series into an improper integral, and power series can be integrated term by term.
link: Back to Unit 7: differentiating the series for $e^x$ term by term gives the same series back, so it solves $y'=y$.

### 10a
book: 9.3 Infinite Series · 9.4 The Divergence and Integral Tests
line: A series converges when its partial sums settle. Terms that don't shrink to $0$ make it diverge.
goal: Explain convergence with partial sums ¶ Use the $n$th term test for divergence, and know what it can't do ¶ Recognize a geometric series and find its sum ¶ Write a repeating decimal as a geometric series
words: sequence || a list $a_1,a_2,a_3,\dots$; it converges if $\lim_{n\to\infty}a_n$ exists
words: series || the sum $a_1+a_2+a_3+\cdots$, written $\sum a_n$
words: partial sum || $S_n=a_1+\dots+a_n$, the running total after $n$ terms
words: converges || the partial sums approach a finite number $S$, the sum of the series
words: diverges || the partial sums don't approach a finite number
words: geometric series || each term is the previous one times the same ratio $r$
ih: Adding forever
ip: Walk halfway to a wall, then half the remaining distance, then half again: $\frac12+\frac14+\frac18+\cdots$. You take infinitely many steps, never pass the wall, and the total distance is exactly $1$. ¶ That's what "the sum of a series" means: not adding forever, but asking where the running totals are heading. If they close in on one number, the series converges to it.
box: Convergence of a series || $\sum a_n$ converges to $S$ if its partial sums $S_n=a_1+\dots+a_n$ approach $S$: $\displaystyle\lim_{n\to\infty}S_n=S$. ¶ Otherwise it diverges. Two sequences are involved: the terms $a_n$ and the partial sums $S_n$. Don't mix them up.
id: pf-conv
prf: The sum of infinitely many numbers isn't defined by arithmetic. It's defined as a limit. || [[What a limit means|1:1a:pf-lim]]
prf: $S_n$ is a finite sum, so it's an ordinary number for each $n$. || Nothing infinite yet.
prf: The series converges exactly when that sequence of numbers has a limit. || The definition.
ih: See it
viz: partial
cap: Partial sums $S_n$ for $n=1$ to $N$. Convergent series settle onto their limit (dashed line). The harmonic series keeps creeping upward forever, even though its terms shrink to $0$.
guide: Each dot is a partial sum $S_n$; the dashed line is the sum, when there is one. The Series menu has five series; the slider sets how many terms, up to $200$, and Play runs it. || Start with $\sum\frac1{2^n}$, then try the harmonic series $\sum\frac1n$ and the last one, $1-1+1-\cdots$. Push $N$ to $200$ each time. || $\sum\frac1{2^n}$ flattens onto $1$ almost at once. The harmonic series flattens too, but never stops rising. $1-1+1-\cdots$ bounces between $1$ and $0$. || Converging means the dots settle on one value: [[convergence of a series|10:10a:pf-conv]].
box: $n$th term test for divergence || If $\lim_{n\to\infty}a_n\ne0$ (or the limit doesn't exist), then $\sum a_n$ diverges. ¶ If $\lim a_n=0$, the test says nothing.
id: thm-0
ph: Why it's true
prf: If you keep adding pieces that stay big (say, around $0.5$), the total grows by about $0.5$ each time and never settles. || The idea.
prf: If $S_n\to S$, then $S_{n-1}\to S$ too, so $a_n=S_n-S_{n-1}\to S-S=0$. || Each term is the difference of two partial sums.
prf: So convergence forces $a_n\to0$. Turned around: if $a_n\not\to0$, the series diverges. || The contrapositive.
break: The reverse is false. The harmonic series $\sum\frac1n$ has $a_n\to0$ but diverges (Topic 2).
exam: Check it first on any series: if $a_n\not\to0$, you're done. Never conclude convergence from $a_n\to0$; the AP exam treats that as a serious error.
box: Geometric series || $\displaystyle\sum_{n=0}^\infty ar^n=a+ar+ar^2+\cdots$ converges to $\displaystyle\frac{a}{1-r}$ when $|r|<1$, and diverges when $|r|\ge1$. ¶ In words: the sum is $\frac{\text{first term}}{1-\text{ratio}}$.
id: thm-1
ph: Why it's true
prf: $S_n=a+ar+\dots+ar^{n-1}$. Multiply by $r$: $rS_n=ar+\dots+ar^n$. || Shift every term one place.
prf: Subtract: $S_n-rS_n=a-ar^n$, so $S_n=\frac{a(1-r^n)}{1-r}$. || Everything in the middle cancels.
prf: If $|r|<1$, $r^n\to0$ and $S_n\to\frac{a}{1-r}$. || [[Limits at infinity|1:1d:pf-growth]]
prf: If $|r|\ge1$ (and $a\ne0$), $ar^n$ doesn't go to $0$, so the series diverges. || [[The $n$th term test|10:10a:thm-0]]
break: $r=1$: $a+a+a+\cdots$ grows forever. $r=-1$: the partial sums bounce between $a$ and $0$ and never settle.
exam: When the series starts at $n=1$ or has the ratio buried in it, write out the first two terms. The first term is $a$; the second divided by the first is $r$.
ex: Geometric sums || Find the sums: (a) $\sum_{n=0}^\infty5\left(\frac23\right)^n$; (b) $\sum_{n=1}^\infty\frac{3}{4^n}$; (c) $0.272727\ldots$ as a fraction.
plan: Find the first term and the ratio, check $|r|<1$, use $\frac{a}{1-r}$.
st: (a) $a=5$, $r=\frac23$: sum $=\frac{5}{1-2/3}=15$. || $|r|<1$. || [[Geometric series|10:10a:thm-1]]
st: (b) The first term ($n=1$) is $\frac34$; $r=\frac14$: sum $=\frac{3/4}{3/4}=1$. || Start where the series starts. || [[Geometric series|10:10a:thm-1]]
st: (c) $0.2727\ldots=\frac{27}{100}+\frac{27}{100^2}+\cdots$: $a=\frac{27}{100}$, $r=\frac1{100}$, sum $=\frac{27/100}{99/100}=\frac{27}{99}=\frac3{11}$. || Each pair of digits is $\frac1{100}$ of the one before. || [[Geometric series|10:10a:thm-1]]
chk: $3\div11=0.2727\ldots$ ✓
ex: The $n$th term test || Which of these does the $n$th term test settle? (a) $\sum\frac{2n^2}{3n^2+1}$; (b) $\sum\left(\frac54\right)^n$; (c) $\sum\frac1{n^2}$.
plan: Find the limit of the terms.
st: (a) $\frac{2n^2}{3n^2+1}\to\frac23\ne0$: diverges. || Leading terms. || [[Limits at infinity of rational functions|1:1d:der-1]]
st: (b) $\left(\frac54\right)^n\to\infty$: diverges. It's also geometric with $r>1$. || The terms grow. || [[The $n$th term test|10:10a:thm-0]]
st: (c) $\frac1{n^2}\to0$: the test says nothing. Another test is needed (it converges; Topic 2). || A zero limit is no information. || [[The $n$th term test|10:10a:thm-0]]
chk: Only divergence can come out of this test. ✓
ap: "Since $\lim_{n\to\infty}\frac{2n^2}{3n^2+1}=\frac23\ne0$, the series diverges by the $n$th term test."
link: Back to Unit 1: partial sums are a sequence, and convergence is its limit.
link: Ahead to Topic 5: the ratio test treats a series as "eventually geometric".
link: Ahead to Topic 8: $\frac1{1-x}=1+x+x^2+\cdots$ is a geometric series with $r=x$.
quiz: $\sum_{n=0}^\infty\frac{(-1)^n}{2^n}$ equals || $2$ || $\frac12$ || *$\frac23$ || It diverges || Geometric with $a=1$, $r=-\frac12$: $\frac{1}{1+1/2}=\frac23$.
myth: "If the terms go to $0$, the series converges." || Adding smaller and smaller amounts seems like it should level off. || The terms have to shrink fast enough. The harmonic series' terms go to $0$, but it still passes any number you name. It reaches $10$ after about $12{,}000$ terms.
myth: "An infinite sum of positive numbers has to be infinite." || Infinitely many positive pieces, each adding something. || The pieces can shrink fast enough that the total stays bounded: $\frac12+\frac14+\frac18+\cdots=1$. This is Zeno's paradox, resolved.
sum: Sum of a series $=\lim S_n$. ¶ $a_n\not\to0$: diverges. $a_n\to0$: no conclusion. ¶ Geometric: $\frac{a}{1-r}$ if $|r|<1$; diverges if $|r|\ge1$.
check: The terms of a series go to $0$. What can you conclude? || Nothing yet. It might converge ($\sum\frac1{n^2}$) or diverge ($\sum\frac1n$). You need another test.
check: What's the difference between the sequence $a_n$ and the series $\sum a_n$ converging? || The sequence converges if the terms approach a number. The series converges if the running totals do. $a_n=1$ is a convergent sequence, but $\sum1$ diverges.

### 10b
book: 9.4 The Divergence and Integral Tests
line: A series of positive, decreasing terms behaves like the integral of the matching function.
goal: State the conditions of the integral test and use it ¶ Know when $\sum\frac1{n^p}$ converges ¶ Explain why the harmonic series diverges ¶ Tell the value of an integral apart from the sum of the series
words: integral test || compare $\sum f(n)$ with $\int_1^\infty f(x)\,dx$
words: $p$-series || $\sum\frac1{n^p}$
words: harmonic series || $\sum\frac1n=1+\frac12+\frac13+\cdots$, the $p$-series with $p=1$
ih: Rectangles under a curve
ip: Draw rectangles of width $1$ and heights $a_1,a_2,a_3,\dots$. The series is their total area. If the heights come from a decreasing function $f$, the rectangles hug the area under $f$. ¶ So the series and the improper integral $\int_1^\infty f(x)\,dx$ are either both finite or both infinite. The integral is often easier to decide.
box: Integral test and $p$-series || If $f$ is positive, continuous and decreasing for $x\ge1$ with $f(n)=a_n$, then $\sum a_n$ and $\int_1^\infty f(x)\,dx$ both converge or both diverge. ¶ $p$-series: $\displaystyle\sum\frac1{n^p}$ converges if $p>1$ and diverges if $p\le1$.
id: thm-2
ph: Why it's true
prf: For decreasing $f$: $\int_1^{N+1}f\le a_1+\dots+a_N\le a_1+\int_1^Nf$. || Rectangles above, then below, the curve.
prf: If the improper integral is finite, the partial sums increase but stay bounded, so they converge. || Positive terms: the sums only go up.
prf: If it's infinite, the partial sums are pushed to infinity too. || The left inequality.
prf: For $p$-series, $\int_1^\infty x^{-p}\,dx$ is finite exactly when $p>1$; at $p=1$ it's $\ln x\to\infty$. || [[$p$-integrals|6:6g:pf-pint]]
break: Not decreasing: a function that's $0$ except for narrow spikes of height $1$ at each integer can have a finite integral, yet the series, which only samples the spikes, is $1+1+1+\cdots$.
exam: State all three conditions (positive, continuous, decreasing) before using the test. The test only says whether the series converges; the integral is not the sum.
box: The harmonic series diverges || $\displaystyle1+\frac12+\frac13+\frac14+\cdots=\infty$, even though $\frac1n\to0$.
id: pf-harm
prf: Group the terms: $\frac12$, then $\frac13+\frac14>\frac14+\frac14=\frac12$, then $\frac15+\dots+\frac18>4\cdot\frac18=\frac12$, and so on. || Each group of doubling length is worth more than $\frac12$.
prf: Infinitely many groups each worth more than $\frac12$ add to infinity. || The partial sums pass any number.
prf: It grows like $\ln n$: after $n$ terms, $S_n\approx\ln n+0.577$. || [[The integral test|10:10b:thm-2]] with $\int\frac1x\,dx=\ln x$.
ih: See it
viz: partial
cap: Compare the harmonic series with $\sum\frac1{n^2}$. Both have terms that go to $0$; only one settles.
guide: Pick a series from the menu and set the number of terms with the slider. || Choose the harmonic series and push $N$ to $200$. Then choose $\sum\frac1{n^2}$ and do the same. || The harmonic sum is about $5.9$ at $N=200$ and still rising; the $p=2$ sum flattens near $\frac{\pi^2}6\approx1.645$. || $p=1$ diverges, $p=2$ converges: [[the $p$-series rule|10:10b:thm-2]].
ex: Integral test || Does $\sum_{n=1}^\infty ne^{-n^2}$ converge?
plan: Check the conditions for $f(x)=xe^{-x^2}$, then integrate.
st: $f$ is positive and continuous for $x\ge1$, and $f'(x)=e^{-x^2}(1-2x^2)<0$ there, so it is decreasing. || The three conditions. || [[The product rule|2:2e:der-1]]
st: $\int_1^\infty xe^{-x^2}\,dx=\lim_{b\to\infty}\left[-\frac12e^{-x^2}\right]_1^b=\frac{1}{2e}$. || $u=x^2$. || [[Improper integrals|6:6g:pf-impdef]]
st: The integral is finite, so the series converges. || Both converge or both diverge. || [[The integral test|10:10b:thm-2]]
chk: The sum is not $\frac1{2e}\approx0.18$: the first term alone is $e^{-1}\approx0.37$. The test decides convergence, not the value. ✓
ex: $p$-series || Decide: (a) $\sum\frac1{\sqrt n}$; (b) $\sum\frac{1}{n\sqrt n}$; (c) $\sum\frac{1}{n\ln n}$ for $n\ge2$.
plan: Write each as $\frac1{n^p}$ when you can; otherwise use the integral test.
st: (a) $\frac1{\sqrt n}=\frac1{n^{1/2}}$, $p=\frac12\le1$: diverges. || Read off $p$. || [[$p$-series|10:10b:thm-2]]
st: (b) $\frac1{n\sqrt n}=\frac1{n^{3/2}}$, $p=\frac32>1$: converges. || Combine the powers. || [[$p$-series|10:10b:thm-2]]
st: (c) $\int_2^\infty\frac{dx}{x\ln x}=\lim_{b\to\infty}\big[\ln(\ln x)\big]_2^b=\infty$: diverges. || $u=\ln x$; the function is positive and decreasing for $x\ge2$. || [[The integral test|10:10b:thm-2]]
chk: $\frac1{n\ln n}$ is just a bit smaller than $\frac1n$, and it still diverges, even more slowly. ✓
ap: "$f(x)=xe^{-x^2}$ is positive, continuous and decreasing for $x\ge1$, and $\int_1^\infty xe^{-x^2}dx=\frac1{2e}$ converges, so $\sum ne^{-n^2}$ converges by the integral test."
link: Back to Unit 6: the integral test rests on improper $p$-integrals.
link: Ahead to Topic 3: $p$-series are the usual yardsticks for comparison.
quiz: Which series converges? || $\sum\frac1{n^{0.99}}$ || $\sum\frac1{\sqrt[3]n}$ || *$\sum\frac{1}{n^{1.01}}$ || $\sum\frac1n$ || Only $p=1.01>1$. The others have $p\le1$.
myth: "The integral test gives the sum: $\sum a_n=\int_1^\infty f(x)\,dx$." || Both measure area. || They have the same fate, not the same value. $\int_1^\infty\frac{dx}{x^2}=1$, but $\sum\frac1{n^2}=\frac{\pi^2}6\approx1.645$.
myth: "$\sum\frac1n$ converges because its terms get tiny." || The terms do get tiny. || Tiny isn't enough. Grouping the terms gives infinitely many pieces each worth more than $\frac12$.
sum: Integral test: $f$ positive, continuous, decreasing; $\sum f(n)$ and $\int_1^\infty f$ share their fate. ¶ $\sum\frac1{n^p}$: converges if $p>1$, diverges if $p\le1$. ¶ The harmonic series diverges.
check: $\sum\frac{1}{n^{1.0001}}$ converges but $\sum\frac1n$ diverges. Why can such a tiny change matter? || $p=1$ is the exact boundary where the area under $\frac{1}{x^p}$ goes from infinite ($\ln x$ grows forever) to finite. Any power above $1$, however slightly, shrinks fast enough in the long run.
check: Why must $f$ be decreasing for the integral test? || The rectangles trap the area only if each one is above the curve on one side and below on the other. A function that wiggles can have an integral that says nothing about its values at the integers.

### 10c
book: 9.5 The Ratio, Root, and Comparison Tests
line: Compare an unfamiliar series of positive terms with one you know.
goal: Use the direct comparison test with the right inequality ¶ Use the limit comparison test ¶ Choose the series to compare with ¶ Justify a comparison in writing
words: direct comparison || $0\le a_n\le b_n$ for every $n$ (from some point on)
words: limit comparison || $\lim\frac{a_n}{b_n}=c$ with $0<c<\infty$
words: dominant term || the part of a formula that matters for large $n$
ih: Is it bigger or smaller?
ip: The partial sums of a positive series only go up. If they're stuck under a ceiling, they have to settle; if they're pushed by a series that goes to infinity, they go too. ¶ So the question is: what familiar series does this one look like for large $n$? $\frac{1}{n^2+5}$ looks like $\frac1{n^2}$. $\frac{n+1}{n^3-2}$ looks like $\frac{n}{n^3}=\frac1{n^2}$. Keep the biggest power on top and on the bottom, and you have your comparison.
box: Comparison and limit comparison tests || Direct: if $0\le a_n\le b_n$ and $\sum b_n$ converges, then $\sum a_n$ converges. If $0\le b_n\le a_n$ and $\sum b_n$ diverges, then $\sum a_n$ diverges. ¶ Limit: if $a_n,b_n>0$ and $\displaystyle\lim_{n\to\infty}\frac{a_n}{b_n}=c$ with $0<c<\infty$, the two series both converge or both diverge.
id: thm-3
ph: Why it's true
prf: If $0\le a_n\le b_n$ and $\sum b_n=B$, the partial sums of $\sum a_n$ increase and stay below $B$, so they converge. || An increasing sequence with a ceiling converges.
prf: If $a_n\ge b_n\ge0$ and the partial sums of $\sum b_n$ go to infinity, so do those of $\sum a_n$. || They're bigger.
prf: If $\frac{a_n}{b_n}\to c>0$, then eventually $\frac c2b_n<a_n<2cb_n$, and direct comparison works in both directions. || The two series are scaled copies, roughly.
break: Positivity matters: $-n\le\frac{1}{n^2}$, and $\sum(-n)$ diverges, but that says nothing about $\sum\frac{1}{n^2}$. Direction matters too: being smaller than a divergent series ($\frac{1}{n^2}<\frac1n$) proves nothing.
exam: Name the comparison series, say whether it converges and why, and state the inequality or compute the limit. "It's like $\frac1{n^2}$" is not a justification.
box: Choosing what to compare with || Drop everything but the dominant terms: $\frac{3n^2+1}{n^4-n}\approx\frac{3n^2}{n^4}=\frac3{n^2}$. ¶ Use direct comparison when the inequality is easy and points the right way. Otherwise use limit comparison: it doesn't care which way the inequality goes.
id: pf-pick
prf: For large $n$, lower powers are tiny next to the highest power. || [[Limits at infinity of rational functions|1:1d:der-1]]
prf: $\frac1{n^2-5}$ is bigger than $\frac1{n^2}$, so direct comparison with a convergent series fails. But $\frac{1/(n^2-5)}{1/n^2}\to1$, so limit comparison works. || The inequality points the wrong way.
prf: Slow functions help: $\ln n\ge1$ for $n\ge3$, and $\ln n<\sqrt n$ for all $n$. || [[Growth rates|1:1d:pf-growth]]
ex: Direct comparison || Decide: (a) $\sum\frac1{n^2+5}$; (b) $\sum_{n\ge3}\frac{\ln n}{n}$.
plan: Find a familiar series and an inequality that points the useful way.
st: (a) $0<\frac{1}{n^2+5}<\frac1{n^2}$, and $\sum\frac1{n^2}$ converges ($p=2$). So it converges. || Smaller than a convergent series. || [[Comparison|10:10c:thm-3]]
st: (b) For $n\ge3$, $\ln n>1$, so $\frac{\ln n}{n}>\frac1n$, and $\sum\frac1n$ diverges. So it diverges. || Bigger than a divergent series. || [[Comparison|10:10c:thm-3]]
chk: Each inequality points the way that proves something: smaller than convergent, bigger than divergent. ✓
ex: Limit comparison || Decide: (a) $\sum_{n\ge2}\frac{n+1}{n^3-2}$; (b) $\sum\frac1{2n-1}$.
plan: Compare with the dominant-term series and compute the limit of the ratio.
st: (a) Compare with $\frac1{n^2}$: $\frac{(n+1)/(n^3-2)}{1/n^2}=\frac{n^3+n^2}{n^3-2}\to1$. Since $\sum\frac1{n^2}$ converges, so does the series. || The limit is positive and finite. || [[Choosing what to compare with|10:10c:pf-pick]]
st: (b) Compare with $\frac1n$: $\frac{1/(2n-1)}{1/n}=\frac{n}{2n-1}\to\frac12$. Since $\sum\frac1n$ diverges, so does the series. || A positive finite limit. || [[Limit comparison|10:10c:thm-3]]
chk: In (b), $\frac1{2n-1}>\frac1{2n}$, and $\sum\frac1{2n}$ is half the harmonic series, so direct comparison agrees. ✓
ap: "$\lim_{n\to\infty}\frac{(n+1)/(n^3-2)}{1/n^2}=1$, which is positive and finite. Since $\sum\frac1{n^2}$ is a convergent $p$-series with $p=2>1$, $\sum\frac{n+1}{n^3-2}$ converges by the limit comparison test."
link: Back to Topic 2: $p$-series are the usual comparison series.
link: Ahead to Topic 5: the ratio test compares a series with a geometric series automatically.
quiz: To show $\sum\frac{1}{n^2-n+1}$ converges, the best comparison series and test are || $\sum\frac1n$, direct || $\sum\frac1{n^2}$, direct || *$\sum\frac1{n^2}$, limit comparison || $\sum\frac1n$, limit comparison || $\frac1{n^2-n+1}>\frac1{n^2}$, so direct comparison points the wrong way; the ratio with $\frac1{n^2}$ goes to $1$.
myth: "Smaller than a divergent series means divergent." || Comparisons feel symmetric. || Smaller than divergent tells you nothing: $\frac1{n^2}<\frac1n$, yet $\sum\frac1{n^2}$ converges. Only smaller than convergent, or bigger than divergent, proves anything.
myth: "Comparison tests work on any series." || They're just inequalities. || They need positive terms. For series with negative terms, compare $\sum|a_n|$ instead (Topic 5).
sum: Positive terms only. ¶ Smaller than convergent: converges. Bigger than divergent: diverges. ¶ Limit comparison: $\frac{a_n}{b_n}\to c$, $0<c<\infty$, same fate. ¶ Compare with the dominant-term series, usually a $p$-series or geometric series.
check: Why does a positive series with bounded partial sums have to converge? || Its partial sums only go up, and something that only goes up but never passes a ceiling has to level off at some value.
check: Why does limit comparison need $0<c<\infty$? || If $c=0$ or $\infty$, one series is eventually much smaller than the other, which tells you nothing in one of the two directions.

### 10d
book: 9.6 Alternating Series
line: Signs that alternate, with terms shrinking to $0$: the series converges, and the error is at most the next term.
goal: Check the three conditions of the alternating series test ¶ Bound the error of a partial sum ¶ Tell whether a partial sum is too big or too small ¶ Find how many terms give a required accuracy
words: alternating series || $\sum(-1)^{n+1}b_n$ or $\sum(-1)^nb_n$ with $b_n>0$
words: remainder || the error $S-S_n$ after stopping at $n$ terms
ih: Zigzag
ip: Picture the partial sums as steps: forward $b_1$, back $b_2$, forward $b_3$, and so on. Each step is shorter than the last, so you zigzag inside a corridor that keeps narrowing, and you close in on one point. ¶ The true sum is always trapped between two consecutive partial sums. That's why the error is smaller than the next step.
box: Alternating series test and its error bound || If $b_n>0$, $b_{n+1}\le b_n$ and $\lim b_n=0$, then $\sum(-1)^{n+1}b_n$ converges. ¶ Error bound: if you stop after $n$ terms, $|S-S_n|\le b_{n+1}$, the first term left out. The sign of that term tells you whether $S_n$ is too small (next term positive) or too big (next term negative).
id: thm-4
ph: Why it's true
prf: For $b_1-b_2+b_3-\cdots$: the even partial sums $S_{2k}=(b_1-b_2)+(b_3-b_4)+\cdots$ only increase, since each bracket is $\ge0$. || The terms decrease.
prf: They also stay below $b_1$, because $S_{2k}=b_1-(b_2-b_3)-\cdots$. So they converge to some $S$. || Increasing with a ceiling.
prf: Each odd sum is $S_{2k+1}=S_{2k}+b_{2k+1}$, and $b_{2k+1}\to0$, so the odd sums converge to $S$ too. || The third condition.
prf: $S$ always lies between consecutive partial sums, so $|S-S_n|\le|S_{n+1}-S_n|=b_{n+1}$. || The zigzag picture.
break: Not decreasing: $1-\frac12+\frac12-\frac14+\frac13-\frac18+\cdots$ (terms $\frac1k$ alternating with $-\frac{1}{2^k}$). The terms go to $0$, but the positive ones form the harmonic series, so the sum diverges.
break: Terms not going to $0$: $1-1+1-1+\cdots$ bounces forever.
exam: Full justification names all three: the terms alternate, $b_n$ is decreasing, and $\lim b_n=0$. The error bound appears with Taylor series for $\sin$, $\cos$ and $\ln(1+x)$ when they alternate at the given $x$.
ih: See it
viz: partial
cap: Choose the alternating harmonic series and watch the partial sums zigzag onto $\ln2$.
guide: Pick $\sum\frac{(-1)^{n+1}}n$ in the Series menu. The dashed line is its sum, $\ln2\approx0.693$. || Set $N$ to about $10$, then slowly raise it. || The dots alternate above and below the line, and each jump is smaller than the last. Any two neighbors trap the sum between them. || The error is at most the next jump: [[the alternating series error bound|10:10d:thm-4]].
ex: The test and the bound || Show that $\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n}$ converges. Use $S_4$ to estimate it, bound the error, and say whether $S_4$ is too big or too small.
plan: Check the three conditions; then the next term is the error bound.
st: $b_n=\frac1n>0$, $\frac1{n+1}<\frac1n$, and $\frac1n\to0$. So it converges. || All three conditions. || [[Alternating series test|10:10d:thm-4]]
st: $S_4=1-\frac12+\frac13-\frac14=\frac7{12}\approx0.583$. || Add four terms. || [[Convergence of a series|10:10a:pf-conv]]
st: $|S-S_4|\le b_5=\frac15$. The next term, $+\frac15$, is positive, so $S_4$ is too small. || The first omitted term. || [[Error bound|10:10d:thm-4]]
chk: The sum is $\ln2\approx0.693$; the error is $0.110$, less than $0.2$, and $S_4$ is below it. ✓
ex: How many terms? || How many terms of $\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n^2}$ guarantee an error less than $0.01$?
plan: Make the first omitted term smaller than $0.01$.
st: Stopping after $n$ terms, the error is at most $\frac1{(n+1)^2}$. || The next term. || [[Error bound|10:10d:thm-4]]
st: $\frac1{(n+1)^2}<0.01$ means $(n+1)^2>100$, so $n+1\ge11$, $n\ge10$. || With $n=9$ the bound is exactly $0.01$, not less. || Solve the inequality.
chk: Ten terms: the bound is $\frac1{121}\approx0.0083<0.01$. ✓
ap: "The series alternates, $\frac1n$ decreases, and $\lim_{n\to\infty}\frac1n=0$, so it converges by the alternating series test. $|S-S_4|\le\frac15$."
link: Ahead to Topic 5: alternating series that converge can converge absolutely or only conditionally.
link: Ahead to Topic 6: when a Taylor series alternates at your $x$, this bound is simpler than the Lagrange bound.
quiz: $S_3$ of $\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n!}$ is $1-\frac12+\frac16$. Which bound on $|S-S_3|$ does the test give? || $\frac16$ || *$\frac1{24}$ || $\frac1{120}$ || $\frac12$ || The first omitted term is $b_4=\frac1{4!}=\frac1{24}$.
myth: "Any alternating series converges." || The signs cancel each other. || The sizes have to shrink to $0$. $\sum(-1)^n\frac{n}{n+1}$ alternates, but its terms head to $\pm1$, so it diverges by the $n$th term test.
myth: "The error bound is the last term you used." || It's the one you're looking at. || It's the first term you left out: $b_{n+1}$, not $b_n$.
sum: Alternating, decreasing, terms to $0$: converges. ¶ $|S-S_n|\le b_{n+1}$. ¶ Next term positive: $S_n$ is too small. Negative: too big.
check: For an alternating series that meets the test, why must the true sum lie between any two consecutive partial sums? || The partial sums overshoot in alternating directions with shrinking steps, so the sum is trapped in each interval between $S_n$ and $S_{n+1}$.
check: Why does the test need the terms to decrease, not just go to $0$? || Without decreasing, the forward steps can outweigh the backward ones forever, as in the example where the positive terms are the harmonic series.

### 10e
book: 9.5 The Ratio, Root, and Comparison Tests · 9.6 Alternating Series
line: The ratio test asks whether a series is eventually like a geometric series. Absolute convergence is the strong kind.
goal: Use the ratio test and know when it fails ¶ Tell absolute from conditional convergence ¶ Use absolute convergence for series whose signs aren't regular ¶ Choose a test for a given series
words: ratio test || look at $L=\lim\left|\frac{a_{n+1}}{a_n}\right|$
words: absolutely convergent || $\sum|a_n|$ converges
words: conditionally convergent || $\sum a_n$ converges but $\sum|a_n|$ diverges
ih: Eventually geometric
ip: In a geometric series, each term is $r$ times the one before. Many series aren't geometric but act like it in the long run: in $\sum\frac{n^2}{3^n}$, each term is eventually about $\frac13$ of the one before. ¶ The ratio test measures that long-run ratio. Below $1$, the tail shrinks like a convergent geometric series. Above $1$, the terms grow. Exactly $1$, and the test can't tell.
box: Ratio test || Let $\displaystyle L=\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|$. ¶ $L<1$: $\sum a_n$ converges absolutely. $L>1$ (or $\infty$): it diverges. $L=1$: no conclusion; use another test.
id: thm-5
ph: Why it's true
prf: If $L<1$, pick $r$ with $L<r<1$. Past some point $N$, every ratio is below $r$, so $|a_{N+k}|\le|a_N|r^k$. || The ratios settle near $L$.
prf: That's smaller than a convergent geometric series, so $\sum|a_n|$ converges. || [[Comparison|10:10c:thm-3]] and [[geometric series|10:10a:thm-1]]
prf: If $L>1$, the terms eventually grow, so they can't go to $0$. || [[The $n$th term test|10:10a:thm-0]]
break: $L=1$ gives no information. $\sum\frac1n$ (diverges) and $\sum\frac{1}{n^2}$ (converges) both have $L=1$. That's why the endpoints of an interval of convergence must be checked separately.
exam: The ratio test is the tool for factorials and powers like $3^n$, and the main tool for power series. Simplify $\frac{a_{n+1}}{a_n}$ carefully: $\frac{(n+1)!}{n!}=n+1$.
box: Absolute vs conditional convergence || If $\sum|a_n|$ converges, then $\sum a_n$ converges. This is absolute convergence. ¶ If $\sum a_n$ converges but $\sum|a_n|$ diverges, the convergence is conditional.
id: pf-abs
prf: $0\le a_n+|a_n|\le2|a_n|$, and $\sum2|a_n|$ converges. || Each $a_n+|a_n|$ is $0$ or $2|a_n|$.
prf: So $\sum(a_n+|a_n|)$ converges by comparison, and $\sum a_n=\sum(a_n+|a_n|)-\sum|a_n|$ is a difference of two convergent series. || [[Comparison|10:10c:thm-3]]
prf: The reverse fails: $\sum\frac{(-1)^{n+1}}n$ converges, but $\sum\frac1n$ diverges. || [[Alternating series test|10:10d:thm-4]]
exam: To classify a series: first test $\sum|a_n|$. If it converges, say "converges absolutely". If not, test $\sum a_n$ itself (often with the alternating series test); if that converges, say "converges conditionally".
ih: See it
viz: seriesflow
cap: Which convergence test should you use? Answer the questions in order, or pick an example to see the path walked for you. The order matters: the cheap checks come first.
guide: A list of yes-or-no questions, one at a time, that ends at a suggested test. The Example menu walks the path for a chosen series; Start over clears it. || Pick each example in turn and read why the path ends where it does. Then answer the questions yourself for $\sum\frac{3^n}{n^2}$. || The first question, about the terms going to $0$, settles a lot of series at once. Factorials and powers like $3^n$ lead to the ratio test. || The order of checks: [[the $n$th term test|10:10a:thm-0]] first, then the special series, then the general tests.
ex: Ratio test || Decide: (a) $\sum\frac{n^2}{3^n}$; (b) $\sum\frac{2^n}{n!}$; (c) $\sum\frac{n!}{5^n}$.
plan: Simplify $\left|\frac{a_{n+1}}{a_n}\right|$ and take the limit.
st: (a) $\frac{(n+1)^2/3^{n+1}}{n^2/3^n}=\left(\frac{n+1}{n}\right)^2\cdot\frac13\to\frac13<1$: converges. || The powers of $3$ cancel down to one $3$. || [[Ratio test|10:10e:thm-5]]
st: (b) $\frac{2^{n+1}/(n+1)!}{2^n/n!}=\frac{2}{n+1}\to0<1$: converges. || $\frac{n!}{(n+1)!}=\frac1{n+1}$. || [[Ratio test|10:10e:thm-5]]
st: (c) $\frac{(n+1)!/5^{n+1}}{n!/5^n}=\frac{n+1}5\to\infty$: diverges. || Factorials beat powers. || [[Ratio test|10:10e:thm-5]]
chk: In (c) the terms themselves grow without bound, so the $n$th term test agrees. ✓
ex: Absolute or conditional || Classify: (a) $\sum\frac{(-1)^n}{\sqrt n}$; (b) $\sum\frac{(-1)^n}{n^2}$; (c) $\sum\frac{\cos n}{n^2}$.
plan: Test $\sum|a_n|$ first; if it diverges, test the series itself.
st: (a) $\sum\frac1{\sqrt n}$ diverges ($p=\frac12$). But $\frac1{\sqrt n}$ decreases to $0$, so the alternating series converges: conditionally. || Both tests are needed. || [[Absolute vs conditional|10:10e:pf-abs]]
st: (b) $\sum\frac1{n^2}$ converges ($p=2$): absolutely. || The absolute values already converge. || [[Absolute vs conditional|10:10e:pf-abs]]
st: (c) $\left|\frac{\cos n}{n^2}\right|\le\frac1{n^2}$, so $\sum\left|\frac{\cos n}{n^2}\right|$ converges: absolutely, so it converges. || The signs follow no pattern, so the alternating series test can't be used; absolute convergence is the way in. || [[Comparison|10:10c:thm-3]]
chk: In (a), the terms shrink too slowly to converge on their own; only the canceling signs make it converge. ✓
ap: "$\sum\left|\frac{(-1)^n}{\sqrt n}\right|=\sum\frac1{\sqrt n}$ diverges ($p$-series, $p=\frac12\le1$). The series alternates, $\frac1{\sqrt n}$ decreases, and $\frac1{\sqrt n}\to0$, so it converges by the alternating series test. It converges conditionally."
link: Back to Topic 1: the ratio test compares a series with a geometric series.
link: Ahead to Topic 7: the ratio test finds the radius of convergence of a power series.
quiz: The ratio test on $\sum\frac{n}{n^2+1}$ gives || $L=0$, converges || *$L=1$, no conclusion || $L=1$, diverges || $L=\frac12$, converges || The ratio tends to $1$, so the ratio test can't decide. Limit comparison with $\frac1n$ shows it diverges.
myth: "$L=1$ means the series diverges." || $1$ is the boundary, and geometric series with $r=1$ diverge. || $L=1$ means the test can't tell. $\sum\frac1{n^2}$ has $L=1$ and converges.
myth: "Conditional convergence is weaker, so it doesn't really converge." || The word sounds like a maybe. || It converges, to a definite sum. "Conditional" just means it depends on the signs canceling; the absolute values alone would diverge.
sum: Ratio test: $L<1$ converges absolutely; $L>1$ diverges; $L=1$ no conclusion. ¶ $\sum|a_n|$ converges: absolutely convergent. ¶ $\sum a_n$ converges but $\sum|a_n|$ doesn't: conditionally convergent. ¶ Absolute convergence implies convergence.
check: Why can't the ratio test decide the endpoints of an interval of convergence? || At the endpoints the ratio's limit is exactly $1$, the case the test can't decide. You need another test there.
check: Why does absolute convergence imply convergence? || If the sizes alone add up to a finite total, then allowing some terms to be negative can only cancel, never push the sum to infinity.

### 10f
book: 10.1 Approximating Functions with Polynomials
line: Match a function's value and derivatives at one point, and a polynomial will hug it nearby.
goal: Find a Taylor polynomial from a function or from a list of derivatives ¶ Use it to approximate a value ¶ Bound the error with the Lagrange error bound ¶ Read derivatives off a Taylor polynomial
words: Taylor polynomial || $P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k$, matching $f$ and its first $n$ derivatives at $a$
words: Maclaurin polynomial || a Taylor polynomial centered at $a=0$
words: remainder || $R_n(x)=f(x)-P_n(x)$, the error
words: Lagrange error bound || $|R_n(x)|\le\frac{M}{(n+1)!}|x-a|^{n+1}$
ih: Better than a tangent line
ip: The tangent line matches a function's value and slope at one point. It's a good guess nearby and a bad one farther out, because it ignores the bending. ¶ A parabola can match the value, the slope and the curvature. A cubic can also match how the curvature changes. Each extra term matches one more derivative and hugs the function over a wider stretch.
box: Where Taylor coefficients come from || The Taylor polynomial of degree $n$ for $f$ about $x=a$ is ¶ $\displaystyle P_n(x)=f(a)+f'(a)(x-a)+\frac{f''(a)}{2!}(x-a)^2+\dots+\frac{f^{(n)}(a)}{n!}(x-a)^n$.
id: der-0
prf: Suppose $f(x)=c_0+c_1x+c_2x^2+c_3x^3+\cdots$ near $0$. Plug in $x=0$: $f(0)=c_0$. || Every other term is $0$.
prf: Differentiate: $f'(x)=c_1+2c_2x+3c_3x^2+\cdots$, so $f'(0)=c_1$. Again: $f''(0)=2c_2$. Again: $f'''(0)=3\cdot2\cdot c_3$. || [[The power rule|2:2c:der-0]]
prf: The pattern: $f^{(n)}(0)=n!\,c_n$, so $c_n=\frac{f^{(n)}(0)}{n!}$. The factorial appears because differentiating $x^n$ over and over brings down $n$, then $n-1$, down to $1$. || [[Patterns in repeated derivatives|3:3d:pf-pattern]]
prf: About $x=a$, use powers of $(x-a)$; the same argument at $x=a$ gives $c_n=\frac{f^{(n)}(a)}{n!}$. || Shift the center.
prf: $P_1(x)=f(a)+f'(a)(x-a)$ is the tangent line. || [[The tangent-line approximation|4:4d:der-0]]
exam: Reading backward is common too: the coefficient of $(x-a)^n$ is $\frac{f^{(n)}(a)}{n!}$, so $f^{(n)}(a)=n!\times$ (coefficient).
ih: See it
viz: taylor
cap: Add terms one at a time and watch the Taylor polynomial hug the function over a wider and wider stretch.
guide: The blue curve is the function, the dashed curve its Taylor polynomial about $0$. The Function menu has $\sin x$, $\cos x$, $e^x$, $\frac1{1-x}$ and $\ln(1+x)$; the Degree slider goes from $0$ to $20$, and Add a term raises it by one. The readout gives the stretch where the polynomial is within $0.05$ of the function. || With $\sin x$, press Add a term again and again. Do the same with $e^x$. || Each new term widens the good stretch. For $\sin x$, only odd degrees change the picture, because the even-power coefficients are $0$. || The coefficients are $\frac{f^{(n)}(0)}{n!}$: [[Taylor coefficients|10:10f:der-0]].
box: Taylor's theorem and the Lagrange error bound || If $f$ has $n+1$ derivatives between $a$ and $x$, and $|f^{(n+1)}(t)|\le M$ for every $t$ between them, then ¶ $\displaystyle|f(x)-P_n(x)|\le\frac{M}{(n+1)!}|x-a|^{n+1}$.
id: thm-6
ph: Why it's true
prf: $P_n$ matches $f$'s value and first $n$ derivatives at $a$. The first mismatch is in the $(n+1)$st derivative, so the error looks like the next term of the series, with the derivative taken at some unknown point. || The idea.
prf: Sketch for $n=1$: let $R(x)=f(x)-P_1(x)$. Then $R(a)=R'(a)=0$ and $R''=f''$, so $|R''|\le M$. || $P_1''=0$.
prf: Integrate from $a$ once: $|R'(x)|\le M|x-a|$. Integrate again: $|R(x)|\le\frac{M}{2}|x-a|^2$. || [[Properties of the definite integral|6:6b:pf-props]]
prf: Each extra degree adds one more integration, which is where the $(n+1)!$ comes from. For $n=0$ it's the MVT: $|f(x)-f(a)|\le M|x-a|$. || [[The MVT|5:5a:thm-1]]
break: $M$ has to bound the derivative on the whole interval between $a$ and $x$, not just at $a$. And the error doesn't always shrink as $n$ grows: for $\frac{1}{1-x}$ at $x=2$, adding terms makes the approximation worse.
exam: An FRQ part almost every year: find $P_n$, then show the error is less than some amount using a given bound on $f^{(n+1)}$. When the series alternates at that $x$, the alternating series error bound is often simpler.
ex: Approximate and bound the error || Use $P_3$ for $e^x$ about $0$ to approximate $e^{0.5}$, and bound the error.
plan: All derivatives are $e^x$, which is $1$ at $0$. For the bound, $M$ bounds $e^t$ on $[0,0.5]$.
st: $P_3(x)=1+x+\frac{x^2}2+\frac{x^3}6$, so $P_3(0.5)=1+0.5+0.125+0.0208\approx1.6458$. || $\frac{f^{(k)}(0)}{k!}=\frac1{k!}$. || [[Taylor coefficients|10:10f:der-0]]
st: $f^{(4)}(t)=e^t\le e^{0.5}<2$ on $[0,0.5]$, so take $M=2$. || $e^t$ is increasing, and $e^{0.5}=\sqrt e<2$. || [[Lagrange error bound|10:10f:thm-6]]
st: Error $\le\frac{2}{4!}(0.5)^4=\frac{2}{24}\cdot\frac1{16}\approx0.0052$. || $n=3$, so $(n+1)!=24$. || [[Lagrange error bound|10:10f:thm-6]]
chk: $e^{0.5}\approx1.6487$; the actual error is about $0.0029$, under the bound. ✓
ex: From a list of derivatives || $f(2)=3$, $f'(2)=-1$, $f''(2)=4$, $f'''(2)=12$, and $|f^{(4)}(x)|\le6$ on $[2,2.1]$. Find $P_3$ about $x=2$, approximate $f(2.1)$, and bound the error.
plan: Divide each derivative by its factorial; then the Lagrange bound with $M=6$.
st: $P_3(x)=3-(x-2)+\frac42(x-2)^2+\frac{12}6(x-2)^3=3-(x-2)+2(x-2)^2+2(x-2)^3$. || Each coefficient is $\frac{f^{(k)}(2)}{k!}$. || [[Taylor coefficients|10:10f:der-0]]
st: $f(2.1)\approx3-0.1+0.02+0.002=2.922$. || $x-2=0.1$. || [[Taylor coefficients|10:10f:der-0]]
st: Error $\le\frac{6}{4!}(0.1)^4=0.25\cdot0.0001=0.000025$. || $M=6$, $n=3$. || [[Lagrange error bound|10:10f:thm-6]]
chk: The bound is tiny because $0.1^4$ is tiny: close to the center, few terms are needed. ✓
ap: "$|f(2.1)-P_3(2.1)|\le\frac{\max|f^{(4)}|}{4!}(2.1-2)^4\le\frac{6}{24}(0.1)^4=0.000025$."
link: Back to Unit 4: $P_1$ is the tangent line; the Lagrange bound for $n=1$ makes "over or under" precise.
link: Back to Unit 5: the Lagrange bound is a higher-degree Mean Value Theorem.
link: Ahead to Topic 8: let $n\to\infty$ and the polynomial becomes a Taylor series.
quiz: The Taylor polynomial of $f$ about $x=1$ has $(x-1)^3$ coefficient $-2$. What is $f'''(1)$? || $-2$ || $-\frac13$ || *$-12$ || $-6$ || $f'''(1)=3!\times(-2)=-12$.
myth: "With enough terms, a Taylor polynomial is accurate everywhere." || The pictures for $\sin$ and $e^x$ keep getting better. || Only inside the interval of convergence. The series for $\frac{1}{1-x}$ and $\ln(1+x)$ fail farther than $1$ from the center, no matter how many terms you add. Try it in the picture above.
myth: "$M$ is $f^{(n+1)}(a)$." || The center is where everything else is evaluated. || $M$ must bound $|f^{(n+1)}|$ on the whole interval between $a$ and $x$, because the true error uses the derivative at some unknown point in between.
sum: $P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k$. ¶ Coefficient of $(x-a)^k$ times $k!$ gives $f^{(k)}(a)$. ¶ Lagrange: $|f(x)-P_n(x)|\le\frac{M}{(n+1)!}|x-a|^{n+1}$, $M$ a bound on $|f^{(n+1)}|$ between $a$ and $x$.
check: Why is the coefficient of $x^n$ in a Taylor series divided by $n!$? || Differentiating $x^n$ $n$ times produces $n!$. Dividing by $n!$ makes the polynomial's $n$th derivative at the center match $f^{(n)}$ exactly.
check: Why is the Lagrange error bound a lot like the next term of the series? || Both have $\frac{(x-a)^{n+1}}{(n+1)!}$ times an $(n+1)$st derivative. The bound uses the largest the derivative can be, in place of its value at the center.

### 10g
book: 10.2 Properties of Power Series · 10.3 Taylor Series
line: A power series converges on an interval centered at $a$. The ratio test finds its radius; the endpoints need their own tests.
goal: Recognize a power series and its center ¶ Find the radius of convergence with the ratio test ¶ Test the endpoints to get the interval ¶ Know what differentiating and integrating do to the interval
words: power series || $\sum c_n(x-a)^n$, a polynomial that never ends
words: radius of convergence $R$ || the series converges for $|x-a|<R$ and diverges for $|x-a|>R$
words: interval of convergence || every $x$ where it converges: $(a-R,a+R)$ plus whichever endpoints work
ih: Where does it work?
ip: A power series is a different series for every $x$. At the center $x=a$ it always converges; far away it may not. The surprising fact is that the $x$ values where it works always form an interval centered at $a$. ¶ The ratio test treats $x$ as a constant, and its answer is an inequality like $|x-a|<R$. At the two endpoints the ratio is exactly $1$, so you test them separately.
box: Radius and interval of convergence || For $\sum c_n(x-a)^n$, exactly one holds: it converges only at $x=a$ ($R=0$); for all $x$ ($R=\infty$); or for $|x-a|<R$ and diverges for $|x-a|>R$. ¶ To find it: apply the ratio test to $\left|\frac{a_{n+1}}{a_n}\right|$, set the limit less than $1$, solve for $|x-a|<R$, then test $x=a-R$ and $x=a+R$ by plugging them in.
id: pf-roc
prf: The ratio test's limit has the form $L=|x-a|\cdot K$, with $K$ coming from the coefficients. || The powers of $(x-a)$ leave one factor.
prf: $L<1$ means $|x-a|<\frac1K=R$: absolute convergence. $L>1$: divergence. || [[Ratio test|10:10e:thm-5]]
prf: At $|x-a|=R$, $L=1$ and the test is silent. Each endpoint is an ordinary series: use $p$-series, alternating series, or the $n$th term test. || [[Ratio test|10:10e:thm-5]] fails at $L=1$.
box: Differentiating and integrating term by term || If $f(x)=\sum c_n(x-a)^n$ for $|x-a|<R$, then $f'(x)=\sum nc_n(x-a)^{n-1}$ and $\int f(x)\,dx=C+\sum\frac{c_n}{n+1}(x-a)^{n+1}$, both with the same radius $R$. ¶ The endpoints can change: test them again.
id: pf-termwise
prf: Multiplying or dividing the coefficients by $n$ or $n+1$ doesn't change the ratio test's limit. || $\frac{n+1}{n}\to1$.
prf: At an endpoint, the extra $n$ or $\frac1{n+1}$ can turn convergence into divergence or back. || $\sum\frac{x^n}n$ converges at $x=-1$; its derivative $\sum x^{n-1}$ doesn't.
exam: The interval question on the AP exam is scored for the ratio test setup, the radius, and each endpoint with a reason. Write the interval with brackets that show which endpoints are included.
ih: See it
viz: taylor
cap: Choose $\frac1{1-x}$ and add terms. However many you add, the polynomial never works outside $-1<x<1$. That boundary is the radius of convergence.
guide: The Function menu's fourth and fifth choices are $\frac{1}{1-x}$ and $\ln(1+x)$, both with radius $1$ about $0$. || Pick $\frac1{1-x}$ and drag the degree to $20$. Then pick $\ln(1+x)$ and do the same. || The good stretch in the readout grows, but never reaches past $x=1$ or $x=-1$. Beyond the radius, more terms make the dashed curve swing farther away. || Inside the radius it converges; outside it diverges: [[radius of convergence|10:10g:pf-roc]].
ex: Interval with endpoints || Find the interval of convergence of $\sum_{n=1}^\infty\frac{x^n}{n}$.
plan: Ratio test for the radius, then plug in each endpoint.
st: $\left|\frac{x^{n+1}/(n+1)}{x^n/n}\right|=|x|\frac{n}{n+1}\to|x|$. Converges for $|x|<1$: $R=1$. || The ratio test with $x$ held fixed. || [[Radius of convergence|10:10g:pf-roc]]
st: $x=1$: $\sum\frac1n$, the harmonic series: diverges. || A $p$-series with $p=1$. || [[$p$-series|10:10b:thm-2]]
st: $x=-1$: $\sum\frac{(-1)^n}{n}$: converges by the alternating series test. || Alternating, decreasing, to $0$. || [[Alternating series test|10:10d:thm-4]]
st: Interval: $[-1,1)$. || Include only the endpoint that converges. || [[Radius of convergence|10:10g:pf-roc]]
chk: This series is $-\ln(1-x)$, which blows up at $x=1$ and equals $-\ln2$ at $x=-1$. ✓
ex: A shifted center || Find the interval of convergence of $\sum_{n=1}^\infty\frac{(x-3)^n}{2^nn^2}$.
plan: The center is $3$. Ratio test, then both endpoints.
st: $\left|\frac{a_{n+1}}{a_n}\right|=\frac{|x-3|}{2}\cdot\frac{n^2}{(n+1)^2}\to\frac{|x-3|}2$. So $|x-3|<2$: $R=2$, from $1$ to $5$. || Set the limit below $1$. || [[Radius of convergence|10:10g:pf-roc]]
st: $x=5$: $\sum\frac{2^n}{2^nn^2}=\sum\frac1{n^2}$: converges. $x=1$: $\sum\frac{(-1)^n}{n^2}$: converges absolutely. || Plug in each endpoint. || [[$p$-series|10:10b:thm-2]]
st: Interval: $[1,5]$. || Both endpoints are in. || [[Radius of convergence|10:10g:pf-roc]]
chk: The $n^2$ in the denominator makes both endpoint series behave like $\frac1{n^2}$, so both converge. ✓
ap: "$\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|=\frac{|x-3|}{2}<1\Rightarrow1<x<5$. At $x=5$: $\sum\frac1{n^2}$ converges. At $x=1$: $\sum\frac{(-1)^n}{n^2}$ converges. Interval: $1\le x\le5$."
link: Back to Topic 5: the radius comes from the ratio test.
link: Back to Topics 2 and 4: the endpoints are usually $p$-series or alternating series.
link: Ahead to Topic 8: each famous series has its own interval.
quiz: What is the radius of convergence of $\sum\frac{x^n}{n!}$? || $0$ || $1$ || $e$ || *$\infty$ || $\left|\frac{x^{n+1}/(n+1)!}{x^n/n!}\right|=\frac{|x|}{n+1}\to0<1$ for every $x$.
myth: "The interval of convergence is always open." || The ratio test gives a strict inequality. || The ratio test is silent at the endpoints. They have to be tested, and they can be in: $\sum\frac{x^n}{n}$ includes $x=-1$.
myth: "Differentiating a series keeps the same interval." || The radius stays the same. || The radius does; the endpoints may not. $\sum\frac{x^n}{n}$ converges at $-1$, but its derivative $\sum x^{n-1}$ diverges there.
sum: Radius from the ratio test: $|x-a|<R$. ¶ Test each endpoint separately. ¶ $R$ can be $0$ or $\infty$. ¶ Term-by-term derivatives and integrals keep $R$; recheck endpoints.
check: Why is the set where a power series converges always an interval centered at $a$? || Convergence depends only on the distance $|x-a|$ (through the ratio test), so it's symmetric about $a$; only the two endpoints can behave differently.
check: Where does every power series converge, no matter what? || At its center, $x=a$: every term after the first is $0$.

### 10h
book: 10.3 Taylor Series · 10.4 Working with Taylor Series
line: Know five series by heart, and build new ones from them by substituting, multiplying, differentiating and integrating.
goal: Write the Maclaurin series for $e^x$, $\sin x$, $\cos x$, $\frac1{1-x}$ and $\ln(1+x)$ with their intervals ¶ Build new series from known ones ¶ Use a series to find a derivative at the center, a limit, or the sum of a numerical series ¶ Estimate a value with a series and bound the error
words: Taylor series || $\sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(x-a)^n$
words: Maclaurin series || a Taylor series centered at $0$
ih: Five series, many more for free
ip: Finding a Taylor series from scratch means computing derivative after derivative. For most functions on the AP exam you don't have to. Start from one of five known series and change it: replace $x$ by $-x^2$, multiply by $x$, differentiate, or integrate. ¶ The result is a series for a new function, with no new derivatives needed. And because a series is just numbers in a pattern, it can then answer questions about derivatives, limits and sums.
box: $\frac{1}{1-x}$ is a geometric series || $\displaystyle\frac{1}{1-x}=1+x+x^2+x^3+\cdots=\sum_{n=0}^\infty x^n$ for $|x|<1$.
id: der-1
prf: $S_n=1+x+\dots+x^{n-1}$, so $xS_n=x+\dots+x^n$. || [[The geometric series sum|10:10a:thm-1]]
prf: Subtracting cancels everything except the ends: $(1-x)S_n=1-x^n$. || The middle terms match.
prf: For $|x|<1$, $x^n\to0$, so the sum is $\frac{1}{1-x}$. For $|x|\ge1$ the terms don't go to $0$. || Geometric with $a=1$, $r=x$.
box: Building the famous series || $\displaystyle e^x=\sum\frac{x^n}{n!}=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots$, all $x$. ¶ $\displaystyle\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots$, all $x$. ¶ $\displaystyle\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots$, all $x$. ¶ $\displaystyle\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\cdots$, for $-1<x\le1$.
id: der-2
prf: $e^x$: every derivative is $e^x$, which is $1$ at $0$, so $c_n=\frac1{n!}$. || [[Taylor coefficients|10:10f:der-0]]
prf: $\sin x$: its derivatives at $0$ cycle $0,1,0,-1$, so only odd powers survive, with alternating signs. || [[Patterns in repeated derivatives|3:3d:pf-pattern]]
prf: $\cos x$ is the derivative of the $\sin$ series, term by term. || [[Term by term|10:10g:pf-termwise]]
prf: $\ln(1+x)$: integrate $\frac{1}{1+x}=1-x+x^2-\cdots$ (geometric with $r=-x$) term by term; the constant is $0$ because $\ln1=0$. || [[Term by term|10:10g:pf-termwise]]
prf: The ratio test gives $R=\infty$ for the first three; for $\ln(1+x)$, $R=1$, and the endpoint $x=1$ is an alternating series that converges. || [[Radius of convergence|10:10g:pf-roc]]
box: Building new series || Substitute: replace $x$ with $2x$, $-x^2$, and so on, in a known series. ¶ Multiply by a power of $x$. ¶ Differentiate or integrate term by term. ¶ The interval comes from the substitution: $\frac1{1+x^2}$ uses $|-x^2|<1$, so $|x|<1$.
id: pf-build
prf: A substitution in a true identity gives a true identity, wherever the new input is in the old interval. || $e^u$ works for every $u$, so $e^{-x^2}$ works for every $x$.
prf: Multiplying by $x^k$ multiplies every term, and doesn't change where it converges. || Each term just shifts its power.
prf: Term-by-term derivatives and integrals keep the radius. || [[Term by term|10:10g:pf-termwise]]
exam: On the AP exam, write the first few nonzero terms and the general term when asked. Show the substitution step: "$e^u$ with $u=-x^2$".
ex: Substitute and multiply || Find the Maclaurin series for $xe^{-x^2}$.
plan: Start from $e^u$, put $u=-x^2$, then multiply by $x$.
st: $e^{-x^2}=1-x^2+\frac{x^4}{2!}-\frac{x^6}{3!}+\cdots$. || $u=-x^2$, so $u^n=(-1)^nx^{2n}$. || [[The famous series|10:10h:der-2]]
st: $xe^{-x^2}=x-x^3+\frac{x^5}{2!}-\frac{x^7}{3!}+\cdots=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{n!}$, for all $x$. || Multiply each term by $x$. || [[Building new series|10:10h:pf-build]]
chk: Near $0$, $xe^{-x^2}\approx x$, and the series starts with $x$. ✓
ex: Integrate a geometric series || Find the Maclaurin series for $\arctan x$.
plan: $\frac{d}{dx}\arctan x=\frac1{1+x^2}$, a geometric series in $-x^2$.
st: $\frac1{1+x^2}=1-x^2+x^4-x^6+\cdots$ for $|x|<1$. || Replace $x$ with $-x^2$. || [[$\frac1{1-x}$|10:10h:der-1]]
st: $\arctan x=\int_0^x\frac{dt}{1+t^2}=x-\frac{x^3}3+\frac{x^5}5-\cdots$. || Integrate term by term; $\arctan0=0$, so no constant. || [[Term by term|10:10g:pf-termwise]]
st: It converges for $-1\le x\le1$: at $x=\pm1$ it's an alternating series with terms decreasing to $0$. || Integrating can add endpoints. || [[Alternating series test|10:10d:thm-4]]
chk: At $x=1$: $1-\frac13+\frac15-\cdots=\arctan1=\frac\pi4$. ✓
ex: Derivatives, limits and sums from series || (a) For $f(x)=x^2\cos x$, find $f^{(6)}(0)$. (b) Find $\lim_{x\to0}\frac{1-\cos x}{x^2}$. (c) Find $\sum_{n=0}^\infty\frac{2^n}{n!}$.
plan: Write the series; read off coefficients or recognize the pattern.
st: (a) $x^2\cos x=x^2-\frac{x^4}2+\frac{x^6}{24}-\cdots$. The $x^6$ coefficient is $\frac1{24}=\frac{f^{(6)}(0)}{6!}$, so $f^{(6)}(0)=\frac{720}{24}=30$. || Coefficient times $6!$. || [[Taylor coefficients|10:10f:der-0]]
st: (b) $1-\cos x=\frac{x^2}2-\frac{x^4}{24}+\cdots$, so $\frac{1-\cos x}{x^2}=\frac12-\frac{x^2}{24}+\cdots\to\frac12$. || Divide each term by $x^2$. || [[The famous series|10:10h:der-2]]
st: (c) It's $\sum\frac{x^n}{n!}$ with $x=2$: $e^2$. || Recognize the pattern. || [[The famous series|10:10h:der-2]]
chk: For (b), L'Hôpital's Rule twice also gives $\frac{\cos0}{2}=\frac12$. ✓
ex: Estimate with an error bound || Use the first two nonzero terms of the series for $\sin x$ to estimate $\sin0.2$, and bound the error.
plan: The series alternates at $x=0.2$ with decreasing terms, so the next term bounds the error.
st: $\sin0.2\approx0.2-\frac{0.2^3}{6}=0.2-0.001333=0.198667$. || Two terms. || [[The famous series|10:10h:der-2]]
st: Error $\le\frac{0.2^5}{5!}=\frac{0.00032}{120}\approx0.0000027$. || The first omitted term. || [[Alternating series error bound|10:10d:thm-4]]
chk: $\sin0.2\approx0.1986693$; the estimate is off by about $0.0000027$, just under the bound. ✓
ap: "$e^{-x^2}=\sum_{n=0}^\infty\frac{(-x^2)^n}{n!}$, so $xe^{-x^2}=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{n!}=x-x^3+\frac{x^5}{2}-\cdots$."
link: Back to Unit 4: the limit in (b) can be done with L'Hôpital's Rule; the series shows why it works.
link: Back to Unit 7: $e^x$'s series differentiates to itself, so it solves $y'=y$.
quiz: $\sum_{n=0}^\infty\frac{(-1)^n\pi^{2n}}{(2n)!}$ equals || $0$ || $1$ || *$-1$ || $e^{-\pi}$ || It's the series for $\cos x$ at $x=\pi$, and $\cos\pi=-1$.
myth: "Every Taylor series converges to its function everywhere." || The famous ones for $e^x$, $\sin$ and $\cos$ do. || Only on their intervals. $\frac1{1-x}$ and $\ln(1+x)$ stop working past distance $1$ from the center.
myth: "To get the series for $e^{-x^2}$, take derivatives of $e^{-x^2}$." || That's the definition of a Taylor series. || It works, but it's slow and error-prone. Substituting $u=-x^2$ into the series for $e^u$ gives the same series in one line.
sum: $e^x=\sum\frac{x^n}{n!}$, $\sin x=\sum\frac{(-1)^nx^{2n+1}}{(2n+1)!}$, $\cos x=\sum\frac{(-1)^nx^{2n}}{(2n)!}$: all $x$. ¶ $\frac1{1-x}=\sum x^n$, $|x|<1$; $\ln(1+x)=\sum\frac{(-1)^{n+1}x^n}{n}$, $-1<x\le1$. ¶ New series: substitute, multiply, differentiate, integrate. ¶ $f^{(n)}(a)=n!\times$ coefficient.
check: Why does the series for $\cos x$ have only even powers? || $\cos$ is an even function: $\cos(-x)=\cos x$. Odd powers would change sign when $x$ does.
check: How can you get the series for $\cos x$ without any derivatives of $\cos$? || Differentiate the series for $\sin x$ term by term.
`;
