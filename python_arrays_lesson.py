#!/usr/bin/env python3
"""
================================================================================
    THE ULTIMATE INTERACTIVE PYTHON ARRAYS TUTORIAL
    For Edexcel O Level / IGCSE Computer Science
    =============================================
    
    Welcome, brave learner! 
    This is NOT a boring textbook. This is a story-driven adventure where YOU
    are the hero, and ARRAYS are your superpower.
    
    Who is this for?
    - Absolute beginners who find computer terms scary
    - Students who ask "But WHERE do we actually USE this in real life??"
    - Anyone preparing for Edexcel O Level / IGCSE Computer Science
    
    What will you learn?
    - 1D Arrays (like a row of lockers)
    - 2D Arrays / Multi-dimensional arrays (like a cinema seating plan)
    - Sorting arrays (Bubble Sort - like organising a messy bookshelf)
    - Searching arrays (Linear Search - like finding a friend in a queue)
    - Comparing arrays
    - Real-world applications everywhere!
    
    HOW TO USE THIS FILE:
    1. Save it as 'python_arrays_lesson.py'
    2. Open a terminal/command prompt
    3. Type: python python_arrays_lesson.py
    4. Follow the instructions and type your answers when asked!
    
    Let's begin your journey...
================================================================================
"""

import time
import sys

def slow_print(text, delay=0.01):
    """Prints text with a slight typing effect for storytelling."""
    for char in text:
        sys.stdout.write(char)
        sys.stdout.flush()
        time.sleep(delay)
    print()

def wait_for_enter():
    """Pauses until the student presses Enter."""
    input("\n👉 Press ENTER to continue...")

def get_input(prompt):
    """Gets input from the student."""
    return input(f"\n{prompt}")

def check_answer(student_answer, correct_answers):
    """Checks if the student's answer is correct (accepts multiple correct answers)."""
    if isinstance(correct_answers, str):
        correct_answers = [correct_answers]
    return student_answer.strip().lower() in [ans.lower() for ans in correct_answers]

def lesson_header(title):
    """Prints a fancy lesson header."""
    print("\n" + "="*70)
    print(f"  {title}")
    print("="*70)

def code_example(code, explanation=""):
    """Prints a code block nicely."""
    print("\n" + "-"*50)
    print("🐍 PYTHON CODE:")
    print("-"*50)
    print(code)
    print("-"*50)
    if explanation:
        print(f"💡 {explanation}")

# ==============================================================================
# CHAPTER 1: THE LIBRARY SHELF - What on Earth is an Array?
# ==============================================================================

def chapter_1():
    lesson_header("CHAPTER 1: THE LIBRARY SHELF 📚")
    
    slow_print("""
    Once upon a time, there was a student named Alex.
    
    Alex loved reading books, but their bedroom was a MESS. 
    Books were everywhere - under the bed, on the chair, 
    even in the fridge (don't ask how that happened!).
    
    One day, Alex's mum bought them a special SHELF with 5 numbered boxes:
    
        Box 0    Box 1    Box 2    Box 3    Box 4
        [___]    [___]    [___]    [___]    [___]
    
    "Alex," said Mum, "Box 0 is for your Adventure books.
     Box 1 is for your Science books. Box 2 is for History..."
    
    And just like that, Alex could find ANY book instantly!
    They just had to look at the NUMBER on the box.
    
    🎉 CONGRATULATIONS! You just understood what an ARRAY is!
    """)
    
    wait_for_enter()
    
    slow_print("""
    ☕ REAL TALK: What is an Array? ☕
    ---------------------------------
    
    An array is just a ROW OF NUMBERED BOXES where you can store things.
    
    In Computer Science words:
    - Array = A collection of items stored in numbered positions
    - Index = The number of the box (ALWAYS starts at 0 in Python!)
    - Element = The actual item inside the box
    
    Think of it like this:
    🏫 Your school has lockers numbered 0, 1, 2, 3...
    🏨 A hotel has rooms numbered 0, 1, 2, 3...
    🅿️ A car park has bays numbered 0, 1, 2, 3...
    
    The NUMBER helps you find exactly what you're looking for!
    """)
    
    wait_for_enter()
    
    slow_print("""
    Let's see this in Python code!
    """)
    
    code_example(
"""
# This creates an array (called a 'list' in Python) of 5 test scores
scores = [85, 92, 78, 65, 88]

# The computer stores it like this in memory:
# Index:     0    1    2    3    4
# Value:    [85] [92] [78] [65] [88]

print(scores[0])   # Prints 85 (the first item)
print(scores[2])   # Prints 78 (the third item)
""",
"scores[0] means 'go to box number 0 and show me what's inside'"
    )
    
    wait_for_enter()
    
    # Interactive Exercise
    slow_print("""
    🎯 YOUR TURN! Let's practise!
    -------------------------------
    
    Imagine you have this array of student names:
    
    names = ["Zara", "Omar", "Lisa", "Noah", "Emma"]
    
    Index:      0       1       2       3       4
    Value:    [Zara]  [Omar]  [Lisa]  [Noah]  [Emma]
    """)
    
    answer = get_input("What is names[2]? (Type the name): ")
    if check_answer(answer, "Lisa"):
        slow_print("✅ CORRECT! names[2] is 'Lisa'. Box number 2 contains Lisa!")
    else:
        slow_print(f"❌ Not quite! names[2] is 'Lisa'. Remember: we start counting from 0!")
    
    answer2 = get_input("\nWhat index is 'Noah' at? (Type the number): ")
    if check_answer(answer2, "3"):
        slow_print("✅ CORRECT! 'Noah' is at index 3.")
    else:
        slow_print(f"❌ Not quite! 'Noah' is at index 3. [0=Zara, 1=Omar, 2=Lisa, 3=Noah, 4=Emma]")
    
    wait_for_enter()
    
    slow_print("""
    🌍 REAL WORLD: Where are 1D Arrays used?
    -----------------------------------------
    
    You use arrays EVERY DAY without realising it!
    
    📱 Your Contacts List:
       contacts = ["Mum", "Dad", "Best Friend", "Pizza Place"]
       
    🎵 Your Music Playlist:
       playlist = ["Song 1", "Song 2", "Song 3", "Song 4"]
       
    🛒 Your Online Shopping Cart:
       cart = ["T-shirt", "Shoes", "Headphones"]
       
    📊 Your Exam Results:
       results = [78, 85, 92, 88, 76]
       
    🎮 Game High Scores:
       high_scores = [5000, 4200, 3800, 2100, 1500]
    
    Every time you see a LIST of similar things, that's basically an array!
    """)
    
    wait_for_enter()
    
    # Live coding exercise
    slow_print("""
    💻 LET'S CODE TOGETHER!
    -----------------------
    
    I'm going to create an array and you can try to access items!
    """)
    
    temperatures = [23, 25, 22, 28, 30, 26, 24]
    slow_print(f"Weekly temperatures: {temperatures}")
    slow_print("Index:               0   1   2   3   4   5   6")
    
    idx = int(get_input("Enter an index (0-6) to see that day's temperature: "))
    if 0 <= idx <= 6:
        slow_print(f"Day {idx} temperature was: {temperatures[idx]}°C")
    else:
        slow_print("That index is out of range! Remember, valid indexes are 0 to 6.")
    
    wait_for_enter()

# ==============================================================================
# CHAPTER 2: THE CINEMA SEATING PLAN - 2D Arrays
# ==============================================================================

def chapter_2():
    lesson_header("CHAPTER 2: THE CINEMA SEATING PLAN 🎬")
    
    slow_print("""
    Alex's story continues...
    
    Alex got a weekend job at the local cinema! 
    The manager showed them the seating plan:
    
                Seat 0   Seat 1   Seat 2   Seat 3
    Row 0:      [A1]     [A2]     [A3]     [A4]
    Row 1:      [B1]     [B2]     [B3]     [B4]
    Row 2:      [C1]     [C2]     [C3]     [C4]
    
    "To find any seat," said the manager, "you need TWO numbers:
     the ROW number and the SEAT number."
    
    "Seat [1][2] means Row 1, Seat 2 - that's B3!"
    
    🎉 THIS IS A 2D ARRAY (Two-Dimensional Array)!
    """)
    
    wait_for_enter()
    
    slow_print("""
    ☕ REAL TALK: What is a 2D Array? ☕
    -----------------------------------
    
    A 2D array is like a GRID or a TABLE.
    Instead of one number to find your item, you need TWO numbers:
    - First number = Which row?
    - Second number = Which column?
    
    Think of it like:
    🎬 Cinema seats: Row 3, Seat 5
    🗺️ Map coordinates: Latitude, Longitude
    📊 Excel spreadsheet: Cell B4 (Column B, Row 4)
    🎮 Battleships game: "You sunk my battleship at D-5!"
    🏢 Car park floors: Floor 2, Bay 15
    """)
    
    wait_for_enter()
    
    slow_print("""
    Let's see this in Python!
    """)
    
    code_example(
"""
# A 2D array representing a cinema (3 rows, 4 seats per row)
cinema = [
    ["A1", "A2", "A3", "A4"],   # Row 0
    ["B1", "B2", "B3", "B4"],   # Row 1
    ["C1", "C2", "C3", "C4"]    # Row 2
]

print(cinema[1][2])   # Prints "B3"
#              ↑  ↑
#            Row  Seat

print(cinema[0][3])   # Prints "A4"
""",
"cinema[1][2] means: go to Row 1, then go to Seat 2 in that row"
    )
    
    wait_for_enter()
    
    slow_print("""
    🎯 YOUR TURN! Cinema Challenge!
    -------------------------------
    
    cinema = [
        ["A1", "A2", "A3", "A4"],
        ["B1", "B2", "B3", "B4"],
        ["C1", "C2", "C3", "C4"]
    ]
    """)
    
    ans = get_input("What is at cinema[2][0]? ")
    if check_answer(ans, "C1"):
        slow_print("✅ PERFECT! Row 2, Seat 0 is C1!")
    else:
        slow_print("❌ Not quite! cinema[2][0] is 'C1'. Row 2, first seat.")
    
    wait_for_enter()
    
    slow_print("""
    🌍 REAL WORLD: Where are 2D Arrays used?
    -----------------------------------------
    
    2D arrays are EVERYWHERE! You just never called them that before:
    
    🎮 Video Games:
       game_map = [
           ["🌲", "🌲", "🏰"],
           ["🌲", "👤", "🌲"],
           ["🐉", "🌲", "🌲"]
       ]
       Your character's position is at [1][1]!
    
    📸 Digital Photos:
       A photo is just a 2D array of pixels!
       Each pixel has a colour value.
       photo[100][200] = the colour of the pixel at row 100, column 200
    
    📊 Spreadsheets (Excel/Google Sheets):
       Every cell has a row and column address!
       sheet[5][2] might be the price of an item
    
    🧮 Sudoku Puzzles:
       grid = [
           [5, 3, 0, 0, 7, 0, 0, 0, 0],
           [6, 0, 0, 1, 9, 5, 0, 0, 0],
           ...
       ]
    
    🗺️ Google Maps:
       The entire world map is divided into a massive grid!
       Each square has coordinates [latitude][longitude]
    """)
    
    wait_for_enter()
    
    # Interactive 2D array exercise
    slow_print("""
    💻 LET'S CODE TOGETHER!
    -----------------------
    
    Here's a class test score sheet for 3 students across 4 subjects:
    """)
    
    scores_2d = [
        [78, 82, 91, 85],  # Student 0: Zara
        [88, 76, 84, 92],  # Student 1: Omar
        [92, 89, 78, 81]   # Student 2: Lisa
    ]
    
    slow_print("Math  Science  English  History")
    for i, row in enumerate(scores_2d):
        slow_print(f"Student {i}: {row}")
    
    row = int(get_input("\nEnter a student number (0-2): "))
    col = int(get_input("Enter a subject number (0=Math, 1=Science, 2=English, 3=History): "))
    
    if 0 <= row <= 2 and 0 <= col <= 3:
        slow_print(f"Student {row}'s score in subject {col} is: {scores_2d[row][col]}")
    else:
        slow_print("Those coordinates are outside the array! Be careful with your indexes.")
    
    wait_for_enter()

# ==============================================================================
# CHAPTER 3: SORTING - Organising the Mess (Bubble Sort)
# ==============================================================================

def chapter_3():
    lesson_header("CHAPTER 3: ORGANISING THE MESS - Bubble Sort 🫧")
    
    slow_print("""
    Back to Alex's story...
    
    Alex is now a teacher's assistant! 
    The teacher gave Alex a pile of 5 test papers with these scores:
    
    [78, 92, 65, 88, 71]
    
    "Please organise these from LOWEST to HIGHEST," said the teacher.
    
    Alex thought: "I'll compare two at a time. If they're in the wrong
    order, I'll swap them!"
    
    Pass 1:
    [78, 92, 65, 88, 71]  → 78 and 92 OK, move on
    [78, 65, 92, 88, 71]  → 92 and 65 WRONG! Swap!
    [78, 65, 88, 92, 71]  → 92 and 88 WRONG! Swap!
    [78, 65, 88, 71, 92]  → 92 and 71 WRONG! Swap!
    
    The BIGGEST number (92) has 'bubbled' to the end! 🫧
    
    Pass 2:
    [65, 78, 88, 71, 92]  → Keep comparing and swapping...
    [65, 78, 71, 88, 92]
    
    Pass 3:
    [65, 71, 78, 88, 92]  → Almost there!
    
    Pass 4:
    [65, 71, 78, 88, 92]  → Done! Sorted!
    
    🎉 THIS IS BUBBLE SORT!
    """)
    
    wait_for_enter()
    
    slow_print("""
    ☕ REAL TALK: How Bubble Sort Works ☕
    -------------------------------------
    
    Imagine a line of students ordered by height... but they're all mixed up!
    
    The teacher says: "Everyone, compare yourself to the person on your RIGHT.
    If you're TALLER, swap places with them!"
    
    They keep doing this until the tallest person is at the end.
    Then they do it again for the remaining people.
    
    STEP BY STEP:
    1. Look at the first two items
    2. Are they in the wrong order? SWAP them!
    3. Move to the next pair
    4. Repeat until you reach the end
    5. The largest item is now at the end!
    6. Repeat the whole process (ignoring the sorted end items)
    
    Why is it called "Bubble" Sort?
    Because the biggest numbers "bubble up" to the top/end!
    Like bubbles in a fizzy drink rising to the surface!
    """)
    
    wait_for_enter()
    
    slow_print("""
    Let's see Bubble Sort in Python!
    """)
    
    code_example(
"""
# Bubble Sort in Python
def bubble_sort(arr):
    n = len(arr)  # How many items?
    
    # Outer loop: repeat for each item
    for i in range(n):
        # Inner loop: compare neighbours
        # We subtract i because the last i items are already sorted!
        for j in range(0, n - i - 1):
            
            # If current item is BIGGER than next item, SWAP!
            if arr[j] > arr[j + 1]:
                # Swap them!
                temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
                
    return arr

# Test it!
scores = [78, 92, 65, 88, 71]
print(bubble_sort(scores))
# Output: [65, 71, 78, 88, 92]
""",
"We compare each pair. If left > right, we swap. Big numbers 'bubble' to the end!"
    )
    
    wait_for_enter()
    
    slow_print("""
    🎯 YOUR TURN! Trace Table Challenge!
    -------------------------------------
    
    Trace tables are a BIG part of the Edexcel exam!
    Let's trace through Bubble Sort together.
    
    Array: [5, 3, 8, 1]
    
    Pass 1:
    Compare 5 and 3 → Swap! → [3, 5, 8, 1]
    Compare 5 and 8 → OK    → [3, 5, 8, 1]
    Compare 8 and 1 → Swap! → [3, 5, 1, 8]  ← 8 is in its final place!
    """)
    
    ans = get_input("In Pass 2, what will the array be after comparing 5 and 1? ")
    if "3" in ans and "1" in ans and "5" in ans:
        slow_print("✅ CORRECT! It becomes [3, 1, 5, 8]")
    else:
        slow_print("❌ The answer is [3, 1, 5, 8]. 5 and 1 swap, 8 stays at the end.")
    
    wait_for_enter()
    
    slow_print("""
    🌍 REAL WORLD: Why do we sort things?
    --------------------------------------
    
    Sorting is EVERYWHERE:
    
    🏆 Leaderboards:
       Games sort scores from highest to lowest
       
    💰 Bank Statements:
       Transactions sorted by date
       
    📚 Library Books:
       Sorted alphabetically by author
       
    🛒 Amazon Search:
       "Sort by: Price Low to High"
       
    📊 Exam Results:
       Schools sort students by total marks to decide rankings
       
    Without sorting, finding things would take FOREVER!
    """)
    
    wait_for_enter()

# ==============================================================================
# CHAPTER 4: SEARCHING - Finding Things Fast (Linear Search)
# ==============================================================================

def chapter_4():
    lesson_header("CHAPTER 4: FINDING THINGS - Linear Search 🔍")
    
    slow_print("""
    Alex's next challenge...
    
    Alex is helping at the school office.
    A parent calls: "Is my child, Noah, in today's attendance register?"
    
    The register is just a list of names:
    ["Zara", "Omar", "Lisa", "Noah", "Emma", "Kai", "Ava"]
    
    Alex has to check each name ONE BY ONE from the start:
    
    Is it Zara?  ❌ No
    Is it Omar?  ❌ No
    Is it Lisa?  ❌ No
    Is it Noah?  ✅ YES! Found at position 3!
    
    🎉 THIS IS LINEAR SEARCH!
    """)
    
    wait_for_enter()
    
    slow_print("""
    ☕ REAL TALK: How Linear Search Works ☕
    ----------------------------------------
    
    Imagine looking for your friend in a queue.
    You start at the front and ask each person:
    "Are you [friend's name]?"
    
    If YES → Found them! Stop looking!
    If NO  → Move to the next person
    
    If you reach the end and haven't found them → They're not in the queue!
    
    This is the simplest search. It's not the fastest for huge lists,
    but it works on ANY list - even if it's not sorted!
    """)
    
    wait_for_enter()
    
    code_example(
"""
# Linear Search in Python
def linear_search(arr, target):
    # Go through each item one by one
    for i in range(len(arr)):
        # Is this the item we're looking for?
        if arr[i] == target:
            return i  # Return the position where we found it!
    
    return -1  # Not found!

# Test it!
names = ["Zara", "Omar", "Lisa", "Noah", "Emma"]
position = linear_search(names, "Noah")
print(f"Found at index: {position}")  # Output: Found at index: 3

position = linear_search(names, "James")
print(f"Found at index: {position}")  # Output: Found at index: -1
""",
"We check each item in order. If found, return the index. If not found after checking all, return -1."
    )
    
    wait_for_enter()
    
    slow_print("""
    🌍 REAL WORLD: Where is Linear Search used?
    --------------------------------------------
    
    🔍 Finding a contact in your phone (if not sorted)
    🛒 Checking if an item is in your shopping list
    🎮 Looking for a specific player in a small game lobby
    📋 Checking if a username is taken (small websites)
    🏫 Finding a student's record in a small class
    
    For HUGE lists (like Google searching the whole internet),
    computers use smarter searches. But Linear Search is the
    foundation that everything else is built on!
    """)
    
    wait_for_enter()

# ==============================================================================
# CHAPTER 5: COMPARING ARRAYS
# ==============================================================================

def chapter_5():
    lesson_header("CHAPTER 5: COMPARING ARRAYS ⚖️")
    
    slow_print("""
    Alex is now helping the IT department!
    
    Two teachers both submitted class attendance lists.
    Alex needs to check if they're the SAME.
    
    Class A: ["Zara", "Omar", "Lisa"]
    Class B: ["Zara", "Omar", "Lisa"]
    
    "Easy!" says Alex. "I just check each position:
    
    Position 0: Zara == Zara ✅
    Position 1: Omar == Omar ✅
    Position 2: Lisa == Lisa ✅
    
    All match! The lists are identical!"
    
    But what about:
    Class A: ["Zara", "Omar", "Lisa"]
    Class B: ["Zara", "Lisa", "Omar"]
    
    Position 1: Omar != Lisa ❌
    Not the same! (Order matters in arrays!)
    """)
    
    wait_for_enter()
    
    code_example(
"""
# Comparing two arrays
def arrays_equal(arr1, arr2):
    # First check: are they the same length?
    if len(arr1) != len(arr2):
        return False
    
    # Check each position
    for i in range(len(arr1)):
        if arr1[i] != arr2[i]:
            return False  # Found a difference!
    
    return True  # All elements match!

# Test it!
list_a = [10, 20, 30]
list_b = [10, 20, 30]
list_c = [10, 25, 30]

print(arrays_equal(list_a, list_b))  # True
print(arrays_equal(list_a, list_c))  # False
""",
"We check: 1) Same length? 2) Each element in the same position is equal?"
    )
    
    wait_for_enter()
    
    slow_print("""
    🎯 YOUR TURN!
    -------------
    
    Array X: [5, 10, 15]
    Array Y: [5, 10, 15]
    Array Z: [5, 15, 10]
    """)
    
    ans = get_input("Are X and Z equal? (yes/no): ")
    if check_answer(ans, ["no", "n"]):
        slow_print("✅ CORRECT! X and Z have the same numbers but in DIFFERENT order. Arrays care about order!")
    else:
        slow_print("❌ Incorrect! X and Z are NOT equal because the order is different. [5,10,15] != [5,15,10]")
    
    wait_for_enter()

# ==============================================================================
# CHAPTER 6: ARRAY OPERATIONS - The Toolkit
# ==============================================================================

def chapter_6():
    lesson_header("CHAPTER 6: THE ARRAY TOOLKIT 🧰")
    
    slow_print("""
    Let's build your array skills with practical operations you'll need!
    """)
    
    wait_for_enter()
    
    # Finding max and min
    slow_print("""
    🔧 TOOL 1: Finding the Biggest and Smallest
    ---------------------------------------------
    
    Exam scores: [78, 92, 65, 88, 71]
    
    What's the highest score? What's the lowest?
    """)
    
    code_example(
"""
scores = [78, 92, 65, 88, 71]

# Finding maximum
highest = scores[0]  # Start by assuming first is highest
for score in scores:
    if score > highest:
        highest = score
print(f"Highest: {highest}")  # 92

# Finding minimum
lowest = scores[0]   # Start by assuming first is lowest
for score in scores:
    if score < lowest:
        lowest = score
print(f"Lowest: {lowest}")   # 65

# EASY WAY in Python:
print(max(scores))  # 92
print(min(scores))  # 65
""",
"We keep track of the best/worst we've seen so far and update when we find better/worse"
    )
    
    wait_for_enter()
    
    # Calculating average
    slow_print("""
    🔧 TOOL 2: Calculating the Average
    -----------------------------------
    
    "What's the class average?" asks the teacher.
    """)
    
    code_example(
"""
scores = [78, 92, 65, 88, 71]

# Method 1: Manual
total = 0
for score in scores:
    total = total + score

average = total / len(scores)
print(f"Average: {average}")  # 78.8

# Method 2: Python shortcut
total = sum(scores)
average = total / len(scores)
print(f"Average: {average}")
""",
"Sum all items, then divide by how many items there are"
    )
    
    wait_for_enter()
    
    # Counting occurrences
    slow_print("""
    🔧 TOOL 3: Counting Occurrences
    ---------------------------------
    
    "How many students got 100?" asks the principal.
    """)
    
    code_example(
"""
scores = [100, 85, 100, 92, 100, 78]

count = 0
for score in scores:
    if score == 100:
        count = count + 1

print(f"Students with 100: {count}")  # 3
""",
"Go through the array and count how many times we see the target value"
    )
    
    wait_for_enter()
    
    # Traversing a 2D array
    slow_print("""
    🔧 TOOL 4: Traversing a 2D Array (Nested Loops)
    ------------------------------------------------
    
    "I need to print ALL the test scores!" says Alex.
    """)
    
    code_example(
"""
# 2D array of scores for 3 students, 4 subjects
scores = [
    [78, 82, 91, 85],
    [88, 76, 84, 92],
    [92, 89, 78, 81]
]

# Nested loops - a loop inside a loop!
for row in range(3):        # For each student
    for col in range(4):    # For each subject
        print(scores[row][col], end=" ")
    print()  # New line after each student

# Output:
# 78 82 91 85
# 88 76 84 92
# 92 89 78 81
""",
"Outer loop goes through rows. Inner loop goes through columns. Together they visit EVERY element!"
    )
    
    wait_for_enter()

# ==============================================================================
# CHAPTER 7: EXAM PRACTICE - Past Paper Style Questions
# ==============================================================================

def chapter_7():
    lesson_header("CHAPTER 7: EXAM PRACTICE TIME 📝")
    
    slow_print("""
    Time to prepare for your Edexcel O Level / IGCSE exam!
    
    The exam will test you on:
    ✓ Declaring arrays
    ✓ Initialising arrays  
    ✓ Accessing elements using indexes
    ✓ Traversing arrays (loops)
    ✓ Bubble sort algorithm
    ✓ Linear search algorithm
    ✓ 2D arrays
    ✓ Pseudocode
    """)
    
    wait_for_enter()
    
    # Question 1
    slow_print("""
    📝 QUESTION 1 (Pseudocode to Python)
    -------------------------------------
    
    The following pseudocode declares an array and prints the first element.
    Write the equivalent Python code:
    
    DECLARE names : ARRAY[0:4] OF STRING
    names[0] ← "Alice"
    names[1] ← "Bob"
    names[2] ← "Charlie"
    names[3] ← "Diana"
    names[4] ← "Edward"
    OUTPUT names[0]
    """)
    
    slow_print("""
    ✅ ANSWER:
    names = ["Alice", "Bob", "Charlie", "Diana", "Edward"]
    print(names[0])
    
    💡 Note: In Python we don't declare the size first.
    We just create the list with values inside!
    """)
    
    wait_for_enter()
    
    # Question 2
    slow_print("""
    📝 QUESTION 2 (Trace Table - Very Common in Exams!)
    ----------------------------------------------------
    
    Trace the following algorithm when arr = [4, 2, 5, 1]:
    
    FOR i ← 0 TO 2
        FOR j ← 0 TO 2 - i
            IF arr[j] > arr[j+1] THEN
                temp ← arr[j]
                arr[j] ← arr[j+1]
                arr[j+1] ← temp
            ENDIF
        NEXT j
    NEXT i
    
    What are the values of arr after the algorithm finishes?
    """)
    
    ans = get_input("Your answer (e.g., [1, 2, 4, 5]): ")
    if "1" in ans and "2" in ans and "4" in ans and "5" in ans:
        slow_print("✅ CORRECT! The array is sorted: [1, 2, 4, 5]")
    else:
        slow_print("❌ The correct answer is [1, 2, 4, 5]. This is Bubble Sort!")
    
    wait_for_enter()
    
    # Question 3
    slow_print("""
    📝 QUESTION 3 (2D Array Access)
    --------------------------------
    
    A 2D array called grid is declared as:
    grid = [
        [10, 20, 30],
        [40, 50, 60],
        [70, 80, 90]
    ]
    
    a) What is the value of grid[1][2]?
    b) What is the value of grid[2][0]?
    """)
    
    ans_a = get_input("a) grid[1][2] = ")
    if check_answer(ans_a, "60"):
        slow_print("✅ a) CORRECT! Row 1, Column 2 is 60")
    else:
        slow_print("❌ a) The answer is 60. Row 1 is [40,50,60], so index 2 is 60.")
    
    ans_b = get_input("b) grid[2][0] = ")
    if check_answer(ans_b, "70"):
        slow_print("✅ b) CORRECT! Row 2, Column 0 is 70")
    else:
        slow_print("❌ b) The answer is 70. Row 2 is [70,80,90], so index 0 is 70.")
    
    wait_for_enter()
    
    # Question 4
    slow_print("""
    📝 QUESTION 4 (Writing an Algorithm)
    -------------------------------------
    
    Write pseudocode to find the largest number in an array called nums
    of size 10.
    
    ✅ ANSWER:
    ---------
    max ← nums[0]
    FOR i ← 1 TO 9
        IF nums[i] > max THEN
            max ← nums[i]
        ENDIF
    NEXT i
    OUTPUT max
    
    💡 Python version:
    max_val = nums[0]
    for i in range(1, 10):
        if nums[i] > max_val:
            max_val = nums[i]
    print(max_val)
    """)
    
    wait_for_enter()

# ==============================================================================
# CHAPTER 8: REAL WORLD APPLICATIONS GALORE
# ==============================================================================

def chapter_8():
    lesson_header("CHAPTER 8: REAL WORLD APPLICATIONS 🌍")
    
    slow_print("""
    "But Miss, when will I EVER use this?"
    
    Let me show you exactly where arrays power YOUR world:
    """)
    
    wait_for_enter()
    
    slow_print("""
    📱 SOCIAL MEDIA - Instagram/TikTok
    -----------------------------------
    When you scroll through your feed, you're looking at an ARRAY of posts!
    
    posts = [post1, post2, post3, post4, ...]
    
    The app stores ALL posts in an array, then shows you one at a time.
    When you swipe, it just moves to the NEXT INDEX!
    
    Each post itself is like a mini-array:
    post = [username, image, caption, likes_count, comments]
    """)
    
    wait_for_enter()
    
    slow_print("""
    🎮 VIDEO GAMES - Minecraft, FIFA, Fortnite
    -------------------------------------------
    
    Your inventory? An array!
    inventory = ["sword", "shield", "potion", "apple"]
    
    The game map? A 2D array!
    map = [
        ["grass", "grass", "water"],
        ["tree",  "grass", "grass"],
        ["grass", "rock",  "grass"]
    ]
    
    Enemy positions? Arrays of coordinates!
    enemies = [[10, 20], [50, 30], [80, 80]]
    
    Scoreboards? Sorted arrays!
    high_scores = [50000, 42000, 38000, 21000]
    """)
    
    wait_for_enter()
    
    slow_print("""
    🛒 ONLINE SHOPPING - Amazon, Shein, Food Delivery
    --------------------------------------------------
    
    Your shopping cart? An array!
    cart = ["T-shirt", "Jeans", "Sneakers"]
    
    Product prices? An array!
    prices = [19.99, 34.50, 59.00]
    
    Star ratings? An array of numbers!
    ratings = [5, 4, 5, 3, 5, 4, 4]
    average = sum(ratings) / len(ratings)  # 4.3 stars!
    
    "Customers also bought" = comparing arrays to find similarities!
    """)
    
    wait_for_enter()
    
    slow_print("""
    🎵 MUSIC & VIDEO - Spotify, YouTube, Netflix
    ---------------------------------------------
    
    Your playlist? An array of songs!
    playlist = ["Song A", "Song B", "Song C"]
    
    "Up Next" queue? An array!
    
    Watch history? An array!
    history = ["Stranger Things S1E1", "Stranger Things S1E2", ...]
    
    Skip forward? Move to the NEXT INDEX.
    Skip back? Move to the PREVIOUS INDEX.
    Shuffle? Randomly REORDER the array!
    """)
    
    wait_for_enter()
    
    slow_print("""
    🏥 HOSPITALS & HEALTH
    ---------------------
    
    Patient waiting list? An array!
    patients = ["Patient A", "Patient B", "Patient C"]
    
    Heart rate monitor readings (last 60 seconds)?
    heart_rates = [72, 73, 71, 74, 72, 70, 69, ...]
    
    Body temperature taken every hour for a day?
    temps = [36.5, 36.6, 36.8, 37.1, 37.5, 37.2, 36.9]
    
    Finding the highest fever? Use MAX on the array!
    """)
    
    wait_for_enter()
    
    slow_print("""
    🏫 SCHOOL & EDUCATION
    ---------------------
    
    Student register? An array of names!
    Register = ["Zara", "Omar", "Lisa", "Noah"]
    
    Test scores for the whole class?
    scores = [78, 85, 92, 67, 88, 91]
    
    Seating plan? A 2D array!
    seats = [
        ["Zara", "Omar"],
        ["Lisa", "Noah"]
    ]
    
    Sorting students by total marks for prize-giving?
    BUBBLE SORT!
    """)
    
    wait_for_enter()

# ==============================================================================
# CHAPTER 9: QUICK REFERENCE CARD
# ==============================================================================

def chapter_9():
    lesson_header("CHAPTER 9: YOUR CHEAT SHEET 📋")
    
    slow_print("""
    Print this out and stick it on your wall!
    
    ╔══════════════════════════════════════════════════════════════════════╗
    ║                    PYTHON ARRAYS - QUICK REFERENCE                   ║
    ╠══════════════════════════════════════════════════════════════════════╣
    ║                                                                      ║
    ║  CREATE an array:                                                    ║
    ║      arr = [10, 20, 30, 40, 50]                                      ║
    ║                                                                      ║
    ║  ACCESS an element:                                                  ║
    ║      arr[0]        → First element (10)                              ║
    ║      arr[3]        → Fourth element (40)                             ║
    ║      arr[-1]       → Last element (50)                               ║
    ║                                                                      ║
    ║  CHANGE an element:                                                  ║
    ║      arr[2] = 99   → Now arr is [10, 20, 99, 40, 50]                 ║
    ║                                                                      ║
    ║  GET the length:                                                     ║
    ║      len(arr)      → Returns 5                                       ║
    ║                                                                      ║
    ║  ADD to the end:                                                     ║
    ║      arr.append(60) → Now [10, 20, 99, 40, 50, 60]                   ║
    ║                                                                      ║
    ║  2D ARRAY:                                                           ║
    ║      grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]                        ║
    ║      grid[1][2]    → 6 (Row 1, Column 2)                             ║
    ║                                                                      ║
    ║  LOOP through array:                                                 ║
    ║      for item in arr:                                                ║
    ║          print(item)                                                 ║
    ║                                                                      ║
    ║      for i in range(len(arr)):                                       ║
    ║          print(arr[i])                                               ║
    ║                                                                      ║
    ║  USEFUL FUNCTIONS:                                                   ║
    ║      sum(arr)      → Add all items                                   ║
    ║      max(arr)      → Biggest item                                    ║
    ║      min(arr)      → Smallest item                                   ║
    ║      len(arr)      → How many items                                  ║
    ║                                                                      ║
    ║  BUBBLE SORT: Compare neighbours, swap if wrong order, repeat!       ║
    ║  LINEAR SEARCH: Check each item one by one until found!              ║
    ║                                                                      ║
    ╚══════════════════════════════════════════════════════════════════════╝
    """)
    
    wait_for_enter()

# ==============================================================================
# MAIN PROGRAM
# ==============================================================================

def main():
    print("\n" + "="*70)
    print("   🌟 WELCOME TO THE PYTHON ARRAYS ADVENTURE! 🌟")
    print("="*70)
    print("   For: Edexcel O Level / IGCSE Computer Science")
    print("   Level: Absolute Beginners")
    print("="*70)
    
    slow_print("""
    
    Hi there! I'm going to be your guide through the world of ARRAYS.
    
    Don't worry if you've never coded before. 
    Don't worry if computer words sound scary.
    Don't worry if you think "I'll never use this."
    
    By the end of this tutorial, you will:
    ✅ Understand what arrays are (using everyday examples)
    ✅ Know how to use 1D and 2D arrays in Python
    ✅ Be able to sort arrays using Bubble Sort
    ✅ Be able to search arrays using Linear Search
    ✅ Know WHERE arrays are used in the real world
    ✅ Be ready for your Edexcel exam!
    
    Ready? Let's go!
    """)
    
    wait_for_enter()
    
    # Run all chapters
    chapter_1()   # 1D Arrays
    chapter_2()   # 2D Arrays
    chapter_3()   # Bubble Sort
    chapter_4()   # Linear Search
    chapter_5()   # Comparing Arrays
    chapter_6()   # Array Operations
    chapter_7()   # Exam Practice
    chapter_8()   # Real World Applications
    chapter_9()   # Quick Reference
    
    # Final message
    print("\n" + "="*70)
    print("   🎉 CONGRATULATIONS! YOU DID IT! 🎉")
    print("="*70)
    
    slow_print("""
    
    You have completed the Python Arrays Adventure!
    
    Here's what you've learned:
    ✨ Arrays are just numbered boxes for storing things
    ✨ 1D arrays = a line of boxes (like lockers)
    ✨ 2D arrays = a grid of boxes (like cinema seats)
    ✨ Bubble Sort = comparing neighbours and swapping
    ✨ Linear Search = checking one by one
    ✨ Arrays are EVERYWHERE in real life!
    
    YOUR HOMEWORK:
    1. Run this file again and try to answer faster!
    2. Open Python and create your own arrays
    3. Try to write Bubble Sort from memory
    4. Look for arrays in apps you use every day
    5. Practise past paper questions from:
       https://www.teachcomputerscience.com/past-papers/edexcel-igcse/
    
    Remember: Programming is like riding a bike.
    It feels impossible at first, but with practice,
    it becomes second nature!
    
    Keep going, future programmer! 🚀
    
    """)
    
    print("="*70)
    print("   Created for Edexcel O Level / IGCSE Computer Science Students")
    print("   Topics Covered: 1D Arrays, 2D Arrays, Bubble Sort,")
    print("                   Linear Search, Array Comparison, Trace Tables")
    print("="*70)

if __name__ == "__main__":
    main()
