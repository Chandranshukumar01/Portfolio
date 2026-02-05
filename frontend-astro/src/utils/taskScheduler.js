/**
 * Task Scheduler Utility for INP Optimization
 * 
 * Breaks up long-running tasks to improve Interaction to Next Paint (INP).
 * INP is a Core Web Vital that measures responsiveness.
 * Target: < 200ms
 * 
 * @see https://web.dev/articles/optimize-inp
 */

import { unstable_scheduleCallback as scheduleCallback } from 'scheduler';

// Priority constants (React scheduler internal values)
// IdlePriority = 5, NormalPriority = 3 (from React source)
const IdlePriority = 5;
const NormalPriority = 3;

/**
 * Schedules a heavy task with priority to avoid blocking the main thread
 * @param {Function} task - The task function to execute
 * @param {string} priority - Priority level ('idle' | 'normal')
 * @returns {Object} - Task handle for cancellation
 */
export const scheduleHeavyTask = (task, priority = 'idle') => {
  const priorityLevel = priority === 'normal' ? NormalPriority : IdlePriority;
  
  try {
    return scheduleCallback(priorityLevel, task);
  } catch (error) {
    // Fallback for browsers without scheduler support
    console.warn('[taskScheduler] Scheduler not available, using requestIdleCallback fallback', error);
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(task, { timeout: 2000 });
      return { cancel: () => cancelIdleCallback(id) };
    }
    // Last resort: setTimeout
    const id = setTimeout(task, 0);
    return { cancel: () => clearTimeout(id) };
  }
};

/**
 * Cancels a scheduled task
 * @param {Object} taskHandle - Task handle returned from scheduleHeavyTask
 */
export const cancelScheduledTask = (taskHandle) => {
  if (!taskHandle) return;
  
  if (typeof taskHandle.cancel === 'function') {
    taskHandle.cancel();
  } else if (typeof taskHandle === 'function') {
    // React scheduler returns a cancel function directly
    taskHandle();
  }
};

/**
 * Yields to the browser between heavy operations
 * Allows the browser to process other tasks and maintain responsiveness
 * @returns {Promise} - Resolves when browser is ready
 */
export const yieldToBrowser = () => {
  return new Promise((resolve) => {
    // Use scheduler.postTask if available (Chrome 94+)
    if ('scheduler' in window && 'postTask' in window.scheduler) {
      window.scheduler.postTask(() => resolve(), { priority: 'user-blocking' });
    } else if ('requestIdleCallback' in window) {
      requestIdleCallback(() => resolve(), { timeout: 2000 });
    } else {
      // Fallback: use setTimeout with 0 delay
      setTimeout(() => resolve(), 0);
    }
  });
};

/**
 * Breaks up a long-running task into smaller chunks
 * @param {Function} task - The task function (should be async or return a promise)
 * @param {number} chunkSize - Number of items to process per chunk
 * @param {Array} items - Array of items to process
 * @param {Function} onProgress - Optional progress callback
 * @returns {Promise} - Resolves when all chunks are processed
 */
export const processInChunks = async (task, chunkSize, items, onProgress) => {
  const results = [];
  
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize);
    const chunkResults = await task(chunk);
    results.push(...chunkResults);
    
    // Yield to browser between chunks
    await yieldToBrowser();
    
    // Report progress if callback provided
    if (onProgress) {
      onProgress(i + chunk.length, items.length);
    }
  }
  
  return results;
};

/**
 * Debounces a function call to prevent excessive execution
 * Useful for scroll handlers, resize handlers, etc.
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} - Debounced function
 */
export const debounce = (func, wait = 16) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttles a function call to limit execution frequency
 * Ensures function is called at most once per wait period
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} - Throttled function
 */
export const throttle = (func, limit = 16) => {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};
