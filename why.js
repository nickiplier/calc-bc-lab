/* "Why?" explanations for each formula card, keyed by card id (c0..c71, same order as FORM_SRC). */
window.WHY_SRC = String.raw`
c0 :: Continuity is the promise that "where the function is heading" and "where it actually is" agree. Each condition rules out one kind of break: a missing point (hole), a limit that doesn't exist (jump or blow-up), or a point sitting in the wrong place.
c1 :: On the unit circle, a small triangle, a sector and a larger triangle give $\cos x\le\frac{\sin x}{x}\le1$. Both walls go to $1$, so the Squeeze Theorem forces the middle to $1$. Geometrically: for a tiny angle, the arc and its vertical leg $\sin x$ are almost the same length.
c2 :: Multiply by $\frac{1+\cos x}{1+\cos x}$ to get $\frac{\sin x}{x}\cdot\frac{\sin x}{1+\cos x}\to1\cdot0=0$. Picture: near $0$, $\cos x$ is flat (like $1-\frac{x^2}{2}$), so $1-\cos x$ shrinks like $x^2$, much faster than $x$.
c3 :: A continuous graph can't get from below a horizontal line to above it without crossing it. Crossing without touching would need a jump, and continuity forbids jumps.
c4 :: Divide top and bottom by the highest power of $x$ in the denominator. Every lower-power term becomes something over a power of $x$, which vanishes as $x\to\infty$, so only the leading terms decide the limit.
c5 :: The slope between $(a,f(a))$ and a nearby point is $\frac{f(a+h)-f(a)}{h}$. Slide the nearby point in ($h\to0$) and the secant slopes settle on the tangent slope.
c6 :: Think of $fg$ as a rectangle's area. When $x$ nudges, the area gains a strip $f\,\Delta g$, a strip $g\,\Delta f$, and a tiny corner that vanishes in the limit. Divide by $\Delta x$: $f'g+fg'$.
c7 :: Write $f=\frac fg\cdot g$ and apply the product rule, then solve for $\left(\frac fg\right)'$. The minus sign appears because growth in the denominator makes the fraction smaller.
c8 :: $\tan x=\frac{\sin x}{\cos x}$. Quotient rule: $\frac{\cos x\cos x-\sin x(-\sin x)}{\cos^2x}=\frac{1}{\cos^2x}=\sec^2x$, using $\sin^2+\cos^2=1$.
c9 :: $\sec x=(\cos x)^{-1}$. Chain rule: $-(\cos x)^{-2}\cdot(-\sin x)=\frac{1}{\cos x}\cdot\frac{\sin x}{\cos x}=\sec x\tan x$.
c10 :: $\csc x=(\sin x)^{-1}$. Chain rule: $-(\sin x)^{-2}\cos x=-\frac{1}{\sin x}\cdot\frac{\cos x}{\sin x}=-\csc x\cot x$. Pattern: the "co-" functions pick up a minus sign.
c11 :: $\cot x=\frac{\cos x}{\sin x}$. Quotient rule: $\frac{-\sin^2x-\cos^2x}{\sin^2x}=-\frac{1}{\sin^2x}=-\csc^2x$. It's the "co-" mirror of $\tan'=\sec^2$, with a minus sign.
c12 :: $a^x=e^{x\ln a}$. Chain rule: $e^{x\ln a}\cdot\ln a=a^x\ln a$. The constant $\ln a$ measures how much faster or slower $a^x$ grows than $e^x$. For $a=e$ it's exactly $1$.
c13 :: $y=\ln x$ means $e^y=x$. Differentiate implicitly: $e^y\,y'=1$, so $y'=\frac{1}{e^y}=\frac1x$. The slope of $\ln$ is the reciprocal of the slope of $e^x$ at the matching point, because they're inverses.
c14 :: Change of base: $\log_ax=\frac{\ln x}{\ln a}$. The $\frac{1}{\ln a}$ is just a constant multiplier, so the derivative is $\frac{1}{x\ln a}$.
c15 :: Rates multiply through a chain: if $u$ changes $g'(x)$ times as fast as $x$, and $y$ changes $f'(u)$ times as fast as $u$, then $y$ changes $f'(u)\,g'(x)$ times as fast as $x$. Like gears.
c16 :: Differentiate $f(f^{-1}(x))=x$ with the chain rule: $f'(f^{-1}(x))\cdot(f^{-1})'(x)=1$. Geometrically, reflecting across $y=x$ swaps rise and run, so slopes become reciprocals.
c17 :: $y=\arcsin x$ means $\sin y=x$, so $\cos y\,y'=1$ and $y'=\frac{1}{\cos y}$. On the arcsine's range, $\cos y=\sqrt{1-\sin^2y}=\sqrt{1-x^2}$.
c18 :: $\arccos x=\frac\pi2-\arcsin x$ (the two angles are complementary), so its derivative is the negative of arcsine's.
c19 :: $y=\arctan x$ means $\tan y=x$, so $\sec^2y\,y'=1$ and $y'=\frac{1}{\sec^2y}=\frac{1}{1+\tan^2y}=\frac{1}{1+x^2}$.
c20 :: It's the tangent line in point-slope form: start at the known value $f(a)$, then add (slope) $\times$ (distance moved). Near $a$, a smooth curve and its tangent are nearly the same.
c21 :: When top and bottom both head to $0$, each is approximately its tangent line near $a$: $f\approx f'(a)(x-a)$ and $g\approx g'(a)(x-a)$. The $(x-a)$ cancels, so the ratio is decided by the ratio of slopes.
c22 :: Speed is $|v|$. If $a$ pushes in the same direction $v$ already points, $|v|$ grows. If they're opposite, $a$ pulls $v$ toward $0$ and the object slows.
c23 :: Velocity is the rate of change of position; acceleration is the rate of change of velocity. Each is just the definition of the derivative applied to motion.
c24 :: Tilt Rolle's Theorem: subtract the secant line from $f$ so the endpoints are level. The new function must have a flat spot inside (at its max or min), and a flat spot there means $f$'s tangent is parallel to the secant.
c25 :: A continuous graph on a closed interval is one unbroken piece with its endpoints included. It can't run off to infinity, and it can't approach a top value at a missing point, so the top value is actually reached.
c26 :: If the slope goes from positive to negative, the function rose and then fell, so it peaked in between. The MVT is what guarantees that a positive slope really means rising.
c27 :: If $f'(c)=0$ and $f''(c)<0$, then $f'$ is decreasing through $0$: positive before $c$, negative after. That's the first derivative test for a max. The second derivative test is a shortcut for the first.
c28 :: Concavity is the sign of $f''$. An inflection point is where the bending changes direction, so $f''$ has to change sign. $f''=0$ alone isn't enough ($x^4$ at $0$).
c29 :: The integral adds up tiny changes $f(x)\,dx=F'(x)\,dx\approx\Delta F$. All those tiny changes in $F$ add up to the total change, $F(b)-F(a)$. It's like reading an odometer at the start and the end.
c30 :: The accumulated area grows at the height of the curve at the moving edge (FTC 1). If the edge is at $g(x)$ and moves at rate $g'(x)$, area sweeps in at $f(g(x))\cdot g'(x)$ (chain rule).
c31 :: $\frac{d}{dx}\ln|x|=\frac1x$ on both sides of $0$. This fills the one gap in the power rule: $\frac{x^{n+1}}{n+1}$ fails at $n=-1$.
c32 :: It's $\frac{d}{dx}\tan x=\sec^2x$ read backwards.
c33 :: It's $\frac{d}{dx}\sec x=\sec x\tan x$ read backwards.
c34 :: It's $\frac{d}{dx}\arctan x=\frac{1}{1+x^2}$ read backwards. That's why inverse trig functions show up from integrals of plain algebraic expressions.
c35 :: It's $\frac{d}{dx}\arcsin x=\frac{1}{\sqrt{1-x^2}}$ read backwards.
c36 :: $\frac{d}{dx}a^x=a^x\ln a$, so to undo it, divide by the constant $\ln a$.
c37 :: Integrate both sides of the product rule $(uv)'=u'v+uv'$: $uv=\int v\,du+\int u\,dv$. Rearranged, it trades $\int u\,dv$ for $\int v\,du$, which is hopefully easier.
c38 :: Instead of a flat-topped rectangle, connect the two heights with a straight line. The area of that trapezoid is (average of the two heights) $\times$ (width).
c39 :: You can't plug in infinity, so integrate to a finite edge $b$, then ask where the area is heading as $b$ moves out. If it settles, the infinitely long region has finite area.
c40 :: Dividing by $h(y)$ and integrating both sides with respect to $x$ makes the left side a $u$-substitution with $u=y$. "Moving $dx$ across" is shorthand for that substitution.
c41 :: Separate to $\frac{dy}{y}=k\,dt$, integrate to $\ln|y|=kt+C$, exponentiate to $y=Ae^{kt}$, and $A=y_0$ at $t=0$. Growth proportional to size means multiplying by the same factor every equal time step.
c42 :: The growth rate $kP\left(1-\frac PL\right)$ is a downward parabola in $P$ with zeros at $0$ and $L$. It's positive between them, so $P$ climbs toward $L$, and it peaks halfway, at $\frac L2$.
c43 :: It's the tangent-line approximation used over and over: from the current point, follow the slope the equation gives for one step, then recompute the slope at the new point.
c44 :: Average $n$ equally spaced samples: $\frac1n\sum f(x_i)=\frac{1}{b-a}\sum f(x_i)\Delta x$. As $n\to\infty$, the sum becomes the integral.
c45 :: Slice into vertical strips. Each strip is about (top $-$ bottom) tall and $dx$ wide; add up the strips.
c46 :: Each slice perpendicular to the axis is a thin disk: area of its face $\pi R^2$ times thickness $dx$. Add up the disks.
c47 :: Each slice is a disk with a hole: the big disk $\pi R^2$ minus the hole $\pi r^2$, times thickness $dx$. Subtract areas, not radii.
c48 :: Every slice has volume (area of its face) $\times$ (thickness). Disks are just the special case where the face is a circle.
c49 :: A tiny piece of curve is the hypotenuse of a right triangle with legs $dx$ and $dy$: $\sqrt{dx^2+dy^2}=\sqrt{1+(dy/dx)^2}\,dx$. Add up the pieces.
c50 :: $\int v\,dt$ adds forward and subtracts backward motion, giving net change in position. An odometer counts both directions as positive, so distance needs $|v|$.
c51 :: Chain rule: $\frac{dy}{dt}=\frac{dy}{dx}\cdot\frac{dx}{dt}$. Divide by $\frac{dx}{dt}$. In a tiny time the point moves $dx$ across and $dy$ up, and the slope is their ratio.
c52 :: You want the change in the slope per unit of $x$. The slope $\frac{dy}{dx}$ is a function of $t$, so differentiate it with respect to $t$, then divide by $\frac{dx}{dt}$ to convert "per $t$" into "per $x$".
c53 :: In a tiny time the point moves $x'\,dt$ across and $y'\,dt$ up. Those legs are perpendicular, so by Pythagoras the distance is $\sqrt{x'^2+y'^2}\,dt$.
c54 :: Add up the tiny distances $\sqrt{x'^2+y'^2}\,dt$: that's speed integrated over time.
c55 :: A point at distance $r$ and angle $\theta$ is the corner of a right triangle with hypotenuse $r$. Its legs are $r\cos\theta$ across and $r\sin\theta$ up.
c56 :: A thin wedge is almost a circular sector, whose area is $\frac12r^2\Delta\theta$ (the fraction $\frac{\Delta\theta}{2\pi}$ of $\pi r^2$). Add up the wedges.
c57 :: A polar curve is a parametric curve with parameter $\theta$: $x=r(\theta)\cos\theta$, $y=r(\theta)\sin\theta$. So the slope is $\frac{dy/d\theta}{dx/d\theta}$, using the product rule on each.
c58 :: Multiply $S_n$ by $r$ and subtract: almost everything cancels, leaving $(1-r)S_n=a(1-r^n)$. When $|r|<1$, $r^n\to0$, so $S=\frac{a}{1-r}$.
c59 :: If the sums settle to $S$, consecutive sums both approach $S$, so their difference $a_n$ must approach $0$. Terms that stay big keep pushing the total.
c60 :: Compare with $\int_1^\infty\frac{dx}{x^p}$ (integral test). That area is finite exactly when $p>1$; at $p=1$ it's $\ln x$, which grows forever.
c61 :: The partial sums zigzag with shrinking steps, so they're trapped in a narrowing corridor and close in on one value.
c62 :: The true sum always lies between consecutive partial sums. So after $n$ terms, you're closer to it than the size of the next step, $b_{n+1}$.
c63 :: If each term is eventually about $L$ times the last, the tail behaves like a geometric series with ratio $L$: convergent if $L<1$, divergent if $L>1$.
c64 :: If the sizes $|a_n|$ already add to something finite, signs can only help, so the series converges no matter what. Conditional convergence relies on cancellation between signs.
c65 :: Match derivatives at the center. Differentiating $c_nx^n$ $n$ times gives $n!\,c_n$, so to match $f^{(n)}(a)$ you need $c_n=\frac{f^{(n)}(a)}{n!}$.
c66 :: $P_n$ matches $f$ up to the $n$th derivative, so the error comes from the $(n+1)$st. It behaves like the next term, $\frac{f^{(n+1)}}{(n+1)!}(x-a)^{n+1}$, so bounding that derivative by its max bounds the error.
c67 :: Every derivative of $e^x$ equals $e^x$, which is $1$ at $0$. So every coefficient is $\frac{1}{n!}$.
c68 :: The derivatives of $\sin x$ at $0$ cycle through $0,1,0,-1$. Only the odd powers survive, with alternating signs.
c69 :: Differentiate the $\sin x$ series term by term: $1-\frac{3x^2}{3!}+\cdots=1-\frac{x^2}{2!}+\cdots$.
c70 :: It's the geometric series with first term $1$ and ratio $x$, which converges exactly when $|x|<1$.
c71 :: Integrate $\frac{1}{1+x}=1-x+x^2-\cdots$ (geometric with ratio $-x$) term by term from $0$ to $x$.
`;
/* Where each card's idea is worked out in a lesson: "unit:section", section = der-k (k-th derivation), thm-k (k-th theorem), idea or see. */
window.WHY_LINK = {
  c0:'1:1c:pf-cont', c1:'1:thm-1', c2:'1:der-0', c3:'1:thm-0', c4:'1:der-1', c5:'2:2a:pf-def', c6:'2:der-1', c7:'2:der-2', c8:'2:der-3', c9:'2:der-3',
  c10:'2:der-3', c11:'2:der-3', c12:'2:der-4', c13:'3:der-1', c14:'3:der-1', c15:'3:der-0', c16:'3:thm-0', c17:'3:der-2', c18:'3:der-2', c19:'3:der-2',
  c20:'4:der-0', c21:'4:thm-0', c22:'4:4b:pf-speed', c23:'4:4b:pf-pva', c24:'5:thm-1', c25:'5:thm-0', c26:'5:thm-2', c27:'5:der-0', c28:'5:5c:pf-conc', c29:'6:thm-1',
  c30:'6:thm-0', c31:'6:der-2', c32:'2:der-3', c33:'2:der-3', c34:'3:der-2', c35:'3:der-2', c36:'2:der-4', c37:'6:der-0', c38:'6:6a:pf-trap',c32:'6:6c:pf-trig',c33:'6:6c:pf-trig',c34:'6:6c:pf-invtrig',c35:'6:6c:pf-invtrig',c36:'6:6c:pf-exp', c39:'6:6g:pf-impdef',
  c40:'7:der-0', c41:'7:der-1', c42:'7:der-2', c43:'7:der-3', c44:'8:der-0', c45:'8:8c:pf-area', c46:'8:der-1', c47:'8:der-1', c48:'8:der-1', c49:'8:der-2',
  c50:'8:8b:pf-motion', c51:'9:der-0', c52:'9:der-1', c53:'9:der-2', c54:'9:der-2', c55:'9:9c:pf-polar', c56:'9:der-3', c57:'9:9c:pf-polslope', c58:'10:thm-1', c59:'10:thm-0',
  c60:'10:thm-2', c61:'10:thm-4', c62:'10:thm-4', c63:'10:thm-5', c64:'10:10e:pf-abs', c65:'10:der-0', c66:'10:thm-6', c67:'10:der-2', c68:'10:der-2', c69:'10:der-2',
  c70:'10:10h:der-1', c71:'10:der-2'
};
