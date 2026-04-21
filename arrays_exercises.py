#!/usr/bin/env python3
"""
================================================================================
    PYTHON ARRAYS - PRACTICE WORKBOOK
    For Edexcel O Level / IGCSE Computer Science
    =============================================
    
    This file contains practice exercises to test your understanding.
    
    HOW TO USE:
    1. Each exercise has a # TODO comment
    2. Write your code where the TODO is
    3. Save the file
    4. Run: python arrays_exercises.py
    5. Check if the output matches what's expected!
    
    Don't peek at the answers until you've tried! 💪
================================================================================
"""

print("="*60)
print("   PYTHON ARRAYS - PRACTICE WORKBOOK")
print("="*60)
print()

# ==============================================================================
# EXERCISE 1: Creating and Accessing a 1D Array
# ==============================================================================
print("EXERCISE 1: Creating and Accessing a 1D Array")
print("-"*60)

# TODO: Create an array called 'subjects' with 5 subject names
# Example format: subjects = ["Math", "Science", ...]

# TODO: Print the first subject

# TODO: Print the last subject (use index -1)

# TODO: Print the third subject (remember: index starts at 0!)

# EXPECTED OUTPUT (something like):
# Math
# History
# English

# Write your code below:
# subjects = 
# print(...)


print()  # Leave this blank line

# ==============================================================================
# EXERCISE 2: Modifying an Array
# ==============================================================================
print("EXERCISE 2: Modifying an Array")
print("-"*60)

scores = [45, 67, 82, 91, 55, 78]
print(f"Original scores: {scores}")

# TODO: Change the score at index 0 to 50

# TODO: Change the score at index 3 to 95

# TODO: Add a new score of 88 to the end of the array
# HINT: Use .append()

# EXPECTED OUTPUT:
# Modified scores: [50, 67, 82, 95, 55, 78, 88]

# Write your code below:



# print(f"Modified scores: {scores}")

print()

# ==============================================================================
# EXERCISE 3: Finding the Average (Exam Favourite!)
# ==============================================================================
print("EXERCISE 3: Finding the Average")
print("-"*60)

temperatures = [23, 25, 22, 28, 30, 26, 24]
print(f"Temperatures: {temperatures}")

# TODO: Calculate the average temperature
# HINT 1: Use sum() to add all items
# HINT 2: Use len() to count how many items
# HINT 3: Average = Total / Count

# EXPECTED OUTPUT:
# Average temperature: 25.428571...

# Write your code below:



# print(f"Average temperature: {average}")

print()

# ==============================================================================
# EXERCISE 4: Finding Maximum and Minimum
# ==============================================================================
print("EXERCISE 4: Finding Maximum and Minimum")
print("-"*60)

exam_scores = [67, 89, 45, 92, 78, 55, 88, 91]
print(f"Exam scores: {exam_scores}")

# TODO: Find the highest score WITHOUT using max()
# HINT: Assume the first score is highest, then check each one

# TODO: Find the lowest score WITHOUT using min()

# EXPECTED OUTPUT:
# Highest score: 92
# Lowest score: 45

# Write your code below:



# print(f"Highest score: {highest}")
# print(f"Lowest score: {lowest}")

print()

# ==============================================================================
# EXERCISE 5: Counting Occurrences (Very Common in Exams!)
# ==============================================================================
print("EXERCISE 5: Counting Occurrences")
print("-"*60)

grades = ['A', 'B', 'A', 'C', 'B', 'A', 'D', 'A', 'B', 'C']
print(f"Grades: {grades}")

# TODO: Count how many times 'A' appears in the grades array
# HINT: Use a loop and a counter variable

# EXPECTED OUTPUT:
# Number of A grades: 4

# Write your code below:



# print(f"Number of A grades: {count}")

print()

# ==============================================================================
# EXERCISE 6: Working with a 2D Array
# ==============================================================================
print("EXERCISE 6: Working with a 2D Array")
print("-"*60)

# A 2D array representing test scores for 3 students in 4 subjects
student_scores = [
    [78, 82, 91, 85],  # Student 0
    [88, 76, 84, 92],  # Student 1
    [92, 89, 78, 81]   # Student 2
]

print("Student scores:")
for i, student in enumerate(student_scores):
    print(f"  Student {i}: {student}")

# TODO: Print Student 1's Science score (index 1)

# TODO: Print Student 2's History score (index 3)

# TODO: Change Student 0's Math score (index 0) from 78 to 80

# EXPECTED OUTPUT:
# Student 1 Science: 76
# Student 2 History: 81
# Updated scores: [[80, 82, 91, 85], [88, 76, 84, 92], [92, 89, 78, 81]]

# Write your code below:



# print(f"Student 1 Science: {...}")
# print(f"Student 2 History: {...}")
# print(f"Updated scores: {student_scores}")

print()

# ==============================================================================
# EXERCISE 7: Traversing a 2D Array with Nested Loops
# ==============================================================================
print("EXERCISE 7: Traversing a 2D Array (Nested Loops)")
print("-"*60)

matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

# TODO: Print each element of the 2D array using nested loops
# HINT: Outer loop for rows, inner loop for columns

# EXPECTED OUTPUT:
# 1 2 3
# 4 5 6
# 7 8 9

# Write your code below:



print()

# ==============================================================================
# EXERCISE 8: Bubble Sort (The Big One!)
# ==============================================================================
print("EXERCISE 8: Bubble Sort")
print("-"*60)

# TODO: Complete the bubble_sort function

def bubble_sort(arr):
    n = len(arr)
    
    # Outer loop
    for i in range(n):
        # Inner loop - compare neighbours
        for j in range(0, n - i - 1):
            # TODO: If current item is GREATER than next item, SWAP them!
            # HINT: Use a temporary variable
            pass  # Remove this 'pass' when you write your code
    
    return arr

# Test your function
numbers = [64, 34, 25, 12, 22, 11, 90]
print(f"Before sort: {numbers}")
# sorted_numbers = bubble_sort(numbers)
# print(f"After sort: {sorted_numbers}")

# EXPECTED OUTPUT:
# Before sort: [64, 34, 25, 12, 22, 11, 90]
# After sort: [11, 12, 22, 25, 34, 64, 90]

# Write your code in the function above!

print()

# ==============================================================================
# EXERCISE 9: Linear Search
# ==============================================================================
print("EXERCISE 9: Linear Search")
print("-"*60)

# TODO: Complete the linear_search function

def linear_search(arr, target):
    # TODO: Go through each item in the array
    # TODO: If the item matches target, return its index
    # TODO: If not found after checking all, return -1
    pass  # Remove this when you write your code

# Test your function
names = ["Alice", "Bob", "Charlie", "Diana", "Edward"]

# result = linear_search(names, "Charlie")
# print(f"Charlie found at index: {result}")  # Should be 2

# result = linear_search(names, "Zara")
# print(f"Zara found at index: {result}")  # Should be -1

print()

# ==============================================================================
# EXERCISE 10: Edexcel Past Paper Style Question
# ==============================================================================
print("EXERCISE 10: Past Paper Style Question")
print("-"*60)

"""
QUESTION:
A teacher wants to find the total marks for each student.
The marks are stored in a 2D array where each row is a student
and each column is a subject.

marks = [
    [65, 70, 80],   # Student 0
    [90, 85, 88],   # Student 1
    [72, 78, 75]    # Student 2
]

Write code to:
1. Calculate the total marks for each student
2. Store these totals in a new 1D array called 'totals'
3. Print the totals array

EXPECTED OUTPUT:
Student 0 total: 215
Student 1 total: 263
Student 2 total: 225
Totals: [215, 263, 225]
"""

marks = [
    [65, 70, 80],
    [90, 85, 88],
    [72, 78, 75]
]

# TODO: Write your solution here



print()

# ==============================================================================
# BONUS CHALLENGE: Comparing Two Arrays
# ==============================================================================
print("BONUS CHALLENGE: Comparing Two Arrays")
print("-"*60)

"""
Write a function that checks if two arrays are identical.
They must be the same length AND have the same elements in the same order.

Example:
[1, 2, 3] and [1, 2, 3] → True
[1, 2, 3] and [1, 3, 2] → False (different order)
[1, 2, 3] and [1, 2]    → False (different length)
"""

# TODO: Write your compare_arrays function here



# Test cases (uncomment to test):
# print(compare_arrays([1, 2, 3], [1, 2, 3]))  # True
# print(compare_arrays([1, 2, 3], [1, 3, 2]))  # False
# print(compare_arrays([1, 2, 3], [1, 2]))     # False

print()
print("="*60)
print("   END OF PRACTICE WORKBOOK")
print("="*60)
print("""
To check your answers:
1. Uncomment the print statements
2. Run: python arrays_exercises.py
3. Compare with expected output

Remember: Programming is learned by DOING, not just reading!
Keep practising! 🚀
""")
