/**
 * Iterative approach using a for loop
 * Time Complexity: O(n) - loops through n iterations
 * Space Complexity: O(1) - uses constant extra space
 * Pros: Simple, easy to understand, no stack overflow risk
 * Cons: Slower than mathematical formula for large n
 */
export function sum_to_n_a(n: number): number {
  let total = 0;

  for (let i = 1; i <= n; i += 1) {
    total += i;
  }

  return total;
}

/**
 * Mathematical formula approach using arithmetic series formula: n × (n + 1) / 2
 * Time Complexity: O(1) - constant time, single calculation
 * Space Complexity: O(1) - uses constant extra space
 * Pros: Most efficient, instant calculation regardless of n size
 * Cons: None - this is the optimal solution
 * Note: Handles negative numbers correctly
 */
export function sum_to_n_b(n: number): number {
  const sign = n < 0 ? -1 : 1;
  const absN = Math.abs(n);
  return sign * (absN * (absN + 1)) / 2;
}

/**
 * Recursive approach
 * Time Complexity: O(n) - makes n recursive calls
 * Space Complexity: O(n) - call stack grows with n
 * Pros: Elegant, demonstrates recursion concept
 * Cons: Least efficient, risk of stack overflow for large n (typically >10000)
 *       Each recursive call adds overhead
 */
export function sum_to_n_c(n: number): number {
  if (n === 0) {
    return 0;
  }

  return n + sum_to_n_c(n - 1);
}