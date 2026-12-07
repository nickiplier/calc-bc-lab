/* Topic-by-topic lessons for Calc BC Lab. A unit listed here is shown one topic at a time; other units use LESSON_SRC.
   Unit keys: book, q, map, group (name || topic ids), notap, link.
   Topic keys (after "### <id>"): book, line, goal, idea, viz, cap, box (title || lines), ex (title || problem || steps), ap,
   quiz (question || choices, * marks the right one || explanation), myth (wrong || why it feels right || why it's wrong), sum,
   thm (then says/why/proof/break/exam), der (then steps), id (anchor for the last thm/der), check (question || answer).
   A ¶ splits paragraphs, lines or steps. Everything here is written for this lab; nothing is copied from a textbook. */
window.TOPIC_SRC = String.raw`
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
prf: $R_n=L_n+(R_n-L_n)\to I+0=I$. || The limit of a sum is the sum of the limits. [[Limit laws|1:idea]]
prf: Any other Riemann sum $S_n$ is trapped: $L_n\le S_n\le R_n$. Both sides go to $I$, so $S_n\to I$. || $f$ is increasing, so on each piece any height is between the left height and the right height. Then the [[Squeeze Theorem|1:thm-1]].
box: Properties of the definite integral || $\displaystyle\int_a^af(x)\,dx=0\qquad\int_b^af(x)\,dx=-\int_a^bf(x)\,dx$ ¶ Adding intervals: $\displaystyle\int_a^bf(x)\,dx+\int_b^cf(x)\,dx=\int_a^cf(x)\,dx$ ¶ Sums and constant multiples: $\displaystyle\int_a^b[k\,f(x)+g(x)]\,dx=k\int_a^bf(x)\,dx+\int_a^bg(x)\,dx$
id: pf-props
prf: From $a$ to $a$, every piece has width $\Delta x=\frac{a-a}{n}=0$. So every Riemann sum is $0$, and so is the limit. || Each term is a height times $0$.
prf: From $b$ back to $a$, $\Delta x=\frac{a-b}{n}=-\frac{b-a}{n}$. Every term of every Riemann sum changes sign, so the limit changes sign. || The definition uses $\Delta x=\frac{\text{end}-\text{start}}{n}$, so going backward makes the widths negative.
prf: Adding intervals, for $a<b<c$: the region from $a$ to $c$ is the region from $a$ to $b$ followed by the region from $b$ to $c$. || Areas of regions that don't overlap add up. (Other orders of $a$, $b$, $c$ follow from the reversal rule.)
prf: In a Riemann sum, $\sum[k\,f(x_i)+g(x_i)]\Delta x=k\sum f(x_i)\Delta x+\sum g(x_i)\Delta x$. || Distribute in each term, then regroup the terms.
prf: Take the limit of both sides. || The limit of a sum is the sum of the limits, and a constant factor comes out of a limit. [[Limit laws|1:idea]]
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
link: Back to Unit 1: improper integrals are limits, and the same limit rules apply.
link: Back to Topic 2: improper integrals exist because FTC part 2 needs a closed, finite interval.
link: Ahead to Unit 10: the integral test says $\sum\frac1{n^p}$ converges exactly when $\int_1^\infty\frac{dx}{x^p}$ does.
quiz: What is $\int_1^\infty\frac1x\,dx$? || It converges to $0$, because $\frac1x\to0$ || It converges to $1$ || *It diverges || You can't tell without a calculator || $\int_1^b\frac1x\,dx=\ln b$, which grows without bound as $b\to\infty$. The height going to $0$ isn't enough. It has to fall fast enough, like $\frac{1}{x^2}$ does.
myth: "If $f(x)\to0$ as $x\to\infty$, the integral converges." || The height vanishes, so it seems the area must stop growing. || $\frac1x\to0$, but $\int_1^\infty\frac1x\,dx$ diverges. The height must shrink fast enough. $p$-integrals show where the line is: $p>1$.
myth: "If the FTC gives a number, the integral is fine." || You got an answer, so it must be right. || $\int_{-1}^1\frac{1}{x^2}\,dx$ "evaluates" to $-2$: a negative answer for a positive function. The blow-up at $x=0$ makes it improper, and it actually diverges. Check for vertical asymptotes inside $[a,b]$ first.
sum: Improper means an infinite interval, or a blow-up inside or at the edge. ¶ Replace the bad spot with a letter, integrate, and take the limit. Write the limit on the AP exam. ¶ A finite limit means it converges. Otherwise it diverges. ¶ $\int_1^\infty\frac{dx}{x^p}$ converges exactly when $p>1$.
check: Why can an infinitely long region have a finite area? || The extra area past $b$ can shrink fast enough that the totals level off, like $1+\frac12+\frac14+\dots=2$. Under $\frac{1}{x^2}$, the area from $1$ to $b$ is $1-\frac1b$, which never passes $1$.
`;
