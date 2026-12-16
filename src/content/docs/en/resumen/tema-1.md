---
title: 'Topic 1. Proof by induction'
description: Summary of topic 1 of Algebra for revision.
sidebar:
  label: '1. Proof by induction'
  order: 1
---

## Summation

- [[sumatorio|Summation]]: $\sum_{k=m}^{n} a_k = a_m + a_{m+1} + \dots + a_n$.
- If the term does not depend on $k$, it is added once for each value: $\sum_{k=1}^{n} c = c\,n$.
- Splitting off the last term: $\sum_{k=1}^{n+1} a_k = \left(\sum_{k=1}^{n} a_k\right) + a_{n+1}$.

## The two steps

To prove $P(n)$ for every $n \ge n_0$ with the [[principio-de-induccion|principle of induction]]:

1. [[caso-base|Base case]]: check $P(n_0)$. The statement gives the first value; it is not always $1$.
2. [[paso-inductivo|Inductive step]]: assume $P(k)$ for an arbitrary $k \ge n_0$ (hypothesis) and prove
   $P(k + 1)$ (goal).

Both are needed. Checking many cases proves nothing: $n^2 + n + 41$ is prime up to $n = 39$ and fails at
$n = 40$.

## How to reach the goal

| Type | Idea |
|---|---|
| Sum | Add the term $k + 1$ to the sum up to $k$ (hypothesis). |
| Divisibility | Rewrite until the expression for $k$ appears: $5^{k+1} + 3 = 4 \cdot 5^k + (5^k + 3)$. |
| Inequality | Use the hypothesis and compare what is left with the goal. |
| [[sucesion-recurrente\|Recursive sequence]] | Use the rule and then the hypothesis. |

Two formulas worth remembering:

$$
\sum_{i=1}^{n} i = \frac{n(n + 1)}{2}, \qquad \sum_{i=1}^{n} (2i - 1) = n^2.
$$

## Strong induction

- [[induccion-completa|Strong induction]]: the property is assumed for **all** the integers from $n_0$ to $k$.
- It is used when $k + 1$ depends on cases earlier than $k$.
- If the rule uses the two previous terms, **two** base cases are needed.

## Algorithms

- [[correccion-de-un-algoritmo|Correct]]: it finishes and gives the expected result for every valid input.
- A function that calls itself: induction on the size of the input.
- A loop: look for an [[invariante-de-un-bucle|invariant]].
  1. It holds before the loop starts.
  2. If it holds at the start of an iteration, it holds at the end.
  3. The loop finishes and, with the invariant, gives the result.

## Common mistakes

- Skipping the base case.
- Replacing $n$ with $k + 1$ without parentheses: $2(k + 1) - 1 = 2k + 1$.
- Starting from the goal as if it were already known.
- Accepting a property because it works in many cases.
