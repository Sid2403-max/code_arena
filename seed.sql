-- Insert mock problems
INSERT INTO problems (title, difficulty, content, constraints, test_cases, tags) VALUES
(
  'Two Sum',
  'Easy',
  'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.',
  '2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9\nOnly one valid answer exists.',
  '[
    {"input": "[2,7,11,15]\n9", "output": "[0,1]"},
    {"input": "[3,2,4]\n6", "output": "[1,2]"},
    {"input": "[3,3]\n6", "output": "[0,1]"}
  ]',
  '{"Arrays", "Hash Table"}'
),
(
  'LRU Cache',
  'Medium',
  'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement the LRUCache class: LRUCache(int capacity) Initialize the LRU cache with positive size capacity. int get(int key) Return the value of the key if the key exists, otherwise return -1. void put(int key, int value) Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, evict the least recently used key.',
  '1 <= capacity <= 3000\n0 <= key <= 10^4\n0 <= value <= 10^5\nAt most 2 * 10^5 calls will be made to get and put.',
  '[
    {"input": "[\"LRUCache\", \"put\", \"put\", \"get\", \"put\", \"get\", \"put\", \"get\", \"get\", \"get\"]\n[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]", "output": "[null, null, null, 1, null, -1, null, -1, 3, 4]"}
  ]',
  '{"Design", "Hash Table", "Linked List"}'
);
