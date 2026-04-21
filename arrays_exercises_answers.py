#!/usr/bin/env python3
"""
================================================================================
    PYTHON ARRAYS - PRACTICE WORKBOOK ANSWERS
    For Edexcel O Level / IGCSE Computer Science
    =============================================
    
    ONLY LOOK AT THIS AFTER YOU'VE TRIED THE EXERCISES! 😉
    
    These are suggested answers. Your code might look slightly different
    and still be correct - that's perfectly fine!
================================================================================
"""

print("="*60)
print("   PYTHON ARRAYS - PRACTICE WORKBOOK ANSWERS")
print("="*60)
print()

# ==============================================================================
# EXERCISE 1: Creating and Accessing a 1D Array
# ==============================================================================
print("EXERCISE 1: Creating and Accessing a 1D Array")
print("-"*60)

subjects = ["Math", "Science", "English", "Geography", "History"]
print(subjects[0])    # First subject
print(subjects[-1])   # Last subject
print(subjects[2])    # Third subject (index 2)

print()

# ==============================================================================
# EXERCISE 2: Modifying an Array
# ==============================================================================
print("EXERCISE 2: Modifying an Array")
print("-"*60)

scores = [45, 67, 82, 91, 55, 78]
print(f"Original scores: {scores}")

scores[0] = 50
scores[3] = 95
scores.append(88)

print(f"Modified scores: {scores}")

print()

# ==============================================================================
# EXERCISE 3: Finding the Average
# ==============================================================================
print("EXERCISE 3: Finding the Average")
print("-"*60)

temperatures = [23, 25, 22, 28, 30, 26, 24]
print(f"Temperatures: {temperatures}")

total = sum(temperatures)
count = len(temperatures)
average = total / count

print(f"Average temperature: {average}")

print()

# ==============================================================================
# EXERCISE 4: Finding Maximum and Minimum
# ==============================================================================
print("EXERCISE 4: Finding Maximum and Minimum")
print("-"*60)

exam_scores = [67, 89, 45, 92, 78, 55, 88, 91]
print(f"Exam scores: {exam_scores}")

# Finding highest without max()
highest = exam_scores[0]
for score in exam_scores:
    if score > highest:
        highest = score

# Finding lowest without min()
lowest = exam_scores[0]
for score in exam_scores:
    if score < lowest:
        lowest = score

print(f"Highest score: {highest}")
print(f"Lowest score: {lowest}")

print()

# ==============================================================================
# EXERCISE 5: Counting Occurrences
# ==============================================================================
print("EXERCISE 5: Counting Occurrences")
print("-"*60)

grades = ['A', 'B', 'A', 'C', 'B', 'A', 'D', 'A', 'B', 'C']
print(f"Grades: {grades}")

count = 0
for grade in grades:
    if grade == 'A':
        count = count + 1

print(f"Number of A grades: {count}")

print()

# ==============================================================================
# EXERCISE 6: Working with a 2D Array
# ==============================================================================
print("EXERCISE 6: Working with a 2D Array")
print("-"*60)

student_scores = [
    [78, 82, 91, 85],
    [88, 76, 84, 92],
    [92, 89, 78, 81]
]

print("Student scores:")
for i, student in enumerate(student_scores):
    print(f"  Student {i}: {student}")

# Student 1's Science score (index 1)
print(f"Student 1 Science: {student_scores[1][1]}")

# Student 2's History score (index 3)
print(f"Student 2 History: {student_scores[2][3]}")

# Change Student 0's Math score
student_scores[0][0] = 80

print(f"Updated scores: {student_scores}")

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

for row in range(len(matrix)):
    for col in range(len(matrix[row])):
        print(matrix[row][col], end=" ")
    print()

print()

# ==============================================================================
# EXERCISE 8: Bubble Sort
# ==============================================================================
print("EXERCISE 8: Bubble Sort")
print("-"*60)

def bubble_sort(arr):
    n = len(arr)
    
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                # Swap them!
                temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
    
    return arr

numbers = [64, 34, 25, 12, 22, 11, 90]
print(f"Before sort: {numbers}")
sorted_numbers = bubble_sort(numbers)
print(f"After sort: {sorted_numbers}")

print()

# ==============================================================================
# EXERCISE 9: Linear Search
# ==============================================================================
print("EXERCISE 9: Linear Search")
print("-"*60)

def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

names = ["Alice", "Bob", "Charlie", "Diana", "Edward"]

result = linear_search(names, "Charlie")
print(f"Charlie found at index: {result}")

result = linear_search(names, "Zara")
print(f"Zara found at index: {result}")

print()

# ==============================================================================
# EXERCISE 10: Past Paper Style Question
# ==============================================================================
print("EXERCISE 10: Past Paper Style Question")
print("-"*60)

marks = [
    [65, 70, 80],
    [90, 85, 88],
    [72, 78, 75]
]

totals = []

for student in range(len(marks)):
    total = 0
    for subject in range(len(marks[student])):
        total = total + marks[student][subject]
    totals.append(total)
    print(f"Student {student} total: {total}")

print(f"Totals: {totals}")

print()

# ==============================================================================
# BONUS CHALLENGE: Comparing Two Arrays
# ==============================================================================
print("BONUS CHALLENGE: Comparing Two Arrays")
print("-"*60)

def compare_arrays(arr1, arr2):
    if len(arr1) != len(arr2):
        return False
    
    for i in range(len(arr1)):
        if arr1[i] != arr2[i]:
            return False
    
    return True

print(compare_arrays([1, 2, 3], [1, 2, 3]))  # True
print(compare_arrays([1, 2, 3], [1, 3, 2]))  # False
print(compare_arrays([1, 2, 3], [1, 2]))     # False

print()
print("="*60)
print("   END OF ANSWERS")
print("="*60)
