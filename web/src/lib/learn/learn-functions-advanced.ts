import type { LearnTutorial } from "./types";

export const TUTORIALS: LearnTutorial[] = [
  {
    slug: "python-functions",
    title: "Python Functions",
    intro: "A function is a named block of code that does one job. You define it once and call it as many times as you like, which keeps your programs short and easy to fix.",
    blocks: [
      { type: "para", text: "What is a function? A function groups a few lines of code under one name. Instead of writing the same lines again and again, you write them once inside a function and then call the function whenever you need that work done. You create a function with the def keyword, followed by the function name and a pair of brackets. The code inside the function is indented, just like the body of an if statement." },
      {
        type: "code",
        title: "Your first function",
        code: `def greet():
    print("Hello, welcome to Python!")

greet()
greet()`,
        output: "Hello, welcome to Python!\nHello, welcome to Python!",
      },
      { type: "para", text: "Calling greet() runs the code inside it. Here we called it twice, so the message printed twice. Nothing happens when you only define a function, it runs only when you call it. A function must be defined before you call it. If you call greet() above the line where def greet() appears, Python stops with a NameError." },
      { type: "heading", text: "Functions that take values" },
      { type: "para", text: "Most functions need some input to work with. You pass values into a function through parameters, which are names listed inside the brackets. When you call the function, you give it the actual values, called arguments." },
      {
        type: "code",
        title: "A function with parameters",
        code: `def add(a, b):
    return a + b

result = add(3, 4)
print(result)
print(add(10, 20))`,
        output: "7\n30",
      },
      { type: "para", text: "The return keyword sends a value back to the caller. The function add does not print anything itself, it hands the sum back, and the caller decides what to do with it. A function without return sends back the special value None. Give a function a clear verb name, like get_average or send_email. If a function does two unrelated jobs, split it into two functions." },
      { type: "heading", text: "Why functions matter" },
      {
        type: "list",
        items: [
          "Reuse: write once, use many times, so you fix a bug in one place only.",
          "Readability: a good name like calculate_total tells the reader what the code does.",
          "Testing: you can check one small function at a time instead of the whole program.",
          "Teamwork: different people can build different functions and join them together.",
        ],
      },
      {
        type: "code",
        title: "Reusing a function",
        code: `def square(number):
    return number * number

print(square(5))
print(square(9))
print(square(12))`,
        output: "25\n81\n144",
      },
    ],
    practice: [
      "Write a function multiply that takes two numbers and returns their product, then call it with 6 and 7.",
      "Write a function is_even that takes a number and returns True if it is even and False if it is odd.",
      "Write a function shout that takes a word and prints it in capital letters three times.",
    ],
    summary: [
      "A function is a named, reusable block of code created with def.",
      "Parameters receive values when the function is called; arguments are the values you pass.",
      "return sends a value back to the caller; a function without return gives None.",
      "Functions make code shorter, clearer, and easier to test and fix.",
    ],
  },
  {
    slug: "python-arguments",
    title: "Python Arguments",
    intro: "Arguments are the values you pass into a function. Python gives you three ways to pass them: by position, by name, and with default values, and each one solves a different everyday problem.",
    blocks: [
      { type: "para", text: "Positional arguments: By default, arguments are matched to parameters by their position. The first value goes to the first parameter, the second value to the second parameter, and so on. The order matters, so read the parameter list carefully." },
      {
        type: "code",
        title: "Order matters",
        code: `def introduce(name, age):
    print("My name is", name)
    print("I am", age, "years old")

introduce("Asha", 20)`,
        output: "My name is Asha\nI am 20 years old",
      },
      { type: "para", text: "If you swap the values and call introduce(20, \"Asha\"), Python will not complain, it will simply print the wrong sentence. Python trusts you to pass the values in the right order." },
      { type: "heading", text: "Default arguments" },
      { type: "para", text: "Sometimes a parameter almost always gets the same value. You can give it a default in the definition, so the caller may skip it. If the caller passes a value, the default is ignored; if not, the default is used." },
      {
        type: "code",
        title: "A default value",
        code: `def greet(name="friend"):
    print("Hello,", name)

greet("Ravi")
greet()`,
        output: "Hello, Ravi\nHello, friend",
      },
      { type: "para", text: "Default parameters must come after the parameters without defaults. Writing def greet(name=\"friend\", age) is a syntax error, because Python would not know which value belongs to which parameter." },
      { type: "heading", text: "Keyword arguments" },
      { type: "para", text: "You can also pass an argument by writing the parameter name with it. Keyword arguments can come in any order, which makes the call easy to read when a function takes many values. Once you use a keyword argument in a call, every argument after it must also be a keyword argument. So describe(city=\"Paris\", \"France\") is an error. Use keyword arguments when a function takes more than two or three values, or when the values are easy to mix up, like width and height." },
      {
        type: "code",
        title: "Naming the arguments",
        code: `def describe(city, country="India"):
    print(city, "is in", country)

describe(country="France", city="Paris")
describe("Mumbai")`,
        output: "Paris is in France\nMumbai is in India",
      },
    ],
    practice: [
      "Write a function power(base, exponent=2) that returns base raised to exponent, and call it with one argument and with two.",
      "Write a function order(item, quantity=1, price=100) and call it using keyword arguments in a different order.",
      "Call introduce from the first example with the arguments swapped and note what goes wrong.",
    ],
    summary: [
      "Positional arguments are matched by order; swapping them changes the result.",
      "A default value lets the caller skip an argument; defaults come last.",
      "Keyword arguments are passed by name and can be given in any order.",
      "Keyword arguments make calls with many values much easier to read.",
    ],
  },
  {
    slug: "python-args-kwargs",
    title: "Python *args / **kwargs",
    intro: "Sometimes a function needs to accept any number of arguments. The star forms *args and **kwargs let a function take as many positional or named values as the caller wants to give.",
    blocks: [
      { type: "para", text: "Collecting extra values with *args: A parameter written with one star, like *numbers, collects all extra positional arguments into a tuple. The function can then loop over that tuple, so it works with two values, ten values, or none at all." },
      {
        type: "code",
        title: "Adding any number of values",
        code: `def total(*numbers):
    return sum(numbers)

print(total(1, 2, 3))
print(total(10, 20, 30, 40))
print(total())`,
        output: "6\n100\n0",
      },
      { type: "para", text: "Inside the function, numbers is a normal tuple. You can loop over it, check its length with len, or pass it to sum, max, or min. The name args is a convention, you could call it *values, but *args is what other programmers expect to see." },
      { type: "heading", text: "Collecting named values with **kwargs" },
      { type: "para", text: "A parameter written with two stars, like **details, collects all extra keyword arguments into a dictionary. The keys are the argument names and the values are what the caller passed." },
      {
        type: "code",
        title: "Any number of named details",
        code: `def describe_person(name, **details):
    print(name)
    for key, value in details.items():
        print(key, "=", value)

describe_person("Asha", age=20, city="Mumbai")`,
        output: "Asha\nage = 20\ncity = Mumbai",
      },
      { type: "para", text: "This is useful for functions that accept optional settings. Instead of listing every possible setting as a parameter, the function accepts **options and reads only the ones it needs." },
      { type: "heading", text: "Using both together" },
      { type: "para", text: "A function can take normal parameters, then *args, then **kwargs, in that order. Python fills the named parameters first, packs the leftover positional values into *args, and packs the leftover keyword values into **kwargs. You can also unpack when you call a function. If you have a list of values, func(*my_list) spreads the list into separate arguments, and func(**my_dict) spreads a dictionary into keyword arguments. Use *args and **kwargs when the number of inputs is genuinely unknown, like a print-style helper or a wrapper. For a fixed set of inputs, plain named parameters are clearer." },
      {
        type: "code",
        title: "All three kinds in one function",
        code: `def order(item, *extras, **options):
    print(item, extras, options)

order("pizza", "cheese", "olives", size="large")`,
        output: "pizza ('cheese', 'olives') {'size': 'large'}",
      },
    ],
    practice: [
      "Write a function average(*marks) that returns the average of any number of marks, and test it with 3 and with 5 values.",
      "Write a function show_profile(name, **info) that prints the name and then each extra detail on its own line.",
      "Write a function that takes *args and returns the largest value, then call it with the numbers 4, 19, 2, and 11.",
    ],
    summary: [
      "*args collects extra positional arguments into a tuple.",
      "**kwargs collects extra keyword arguments into a dictionary.",
      "The order in a definition is: normal parameters, *args, then **kwargs.",
      "Use * and ** at a call to unpack a list or a dictionary into arguments.",
    ],
  },
  {
    slug: "python-scope",
    title: "Python Scope",
    intro: "Scope is the part of a program where a variable can be used. A variable created inside a function is local to that function, while a variable created outside any function is global and can be read everywhere in the file.",
    blocks: [
      { type: "para", text: "Two kinds of variable: A global variable is created outside any function, at the top level of a file, and every function in that file can read it. A local variable is created inside a function, and it exists only while that function runs. Once the function finishes, the local variable is gone." },
      {
        type: "code",
        title: "Same name, two variables",
        code: `x = 10

def show():
    x = 5
    print("Inside:", x)

show()
print("Outside:", x)`,
        output: "Inside: 5\nOutside: 10",
      },
      { type: "heading", text: "Why the outside value did not change" },
      { type: "para", text: "Inside show, the line x = 5 creates a brand new local variable that happens to share the name x. It hides the global x for the rest of the function, but it never touches it. When the function ends, the local x disappears and the global x is still 10. Same name, two separate variables. Reading a global variable inside a function is fine and needs no keyword. The problem only starts when you assign to it, because assignment inside a function creates a local variable by default." },
      { type: "heading", text: "Changing a global from inside a function" },
      { type: "para", text: "When a function really must update a global, say so with the global keyword at the top of the function. After that line, assignments to the name refer to the global variable instead of creating a local one. Here a counter grows by one each time add runs, because both calls update the same global count." },
      {
        type: "code",
        title: "Updating a global counter",
        code: `count = 0

def add():
    global count
    count = count + 1
    print(count)

add()
add()`,
        output: "1\n2",
      },
      { type: "heading", text: "The nonlocal keyword" },
      { type: "para", text: "A function inside another function can use nonlocal to update a variable of the outer function. It is the same idea as global, but for the enclosing function instead of the whole file. You need it only when functions are nested, which is less common than the local and global case. Prefer returning a value from a function over changing a global. Globals shared between functions are easy to break by accident, while a returned value is explicit and easy to test." },
      {
        type: "code",
        title: "Updating an outer function's variable",
        code: `def outer():
    total = 0
    def add_points(points):
        nonlocal total
        total = total + points
    add_points(5)
    add_points(10)
    return total

print(outer())`,
        output: "15",
      },
    ],
    practice: [
      "Write a function that reads a global named app_name and prints it, without changing it.",
      "Make a global score that a function adds 10 to, using the global keyword, and print it after two calls.",
      "Rewrite the counter example so the function returns the new count instead of using a global.",
    ],
    summary: [
      "Global variables live outside functions and can be read anywhere in the file.",
      "Local variables live inside one function and vanish when it returns.",
      "Assigning a name inside a function creates a local variable by default.",
      "The global keyword lets a function update a global variable.",
      "nonlocal updates a variable of an enclosing function.",
    ],
  },
  {
    slug: "python-decorators",
    title: "Python Decorators",
    intro: "A decorator is a function that wraps another function to add behaviour to it, without changing the original code. It is how Python adds logging, timing, or checks around a function in one place.",
    blocks: [
      { type: "heading", text: "Wrapping a function" },
      { type: "para", text: "A decorator takes a function as input and returns a new function that usually calls the original one, with something extra done before or after it. The wrapper has the same job as the original, plus the extra step." },
      {
        type: "code",
        title: "A decorator that changes the result",
        code: `def shout(func):
    def wrapper(name):
        return func(name).upper()
    return wrapper

@shout
def greet(name):
    return "Hello, " + name

print(greet("Asha"))`,
        output: "HELLO, ASHA",
      },
      { type: "para", text: "The line @shout above greet is shorthand for greet = shout(greet). Python passes greet into shout, and shout returns wrapper, which is what the name greet now refers to. Calling greet(\"Asha\") runs wrapper, which calls the original function and turns its result into capital letters." },
      { type: "heading", text: "A decorator that works with any function" },
      { type: "para", text: "A wrapper that only accepts one argument can only decorate functions with one argument. Using *args and **kwargs in the wrapper makes the decorator work with any function, whatever its parameters are." },
      {
        type: "code",
        title: "A decorator that counts calls",
        code: `def count_calls(func):
    def wrapper(*args, **kwargs):
        wrapper.calls = wrapper.calls + 1
        print("Call number:", wrapper.calls)
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper

@count_calls
def add(a, b):
    return a + b

print(add(2, 3))
print(add(10, 5))`,
        output: "Call number: 1\n5\nCall number: 2\n15",
      },
      { type: "heading", text: "Decorators with their own arguments" },
      { type: "para", text: "Sometimes a decorator needs a setting, like how many times to repeat something. Then the decorator is a function that takes the setting and returns the real decorator, so you get three layers: the outer function takes the setting, the middle one takes the function, and the inner wrapper runs it. A decorated function loses its original name and docstring, because wrapper replaces it. The standard fix is to put @functools.wraps(func) above the wrapper, which copies the name and docstring back. Read a decorator from the inside out: the wrapper runs first, then it decides when to call the original function. A decorator that never calls the original function replaces it entirely." },
      {
        type: "code",
        title: "Repeating a function three times",
        code: `def repeat(n):
    def decorator(func):
        def wrapper(*args, **kwargs):
            result = None
            for _ in range(n):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def say_hi():
    print("Hi!")

say_hi()`,
        output: "Hi!\nHi!\nHi!",
      },
    ],
    practice: [
      "Write a decorator that prints the name of the function before calling it, and use it on a function that adds two numbers.",
      "Write a decorator that times a function with the time module and prints how many seconds it took.",
      "Write a decorator called only_positive that refuses to run the function when any argument is negative.",
    ],
    summary: [
      "A decorator wraps a function to add behaviour without changing its code.",
      "@name above a function is shorthand for func = name(func).",
      "A wrapper with *args and **kwargs works with any function.",
      "A decorator with arguments needs three layers of functions.",
      "Use functools.wraps to keep the original name and docstring.",
    ],
  },
  {
    slug: "python-lambda",
    title: "Python Lambda",
    intro: "A lambda is a small one-line function without a name. It is handy for short jobs that you only need once, especially as an argument to another function.",
    blocks: [
      { type: "heading", text: "A function in one line" },
      { type: "para", text: "A normal function needs a def line, a name and a return statement. A lambda skips all of that: the keyword lambda, then the parameters, then a colon, then a single expression. The result of that expression is returned automatically. Lambdas are best for tiny jobs, like adding two numbers or doubling a value." },
      {
        type: "code",
        title: "A lambda that adds two numbers",
        code: `add = lambda a, b: a + b
print(add(3, 4))

nums = [1, 2, 3, 4]
print(list(map(lambda x: x * x, nums)))`,
        output: "7\n[1, 4, 9, 16]",
      },
      { type: "heading", text: "Where lambdas shine" },
      { type: "para", text: "Lambdas are most useful as arguments to other functions. The sorted function takes a key argument that says how to compare items, and a lambda is the natural way to supply it. Here students are sorted by their marks, not by their names, because the lambda pulls out the second item of each pair." },
      {
        type: "code",
        title: "Sorting with a lambda key",
        code: `students = [("Asha", 88), ("Ravi", 92), ("Meena", 75)]
print(sorted(students, key=lambda s: s[1]))

words = ["banana", "apple", "cherry"]
print(sorted(words, key=lambda w: len(w)))`,
        output: "[('Meena', 75), ('Asha', 88), ('Ravi', 92)]\n['apple', 'banana', 'cherry']",
      },
      { type: "heading", text: "Lambdas with map and filter" },
      { type: "para", text: "The map function applies a function to every item in a list, and filter keeps only the items that pass a test. Both take a function as their first argument, and a lambda is the shortest way to write that function inline. A lambda can only hold one expression, so it cannot contain statements like if blocks, loops or assignments. If the job needs more than one step, write a normal def function instead." },
      {
        type: "code",
        title: "Doubling numbers and keeping evens",
        code: `nums = [1, 2, 3, 4, 5]

print(list(map(lambda x: x * 2, nums)))
print(list(filter(lambda x: x % 2 == 0, nums)))`,
        output: "[2, 4, 6, 8, 10]\n[2, 4]",
      },
      { type: "tip", text: "Do not assign a lambda to a name when a def would do the same job better. The one real use of a lambda is passing it straight into another function, like sorted, map or filter." },
    ],
    practice: [
      "Write a lambda that returns the square of a number and use it with map on a list.",
      "Sort a list of words by their last letter using a lambda as the key.",
      "Write a lambda that returns the larger of two numbers and test it with three pairs.",
    ],
    summary: [
      "A lambda is a small one-line function: lambda parameters: expression.",
      "It returns the value of its expression automatically.",
      "Lambdas are best passed directly into functions like sorted, map and filter.",
      "A lambda holds only one expression, so bigger jobs need a def function.",
    ],
  },
  {
    slug: "python-recursion",
    title: "Python Recursion",
    intro: "Recursion is when a function calls itself to solve a smaller piece of the same problem. It is the natural way to write factorials, countdowns, and tree-like problems.",
    blocks: [
      { type: "heading", text: "What is recursion?" },
      { type: "para", text: "A recursive function solves a problem by calling itself with a smaller input, again and again, until it reaches a case so simple that the answer is obvious. That simple case is called the base case, and without it the function would call itself forever." },
      { type: "para", text: "Factorial, the classic example: The factorial of 5 is 5 times 4 times 3 times 2 times 1. Notice that the factorial of 5 is just 5 times the factorial of 4, the same problem, one step smaller. That pattern is exactly what recursion expresses." },
      {
        type: "code",
        title: "Factorial with recursion",
        code: `def factorial(n):
    if n == 0 or n == 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
print(factorial(0))`,
        output: "120\n1",
      },
      { type: "para", text: "When you call factorial(5), it calls factorial(4), which calls factorial(3), and so on down to factorial(1), which returns 1 at once. Then each waiting call multiplies its number and returns, unwinding back up to 120." },
      { type: "para", text: "A countdown that prints as it goes: Recursion is not only for returning values. A function can also do work, like printing, before calling itself with a smaller number." },
      {
        type: "code",
        title: "Recursive countdown",
        code: `def countdown(n):
    if n == 0:
        print("Blast off!")
    else:
        print(n)
        countdown(n - 1)

countdown(3)`,
        output: "3\n2\n1\nBlast off!",
      },
      { type: "para", text: "Fibonacci numbers: Each Fibonacci number is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8, and so on. This definition is itself recursive, so the code follows it almost word for word." },
      {
        type: "code",
        title: "Fibonacci with recursion",
        code: `def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(6))
print(fibonacci(10))`,
        output: "8\n55",
      },
      { type: "para", text: "Here the base case is n <= 1, where the function returns n directly. For larger n it makes two recursive calls and adds their results. Fibonacci with plain recursion gets slow for large numbers because it repeats the same work many times, a loop or a stored result is faster for big inputs. Every recursive function needs a base case and a step that moves toward it. Miss the base case and you get a RecursionError when Python hits its limit of about 1000 nested calls. If you can say the problem as the same problem but smaller, recursion fits. If the problem is just repeating a simple step, a loop is usually clearer and faster." },
    ],
    practice: [
      "Write a recursive function sum_upto(n) that returns 1 + 2 + ... + n, and test it with 5.",
      "Write a recursive function that prints the numbers from n down to 1 without using a loop.",
      "Write a recursive function power(base, exp) that returns base raised to exp.",
    ],
    summary: [
      "A recursive function calls itself with a smaller input.",
      "The base case is the simple input with a direct answer; it stops the recursion.",
      "Factorial, countdown, and Fibonacci are all natural recursive problems.",
      "Missing a base case causes infinite recursion and a RecursionError.",
      "Use recursion when the problem is the same problem but smaller; use a loop otherwise.",
    ],
  },
  {
    slug: "python-generators",
    title: "Python Generators",
    intro: "A generator is a special function that produces values one at a time instead of building a whole list. Generators use very little memory, so they can handle huge or even endless sequences that would never fit in a list.",
    blocks: [
      { type: "heading", text: "What is a generator?" },
      { type: "para", text: "A normal function runs once and returns one value. A generator function uses the keyword yield instead of return. Each time it reaches yield, it pauses and hands out one value. The next time you ask for a value, it carries on from exactly where it stopped, remembering all its variables. This pause and resume trick is what makes generators so light on memory." },
      {
        type: "code",
        title: "A generator that counts up",
        code: `def count_up(n):
    i = 1
    while i <= n:
        yield i
        i += 1

for number in count_up(3):
    print(number)`,
        output: "1\n2\n3",
      },
      { type: "para", text: "Calling count_up(3) does not run the function. It returns a generator object, which is like a paused machine. The for loop asks it for values one by one. Each yield gives the next number, and when the loop inside the function ends, the generator is finished." },
      {
        type: "code",
        title: "Asking for values one at a time with next",
        code: `def even_numbers():
    n = 0
    while True:
        yield n
        n += 2

evens = even_numbers()
print(next(evens))
print(next(evens))
print(next(evens))`,
        output: "0\n2\n4",
      },
      { type: "para", text: "This generator never ends, because its while loop is always true. That is safe, because it only makes a value when you ask for one with next. A list of all even numbers would be impossible, but a generator of even numbers is just a few lines." },
      {
        type: "code",
        title: "A generator expression, like a list comprehension",
        code: `squares = (x * x for x in range(5))
print(next(squares))
print(next(squares))
print(list(squares))`,
        output: "0\n1\n[4, 9, 16]",
      },
      {
        type: "list",
        items: [
          "yield pauses a function and hands out one value.",
          "next() asks a generator for its next value.",
          "A for loop can use a generator just like a list.",
          "Generator expressions use round brackets instead of square brackets.",
          "Asking a finished generator for more raises StopIteration.",
        ],
      },
      { type: "note", text: "A generator can only be used once. After you have gone through all of its values, it is empty. If you need the values again, call the generator function again to make a fresh one." },
      { type: "tip", text: "When you only need to loop over values once, prefer a generator over a list. Reading a huge file line by line with a generator uses almost no memory." },
    ],
    practice: [
      "Write a generator that yields the first 10 square numbers.",
      "Write a generator that reads a file and yields one line at a time.",
      "Use a generator expression to find the sum of the squares of the numbers from 1 to 100 without making a list.",
    ],
    summary: [
      "A generator produces values one at a time with yield.",
      "Generators remember where they stopped between values.",
      "They use very little memory, even for endless sequences.",
      "next() asks for one value; a for loop asks for all of them.",
    ],
  },
  {
    slug: "python-test-functions-basics",
    title: "Take a Test",
    intro:
      "Test what you learned about functions, arguments, *args and **kwargs, scope, decorators, lambda, recursion, and generators. Pick the right option for each multiple-choice question, then answer the theory question in your own words. Every attempt picks fresh questions, so no two tries are the same.",
    blocks: [],
    test: {
      theoryBank: [
        {
          question:
            "What is a function, and what happens when you only define one without calling it?",
          answer:
            "A function is a named block of code that does one job, created with the def keyword followed by the function name and brackets. Defining a function does nothing on its own: the code inside runs only when you call the function. You can call it as many times as you like, which keeps programs short because you write the lines once and reuse them.",
        },
        {
          question:
            "What is the difference between positional, keyword, and default arguments?",
          answer:
            "Positional arguments are matched to parameters by their order, so swapping them changes the result without any error. Keyword arguments are passed by name, so they can be given in any order and make calls easier to read. A default argument gives a parameter a value in the definition, so the caller may skip it, and default parameters must come after the parameters without defaults.",
        },
        {
          question: "What do *args and **kwargs collect, and in what order do they appear?",
          answer:
            "A parameter written with one star, like *numbers, collects all extra positional arguments into a tuple, so the function can take any number of values. A parameter with two stars, like **details, collects all extra keyword arguments into a dictionary, with the argument names as keys. In a definition the order is normal parameters first, then *args, then **kwargs.",
        },
        {
          question:
            "What is the difference between a local and a global variable, and when do you need the global keyword?",
          answer:
            "A global variable is created outside any function and can be read everywhere in the file, while a local variable is created inside a function and disappears when the function ends. Assigning a name inside a function creates a new local variable by default, even if a global with the same name exists. To update a global from inside a function you must say so with the global keyword, and nonlocal does the same job for a variable of an enclosing function.",
        },
        {
          question:
            "What is a decorator, and what does the @ line above a function actually do?",
          answer:
            "A decorator is a function that wraps another function to add behaviour to it, without changing the original code. The line @shout above greet is shorthand for greet = shout(greet): Python passes greet into shout, and shout returns a wrapper that usually calls the original function with something extra done before or after it. A wrapper written with *args and **kwargs works with any function, and @functools.wraps(func) keeps the original name and docstring.",
        },
        {
          question:
            "What is recursion, and why must every recursive function have a base case?",
          answer:
            "Recursion is when a function calls itself to solve a smaller piece of the same problem, like factorial(5) being 5 times factorial(4). The base case is the simple input with a direct answer, such as factorial(1) returning 1, and it is what stops the calls. Without a base case the function calls itself forever until Python stops it with a RecursionError at about 1000 nested calls.",
        },
      ],
      mcqBank: [
        {
          question: "What happens when you define a function but never call it?",
          options: [
            "Its code runs once at once",
            "Nothing happens — its code runs only when you call it",
            "Python gives a NameError",
            "Its code runs every time the file is saved",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Calling a function twice",
            code: `def greet():
    print("Hello, welcome to Python!")

greet()
greet()`,
            output: "Hello, welcome to Python!\nHello, welcome to Python!",
          },
          options: [
            "\"Hello, welcome to Python!\" once",
            "\"Hello, welcome to Python!\" twice",
            "Nothing — a function must return a value to print",
            "NameError: name 'greet' is not defined",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "A function with parameters",
            code: `def add(a, b):
    return a + b

result = add(3, 4)
print(result)
print(add(10, 20))`,
            output: "7\n30",
          },
          options: ["7 then 30", "30 then 7", "34 then 1020", "Nothing — add does not print"],
          correct: 0,
        },
        {
          question: "What does calling a generator function do?",
          options: [
            "It runs the whole function at once and returns a list",
            "It returns a generator object without running the body yet",
            "It runs the function until the first return and stops",
            "It raises StopIteration at once",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Swapped positional arguments",
            code: `def introduce(name, age):
    print("My name is", name)
    print("I am", age, "years old")

introduce(20, "Asha")`,
            output: "My name is 20\nI am Asha years old",
          },
          options: [
            "\"My name is Asha\" then \"I am 20 years old\"",
            "\"My name is 20\" then \"I am Asha years old\"",
            "TypeError: the arguments are in the wrong order",
            "Nothing — Python refuses swapped arguments",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "A default value",
            code: `def greet(name="friend"):
    print("Hello,", name)

greet("Ravi")
greet()`,
            output: "Hello, Ravi\nHello, friend",
          },
          options: [
            "\"Hello, Ravi\" then \"Hello, Ravi\"",
            "\"Hello, Ravi\" then \"Hello, friend\"",
            "\"Hello, friend\" then \"Hello, Ravi\"",
            "TypeError: greet() is missing an argument",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Adding any number of values",
            code: `def total(*numbers):
    return sum(numbers)

print(total(1, 2, 3))
print(total(10, 20, 30, 40))
print(total())`,
            output: "6\n100\n0",
          },
          options: ["6, 100, 0", "6, 100, an error", "123, 10203040, 0", "6, 60, 0"],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "All three kinds in one function",
            code: `def order(item, *extras, **options):
    print(item, extras, options)

order("pizza", "cheese", "olives", size="large")`,
            output: "pizza ('cheese', 'olives') {'size': 'large'}",
          },
          options: [
            "pizza cheese olives large",
            "pizza ('cheese', 'olives') {'size': 'large'}",
            "pizza ['cheese', 'olives'] {'size': 'large'}",
            "pizza ('cheese', 'olives') size=large",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Same name, two variables",
            code: `x = 10

def show():
    x = 5
    print("Inside:", x)

show()
print("Outside:", x)`,
            output: "Inside: 5\nOutside: 10",
          },
          options: [
            "\"Inside: 5\" then \"Outside: 5\"",
            "\"Inside: 5\" then \"Outside: 10\"",
            "\"Inside: 10\" then \"Outside: 10\"",
            "\"Inside: 10\" then \"Outside: 5\"",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "A decorator that counts calls",
            code: `def count_calls(func):
    def wrapper(*args, **kwargs):
        wrapper.calls = wrapper.calls + 1
        print("Call number:", wrapper.calls)
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper

@count_calls
def add(a, b):
    return a + b

print(add(2, 3))
print(add(10, 5))`,
            output: "Call number: 1\n5\nCall number: 2\n15",
          },
          options: [
            "\"Call number: 1\" then 5, then \"Call number: 1\" then 15",
            "\"Call number: 1\" then 5, then \"Call number: 2\" then 15",
            "5 then 15, with no call numbers printed",
            "\"Call number: 0\" then 5, then \"Call number: 1\" then 15",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Doubling numbers and keeping evens",
            code: `nums = [1, 2, 3, 4, 5]

print(list(map(lambda x: x * 2, nums)))
print(list(filter(lambda x: x % 2 == 0, nums)))`,
            output: "[2, 4, 6, 8, 10]\n[2, 4]",
          },
          options: [
            "[2, 4, 6, 8, 10] then [2, 4]",
            "[1, 2, 3, 4, 5] then [2, 4]",
            "[2, 4, 6, 8, 10] then [1, 3, 5]",
            "[2, 4, 6, 8, 10] then [2, 4, 6, 8, 10]",
          ],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Factorial with recursion",
            code: `def factorial(n):
    if n == 0 or n == 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
print(factorial(0))`,
            output: "120\n1",
          },
          options: ["120 then 1", "120 then 0", "25 then 0", "15 then 1"],
          correct: 0,
        },
      ],
    },
    practice: [
      "Retake the test after re-reading the Functions, Arguments, *args / **kwargs, and Scope lessons.",
      "Write the marksheet program from the challenge: average with *args, grade, and report, then test it with two students.",
      "Write a decorator that prints a function's name before calling it, and use it on a function that adds two numbers.",
    ],
    summary: [
      "A function is a named, reusable block of code created with def, and it runs only when called.",
      "Positional arguments match by order, keyword arguments match by name, and defaults come last.",
      "*args collects extra positional arguments into a tuple and **kwargs collects extra keyword arguments into a dictionary.",
      "Local variables vanish when their function ends; the global keyword updates a global from inside a function.",
    ],
  },
  {
    slug: "python-range",
    title: "Range",
    intro: "The range function makes a sequence of numbers for loops. It is the standard way to repeat something a fixed number of times, or to walk through numbers with a step.",
    blocks: [
      { type: "heading", text: "What range gives you" },
      { type: "para", text: "The range function does not make a list. It makes a lazy sequence that produces numbers one at a time, which is why it uses almost no memory even for a range of a million. You can turn it into a list to see its numbers, or use it straight in a for loop." },
      {
        type: "code",
        title: "The three forms of range",
        code: `print(list(range(5)))
print(list(range(2, 8)))
print(list(range(0, 10, 2)))
print(list(range(5, 0, -1)))`,
        output: "[0, 1, 2, 3, 4]\n[2, 3, 4, 5, 6, 7]\n[0, 2, 4, 6, 8]\n[5, 4, 3, 2, 1]",
      },
      { type: "para", text: "With one number, range stops before that number, so range(5) gives 0 to 4. With two numbers, the first is the start and the second is the stop, which is never included. With three numbers, the third is the step, and a negative step counts downwards." },
      { type: "heading", text: "Using range in a loop" },
      { type: "para", text: "The most common use of range is a for loop that runs a fixed number of times. The loop variable takes each value in the range in turn, so you can use it as a counter or as an index into a list." },
      {
        type: "code",
        title: "Repeating work with range",
        code: `for i in range(3):
    print("Step", i)

names = ["Asha", "Ravi", "Meera"]
for i in range(len(names)):
    print(i, names[i])`,
        output: "Step 0\nStep 1\nStep 2\n0 Asha\n1 Ravi\n2 Meera",
      },
      { type: "para", text: "Using range(len(names)) gives you both the index and the item, which is useful when you need the position as well as the value. If you only need the values, loop over the list directly; if you need both, the enumerate function is often clearer than range(len(...))." },
      { type: "note", text: "range never includes its stop value. range(1, 5) gives 1, 2, 3, 4, never 5. This off-by-one is the most common range mistake, so check your stop value twice." },
      { type: "tip", text: "Use range with a step to take every second or third item, like range(0, 10, 2) for even numbers. A step of -1 with a high start counts down." },
    ],
    practice: [
      "Print the numbers from 1 to 10 using range, then print them again in reverse using a negative step.",
      "Use range to print the squares of the numbers from 1 to 5.",
      "Use range(len(...)) to print each item of a list of four fruits with its index number.",
    ],
    summary: [
      "range makes a lazy sequence of numbers; it is not a list.",
      "range(stop) starts at 0; range(start, stop) sets both ends; range(start, stop, step) sets the step.",
      "The stop value is never included in the sequence.",
      "Use range in a for loop to repeat work a fixed number of times.",
    ],
  },
  {
    slug: "python-test-range",
    title: "Take a Test",
    intro:
      "Test what you learned about range. Pick the right option for each multiple-choice question, then answer the theory question in your own words. Every attempt picks fresh questions, so no two tries are the same.",
    blocks: [],
    test: {
      theoryBank: [
        {
          question: "What does range give you, and how is it different from a list?",
          answer:
            "The range function makes a lazy sequence that produces numbers one at a time, not a list. Because it does not build all the numbers at once, it uses almost no memory even for a range of a million. You can turn it into a list to see its numbers, or use it straight in a for loop.",
        },
        {
          question: "What do the one, two, and three number forms of range do?",
          answer:
            "With one number, range stops before that number, so range(5) gives 0 to 4. With two numbers, the first is the start and the second is the stop, which is never included. With three numbers, the third is the step, and a negative step counts downwards.",
        },
        {
          question: "Why is the stop value of range never included, and what mistake does that cause?",
          answer:
            "Range never includes its stop value: range(1, 5) gives 1, 2, 3, 4, never 5. This off-by-one is the most common range mistake, so you should check your stop value twice. If you want the numbers 1 to 10, you must write range(1, 11), not range(1, 10).",
        },
        {
          question: "How do you use range in a for loop, and when is range(len(...)) useful?",
          answer:
            "The most common use of range is a for loop that runs a fixed number of times, with the loop variable taking each value in the range in turn. Using range(len(names)) gives you both the index and the item, which is useful when you need the position as well as the value. If you only need the values, loop over the list directly, and if you need both, enumerate is often clearer than range(len(...)).",
        },
        {
          question: "How does a step change what range gives you?",
          answer:
            "A step sets the gap between numbers: range(0, 10, 2) gives the even numbers 0, 2, 4, 6, 8, and a step of -1 with a high start counts down, like range(5, 0, -1) giving 5, 4, 3, 2, 1. Putting the pattern in range with a step is shorter and faster than testing every number inside the loop.",
        },
        {
          question: "How would you add up the even numbers from 2 to 20 using range?",
          answer:
            "Use range with a step of 2, like range(2, 21, 2), which gives the even numbers 2, 4, 6, all the way to 20. Start a total at 0 and add each number to it inside the loop, which gives 110. The step is what makes the loop visit only the even numbers, so no if check is needed inside the loop.",
        },
      ],
      mcqBank: [
        {
          question: "What does range(5) give you?",
          options: [
            "The numbers 1, 2, 3, 4, 5",
            "The numbers 0, 1, 2, 3, 4",
            "A list of five copies of 5",
            "The single number 5",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "The three forms of range",
            code: `print(list(range(5)))
print(list(range(2, 8)))
print(list(range(0, 10, 2)))
print(list(range(5, 0, -1)))`,
            output: "[0, 1, 2, 3, 4]\n[2, 3, 4, 5, 6, 7]\n[0, 2, 4, 6, 8]\n[5, 4, 3, 2, 1]",
          },
          options: [
            "[0, 1, 2, 3, 4], [2, 3, 4, 5, 6, 7], [0, 2, 4, 6, 8], [5, 4, 3, 2, 1]",
            "[1, 2, 3, 4, 5], [2, 3, 4, 5, 6, 7, 8], [0, 2, 4, 6, 8, 10], [5, 4, 3, 2, 1, 0]",
            "[0, 1, 2, 3, 4], [2, 3, 4, 5, 6, 7], [2, 4, 6, 8, 10], [5, 4, 3, 2, 1]",
            "[0, 1, 2, 3, 4, 5], [2, 3, 4, 5, 6, 7], [0, 2, 4, 6, 8], [5, 4, 3, 2, 1, 0]",
          ],
          correct: 0,
        },
        {
          question: "Is the stop value ever included in a range?",
          options: [
            "Yes, always",
            "Yes, when the step is 1",
            "No, never",
            "Only when the start is 0",
          ],
          correct: 2,
        },
        {
          question: "What does list(range(1, 5)) give?",
          options: ["[1, 2, 3, 4]", "[1, 2, 3, 4, 5]", "[0, 1, 2, 3, 4]", "[1, 2, 3]"],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Repeating work with range",
            code: `for i in range(3):
    print("Step", i)`,
            output: "Step 0\nStep 1\nStep 2",
          },
          options: [
            "Step 1, Step 2, Step 3",
            "Step 0, Step 1, Step 2",
            "Step 0, Step 1, Step 2, Step 3",
            "Step 3 three times",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Indexes with range",
            code: `names = ["Asha", "Ravi", "Meera"]
for i in range(len(names)):
    print(i, names[i])`,
            output: "0 Asha\n1 Ravi\n2 Meera",
          },
          options: [
            "Asha, Ravi, Meera",
            "0 Asha, 1 Ravi, 2 Meera",
            "1 Asha, 2 Ravi, 3 Meera",
            "0 Asha, 1 Ravi, 2 Meera, 3 Meera",
          ],
          correct: 1,
        },
        {
          question: "Which range gives the even numbers from 2 to 20?",
          options: [
            "range(2, 20, 2)",
            "range(2, 21, 2)",
            "range(1, 20, 2)",
            "range(0, 20, 2)",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Even total",
            code: `total = 0
for n in range(2, 21, 2):
    total = total + n
print(total)`,
            output: "110",
          },
          options: ["100", "110", "90", "210"],
          correct: 1,
        },
        {
          question: "What does list(range(0, 10, 3)) give?",
          options: ["[0, 3, 6, 9]", "[0, 3, 6, 9, 12]", "[3, 6, 9]", "[0, 2, 4, 6, 8]"],
          correct: 0,
        },
        {
          question: "What does list(range(5, 0, -1)) give?",
          options: [
            "[5, 4, 3, 2, 1]",
            "[5, 4, 3, 2, 1, 0]",
            "[4, 3, 2, 1, 0]",
            "An empty list",
          ],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Odd total",
            code: `total = 0
for n in range(1, 20, 2):
    total = total + n
print(total)`,
            output: "100",
          },
          options: ["99", "100", "110", "90"],
          correct: 1,
        },
        {
          question: "Why does range use almost no memory even for a range of a million?",
          options: [
            "Because it stores the numbers as text",
            "Because it is a lazy sequence that produces numbers one at a time",
            "Because it only works up to 1000",
            "Because it deletes each number after printing it",
          ],
          correct: 1,
        },
      ],
    },
    practice: [
      "Retake the test after re-reading the Range lesson.",
      "Print the numbers from 1 to 10 using range, then print them again in reverse using a negative step.",
      "Use range with a step of 5 to print 0, 5, 10, 15, 20, and 25.",
    ],
    summary: [
      "range makes a lazy sequence of numbers; it is not a list.",
      "range(stop) starts at 0; range(start, stop) sets both ends; range(start, stop, step) sets the step.",
      "The stop value is never included in the sequence.",
      "Use range in a for loop to repeat work a fixed number of times.",
    ],
  },
  {
    slug: "python-arrays",
    title: "Arrays",
    intro: "An array is a list-like container where every item must be the same type. Python lists allow mixed types, but the array module gives you a compact array of numbers when you need one.",
    blocks: [
      { type: "heading", text: "Lists or arrays?" },
      { type: "para", text: "A Python list can hold numbers, strings, and other values mixed together. An array cannot: every item in an array has the same type, fixed by a typecode letter when you create it. The typecode i means signed integers, f means floating point numbers, and d means double precision floats." },
      { type: "para", text: "Arrays store numbers more compactly than lists, because each item takes only the space its type needs. For everyday programs a list is the right choice. Arrays matter when you work with large amounts of numbers, or when you exchange data with code written in C." },
      {
        type: "code",
        title: "Creating and using an array",
        code: `from array import array

nums = array("i", [10, 20, 30])
nums.append(40)
print(nums)
print(nums[0], nums[-1], len(nums))
print(nums.typecode)`,
        output: "array('i', [10, 20, 30, 40])\n10 40 4\ni",
      },
      { type: "para", text: "Arrays support indexing, negative indexes, len, and append, just like lists. The typecode is stored on the array itself, and you can read it with the typecode attribute." },
      { type: "heading", text: "Changing and reading arrays" },
      { type: "para", text: "You can change an item by its index, insert and remove items, and convert an array to a list with list(). Trying to put a value of the wrong type into an array, like a string into an integer array, raises a TypeError." },
      {
        type: "code",
        title: "Changing items and converting to a list",
        code: `from array import array

scores = array("i", [88, 92, 75])
scores[1] = 95
print(scores)
print(list(scores))
print(sum(scores))`,
        output: "array('i', [88, 95, 75])\n[88, 95, 75]\n258",
      },
      { type: "note", text: "The array module is not the same as the numpy array used in data science. Numpy arrays are far more powerful, but they need numpy installed. The array module is built in and needs no install." },
      { type: "tip", text: "Reach for a list first. Use the array module only when you know you need many numbers of one type stored compactly, or when another library asks for an array." },
    ],
    practice: [
      "Create an integer array of the numbers 5, 10, 15, and 20, then append 25 and print it.",
      "Create a float array with typecode f holding 1.5, 2.5, and 3.5, then print its first and last items.",
      "Convert your integer array to a list and print the sum and the average of its items.",
    ],
    summary: [
      "An array holds items of one type only, fixed by a typecode like i or f.",
      "Arrays support indexing, len, append, and item assignment like lists.",
      "Arrays store numbers more compactly than lists.",
      "For everyday programs, a list is usually the right choice.",
    ],
  },
  {
    slug: "python-test-arrays",
    title: "Take a Test",
    intro:
      "Test what you learned about arrays. Pick the right option for each multiple-choice question, then answer the theory question in your own words. Every attempt picks fresh questions, so no two tries are the same.",
    blocks: [],
    test: {
      theoryBank: [
        {
          question: "How is an array different from a list?",
          answer:
            "A Python list can hold numbers, strings, and other values mixed together, but an array cannot: every item in an array has the same type, fixed by a typecode letter when you create it. The typecode i means signed integers, f means floating point numbers, and d means double precision floats.",
        },
        {
          question: "Why would you use an array instead of a list?",
          answer:
            "Arrays store numbers more compactly than lists, because each item takes only the space its type needs. For everyday programs a list is the right choice. Arrays matter when you work with large amounts of numbers, or when you exchange data with code written in C.",
        },
        {
          question: "How do you create an array, and what does its typecode mean?",
          answer:
            "You import array from the array module and write array(\"i\", [10, 20, 30]), where \"i\" is the typecode for signed integers. The typecode is stored on the array itself, and you can read it with the typecode attribute. Other typecodes are f for floating point numbers and d for double precision floats.",
        },
        {
          question: "What can you do with an array, just like with a list?",
          answer:
            "Arrays support indexing, negative indexes, len, and append, just like lists. You can change an item by its index, insert and remove items, and convert an array to a list with list(). Built-in functions like max, min, sum, and len also work on arrays, because an array behaves like a sequence.",
        },
        {
          question: "What happens if you put a value of the wrong type into an array?",
          answer:
            "Trying to put a value of the wrong type into an array, like a string into an integer array, raises a TypeError. The array only accepts values that fit its typecode, which is what keeps its storage compact.",
        },
        {
          question: "Is the array module the same as a numpy array?",
          answer:
            "No. The array module is built in and needs no install, but it is a simple container for numbers of one type. Numpy arrays are far more powerful, but they need numpy installed. Reach for a list first, and use the array module only when you need many numbers of one type stored compactly, or when another library asks for an array.",
        },
      ],
      mcqBank: [
        {
          question: "What must be true of every item in an array?",
          options: [
            "Every item must be the same type",
            "Every item must be a number",
            "Every item must be a string",
            "Items can be mixed, just like in a list",
          ],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Creating and using an array",
            code: `from array import array

nums = array("i", [10, 20, 30])
nums.append(40)
print(nums)
print(nums[0], nums[-1], len(nums))
print(nums.typecode)`,
            output: "array('i', [10, 20, 30, 40])\n10 40 4\ni",
          },
          options: [
            "array('i', [10, 20, 30, 40]), 10 40 4, i",
            "[10, 20, 30, 40], 10 40 4, i",
            "array('i', [10, 20, 30]), 10 30 3, i",
            "array('i', [10, 20, 30, 40]), 10 30 4, int",
          ],
          correct: 0,
        },
        {
          question: "What does the typecode \"i\" mean?",
          options: [
            "Signed integers",
            "Floating point numbers",
            "Double precision floats",
            "Strings",
          ],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Changing items and converting to a list",
            code: `from array import array

scores = array("i", [88, 92, 75])
scores[1] = 95
print(scores)
print(list(scores))
print(sum(scores))`,
            output: "array('i', [88, 95, 75])\n[88, 95, 75]\n258",
          },
          options: [
            "array('i', [88, 92, 75]), [88, 92, 75], 255",
            "array('i', [88, 95, 75]), [88, 95, 75], 258",
            "array('i', [88, 95, 75]), [88, 95, 75], 255",
            "[88, 95, 75], [88, 95, 75], 258",
          ],
          correct: 1,
        },
        {
          question: "What happens if you put a string into an integer array?",
          options: [
            "The string is converted to a number",
            "It raises a TypeError",
            "The array becomes a list",
            "The string is stored as 0",
          ],
          correct: 1,
        },
        {
          question: "How do you convert an array to a list?",
          options: [
            "array.to_list()",
            "list(array)",
            "array.as_list()",
            "str(array)",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Scores in an array",
            code: `from array import array

scores = array("i", [88, 92, 75, 92, 90])
print(max(scores))
print(min(scores))
print(sum(scores) / len(scores))`,
            output: "92\n75\n87.4",
          },
          options: ["92, 75, 87.4", "90, 75, 87.4", "92, 88, 85.0", "92, 75, 85.0"],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Reversing an array",
            code: `from array import array

scores = array("i", [88, 92, 75, 92, 90])
scores.reverse()
print(list(scores))`,
            output: "[90, 92, 75, 92, 88]",
          },
          options: [
            "[90, 92, 75, 92, 88]",
            "[88, 92, 75, 92, 90]",
            "[88, 92, 75, 92]",
            "None",
          ],
          correct: 0,
        },
        {
          question: "What does the reverse method return?",
          options: [
            "The reversed array",
            "A new reversed list",
            "None — it changes the array in place",
            "True when the array is reversed",
          ],
          correct: 2,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Temperatures in an array",
            code: `from array import array

temps = array("i", [21, 25, 19, 28, 23])
print(max(temps) - min(temps))
print(sum(temps) / len(temps))`,
            output: "9\n23.2",
          },
          options: ["9 then 23.2", "9 then 23.0", "7 then 23.2", "28 then 19"],
          correct: 0,
        },
        {
          question: "Which of these works on an array?",
          options: [
            "Only append — indexing and len do not work",
            "Indexing, negative indexes, len, and append, just like a list",
            "Only reading, never changing items",
            "Only max and min, nothing else",
          ],
          correct: 1,
        },
        {
          question: "For everyday programs, which container should you reach for first?",
          options: [
            "An array, because it is always faster",
            "A list — use the array module only when you need many numbers of one type stored compactly",
            "A numpy array, because the array module is too slow",
            "A tuple, because arrays cannot be changed",
          ],
          correct: 1,
        },
      ],
    },
    practice: [
      "Retake the test after re-reading the Arrays lesson.",
      "Create an integer array of the numbers 5, 10, 15, and 20, then append 25 and print it.",
      "Create an array of five temperatures and print the difference between the highest and the lowest.",
    ],
    summary: [
      "An array holds items of one type only, fixed by a typecode like i or f.",
      "Arrays support indexing, len, append, and item assignment like lists.",
      "Arrays store numbers more compactly than lists.",
      "For everyday programs, a list is usually the right choice.",
    ],
  },
  {
    slug: "python-iterators",
    title: "Iterators",
    intro: "An iterator is an object that hands out values one at a time. Lists, strings, and ranges are all iterable, which means you can get an iterator from them and pull their values one by one.",
    blocks: [
      { type: "heading", text: "Getting values one at a time" },
      { type: "para", text: "The iter function takes an iterable, like a list, and returns an iterator for it. The next function then asks the iterator for its next value. Each call to next moves one step forward, and when the values run out, next raises a StopIteration error." },
      {
        type: "code",
        title: "iter and next on a list",
        code: `names = ["Asha", "Ravi", "Meera"]
it = iter(names)
print(next(it))
print(next(it))
print(list(it))`,
        output: "Asha\nRavi\n['Meera']",
      },
      { type: "para", text: "The first two next calls took Asha and Ravi out of the iterator. The list call then took whatever was left, which was only Meera. The iterator remembers its position, so nothing is ever given twice." },
      { type: "heading", text: "How a for loop uses iterators" },
      { type: "para", text: "A for loop does exactly this work for you: it calls iter on the thing you loop over, then calls next again and again until StopIteration tells it to stop. That is why a for loop works the same way on lists, strings, dictionaries, files, and generators." },
      {
        type: "code",
        title: "A loop is just iter and next",
        code: `for letter in "abc":
    print(letter)

it = iter("abc")
print(next(it))
print(next(it))
print(next(it))`,
        output: "a\nb\nc\na\nb\nc",
      },
      { type: "heading", text: "Writing your own iterator" },
      { type: "para", text: "A class can be its own iterator if it defines two methods. The __iter__ method returns the iterator itself, and the __next__ method returns the next value, or raises StopIteration when the values are done. Here is a countdown iterator that counts down from its starting number. An iterator is used up as you go. Once you have taken every value, it is empty. Call iter again on the original list to get a fresh iterator. You rarely need to write your own iterator class. A generator function with yield does the same job in far fewer lines, so prefer a generator when you can." },
      {
        type: "code",
        title: "A countdown iterator class",
        code: `class Countdown:
    def __init__(self, start):
        self.current = start
    def __iter__(self):
        return self
    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value

print(list(Countdown(3)))`,
        output: "[3, 2, 1]",
      },
    ],
    practice: [
      "Get an iterator from the string Python and print its first two letters with next.",
      "Use iter and next in a while loop to print every item of a list, stopping when StopIteration is raised.",
      "Write an iterator class that counts up from 1 to 5, then use it in a for loop.",
    ],
    summary: [
      "iter turns an iterable into an iterator; next pulls one value at a time.",
      "When the values run out, next raises StopIteration.",
      "A for loop is iter and next done for you, stopping at StopIteration.",
      "A custom iterator needs __iter__ and __next__ methods.",
      "Generators are usually a shorter way to make an iterator.",
    ],
  },
  {
    slug: "python-test-iterators",
    title: "Take a Test",
    intro:
      "Test what you learned about iterators. Pick the right option for each multiple-choice question, then answer the theory question in your own words. Every attempt picks fresh questions, so no two tries are the same.",
    blocks: [],
    test: {
      theoryBank: [
        {
          question: "What is an iterator, and what does it mean for something to be iterable?",
          answer:
            "An iterator is an object that hands out values one at a time. Lists, strings, and ranges are all iterable, which means you can get an iterator from them and pull their values one by one. The iter function takes an iterable and returns an iterator for it, and the next function then asks the iterator for its next value.",
        },
        {
          question: "What happens when you call next on an iterator that has run out of values?",
          answer:
            "Each call to next moves one step forward, and when the values run out, next raises a StopIteration error. The iterator remembers its position, so nothing is ever given twice. To start again, call iter again on the original list to get a fresh iterator.",
        },
        {
          question: "How does a for loop use iterators?",
          answer:
            "A for loop does exactly this work for you: it calls iter on the thing you loop over, then calls next again and again until StopIteration tells it to stop. That is why a for loop works the same way on lists, strings, dictionaries, files, and generators.",
        },
        {
          question: "What two methods must a class define to be its own iterator?",
          answer:
            "A class can be its own iterator if it defines two methods. The __iter__ method returns the iterator itself, and the __next__ method returns the next value, or raises StopIteration when the values are done. For example, a countdown iterator counts down from its starting number and raises StopIteration when it reaches zero.",
        },
        {
          question: "What happens to values you have already taken from an iterator?",
          answer:
            "An iterator is used up as you go: once you have taken every value, it is empty, and nothing is ever given twice. For example, after two next calls take Asha and Ravi from a list iterator, list() on what is left gives only Meera. Call iter again on the original list to get a fresh iterator.",
        },
        {
          question: "When should you write an iterator class, and when is a generator better?",
          answer:
            "You rarely need to write your own iterator class. A generator function with yield does the same job in far fewer lines, so prefer a generator when you can. Write an iterator class only when you need the extra control that a class gives you, like keeping several pieces of state between values.",
        },
      ],
      mcqBank: [
        {
          question: "What does iter do?",
          options: [
            "It turns an iterable into an iterator",
            "It returns the last value of a list",
            "It sorts the items of a list",
            "It stops a loop at once",
          ],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "iter and next on a list",
            code: `names = ["Asha", "Ravi", "Meera"]
it = iter(names)
print(next(it))
print(next(it))
print(list(it))`,
            output: "Asha\nRavi\n['Meera']",
          },
          options: [
            "Asha, Ravi, ['Meera']",
            "Asha, Ravi, ['Asha', 'Ravi', 'Meera']",
            "Meera, Ravi, ['Asha']",
            "Asha, Ravi, []",
          ],
          correct: 0,
        },
        {
          question: "What happens when next is called after the values run out?",
          options: [
            "It returns None",
            "It starts again from the first value",
            "It raises StopIteration",
            "It returns an empty string",
          ],
          correct: 2,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "A loop is just iter and next",
            code: `for letter in "abc":
    print(letter)

it = iter("abc")
print(next(it))
print(next(it))
print(next(it))`,
            output: "a\nb\nc\na\nb\nc",
          },
          options: [
            "a, b, c, a, b, c",
            "a, b, c only",
            "abc, abc",
            "a, b, c, then StopIteration is printed",
          ],
          correct: 0,
        },
        {
          question: "How does a for loop know when to stop?",
          options: [
            "It counts the items first with len",
            "It calls next until StopIteration tells it to stop",
            "It checks for None after every item",
            "It stops after 1000 items",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "A countdown iterator class",
            code: `class Countdown:
    def __init__(self, start):
        self.current = start
    def __iter__(self):
        return self
    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value

print(list(Countdown(3)))`,
            output: "[3, 2, 1]",
          },
          options: ["[3, 2, 1]", "[1, 2, 3]", "[3, 2, 1, 0]", "[0, 1, 2, 3]"],
          correct: 0,
        },
        {
          question: "What must __iter__ return in a class that is its own iterator?",
          options: [
            "A new list of the values",
            "The iterator itself, that is, self",
            "The first value",
            "None",
          ],
          correct: 1,
        },
        {
          question: "What must __next__ do when the values are done?",
          options: [
            "Return None",
            "Return an empty list",
            "Raise StopIteration",
            "Return False",
          ],
          correct: 2,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "An iterator of square numbers",
            code: `class Squares:
    def __init__(self, n):
        self.n = n
        self.i = 1
    def __iter__(self):
        return self
    def __next__(self):
        if self.i > self.n:
            raise StopIteration
        value = self.i * self.i
        self.i += 1
        return value

print(list(Squares(5)))`,
            output: "[1, 4, 9, 16, 25]",
          },
          options: [
            "[1, 4, 9, 16, 25]",
            "[1, 2, 3, 4, 5]",
            "[1, 4, 9, 16, 25, 36]",
            "[0, 1, 4, 9, 16]",
          ],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Taking values one at a time with next",
            code: `class Squares:
    def __init__(self, n):
        self.n = n
        self.i = 1
    def __iter__(self):
        return self
    def __next__(self):
        if self.i > self.n:
            raise StopIteration
        value = self.i * self.i
        self.i += 1
        return value

squares = Squares(5)
print(next(squares))
print(next(squares))
print(list(squares))`,
            output: "1\n4\n[9, 16, 25]",
          },
          options: [
            "1, 4, [9, 16, 25]",
            "1, 4, [1, 4, 9, 16, 25]",
            "1, 4, [16, 25]",
            "1, 4, []",
          ],
          correct: 0,
        },
        {
          question: "How do you get a fresh iterator after one is used up?",
          options: [
            "Call next one more time",
            "Call iter again on the original list",
            "Call list on the old iterator",
            "You cannot — the list is empty too",
          ],
          correct: 1,
        },
        {
          question: "Which is the shorter way to make an iterator, instead of writing an iterator class?",
          options: [
            "A generator function with yield",
            "A while loop with a counter",
            "A list comprehension",
            "A recursive function",
          ],
          correct: 0,
        },
      ],
    },
    practice: [
      "Retake the test after re-reading the Iterators lesson.",
      "Get an iterator from the string Python and print its first two letters with next.",
      "Write an iterator class that counts up from 1 to 5, then use it in a for loop.",
    ],
    summary: [
      "iter turns an iterable into an iterator; next pulls one value at a time.",
      "When the values run out, next raises StopIteration.",
      "A for loop is iter and next done for you, stopping at StopIteration.",
      "A custom iterator needs __iter__ and __next__ methods.",
    ],
  },
  {
    slug: "python-modules",
    title: "Modules",
    intro: "A module is a single file of Python code that holds useful functions and values. Instead of writing those functions yourself, you import the module and use what it offers.",
    blocks: [
      { type: "heading", text: "What is a module?" },
      { type: "para", text: "Python ships with many built-in modules, such as math for numbers and random for random values. The import statement loads a module into your program. After that, you use its tools with a dot, like math.pi for the value of pi. You can also import just one tool from a module, which keeps your code shorter." },
      {
        type: "code",
        title: "Using the math module",
        code: `import math
print(math.pi)
print(math.floor(3.7))
print(math.ceil(3.2))`,
        output: "3.141592653589793\n3\n4",
      },
      {
        type: "code",
        title: "Importing one tool by name",
        code: `from math import sqrt
print(sqrt(25))
print(sqrt(2))`,
        output: "5.0\n1.4142135623730951",
      },
      { type: "heading", text: "How import works" },
      { type: "para", text: "When you import a module, Python finds the file, runs it once, and stores the result. Importing the same module again later does not run the file again, it reuses the stored copy. That is why a module file should only define functions and values, and not run a whole program when it is imported." },
      { type: "heading", text: "Nicknames and importing everything" },
      { type: "para", text: "You can give a module a shorter name with as, which is common for long module names. You can also import every name from a module with a star, but that is best avoided: it is hard to tell where each name came from, and names can clash. Import at the top of the file, one module per line, so a reader can see what the program depends on before reading any of its logic." },
      {
        type: "code",
        title: "An alias for a module",
        code: `import math as m
print(m.sqrt(81))
print(m.pi)

from math import floor, ceil
print(floor(4.9))
print(ceil(4.1))`,
        output: "9.0\n3.141592653589793\n4\n5",
      },
      { type: "note", text: "A module you write yourself is just a .py file in the same folder as your program. If the file is called mytools.py, you import it with import mytools and call its functions as mytools.add(2, 3)." },
    ],
    practice: [
      "Import the random module and print a random integer between 1 and 10 with random.randint.",
      "Import the math module as m and print m.sqrt(144) and m.factorial(4).",
      "Use from math import pi to print the area of a circle with radius 3.",
    ],
    summary: [
      "A module is a file of reusable Python code, such as math or random.",
      "Use import to load a module, then call its tools with a dot.",
      "from math import sqrt imports one tool by name.",
      "as gives a module a shorter nickname; star imports are best avoided.",
    ],
  },
  {
    slug: "python-test-modules",
    title: "Take a Test",
    intro:
      "Test what you learned about modules. Pick the right option for each multiple-choice question, then answer the theory question in your own words. Every attempt picks fresh questions, so no two tries are the same.",
    blocks: [],
    test: {
      theoryBank: [
        {
          question: "What is a module, and how do you use one?",
          answer:
            "A module is a single file of Python code that holds useful functions and values. Python ships with many built-in modules, such as math for numbers and random for random values. The import statement loads a module into your program, and after that you use its tools with a dot, like math.pi for the value of pi.",
        },
        {
          question: "What happens when you import a module twice?",
          answer:
            "When you import a module, Python finds the file, runs it once, and stores the result. Importing the same module again later does not run the file again, it reuses the stored copy. That is why a module file should only define functions and values, and not run a whole program when it is imported.",
        },
        {
          question: "What is the difference between import math and from math import sqrt?",
          answer:
            "The line import math loads the whole module, and you call its tools with a dot, like math.sqrt(25). The line from math import sqrt imports just one tool by name, so you can call it directly as sqrt(25), which keeps your code shorter. You can also import several names at once, like from math import floor, ceil.",
        },
        {
          question: "What does import math as m do, and why is it used?",
          answer:
            "You can give a module a shorter name with as, which is common for long module names. After import math as m, you write m.sqrt(81) and m.pi instead of math.sqrt(81) and math.pi. It saves typing and keeps the code short while still showing where each tool comes from.",
        },
        {
          question: "Why should you avoid importing everything with a star?",
          answer:
            "You can import every name from a module with a star, but that is best avoided: it is hard to tell where each name came from, and names can clash with names from other modules or your own code. Import at the top of the file, one module per line, so a reader can see what the program depends on before reading any of its logic.",
        },
        {
          question: "How do you write your own module and use it from another file?",
          answer:
            "A module you write yourself is just a .py file in the same folder as your program. If the file is called mytools.py, you import it with import mytools and call its functions as mytools.add(2, 3). Running mytools.py itself prints nothing, because it only defines functions, and the module file should only define things, not run code on import.",
        },
      ],
      mcqBank: [
        {
          question: "What is a module?",
          options: [
            "A single file of Python code that holds useful functions and values",
            "A built-in function like print",
            "A folder of Python files",
            "A kind of variable",
          ],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Using the math module",
            code: `import math
print(math.pi)
print(math.floor(3.7))
print(math.ceil(3.2))`,
            output: "3.141592653589793\n3\n4",
          },
          options: [
            "3.141592653589793, 3, 4",
            "3.14, 4, 3",
            "3.141592653589793, 4, 3",
            "pi, 3.7, 3.2",
          ],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Importing one tool by name",
            code: `from math import sqrt
print(sqrt(25))
print(sqrt(2))`,
            output: "5.0\n1.4142135623730951",
          },
          options: [
            "5 then 1.4142135623730951",
            "5.0 then 1.4142135623730951",
            "25 then 2",
            "5.0 then 1.41",
          ],
          correct: 1,
        },
        {
          question: "What happens when you import the same module a second time?",
          options: [
            "Python runs the module file again from the start",
            "Python reuses the stored copy and does not run the file again",
            "Python raises an ImportError",
            "The module's functions are deleted",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "An alias for a module",
            code: `import math as m
print(m.sqrt(81))
print(m.pi)

from math import floor, ceil
print(floor(4.9))
print(ceil(4.1))`,
            output: "9.0\n3.141592653589793\n4\n5",
          },
          options: [
            "9.0, 3.141592653589793, 4, 5",
            "81, 3.14, 4, 5",
            "9, 3.141592653589793, 5, 4",
            "9.0, 3.14, 4, 4",
          ],
          correct: 0,
        },
        {
          question: "How do you call sqrt after writing import math?",
          options: [
            "sqrt(25)",
            "math.sqrt(25)",
            "math->sqrt(25)",
            "import.sqrt(25)",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "main.py - using your module",
            code: `import mytools

print(mytools.add(3, 4))
print(mytools.multiply(3, 4))`,
            output: "7\n12",
          },
          options: ["7 then 12", "12 then 7", "34 then 34", "7 then 7"],
          correct: 0,
        },
        {
          question: "If mytools.py only defines functions, what happens when you run it on its own?",
          options: [
            "It prints the function names",
            "It prints nothing",
            "It raises an error",
            "It runs main.py instead",
          ],
          correct: 1,
        },
        {
          question: "Why should you avoid from math import *?",
          options: [
            "It is slower than import math",
            "It is hard to tell where each name came from, and names can clash",
            "It only works for the math module",
            "It imports nothing at all",
          ],
          correct: 1,
        },
        {
          question: "How do you import a module you wrote yourself, called mytools.py, in the same folder?",
          options: [
            "import mytools.py",
            "import mytools",
            "from mytools.py import all",
            "load mytools",
          ],
          correct: 1,
        },
        {
          question: "Where should import statements go in a file?",
          options: [
            "At the top of the file, one module per line",
            "At the bottom of the file",
            "Inside every function that needs them",
            "Only in the main file, never in a module",
          ],
          correct: 0,
        },
        {
          question: "Which of these is a built-in module named in the lesson?",
          options: ["random", "pandas", "requests", "flask"],
          correct: 0,
        },
      ],
    },
    practice: [
      "Retake the test after re-reading the Modules lesson.",
      "Import the random module and print a random integer between 1 and 10 with random.randint.",
      "Import the math module as m and print m.sqrt(144) and m.factorial(4).",
    ],
    summary: [
      "A module is a file of reusable Python code, such as math or random.",
      "Use import to load a module, then call its tools with a dot.",
      "from math import sqrt imports one tool by name.",
      "as gives a module a shorter nickname; star imports are best avoided.",
    ],
  },
  {
    slug: "python-datetime",
    title: "Dates",
    intro: "The datetime module works with dates and times. It can tell you today, build a date from numbers, add days to a date, and format a date as readable text.",
    blocks: [
      { type: "heading", text: "Dates and times" },
      { type: "para", text: "The datetime module has three main classes: date for a calendar day, time for a time of day, and datetime for both together. The examples in this lesson use one fixed date, 16 November 2026, so the outputs are exact. With the real clock you would use date.today() or datetime.now(), and the answers would change with the day." },
      {
        type: "code",
        title: "Building a date and reading its parts",
        code: `import datetime

today = datetime.date(2026, 11, 16)
print(today)
print(today.year, today.month, today.day)
print(today.strftime("%A, %d %B %Y"))`,
        output: "2026-11-16\n2026 11 16\nMonday, 16 November 2026",
      },
      { type: "para", text: "A date prints in year-month-day order. Its year, month, and day are plain attributes you can read directly. The strftime method turns a date into text with a format string, where %A is the full weekday name, %d is the day, %B is the full month name, and %Y is the four-digit year." },
      { type: "heading", text: "Adding days with timedelta" },
      { type: "para", text: "A timedelta is a length of time, like 7 days or 3 hours. Adding a timedelta to a date gives a new date that many days later. Subtracting two dates gives a timedelta, and its days attribute tells you how many days lie between them." },
      {
        type: "code",
        title: "A week later and days until Christmas",
        code: `import datetime

today = datetime.date(2026, 11, 16)
print(today + datetime.timedelta(days=7))
christmas = datetime.date(2026, 12, 25)
print((christmas - today).days)`,
        output: "2026-11-23\n39",
      },
      { type: "heading", text: "Times and datetimes" },
      { type: "para", text: "A datetime holds a date and a time together. You build one with the year, month, day, hour, minute, and second, and you can read each part back as an attribute. Its strftime method formats the time part too, with %H for the hour and %M for the minute. Dates from the real clock, like date.today(), change every day, so their outputs cannot be fixed in a lesson. That is why this lesson uses a fixed date. In your own programs, date.today() and datetime.now() are the right calls. Keep dates as date objects for as long as possible, and format them into text only at the end. Maths on dates, like adding days, works on objects, not on strings." },
      {
        type: "code",
        title: "A datetime and its time part",
        code: `import datetime

now = datetime.datetime(2026, 11, 16, 10, 30, 0)
print(now)
print(now.strftime("%H:%M"))
print(now.date())
print(now.time())`,
        output: "2026-11-16 10:30:00\n10:30\n2026-11-16\n10:30:00",
      },
    ],
    practice: [
      "Create a date for your birthday in 2026 and print it in the format Day, DD Month YYYY.",
      "Use a timedelta to find the date 30 days after 2026-11-16 and print it.",
      "Find how many days there are between 2026-11-16 and 2027-01-01.",
    ],
    summary: [
      "The datetime module works with date, time, and datetime objects.",
      "A date prints as year-month-day and has year, month, and day attributes.",
      "strftime formats a date into readable text with codes like %A and %B.",
      "A timedelta adds or subtracts days; subtracting dates gives a timedelta.",
    ],
  },
  {
    slug: "python-test-datetime",
    title: "Take a Test",
    intro:
      "Test what you learned about dates. Pick the right option for each multiple-choice question, then answer the theory question in your own words. Every attempt picks fresh questions, so no two tries are the same.",
    blocks: [],
    test: {
      theoryBank: [
        {
          question: "What are the three main classes in the datetime module, and what does each hold?",
          answer:
            "The datetime module has three main classes: date for a calendar day, time for a time of day, and datetime for both together. You build a date with the year, month, and day, like datetime.date(2026, 11, 16), and a datetime with the year, month, day, hour, minute, and second. A date prints in year-month-day order, and its year, month, and day are plain attributes you can read directly.",
        },
        {
          question: "How do you format a date as readable text, and what do %A, %d, %B, and %Y mean?",
          answer:
            "The strftime method turns a date into text with a format string. The code %A is the full weekday name, %d is the day, %B is the full month name, and %Y is the four-digit year. So 16 November 2026 formats as Monday, 16 November 2026. For times, %H is the hour and %M is the minute.",
        },
        {
          question: "What is a timedelta, and how do you use it to find a date a week later?",
          answer:
            "A timedelta is a length of time, like 7 days or 3 hours. Adding a timedelta to a date gives a new date that many days later, so 16 November 2026 plus a timedelta of 7 days is 23 November 2026. Subtracting two dates gives a timedelta, and its days attribute tells you how many days lie between them.",
        },
        {
          question: "How do you work out a person's age in whole years from a birth date?",
          answer:
            "Take the year difference, then subtract one if this year's birthday has not happened yet. You can check that by comparing (month, day) pairs: (11, 16) is after (5, 20), so a birthday on 20 May has already happened by 16 November. Asha was born on 20 May 2008, so on 16 November 2026 she is 18, because 2026 minus 2008 is 18 and her birthday had already passed.",
        },
        {
          question: "How do you find how many days there are between two dates?",
          answer:
            "Subtract the earlier date from the later date, which gives a timedelta, and read its days attribute. From 16 November 2026 to 25 December 2026 there are 39 days, and from 16 November 2026 to 1 January 2027 there are 46 days. Keep dates as date objects for as long as possible and format them into text only at the end, because maths on dates works on objects, not on strings.",
        },
        {
          question: "Why does this lesson use a fixed date instead of date.today(), and when should you use date.today()?",
          answer:
            "Dates from the real clock, like date.today(), change every day, so their outputs cannot be fixed in a lesson. That is why this lesson uses a fixed date, 16 November 2026, so the outputs are exact. In your own programs, date.today() and datetime.now() are the right calls, and fixed dates are for tests so the answers never change.",
        },
      ],
      mcqBank: [
        {
          question: "Which class holds a calendar day, with no time of day?",
          options: ["date", "time", "datetime", "timedelta"],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Building a date and reading its parts",
            code: `import datetime

today = datetime.date(2026, 11, 16)
print(today)
print(today.year, today.month, today.day)
print(today.strftime("%A, %d %B %Y"))`,
            output: "2026-11-16\n2026 11 16\nMonday, 16 November 2026",
          },
          options: [
            "2026-11-16, 2026 11 16, Monday, 16 November 2026",
            "16-11-2026, 2026 11 16, Monday, 16 November 2026",
            "2026-11-16, 16 11 2026, 16 November 2026",
            "November 16, 2026, 2026 11 16, Monday, 16 November 2026",
          ],
          correct: 0,
        },
        {
          question: "In a strftime format string, what does %B mean?",
          options: [
            "The full weekday name",
            "The full month name",
            "The day of the month",
            "The four-digit year",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "A week later and days until Christmas",
            code: `import datetime

today = datetime.date(2026, 11, 16)
print(today + datetime.timedelta(days=7))
christmas = datetime.date(2026, 12, 25)
print((christmas - today).days)`,
            output: "2026-11-23\n39",
          },
          options: ["2026-11-23 then 39", "2026-11-23 then 40", "2026-11-16 then 39", "2026-11-24 then 39"],
          correct: 0,
        },
        {
          question: "What does subtracting two dates give you?",
          options: [
            "A new date",
            "A timedelta, whose days attribute is the gap",
            "A string of the difference",
            "An integer number of weeks",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "A datetime and its time part",
            code: `import datetime

now = datetime.datetime(2026, 11, 16, 10, 30, 0)
print(now)
print(now.strftime("%H:%M"))
print(now.date())
print(now.time())`,
            output: "2026-11-16 10:30:00\n10:30\n2026-11-16\n10:30:00",
          },
          options: [
            "2026-11-16 10:30:00, 10:30, 2026-11-16, 10:30:00",
            "2026-11-16, 10:30, 2026-11-16 10:30:00, 10:30",
            "16 November 2026 10:30, 10:30, 2026-11-16, 10:30:00",
            "2026-11-16 10:30:00, 10:30:00, 2026-11-16, 10:30",
          ],
          correct: 0,
        },
        {
          question: "What does now.date() return for a datetime?",
          options: [
            "The date part as a date object",
            "The time part as a string",
            "The weekday name",
            "The number of days since 2000",
          ],
          correct: 0,
        },
        {
          question: "Asha was born on 20 May 2008. How old is she on 16 November 2026?",
          options: ["17", "18", "19", "16"],
          correct: 1,
        },
        {
          question: "How many days are there from 16 November 2026 to 1 January 2027?",
          options: ["45", "46", "47", "39"],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "A hundred days later",
            code: `import datetime

today = datetime.date(2026, 11, 16)
later = today + datetime.timedelta(days=100)
print(later)
print(later.strftime("%A"))`,
            output: "2027-02-24\nWednesday",
          },
          options: [
            "2027-02-24 then Wednesday",
            "2027-02-24 then Thursday",
            "2027-02-23 then Wednesday",
            "2027-03-24 then Wednesday",
          ],
          correct: 0,
        },
        {
          question: "Which call gives you today's real date, changing every day?",
          options: [
            "datetime.date(2026, 11, 16)",
            "datetime.date.today()",
            "datetime.timedelta(days=1)",
            "datetime.date.strftime()",
          ],
          correct: 1,
        },
        {
          question: "Why should you keep dates as date objects and format them into text only at the end?",
          options: [
            "Because text dates print faster",
            "Because maths on dates, like adding days, works on objects, not on strings",
            "Because strftime only works on strings",
            "Because date objects use less memory than text",
          ],
          correct: 1,
        },
      ],
    },
    practice: [
      "Retake the test after re-reading the Dates lesson.",
      "Create a date for your birthday in 2026 and print it in the format Day, DD Month YYYY.",
      "Use a timedelta to find the date 30 days after 2026-11-16 and print it.",
    ],
    summary: [
      "The datetime module works with date, time, and datetime objects.",
      "A date prints as year-month-day and has year, month, and day attributes.",
      "strftime formats a date into readable text with codes like %A and %B.",
      "A timedelta adds or subtracts days; subtracting dates gives a timedelta.",
    ],
  },
  {
    slug: "python-math",
    title: "Math",
    intro: "The math module adds the maths that plain Python does not have built in: square roots, rounding, powers, factorials, and constants like pi. It works on numbers, not on lists or strings.",
    blocks: [
      { type: "heading", text: "Roots, powers, and factorials" },
      { type: "para", text: "The most used math functions take one number and return one number. The sqrt function gives the square root, pow raises a number to a power, and factorial multiplies a number down to 1. These are the tools for geometry and counting problems." },
      {
        type: "code",
        title: "Square roots, powers, and factorials",
        code: `import math

print(math.sqrt(16))
print(math.pow(2, 3))
print(math.factorial(5))
print(math.gcd(12, 18))`,
        output: "4.0\n8.0\n120\n6",
      },
      { type: "para", text: "Notice that sqrt and pow return floats, even when the answer is a whole number. The gcd function finds the greatest common divisor of two numbers, which is 6 for 12 and 18." },
      { type: "heading", text: "Rounding numbers" },
      { type: "para", text: "The floor function rounds down to the nearest whole number, and ceil rounds up. The built-in round function rounds to the nearest whole number, or to a number of decimal places you choose." },
      {
        type: "code",
        title: "Floor, ceiling, and round",
        code: `import math

print(math.floor(3.7), math.ceil(3.2))
print(round(3.567, 2))
print(round(3.567))
print(math.pi)`,
        output: "3 4\n3.57\n4\n3.141592653589793",
      },
      { type: "heading", text: "Constants and trigonometry" },
      { type: "para", text: "The math module holds useful constants: pi is 3.14159, e is 2.71828, and inf is infinity. It also has trigonometry functions like sin, cos, and tan, which take angles in radians, not degrees. The radians function converts degrees to radians for you. The built-in functions abs, min, max, and sum cover the simplest maths and need no import. Reach for the math module when you need roots, powers, factorials, or trigonometry. Watch the return types: math.sqrt and math.pow give floats. If you need a whole number, wrap the result in int, or use the ** operator, which keeps integers as integers." },
      {
        type: "code",
        title: "Constants and a sine value",
        code: `import math

print(math.e)
print(math.radians(90))
print(round(math.sin(math.radians(90)), 2))`,
        output: "2.718281828459045\n1.5707963267948966\n1.0",
      },
    ],
    practice: [
      "Use math.sqrt to find the square root of 144, then use math.pow to find 3 to the power of 4.",
      "Find the factorial of 7 and the greatest common divisor of 24 and 36.",
      "Use math.pi to find the circumference of a circle with radius 10, rounded to two decimal places.",
    ],
    summary: [
      "The math module adds sqrt, pow, factorial, gcd, floor, and ceil.",
      "sqrt and pow return floats, even for whole-number answers.",
      "floor rounds down, ceil rounds up, and round rounds to the nearest.",
      "math.pi, math.e, and the trigonometry functions cover geometry work.",
    ],
  },
  {
    slug: "python-test-math",
    title: "Take a Test",
    intro:
      "Test what you learned about math. Pick the right option for each multiple-choice question, then answer the theory question in your own words. Every attempt picks fresh questions, so no two tries are the same.",
    blocks: [],
    test: {
      theoryBank: [
        {
          question: "What does the math module add that plain Python does not have built in?",
          answer:
            "The math module adds the maths that plain Python does not have built in: square roots, rounding, powers, factorials, and constants like pi. It works on numbers, not on lists or strings. The built-in functions abs, min, max, and sum cover the simplest maths and need no import, so reach for the math module when you need roots, powers, factorials, or trigonometry.",
        },
        {
          question: "What do math.sqrt, math.pow, math.factorial, and math.gcd return?",
          answer:
            "The sqrt function gives the square root, pow raises a number to a power, and factorial multiplies a number down to 1. Notice that sqrt and pow return floats, even when the answer is a whole number: math.sqrt(16) is 4.0 and math.pow(2, 3) is 8.0. The gcd function finds the greatest common divisor of two numbers, which is 6 for 12 and 18.",
        },
        {
          question: "How are math.floor, math.ceil, and round different?",
          answer:
            "The floor function rounds down to the nearest whole number, so math.floor(3.7) is 3, and ceil rounds up, so math.ceil(3.2) is 4. The built-in round function rounds to the nearest whole number, or to a number of decimal places you choose: round(3.567, 2) is 3.57 and round(3.567) is 4.",
        },
        {
          question: "What constants does the math module hold, and what do the trigonometry functions take as input?",
          answer:
            "The math module holds useful constants: pi is 3.14159, e is 2.71828, and inf is infinity. It also has trigonometry functions like sin, cos, and tan, which take angles in radians, not degrees. The radians function converts degrees to radians for you, so math.sin(math.radians(90)) is 1.0.",
        },
        {
          question: "How do you find the area of a circle and the distance between two points with math?",
          answer:
            "The area of a circle is pi times radius squared, so for radius 5 it is math.pi * 5 * 5, which rounds to 78.54. The distance between two points is the square root of (x2 - x1) squared plus (y2 - y1) squared, so the distance from (0, 0) to (3, 4) is math.sqrt(9 + 16), which is 5.0. Writing the code in the shape of the formula makes it easy to check.",
        },
        {
          question: "What should you watch out for with the return types of math functions?",
          answer:
            "Watch the return types: math.sqrt and math.pow give floats, even for whole-number answers. If you need a whole number, wrap the result in int, or use the ** operator, which keeps integers as integers. For example, math.sqrt(16) is 4.0, but 16 ** 0.5 is also a float, while 2 ** 3 is the integer 8.",
        },
      ],
      mcqBank: [
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Square roots, powers, and factorials",
            code: `import math

print(math.sqrt(16))
print(math.pow(2, 3))
print(math.factorial(5))
print(math.gcd(12, 18))`,
            output: "4.0\n8.0\n120\n6",
          },
          options: [
            "4.0, 8.0, 120, 6",
            "4, 8, 120, 6",
            "4.0, 8.0, 25, 6",
            "4.0, 6.0, 120, 3",
          ],
          correct: 0,
        },
        {
          question: "Why does math.sqrt(16) print 4.0 and not 4?",
          options: [
            "Because sqrt always returns a float, even for whole-number answers",
            "Because 16 is not a perfect square",
            "Because sqrt rounds up to one decimal place",
            "Because the answer is really 4.04",
          ],
          correct: 0,
        },
        {
          question: "What does math.gcd(12, 18) return?",
          options: ["3", "6", "9", "12"],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Floor, ceiling, and round",
            code: `import math

print(math.floor(3.7), math.ceil(3.2))
print(round(3.567, 2))
print(round(3.567))
print(math.pi)`,
            output: "3 4\n3.57\n4\n3.141592653589793",
          },
          options: [
            "3 4, 3.57, 4, 3.141592653589793",
            "4 3, 3.57, 4, 3.14",
            "3 4, 3.56, 3, 3.141592653589793",
            "3 4, 3.57, 3, 3.141592653589793",
          ],
          correct: 0,
        },
        {
          question: "What does math.ceil(3.2) return?",
          options: ["3", "4", "3.2", "3.0"],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Constants and a sine value",
            code: `import math

print(math.e)
print(math.radians(90))
print(round(math.sin(math.radians(90)), 2))`,
            output: "2.718281828459045\n1.5707963267948966\n1.0",
          },
          options: [
            "2.718281828459045, 1.5707963267948966, 1.0",
            "2.71, 90.0, 1.0",
            "2.718281828459045, 90.0, 0.0",
            "3.141592653589793, 1.5707963267948966, 1.0",
          ],
          correct: 0,
        },
        {
          question: "What do the trigonometry functions sin, cos, and tan take as input?",
          options: [
            "Angles in degrees",
            "Angles in radians",
            "Angles as fractions of pi",
            "Side lengths of a triangle",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Circle area and point distance",
            code: `import math

radius = 5
area = math.pi * radius * radius
print(round(area, 2))

x1, y1 = 0, 0
x2, y2 = 3, 4
distance = math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)
print(distance)`,
            output: "78.54\n5.0",
          },
          options: ["78.54 then 5.0", "78.5 then 5", "78.54 then 7.0", "25.0 then 5.0"],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "A bigger circle and a second distance",
            code: `import math

print(round(math.pi * 10 * 10, 2))
print(math.sqrt((4 - 1) ** 2 + (6 - 2) ** 2))`,
            output: "314.16\n5.0",
          },
          options: ["314.16 then 5.0", "314.15 then 5.0", "314.16 then 7.0", "100.0 then 5.0"],
          correct: 0,
        },
        {
          question: "What is math.factorial(5)?",
          options: ["25", "15", "120", "720"],
          correct: 2,
        },
        {
          question: "Which of these needs no import at all?",
          options: ["math.sqrt", "math.pi", "abs, min, max, and sum", "math.sin"],
          correct: 2,
        },
        {
          question: "If you need a whole number from math.sqrt, what should you do?",
          options: [
            "Wrap the result in int, or use the ** operator, which keeps integers as integers",
            "Use math.floor, which always returns an int",
            "Use math.ceil, which always returns an int",
            "Nothing — sqrt always returns an int",
          ],
          correct: 0,
        },
      ],
    },
    practice: [
      "Retake the test after re-reading the Math lesson.",
      "Use math.sqrt to find the square root of 144, then use math.pow to find 3 to the power of 4.",
      "Find the factorial of 7 and the greatest common divisor of 24 and 36.",
    ],
    summary: [
      "The math module adds sqrt, pow, factorial, gcd, floor, and ceil.",
      "sqrt and pow return floats, even for whole-number answers.",
      "floor rounds down, ceil rounds up, and round rounds to the nearest.",
      "math.pi, math.e, and the trigonometry functions cover geometry work.",
    ],
  },
  {
    slug: "python-json",
    title: "JSON",
    intro: "JSON is the standard text format for sharing data between programs. Python's json module turns dictionaries and lists into JSON text, and turns JSON text back into dictionaries and lists.",
    blocks: [
      { type: "heading", text: "What JSON looks like" },
      { type: "para", text: "JSON text looks like a Python dictionary, but with double quotes around every key and string, and with true, false, and null instead of True, False, and None. Web services, config files, and saved data all use this format, because almost every language can read it." },
      {
        type: "code",
        title: "Turning a dictionary into JSON text",
        code: `import json

data = {"name": "Asha", "age": 20, "marks": [88, 92, 75]}
text = json.dumps(data)
print(text)
print(type(text))`,
        output: "{\"name\": \"Asha\", \"age\": 20, \"marks\": [88, 92, 75]}\n<class 'str'>",
      },
      { type: "para", text: "The dumps function, with an s for string, turns a Python value into a JSON string. The result is a plain string, so you can print it, send it over the internet, or write it to a file." },
      { type: "heading", text: "Reading JSON back" },
      { type: "para", text: "The loads function, with an s for string, turns JSON text back into Python values. Dictionaries become dicts, lists become lists, JSON true becomes Python True, and JSON null becomes Python None." },
      {
        type: "code",
        title: "Turning JSON text back into Python",
        code: `import json

text = '{"name": "Asha", "age": 20, "marks": [88, 92, 75]}'
back = json.loads(text)
print(back["name"], back["marks"][1])
print(type(back))`,
        output: "Asha 92\n<class 'dict'>",
      },
      { type: "heading", text: "Pretty printing with indent" },
      { type: "para", text: "By default dumps puts everything on one line. The indent argument spreads the JSON over many lines with spaces, which is much easier to read when you are checking data by eye. The json module also has dump and load without the s, which write to and read from a file directly. Use dump to save data to a file, and load to read it back. JSON keys must be strings, and values must be numbers, strings, booleans, None, lists, or dictionaries. A set or a date cannot be dumped, so convert those first." },
      {
        type: "code",
        title: "Readable JSON with indent",
        code: `import json

data = {"name": "Asha", "age": 20, "marks": [88, 92, 75]}
print(json.dumps(data, indent=2))`,
        output: "{\n  \"name\": \"Asha\",\n  \"age\": 20,\n  \"marks\": [\n    88,\n    92,\n    75\n  ]\n}",
      },
    ],
    practice: [
      "Turn the dictionary {\"city\": \"Mumbai\", \"temp\": 32} into JSON text and print it.",
      "Parse the JSON string '{\"score\": 90, \"passed\": true}' and print the value of score.",
      "Dump a dictionary with indent=2 and check that each key sits on its own line.",
    ],
    summary: [
      "JSON is a text format for data, readable by almost every language.",
      "json.dumps turns Python values into a JSON string.",
      "json.loads turns a JSON string back into Python values.",
      "indent=2 makes the JSON easy to read.",
      "dump and load work with files instead of strings.",
    ],
  },
  {
    slug: "python-test-json",
    title: "Take a Test",
    intro:
      "Test what you learned about JSON. Pick the right option for each multiple-choice question, then answer the theory question in your own words. Every attempt picks fresh questions, so no two tries are the same.",
    blocks: [],
    test: {
      theoryBank: [
        {
          question: "What is JSON, and how does it look different from a Python dictionary?",
          answer:
            "JSON is the standard text format for sharing data between programs, used by web services, config files, and saved data, because almost every language can read it. JSON text looks like a Python dictionary, but with double quotes around every key and string, and with true, false, and null instead of True, False, and None.",
        },
        {
          question: "What do json.dumps and json.loads do?",
          answer:
            "The dumps function, with an s for string, turns a Python value into a JSON string, which is a plain string you can print, send over the internet, or write to a file. The loads function turns JSON text back into Python values: dictionaries become dicts, lists become lists, JSON true becomes Python True, and JSON null becomes Python None.",
        },
        {
          question: "What do json.dump and json.load do, and how are they different from dumps and loads?",
          answer:
            "The json module also has dump and load without the s, which write to and read from a file directly. Use dump to save data to a file, and load to read it back. The versions with an s work with strings in memory, while the versions without an s work with files.",
        },
        {
          question: "How do you make JSON output easy to read by eye?",
          answer:
            "By default dumps puts everything on one line. The indent argument spreads the JSON over many lines with spaces, which is much easier to read when you are checking data by eye. For example, json.dumps(data, indent=2) puts each key on its own line with two spaces of indent.",
        },
        {
          question: "What values can JSON hold, and what cannot be dumped?",
          answer:
            "JSON keys must be strings, and values must be numbers, strings, booleans, None, lists, or dictionaries. A set or a date cannot be dumped, so convert those first. For example, a Python set would need converting to a list before json.dumps can handle it.",
        },
        {
          question: "You have parsed JSON into a list of student dictionaries. How do you find the average mark and the top scorer?",
          answer:
            "Once parsed, the data is plain Python, so sum, max, and loops all work. The average is the sum of the marks divided by the number of students: sum(s[\"marks\"] for s in students) / len(students). The top scorer comes from max with a key function: max(students, key=lambda s: s[\"marks\"]) returns the whole dictionary for the best student, from which you read the name.",
        },
      ],
      mcqBank: [
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Turning a dictionary into JSON text",
            code: `import json

data = {"name": "Asha", "age": 20, "marks": [88, 92, 75]}
text = json.dumps(data)
print(text)
print(type(text))`,
            output: "{\"name\": \"Asha\", \"age\": 20, \"marks\": [88, 92, 75]}\n<class 'str'>",
          },
          options: [
            "{\"name\": \"Asha\", \"age\": 20, \"marks\": [88, 92, 75]}, <class 'str'>",
            "{'name': 'Asha', 'age': 20, 'marks': [88, 92, 75]}, <class 'dict'>",
            "{\"name\": \"Asha\", \"age\": 20, \"marks\": [88, 92, 75]}, <class 'dict'>",
            "{'name': 'Asha', 'age': 20, 'marks': [88, 92, 75]}, <class 'str'>",
          ],
          correct: 0,
        },
        {
          question: "What does json.dumps return?",
          options: [
            "A dictionary",
            "A JSON string",
            "A file object",
            "A list of keys",
          ],
          correct: 1,
        },
        {
          question: "In JSON, what is Python's True written as?",
          options: ["True", "true", "TRUE", "1"],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Turning JSON text back into Python",
            code: `import json

text = '{"name": "Asha", "age": 20, "marks": [88, 92, 75]}'
back = json.loads(text)
print(back["name"], back["marks"][1])
print(type(back))`,
            output: "Asha 92\n<class 'dict'>",
          },
          options: [
            "Asha 92, <class 'dict'>",
            "Asha 88, <class 'dict'>",
            "Asha 92, <class 'str'>",
            "Asha 75, <class 'list'>",
          ],
          correct: 0,
        },
        {
          question: "What does JSON null become when parsed with json.loads?",
          options: ["False", "0", "None", "An empty string"],
          correct: 2,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Readable JSON with indent",
            code: `import json

data = {"name": "Asha", "age": 20, "marks": [88, 92, 75]}
print(json.dumps(data, indent=2))`,
            output: "{\n  \"name\": \"Asha\",\n  \"age\": 20,\n  \"marks\": [\n    88,\n    92,\n    75\n  ]\n}",
          },
          options: [
            "Each key on its own line, with two spaces of indent",
            "Everything on one line",
            "Each key on its own line, with four spaces of indent",
            "Only the name and age, with the marks left out",
          ],
          correct: 0,
        },
        {
          question: "Which pair works with files directly, not strings?",
          options: [
            "json.dumps and json.loads",
            "json.dump and json.load",
            "json.write and json.read",
            "json.save and json.open",
          ],
          correct: 1,
        },
        {
          question: "Which of these CANNOT be dumped to JSON?",
          options: ["A list", "A dictionary", "A set", "A number"],
          correct: 2,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Average mark and top scorer from JSON",
            code: `import json

text = '[{"name": "Asha", "marks": 88}, {"name": "Ravi", "marks": 92}, {"name": "Meena", "marks": 75}]'
students = json.loads(text)
total = sum(s["marks"] for s in students)
print(total / len(students))
top = max(students, key=lambda s: s["marks"])
print(top["name"])`,
            output: "85.0\nRavi",
          },
          options: ["85.0 then Ravi", "85.0 then Asha", "87.4 then Ravi", "255 then Ravi"],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Adding a fourth student",
            code: `import json

text = '[{"name": "Asha", "marks": 88}, {"name": "Ravi", "marks": 92}, {"name": "Meena", "marks": 75}, {"name": "Arjun", "marks": 95}]'
students = json.loads(text)
print(sum(s["marks"] for s in students) / len(students))
top = max(students, key=lambda s: s["marks"])
print(top["name"])`,
            output: "87.5\nArjun",
          },
          options: ["87.5 then Arjun", "87.5 then Ravi", "85.0 then Arjun", "350 then Arjun"],
          correct: 0,
        },
        {
          question: "After json.loads, what can you do with the parsed data?",
          options: [
            "Only print it as text",
            "Work with plain Python values, so sum, max, and loops all work",
            "Only dump it back to JSON at once",
            "Nothing — you must parse it again first",
          ],
          correct: 1,
        },
        {
          question: "Why should you parse JSON once with json.loads instead of searching the raw text with string methods?",
          options: [
            "Because string methods cannot read JSON at all",
            "Because searching raw text is fragile and slow",
            "Because json.loads is the only function that prints JSON",
            "Because raw JSON text has no quotes in it",
          ],
          correct: 1,
        },
      ],
    },
    practice: [
      "Retake the test after re-reading the JSON lesson.",
      "Turn the dictionary {\"city\": \"Mumbai\", \"temp\": 32} into JSON text and print it.",
      "Parse the JSON string '{\"score\": 90, \"passed\": true}' and print the value of score.",
    ],
    summary: [
      "JSON is a text format for data, readable by almost every language.",
      "json.dumps turns Python values into a JSON string.",
      "json.loads turns a JSON string back into Python values.",
      "dump and load work with files instead of strings.",
    ],
  },
  {
    slug: "python-regex",
    title: "RegEx",
    intro: "A regular expression, often shortened to regex, is a small pattern language for searching and matching text. It can find emails, phone numbers, and dates inside messy text in one line, work that would take many lines of plain string code.",
    blocks: [
      { type: "heading", text: "What is a regular expression?" },
      { type: "para", text: "A regular expression is a pattern that describes what some text looks like. For example, the pattern \\d+ means one or more digits. You write the pattern as a string, and the re module checks your text against it. Patterns can be simple, like a word, or detailed, like the shape of an email address." },
      {
        type: "code",
        title: "Finding all the numbers in a sentence",
        code: `import re

text = "My numbers are 98765 and 43210"
print(re.findall(r"\\d+", text))`,
        output: "['98765', '43210']",
      },
      { type: "para", text: "The function re.findall returns a list of every part of the text that matches the pattern. The pattern \\d+ matches a run of digits, so it finds 98765 and 43210 and skips the words. The r before the string makes it a raw string, so Python passes the backslash to the regex engine unchanged." },
      {
        type: "code",
        title: "Checking whether text matches a pattern",
        code: `import re

pattern = r"^[\\w.]+@[\\w]+\\.[a-z]+$"
print(bool(re.match(pattern, "hello@example.com")))
print(bool(re.match(pattern, "not-an-email")))`,
        output: "True\nFalse",
      },
      { type: "para", text: "This pattern describes an email address: some word characters, then @, then more word characters, then a dot, then lowercase letters. The ^ at the start and the $ at the end force the whole string to match, not just a part of it. The first string is a valid email, so the result is True. The second is not, so the result is False." },
      {
        type: "code",
        title: "Replacing text that matches a pattern",
        code: `import re

text = "Python is fun. Python is easy."
print(re.sub("Python", "Coding", text))`,
        output: "Coding is fun. Coding is easy.",
      },
      {
        type: "list",
        items: [
          "Use \\d to match a digit and \\w to match a word character.",
          "Use + for one or more, * for zero or more, and ? for zero or one.",
          "Use ^ for the start of the text and $ for the end.",
          "Use square brackets like [a-z] to match one character from a set.",
          "re.search finds the first match; re.findall finds every match.",
          "re.sub replaces every match with new text.",
        ],
      },
      { type: "note", text: "Always write regex patterns as raw strings, with r before the quotes. Without the r, Python treats backslashes as escapes first, and your pattern can silently change meaning." },
      { type: "tip", text: "Build a pattern in small steps and test each step with re.findall. A short pattern that works is worth more than a long clever one that almost works." },
    ],
    practice: [
      "Use re.findall to pull all the numbers out of the sentence Order 12 costs 450 and takes 3 days.",
      "Write a pattern that matches a simple phone number of 10 digits.",
      "Use re.sub to replace every number in a sentence with the word NUMBER.",
    ],
    summary: [
      "A regular expression is a pattern that describes what text looks like.",
      "The re module searches, matches, and replaces with patterns.",
      "\\d matches a digit; \\w matches a word character; + means one or more.",
      "Raw strings keep backslashes safe inside patterns.",
    ],
  },
  {
    slug: "python-test-regex",
    title: "Take a Test",
    intro:
      "Test what you learned about RegEx. Pick the right option for each multiple-choice question, then answer the theory question in your own words. Every attempt picks fresh questions, so no two tries are the same.",
    blocks: [],
    test: {
      theoryBank: [
        {
          question: "What is a regular expression, and what is it used for?",
          answer:
            "A regular expression, often shortened to regex, is a small pattern language for searching and matching text. It can find emails, phone numbers, and dates inside messy text in one line, work that would take many lines of plain string code. You write the pattern as a string, and the re module checks your text against it.",
        },
        {
          question: "What do \\d, \\w, +, *, and ? mean in a pattern?",
          answer:
            "Use \\d to match a digit and \\w to match a word character. Use + for one or more, * for zero or more, and ? for zero or one. So the pattern \\d+ means one or more digits, and it matches a whole run of digits like 98765 as one match.",
        },
        {
          question: "What do ^, $, and square brackets like [a-z] do in a pattern?",
          answer:
            "Use ^ for the start of the text and $ for the end, which forces the whole string to match, not just a part of it. Use square brackets like [a-z] to match one character from a set, and {5} means exactly five of the thing before it, so \\d{5} matches exactly five digits in a row.",
        },
        {
          question: "What is the difference between re.search, re.findall, re.match, and re.sub?",
          answer:
            "The function re.findall returns a list of every part of the text that matches the pattern, while re.search finds only the first match. The function re.match checks whether the text matches a pattern from the start, and re.sub replaces every match with new text. Test a pattern with re.findall first, because it shows you exactly what matched, and only switch to re.sub or re.match once the pattern finds the right text.",
        },
        {
          question: "Why should regex patterns always be written as raw strings?",
          answer:
            "Always write regex patterns as raw strings, with r before the quotes. Without the r, Python treats backslashes as escapes first, and your pattern can silently change meaning. The r makes Python pass the backslash to the regex engine unchanged, so r\"\\d+\" really means one or more digits.",
        },
        {
          question: "How does the email pattern r\"^[\\w.]+@[\\w]+\\.[a-z]+$\" work?",
          answer:
            "This pattern describes an email address: some word characters, then @, then more word characters, then a dot, then lowercase letters. The ^ at the start and the $ at the end force the whole string to match, not just a part of it. So hello@example.com matches and gives True, while not-an-email does not match and gives False.",
        },
      ],
      mcqBank: [
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Finding all the numbers in a sentence",
            code: `import re

text = "My numbers are 98765 and 43210"
print(re.findall(r"\\d+", text))`,
            output: "['98765', '43210']",
          },
          options: [
            "['98765', '43210']",
            "['9', '8', '7', '6', '5']",
            "['My numbers are 98765 and 43210']",
            "98765",
          ],
          correct: 0,
        },
        {
          question: "What does \\d+ match?",
          options: [
            "Exactly one digit",
            "One or more digits in a row",
            "One or more letters",
            "Any single character",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Checking whether text matches a pattern",
            code: `import re

pattern = r"^[\\w.]+@[\\w]+\\.[a-z]+$"
print(bool(re.match(pattern, "hello@example.com")))
print(bool(re.match(pattern, "not-an-email")))`,
            output: "True\nFalse",
          },
          options: ["True then False", "False then True", "True then True", "False then False"],
          correct: 0,
        },
        {
          question: "What do ^ and $ do in a pattern?",
          options: [
            "They match the start and the end of the text, forcing the whole string to match",
            "They match any digit and any letter",
            "They mean one or more and zero or more",
            "They match a space and a full stop",
          ],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Replacing text that matches a pattern",
            code: `import re

text = "Python is fun. Python is easy."
print(re.sub("Python", "Coding", text))`,
            output: "Coding is fun. Coding is easy.",
          },
          options: [
            "Coding is fun. Coding is easy.",
            "Python is fun. Python is easy.",
            "Coding is fun. Python is easy.",
            "Coding is fun. Coding is fun.",
          ],
          correct: 0,
        },
        {
          question: "Which function returns a list of every part of the text that matches the pattern?",
          options: ["re.search", "re.findall", "re.match", "re.sub"],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Finding phone numbers and hiding numbers",
            code: `import re

text = "Call me at 98765 43210 or 91234 56789"
print(re.findall(r"\\d{5} \\d{5}", text))
print(re.sub(r"\\d+", "NUMBER", "I have 3 cats and 12 books"))`,
            output: "['98765 43210', '91234 56789']\nI have NUMBER cats and NUMBER books",
          },
          options: [
            "['98765 43210', '91234 56789'] then 'I have NUMBER cats and NUMBER books'",
            "['98765', '43210', '91234', '56789'] then 'I have NUMBER cats and NUMBER books'",
            "['98765 43210', '91234 56789'] then 'I have 3 cats and 12 books'",
            "['98765 43210'] then 'I have NUMBER cats and NUMBER books'",
          ],
          correct: 0,
        },
        {
          question: "What does \\d{5} match?",
          options: [
            "Five or more digits",
            "Exactly five digits in a row",
            "Up to five digits",
            "The digit 5",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Numbers in an order and a PIN check",
            code: `import re

print(re.findall(r"\\d+", "Order 12 costs 450 and takes 3 days"))
print(bool(re.match(r"^\\d{6}$", "560001")))
print(bool(re.match(r"^\\d{6}$", "56001")))`,
            output: "['12', '450', '3']\nTrue\nFalse",
          },
          options: [
            "['12', '450', '3'] then True then False",
            "['12', '450', '3'] then True then True",
            "['1', '2', '4', '5', '0', '3'] then True then False",
            "['12', '450', '3'] then False then True",
          ],
          correct: 0,
        },
        {
          question: "Why is the PIN 56001 rejected by the pattern ^\\d{6}$?",
          options: [
            "Because it has only five digits, and the pattern needs exactly six",
            "Because it starts with 5",
            "Because the pattern only accepts letters",
            "Because it has no spaces in it",
          ],
          correct: 0,
        },
        {
          question: "Why should you write patterns as raw strings, like r\"\\d+\"?",
          options: [
            "Because raw strings run faster",
            "Because without the r, Python treats backslashes as escapes first and the pattern can silently change meaning",
            "Because the re module only accepts raw strings",
            "Because raw strings ignore the ^ and $ anchors",
          ],
          correct: 1,
        },
        {
          question: "What does re.sub do?",
          options: [
            "It finds the first match and returns it",
            "It replaces every match with new text",
            "It splits the text at every match",
            "It checks whether the whole text matches",
          ],
          correct: 1,
        },
      ],
    },
    practice: [
      "Retake the test after re-reading the RegEx lesson.",
      "Use re.findall to pull all the numbers out of the sentence Order 12 costs 450 and takes 3 days.",
      "Write a pattern that matches a simple phone number of 10 digits.",
    ],
    summary: [
      "A regular expression is a pattern that describes what text looks like.",
      "The re module searches, matches, and replaces with patterns.",
      "\\d matches a digit; \\w matches a word character; + means one or more.",
      "Raw strings keep backslashes safe inside patterns.",
    ],
  },
  {
    slug: "python-pip",
    title: "Python PIP",
    intro: "PIP is the tool that installs Python packages written by other people. It downloads a package from the Python Package Index and puts it where your Python can import it.",
    blocks: [
      { type: "heading", text: "What pip does" },
      { type: "para", text: "Python ships with many built-in modules, but programmers around the world have written thousands more, called third-party packages. Pip is the tool that downloads and installs them. Pip comes with Python, and you run it from your terminal, not inside a Python program." },
      {
        type: "code",
        title: "Common pip commands for the terminal",
        code: `pip install requests
pip install pandas
pip list
pip uninstall requests
pip show requests`,
        output: "Collecting requests\n  Using cached requests-2.34.2-py3-none-any.whl.metadata (4.8 kB)\nCollecting charset_normalizer<4,>=2 (from requests)\n  Using cached charset_normalizer-3.5.2-cp312-cp312-manylinux2014_x86_64.manylinux_2_17_x86_64.manylinux_2_28_x86_64.whl.metadata (46 kB)\nCollecting idna<4,>=2.5 (from requests)\n  Using cached idna-3.20-py3-none-any.whl.metadata (7.2 kB)\nCollecting urllib3<3,>=1.26 (from requests)\n  Using cached urllib3-2.8.0-py3-none-any.whl.metadata (7.4 kB)\nCollecting certifi>=2023.5.7 (from requests)\n  Using cached certifi-2026.10.23-py3-none-any.whl.metadata (2.5 kB)\nUsing cached requests-2.34.2-py3-none-any.whl (73 kB)\nUsing cached certifi-2026.10.23-py3-none-any.whl (135 kB)\nUsing cached charset_normalizer-3.5.2-cp312-cp312-manylinux2014_x86_64.manylinux_2_17_x86_64.manylinux_2_28_x86_64.whl (257 kB)\nUsing cached idna-3.20-py3-none-any.whl (69 kB)\nUsing cached urllib3-2.8.0-py3-none-any.whl (135 kB)\nInstalling collected packages: urllib3, idna, charset_normalizer, certifi, requests\nSuccessfully installed certifi-2026.10.23 charset_normalizer-3.5.2 idna-3.20 requests-2.34.2 urllib3-2.8.0\nCollecting pandas\n  Downloading pandas-3.1.1-cp312-cp312-manylinux_2_24_x86_64.manylinux_2_28_x86_64.whl.metadata (16 kB)\nCollecting numpy>=2.0.2 (from pandas)\n  Downloading numpy-2.5.5-cp312-cp312-manylinux_2_27_x86_64.manylinux_2_28_x86_64.whl.metadata (6.6 kB)\nCollecting python-dateutil>=2.9.0 (from pandas)\n  Using cached python_dateutil-4.0.0-py3-none-any.whl.metadata (7.3 kB)\nCollecting tzdata (from python-dateutil>=2.9.0->pandas)\n  Using cached tzdata-2026.6-py2.py3-none-any.whl.metadata (1.4 kB)\nDownloading pandas-3.1.1-cp312-cp312-manylinux_2_24_x86_64.manylinux_2_28_x86_64.whl (12.0 MB)\nDownloading numpy-2.5.5-cp312-cp312-manylinux_2_27_x86_64.manylinux_2_28_x86_64.whl (15.7 MB)\nUsing cached python_dateutil-4.0.0-py3-none-any.whl (92 kB)\nUsing cached tzdata-2026.6-py2.py3-none-any.whl (348 kB)\nInstalling collected packages: tzdata, numpy, python-dateutil, pandas\nSuccessfully installed numpy-2.5.5 pandas-3.1.1 python-dateutil-4.0.0 tzdata-2026.6\nPackage            Version\n------------------ ----------\ncertifi            2026.10.23\ncharset-normalizer 3.5.2\nidna               3.20\nnumpy              2.5.5\npandas             3.1.1\npip                24.0\npython-dateutil    4.0.0\nrequests           2.34.2\ntzdata             2026.6\nurllib3            2.8.0\nFound existing installation: requests 2.34.2\nUninstalling requests-2.34.2:\n  Would remove:\n    /tmp/pip-demo/lib/python3.12/site-packages/requests-2.34.2.dist-info/*\n    /tmp/pip-demo/lib/python3.12/site-packages/requests/*\nProceed (Y/n)?   Successfully uninstalled requests-2.34.2\nName: requests\nVersion: 2.34.2\nSummary: Python HTTP for Humans.\nHome-page:\nAuthor:\nAuthor-email: Kenneth Reitz <me@kennethreitz.org>\nLicense: Apache-2.0\nLocation: /tmp/pip-demo/lib/python3.12/site-packages\nRequires: certifi, charset_normalizer, idna, urllib3\nRequired-by:",
      },
      { type: "para", text: "The pip install command downloads a package and its dependencies, which are the other packages it needs to work. The pip list command shows every package already installed on your computer, and pip uninstall removes one you no longer need. The pip show command prints details about one installed package, like its version and where it lives. The exact lines you see will differ from machine to machine, because they depend on which packages and versions are already installed on that computer." },
      { type: "heading", text: "Checking pip from Python" },
      { type: "para", text: "You can check the pip version from inside Python with the importlib.metadata module. The exact version number depends on your machine and when you installed Python. On the machine used to write this lesson, the version was 24.0, but yours may be different, and that is fine." },
      {
        type: "code",
        title: "Reading the installed pip version",
        code: `import importlib.metadata

print(importlib.metadata.version("pip"))`,
        output: "24.0",
      },
      { type: "heading", text: "Installing into the right place" },
      { type: "para", text: "Pip installs into the Python environment that is active at the time. If you install a package and Python still cannot import it, you probably installed it into a different Python than the one you are running. The safest command is python -m pip install, which uses pip from the same Python you run, so the package always lands in the right place. pip install commands run in the terminal, not in a Python file. If you type pip install inside your code, Python will report a syntax error. Install packages inside a virtual environment, so each project keeps its own packages and versions. A requirements file made with pip freeze records the exact versions for other people to rebuild." },
      {
        type: "code",
        title: "Installing with the same Python you run",
        code: `python -m pip install requests
python -m pip list`,
        output: "Collecting requests\n  Using cached requests-2.34.2-py3-none-any.whl.metadata (4.8 kB)\nRequirement already satisfied: charset_normalizer<4,>=2 in ./lib/python3.12/site-packages (from requests) (3.5.2)\nRequirement already satisfied: idna<4,>=2.5 in ./lib/python3.12/site-packages (from requests) (3.20)\nRequirement already satisfied: urllib3<3,>=1.26 in ./lib/python3.12/site-packages (from requests) (2.8.0)\nRequirement already satisfied: certifi>=2023.5.7 in ./lib/python3.12/site-packages (from requests) (2026.10.23)\nUsing cached requests-2.34.2-py3-none-any.whl (73 kB)\nInstalling collected packages: requests\nSuccessfully installed requests-2.34.2\nPackage            Version\n------------------ ----------\ncertifi            2026.10.23\ncharset-normalizer 3.5.2\nidna               3.20\nnumpy              2.5.5\npandas             3.1.1\npip                24.0\npython-dateutil    4.0.0\nrequests           2.34.2\ntzdata             2026.6\nurllib3            2.8.0",
      },
    ],
    practice: [
      "Run pip list in your terminal and find three packages you did not know were installed.",
      "Run python -m pip --version in your terminal and note the version number.",
      "Install the requests package with python -m pip install requests, then import it in Python and print requests.__version__.",
    ],
    summary: [
      "PIP installs third-party packages from the Python Package Index.",
      "pip install adds a package, pip list shows installed packages, pip uninstall removes one.",
      "Run pip from the terminal, not inside a Python file.",
      "python -m pip install uses the pip that belongs to the Python you run.",
      "Install packages inside a virtual environment for each project.",
    ],
  },
  {
    slug: "python-try-except",
    title: "Try...Except",
    intro: "Error handling stops a small mistake from crashing your whole program. With try and except, you can tell Python to attempt a risky piece of code and what to do if that code fails.",
    blocks: [
      { type: "para", text: "What is an exception? An exception is an error that happens while a program is running, such as dividing by zero, opening a file that does not exist, or turning text into a number when the text is not a number. Without handling, an exception stops the program at once and prints a long error message. With a try block, you can tell Python to attempt a risky piece of code, and with an except block, you can tell it what to do if that code fails. The program then keeps running instead of crashing." },
      {
        type: "code",
        title: "Catch a division by zero",
        code: `try:
    print(10 / 0)
except ZeroDivisionError:
    print("You cannot divide by zero")`,
        output: "You cannot divide by zero",
      },
      { type: "heading", text: "Catching a specific error" },
      { type: "para", text: "Each kind of error has its own name, such as ZeroDivisionError, ValueError, and KeyError. You should catch the specific error you expect, because that makes your code clear and stops you from hiding a different bug by accident. In the example below, turning the text abc into a number raises a ValueError, because abc is not a valid number. The except block catches that error and prints a friendly message asking for a valid number instead." },
      {
        type: "code",
        title: "Catch a ValueError from a bad conversion",
        code: `try:
    age = int("abc")
    print(age)
except ValueError:
    print("Please enter a valid number")`,
        output: "Please enter a valid number",
      },
      { type: "para", text: "Getting the error message: Sometimes you want to see the exact error message, for example when you write it to a log or show it while you are fixing a bug. You can catch the general Exception class and store the error in a variable with the word as. The message then tells you what went wrong in Python's own words. You can also add an else block after except, which runs only when no error happened, and that is a good place for code that should run after a successful try." },
      {
        type: "code",
        title: "Catch any error and print its message",
        code: `try:
    print(10 / 0)
except Exception as e:
    print("Something went wrong:", e)`,
        output: "Something went wrong: division by zero",
      },
      { type: "heading", text: "The finally block" },
      { type: "para", text: "A finally block runs after try and except, no matter what happened. It runs when the code succeeds, when an error is caught, and even when an error is not caught. This makes finally the right place for cleanup work that must happen in every case, such as closing a file. Do not use a bare except with no error name in real programs. It catches every error, including ones you did not expect, and that can hide serious bugs. For files, the with statement is usually simpler than try and finally, because it closes the file for you. Use finally when the cleanup is something with cannot do, such as releasing a lock." },
      {
        type: "code",
        title: "Finally runs when there is no error",
        code: `try:
    print(10 / 2)
except ZeroDivisionError:
    print("Error")
finally:
    print("This always runs")`,
        output: "5.0\nThis always runs",
      },
    ],
    practice: [
      "Write a try and except block that divides 10 by 0 and prints a friendly message.",
      "Try to turn the text hello into a number with int, catch the ValueError, and print a message.",
      "Write a program that asks the user for a number with input, turns it into an integer inside try, and prints a message if the input is not a number.",
    ],
    summary: [
      "An exception is a runtime error that can stop a program.",
      "try runs risky code and except handles the error.",
      "Catch the specific error you expect.",
      "except Exception as e gives you the exact error message.",
      "finally always runs, so it is the right place for cleanup.",
    ],
  },
  {
    slug: "python-test-try-except",
    title: "Take a Test",
    intro:
      "Test what you learned about Try...Except. Pick the right option for each multiple-choice question, then answer the theory question in your own words. Every attempt picks fresh questions, so no two tries are the same.",
    blocks: [],
    test: {
      theoryBank: [
        {
          question: "What is an exception, and what happens to a program when one is not handled?",
          answer:
            "An exception is an error that happens while a program is running, such as dividing by zero, opening a file that does not exist, or turning text into a number when the text is not a number. Without handling, an exception stops the program at once and prints a long error message. With a try block you can tell Python to attempt a risky piece of code, and with an except block you can tell it what to do if that code fails, so the program keeps running instead of crashing.",
        },
        {
          question: "Why should you catch a specific error instead of a bare except?",
          answer:
            "Each kind of error has its own name, such as ZeroDivisionError, ValueError, and KeyError, and you should catch the specific error you expect, because that makes your code clear and stops you from hiding a different bug by accident. Do not use a bare except with no error name in real programs: it catches every error, including ones you did not expect, and that can hide serious bugs.",
        },
        {
          question: "How do you see the exact error message when you catch an error?",
          answer:
            "You can catch the general Exception class and store the error in a variable with the word as, like except Exception as e. The message then tells you what went wrong in Python's own words, for example division by zero, and you can print it, write it to a log, or show it while you are fixing a bug.",
        },
        {
          question: "What does the else block after except do?",
          answer:
            "You can add an else block after except, which runs only when no error happened. It is a good place for code that should run after a successful try, because it keeps the try block small and makes it clear that the else code only runs when the risky code worked.",
        },
        {
          question: "What does the finally block do, and when should you use it?",
          answer:
            "A finally block runs after try and except, no matter what happened. It runs when the code succeeds, when an error is caught, and even when an error is not caught. This makes finally the right place for cleanup work that must happen in every case, such as closing a file. For files, the with statement is usually simpler than try and finally, because it closes the file for you, so use finally when the cleanup is something with cannot do, such as releasing a lock.",
        },
        {
          question: "How does a function like safe_divide use try and except to never crash?",
          answer:
            "The function puts the division inside a try block and returns the result from there, and its except block catches ZeroDivisionError and returns None instead. So safe_divide(10, 2) returns 5.0 and safe_divide(10, 0) returns None. Returning None is a clear signal to the caller that the division could not be done, and the caller should check for None before using the result.",
        },
      ],
      mcqBank: [
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Catch a division by zero",
            code: `try:
    print(10 / 0)
except ZeroDivisionError:
    print("You cannot divide by zero")`,
            output: "You cannot divide by zero",
          },
          options: [
            "You cannot divide by zero",
            "0",
            "ZeroDivisionError: division by zero",
            "Nothing — the program crashes silently",
          ],
          correct: 0,
        },
        {
          question: "What is an exception?",
          options: [
            "A spelling mistake in a variable name",
            "An error that happens while a program is running",
            "A function that never returns",
            "A comment that Python cannot read",
          ],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Catch a ValueError from a bad conversion",
            code: `try:
    age = int("abc")
    print(age)
except ValueError:
    print("Please enter a valid number")`,
            output: "Please enter a valid number",
          },
          options: [
            "Please enter a valid number",
            "abc",
            "ValueError: invalid literal for int()",
            "0",
          ],
          correct: 0,
        },
        {
          question: "Which error does int(\"abc\") raise?",
          options: ["ZeroDivisionError", "ValueError", "KeyError", "TypeError"],
          correct: 1,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Catch any error and print its message",
            code: `try:
    print(10 / 0)
except Exception as e:
    print("Something went wrong:", e)`,
            output: "Something went wrong: division by zero",
          },
          options: [
            "Something went wrong: division by zero",
            "Something went wrong: ZeroDivisionError",
            "Something went wrong: 10 / 0",
            "Something went wrong: None",
          ],
          correct: 0,
        },
        {
          question: "What does except Exception as e give you?",
          options: [
            "The exact error message, stored in e",
            "The line number of the error only",
            "A new exception to raise",
            "The name of the file only",
          ],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Finally runs when there is no error",
            code: `try:
    print(10 / 2)
except ZeroDivisionError:
    print("Error")
finally:
    print("This always runs")`,
            output: "5.0\nThis always runs",
          },
          options: [
            "5.0 then This always runs",
            "5.0 only",
            "Error then This always runs",
            "This always runs only",
          ],
          correct: 0,
        },
        {
          question: "When does a finally block run?",
          options: [
            "Only when there is no error",
            "Only when an error is caught",
            "Always, no matter what happened",
            "Only when an error is not caught",
          ],
          correct: 2,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "A division function that never crashes",
            code: `def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(safe_divide(10, 2))
print(safe_divide(10, 0))`,
            output: "5.0\nNone",
          },
          options: ["5.0 then None", "5.0 then 0", "5 then None", "None then 5.0"],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Using the result safely",
            code: `def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

result = safe_divide(10, 0)
if result is None:
    print("Cannot divide by zero")
else:
    print("Answer:", result)`,
            output: "Cannot divide by zero",
          },
          options: [
            "Cannot divide by zero",
            "Answer: None",
            "Answer: 0",
            "ZeroDivisionError: division by zero",
          ],
          correct: 0,
        },
        {
          question: "Why should you not use a bare except with no error name?",
          options: [
            "Because it is slower than catching a specific error",
            "Because it catches every error, including ones you did not expect, and can hide serious bugs",
            "Because it only catches ZeroDivisionError",
            "Because it stops the finally block from running",
          ],
          correct: 1,
        },
        {
          question: "For opening a file, what is usually simpler than try and finally?",
          options: [
            "A bare except",
            "The with statement, because it closes the file for you",
            "Catching Exception as e",
            "An else block",
          ],
          correct: 1,
        },
      ],
    },
    practice: [
      "Retake the test after re-reading the Try...Except lesson.",
      "Write a try and except block that divides 10 by 0 and prints a friendly message.",
      "Write a function safe_int(text) that returns int(text) when it works and None when the text is not a number.",
    ],
    summary: [
      "An exception is a runtime error that can stop a program.",
      "try runs risky code and except handles the error.",
      "Catch the specific error you expect.",
      "finally always runs, so it is the right place for cleanup.",
    ],
  },
  {
    slug: "python-string-formatting",
    title: "String Formatting",
    intro: "String formatting puts values inside text in a controlled way. F-strings are the modern way to do it, and the format method and the percent operator are two older styles you will still meet in other people's code.",
    blocks: [
      { type: "heading", text: "F-strings, the modern way" },
      { type: "para", text: "An f-string starts with the letter f before the opening quote. Inside the string, curly brackets hold an expression, and Python replaces the brackets with the value of that expression. You can put a variable, a calculation, or a function call inside the brackets." },
      {
        type: "code",
        title: "Your first f-string",
        code: `name = "Asha"
age = 20
print(f"My name is {name} and I am {age} years old")
print(f"Next year I will be {age + 1}")
print(f"{100 / 3:.2f}")`,
        output: "My name is Asha and I am 20 years old\nNext year I will be 21\n33.33",
      },
      { type: "para", text: "The format after the colon controls how the value looks. The spec :.2f means a float with two digits after the decimal point, so 100 divided by 3 prints as 33.33 instead of a long decimal." },
      { type: "heading", text: "Aligning and padding values" },
      { type: "para", text: "A format spec can also set the width of a value and how it lines up. A width of 10 with > lines the text up on the right, and < lines it up on the left. A leading zero, like 03d, pads a number with zeros to three digits." },
      {
        type: "code",
        title: "Width, alignment, and zero padding",
        code: `print(f"{'Python':>10}")
print(f"{'Python':<10}!")
print(f"{7:03d}")
print(f"{'Price:':<10}{19.5:>6.2f}")`,
        output: "    Python\nPython    !\n007\nPrice:     19.50",
      },
      { type: "heading", text: "The format method and percent formatting" },
      { type: "para", text: "Before f-strings, the format method was the standard way. Curly brackets mark the places where values go, and the values are passed to format in order. The percent operator is even older: %s means a string, %d means an integer, and %.2f means a float with two decimal places. F-strings only work in Python 3.6 and later. For new code, use f-strings, because they are shorter and easier to read than format or percent formatting. Keep the expression inside the brackets short. If you need a long calculation, work it out first, store it in a variable, and put the variable in the f-string." },
      {
        type: "code",
        title: "Two older styles that still appear",
        code: `name = "Asha"
age = 20
print("My name is {} and I am {} years old".format(name, age))
print("Price: %.2f" % 19.5)
print("Hello %s, you are %d years old" % (name, age))`,
        output: "My name is Asha and I am 20 years old\nPrice: 19.50\nHello Asha, you are 20 years old",
      },
    ],
    practice: [
      "Use an f-string to print your name and age in one sentence.",
      "Print the value of 22 / 7 with exactly three digits after the decimal point.",
      "Use the format method to print a city and its population in one sentence.",
    ],
    summary: [
      "An f-string puts expressions inside curly brackets in a string.",
      "A format spec after a colon controls decimals, width, and alignment.",
      "The format method and the percent operator are older styles that still appear.",
      "For new code, f-strings are the clearest choice.",
    ],
  },
  {
    slug: "python-test-string-formatting",
    title: "Take a Test",
    intro:
      "Test what you learned about string formatting. Pick the right option for each multiple-choice question, then answer the theory question in your own words. Every attempt picks fresh questions, so no two tries are the same.",
    blocks: [],
    test: {
      theoryBank: [
        {
          question: "What is an f-string, and what can you put inside its curly brackets?",
          answer:
            "An f-string starts with the letter f before the opening quote. Inside the string, curly brackets hold an expression, and Python replaces the brackets with the value of that expression. You can put a variable, a calculation, or a function call inside the brackets, like f\"Next year I will be {age + 1}\".",
        },
        {
          question: "How does a format spec after a colon control how a value looks?",
          answer:
            "The format after the colon controls how the value looks. The spec :.2f means a float with two digits after the decimal point, so 100 divided by 3 prints as 33.33 instead of a long decimal. A width of 10 with > lines the text up on the right, < lines it up on the left, and a leading zero like 03d pads a number with zeros to three digits.",
        },
        {
          question: "How do you line values up in columns with f-strings?",
          answer:
            "A format spec can set the width of a value and how it lines up. For a receipt, f\"{item:<10} Rs {price:>5}\" makes the item name take 10 characters lined up on the left and the price take 5 characters lined up on the right, so the names line up on the left and the prices line up on the right. Fixed-width fields are the trick behind neat tables in plain text: pick a width that fits your longest value, and every row lines up.",
        },
        {
          question: "How does the format method work, and how is it different from an f-string?",
          answer:
            "Before f-strings, the format method was the standard way. Curly brackets mark the places where values go, and the values are passed to format in order, like \"My name is {} and I am {} years old\".format(name, age). An f-string puts the values straight inside the string, so it is shorter and easier to read, and for new code f-strings are the clearest choice.",
        },
        {
          question: "How does percent formatting work, and what do %s, %d, and %.2f mean?",
          answer:
            "The percent operator is the oldest style: %s means a string, %d means an integer, and %.2f means a float with two decimal places. For example, \"Price: %.2f\" % 19.5 prints Price: 19.50, and \"Hello %s, you are %d years old\" % (name, age) prints Hello Asha, you are 20 years old. You will still meet this style in other people's code.",
        },
        {
          question: "What should you keep in mind when writing expressions inside an f-string?",
          answer:
            "F-strings only work in Python 3.6 and later. Keep the expression inside the brackets short: if you need a long calculation, work it out first, store it in a variable, and put the variable in the f-string. That keeps the string easy to read and easy to check.",
        },
      ],
      mcqBank: [
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Your first f-string",
            code: `name = "Asha"
age = 20
print(f"My name is {name} and I am {age} years old")
print(f"Next year I will be {age + 1}")
print(f"{100 / 3:.2f}")`,
            output: "My name is Asha and I am 20 years old\nNext year I will be 21\n33.33",
          },
          options: [
            "My name is Asha and I am 20 years old, Next year I will be 21, 33.33",
            "My name is {name} and I am {age} years old, Next year I will be {age + 1}, 33.333333333333336",
            "My name is Asha and I am 20 years old, Next year I will be 20, 33.33",
            "My name is Asha and I am 20 years old, Next year I will be 21, 33.3",
          ],
          correct: 0,
        },
        {
          question: "What does the format spec :.2f mean?",
          options: [
            "A float with two digits after the decimal point",
            "A float with two digits before the decimal point",
            "An integer padded to two digits",
            "A string cut to two characters",
          ],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Width, alignment, and zero padding",
            code: `print(f"{'Python':>10}")
print(f"{'Python':<10}!")
print(f"{7:03d}")
print(f"{'Price:':<10}{19.5:>6.2f}")`,
            output: "    Python\nPython    !\n007\nPrice:     19.50",
          },
          options: [
            "\"    Python\", \"Python    !\", \"007\", \"Price:     19.50\"",
            "\"Python    \", \"    Python!\", \"700\", \"Price: 19.50\"",
            "\"    Python\", \"Python    !\", \"007\", \"Price: 19.50\"",
            "\"Python\", \"Python!\", \"7\", \"Price: 19.50\"",
          ],
          correct: 0,
        },
        {
          question: "What does {7:03d} print?",
          options: ["007", "700", "7", "  7"],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Two older styles that still appear",
            code: `name = "Asha"
age = 20
print("My name is {} and I am {} years old".format(name, age))
print("Price: %.2f" % 19.5)
print("Hello %s, you are %d years old" % (name, age))`,
            output: "My name is Asha and I am 20 years old\nPrice: 19.50\nHello Asha, you are 20 years old",
          },
          options: [
            "My name is Asha and I am 20 years old, Price: 19.50, Hello Asha, you are 20 years old",
            "My name is {} and I am {} years old, Price: 19.5, Hello %s, you are %d years old",
            "My name is Asha and I am 20 years old, Price: 19.5, Hello Asha, you are 20 years old",
            "My name is 20 and I am Asha years old, Price: 19.50, Hello 20, you are Asha years old",
          ],
          correct: 0,
        },
        {
          question: "In percent formatting, what does %d mean?",
          options: ["A string", "An integer", "A float with two decimals", "A date"],
          correct: 1,
        },
        {
          question: "In an f-string, what does > do in a format spec like {:>10}?",
          options: [
            "Lines the value up on the right",
            "Lines the value up on the left",
            "Centres the value",
            "Pads the value with zeros",
          ],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "A neat receipt with f-strings",
            code: `items = [("Book", 299), ("Pen", 25), ("Bag", 499)]
grand = 0
for item, price in items:
    print(f"{item:<10} Rs {price:>5}")
    grand = grand + price
print(f"{'Total':<10} Rs {grand:>5}")`,
            output: "Book       Rs   299\nPen        Rs    25\nBag        Rs   499\nTotal      Rs   823",
          },
          options: [
            "Book       Rs   299\nPen        Rs    25\nBag        Rs   499\nTotal      Rs   823",
            "Book       Rs   299\nPen        Rs    25\nBag        Rs   499\nTotal      Rs   833",
            "Book Rs 299\nPen Rs 25\nBag Rs 499\nTotal Rs 823",
            "Book       Rs   299\nPen        Rs    25\nBag        Rs   499\nTotal      Rs  1073",
          ],
          correct: 0,
        },
        {
          question: "In the receipt, what is the total of 299, 25, and 499?",
          options: ["823", "833", "773", "1073"],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "The same receipt with a fourth item",
            code: `items = [("Book", 299), ("Pen", 25), ("Bag", 499), ("Pencil", 10)]
grand = 0
for item, price in items:
    print(f"{item:<10} Rs {price:>6.2f}")
    grand = grand + price
print(f"{'Total':<10} Rs {grand:>6.2f}")`,
            output: "Book       Rs 299.00\nPen        Rs  25.00\nBag        Rs 499.00\nPencil     Rs  10.00\nTotal      Rs 833.00",
          },
          options: [
            "Book       Rs 299.00\nPen        Rs  25.00\nBag        Rs 499.00\nPencil     Rs  10.00\nTotal      Rs 833.00",
            "Book       Rs 299.00\nPen        Rs  25.00\nBag        Rs 499.00\nPencil     Rs  10.00\nTotal      Rs 823.00",
            "Book       Rs 299\nPen        Rs  25\nBag        Rs 499\nPencil     Rs  10\nTotal      Rs 833",
            "Book       Rs 299.00\nPen        Rs  25.00\nBag        Rs 499.00\nTotal      Rs 823.00",
          ],
          correct: 0,
        },
        {
          question: "Which style should you use for new code?",
          options: [
            "Percent formatting, because it is the oldest",
            "The format method, because f-strings are too new",
            "F-strings, because they are shorter and easier to read",
            "Plain plus joining, because it is the fastest",
          ],
          correct: 2,
        },
        {
          question: "From which Python version do f-strings work?",
          options: ["Python 2.7", "Python 3.0", "Python 3.6 and later", "Python 3.12 only"],
          correct: 2,
        },
      ],
    },
    practice: [
      "Retake the test after re-reading the String Formatting lesson.",
      "Use an f-string to print your name and age in one sentence.",
      "Print the value of 22 / 7 with exactly three digits after the decimal point.",
    ],
    summary: [
      "An f-string puts expressions inside curly brackets in a string.",
      "A format spec after a colon controls decimals, width, and alignment.",
      "The format method and the percent operator are older styles that still appear.",
      "For new code, f-strings are the clearest choice.",
    ],
  },
  {
    slug: "python-none",
    title: "None",
    intro: "None is Python's way of saying nothing is here. It is the value a function returns when it returns nothing, and the value you use when a variable has no real value yet.",
    blocks: [
      { type: "heading", text: "What None means" },
      { type: "para", text: "None is a special value of its own type, NoneType. It is not zero, it is not an empty string, and it is not False. It means the absence of a value, like an empty box. You use it when a variable has no value yet, or when a search finds nothing." },
      {
        type: "code",
        title: "None is not zero or empty",
        code: `x = None
print(x)
print(x is None)
print(x == 0)
print(x == "")
print(type(x))`,
        output: "None\nTrue\nFalse\nFalse\n<class 'NoneType'>",
      },
      { type: "para", text: "Printing None shows the word None. The check x is None is True, while comparing None with 0 or with an empty string is False. None is its own thing, so it is equal to nothing else." },
      { type: "heading", text: "Functions return None by default" },
      { type: "para", text: "A function that only prints, and has no return statement, returns None automatically. That is why print(square(5)) would show 25, but print(greet()) shows None after the greeting: greet returns nothing, so Python fills in None." },
      {
        type: "code",
        title: "A function with no return gives None",
        code: `def greet(name):
    print("Hello,", name)

result = greet("Asha")
print(result)
print(result is None)`,
        output: "Hello, Asha\nNone\nTrue",
      },
      { type: "heading", text: "Using None as a signal" },
      { type: "para", text: "A common pattern is a search function that returns a value when it finds one, and None when it does not. The caller then checks the result with is None before using it. Here find_even returns the first even number in a list, or None when the list has no even number. Always check None with is, not with ==. The is operator checks identity, which is the right test for a single special value like None. Writing x == None works, but is None is the style every Python programmer expects. None is also a good default for an optional argument, like def greet(name=None). Inside the function you can test if name is None and print a generic greeting instead." },
      {
        type: "code",
        title: "Returning None when nothing is found",
        code: `def find_even(numbers):
    for n in numbers:
        if n % 2 == 0:
            return n
    return None

print(find_even([1, 3, 5]))
print(find_even([1, 4, 5]))
print(find_even([1, 3, 5]) is None)`,
        output: "None\n4\nTrue",
      },
    ],
    practice: [
      "Write a function that returns the first number greater than 10 in a list, or None when there is none, and test both cases.",
      "Write a function with a default argument of None that prints a different message when no value is given.",
      "Check whether None is equal to False with == and with is, and print both results.",
    ],
    summary: [
      "None means no value; it is not zero, not an empty string, and not False.",
      "A function without return gives back None.",
      "A search function returns None when it finds nothing.",
      "Check for None with is None, never with ==.",
    ],
  },
  {
    slug: "python-test-none",
    title: "Take a Test",
    intro:
      "Test what you learned about None. Pick the right option for each multiple-choice question, then answer the theory question in your own words. Every attempt picks fresh questions, so no two tries are the same.",
    blocks: [],
    test: {
      theoryBank: [
        {
          question: "What is None, and what is it not?",
          answer:
            "None is a special value of its own type, NoneType, and it means the absence of a value, like an empty box. It is not zero, it is not an empty string, and it is not False. Printing None shows the word None, and comparing None with 0 or with an empty string is False, because None is its own thing and is equal to nothing else.",
        },
        {
          question: "What does a function return when it has no return statement?",
          answer:
            "A function that only prints, and has no return statement, returns None automatically. That is why print(square(5)) would show 25, but print(greet()) shows None after the greeting: greet returns nothing, so Python fills in None. So a function that returns nothing still gives back a value, and that value is None.",
        },
        {
          question: "How is None used as a signal from a search function?",
          answer:
            "A common pattern is a search function that returns a value when it finds one, and None when it does not. The caller then checks the result with is None before using it. For example, find_even returns the first even number in a list, or None when the list has no even number, so the caller knows the search failed.",
        },
        {
          question: "Why should you check for None with is, not with ==?",
          answer:
            "Always check None with is, not with ==. The is operator checks identity, which is the right test for a single special value like None. Writing x == None works, but is None is the style every Python programmer expects, and it makes it clear you are testing for the absence of a value, not comparing two values.",
        },
        {
          question: "How is None used as a default for an optional argument?",
          answer:
            "None is also a good default for an optional argument, like def greet(name=None). Inside the function you can test if name is None and print a generic greeting instead of a personal one. That way the caller can leave the argument out, and the function still knows no name was given.",
        },
        {
          question: "What goes wrong if you use a result that might be None without checking it first?",
          answer:
            "When a function can return None, always check the result before doing maths with it. Adding 1 to None raises a TypeError, so the check is not optional. The safe pattern is to store the result, test it with is None, print a friendly message when it is None, and only use the value when it is not None.",
        },
      ],
      mcqBank: [
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "None is not zero or empty",
            code: `x = None
print(x)
print(x is None)
print(x == 0)
print(x == "")
print(type(x))`,
            output: "None\nTrue\nFalse\nFalse\n<class 'NoneType'>",
          },
          options: [
            "None, True, False, False, <class 'NoneType'>",
            "None, True, True, True, <class 'NoneType'>",
            "0, False, True, True, <class 'int'>",
            "None, False, False, False, <class 'NoneType'>",
          ],
          correct: 0,
        },
        {
          question: "Which of these is None equal to?",
          options: [
            "0",
            "An empty string \"\"",
            "False",
            "Nothing — None is equal to nothing else",
          ],
          correct: 3,
        },
        {
          question: "What type is None?",
          options: ["NoneType", "int", "bool", "str"],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "A function with no return gives None",
            code: `def greet(name):
    print("Hello,", name)

result = greet("Asha")
print(result)
print(result is None)`,
            output: "Hello, Asha\nNone\nTrue",
          },
          options: [
            "\"Hello, Asha\", None, True",
            "\"Hello, Asha\", \"Hello, Asha\", False",
            "\"Hello, Asha\", None, False",
            "\"Hello, Asha\" only",
          ],
          correct: 0,
        },
        {
          question: "What does a function return when it has no return statement?",
          options: [
            "0",
            "An empty string",
            "False",
            "None",
          ],
          correct: 3,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Returning None when nothing is found",
            code: `def find_even(numbers):
    for n in numbers:
        if n % 2 == 0:
            return n
    return None

print(find_even([1, 3, 5]))
print(find_even([1, 4, 5]))
print(find_even([1, 3, 5]) is None)`,
            output: "None\n4\nTrue",
          },
          options: ["None, 4, True", "None, 4, False", "0, 4, True", "None, 1, True"],
          correct: 0,
        },
        {
          question: "In find_even, when does the line return None run?",
          options: [
            "After the first odd number",
            "Only when the loop finishes without finding an even number",
            "Before the loop starts",
            "Every time the function is called",
          ],
          correct: 1,
        },
        {
          question: "How should you check whether a variable is None?",
          options: [
            "With x is None",
            "With x == None",
            "With x = None",
            "With x is False",
          ],
          correct: 0,
        },
        {
          question: "What does this program print?",
          code: {
            type: "code",
            title: "Using the result safely",
            code: `def find_even(numbers):
    for n in numbers:
        if n % 2 == 0:
            return n
    return None

result = find_even([1, 3, 5])
if result is None:
    print("No even number found")
else:
    print("Found:", result)`,
            output: "No even number found",
          },
          options: [
            "No even number found",
            "Found: None",
            "Found: 1",
            "None",
          ],
          correct: 0,
        },
        {
          question: "What happens if you add 1 to None without checking it first?",
          options: [
            "You get 1",
            "You get None",
            "It raises a TypeError",
            "You get 0",
          ],
          correct: 2,
        },
        {
          question: "What is None a good default for?",
          options: [
            "An optional argument, like def greet(name=None)",
            "A loop counter that must start at 1",
            "A list that will hold numbers",
            "A variable that must always be a string",
          ],
          correct: 0,
        },
        {
          question: "What do print(None == False) and print(None is False) give?",
          options: [
            "True and True",
            "False and False",
            "False and True",
            "True and False",
          ],
          correct: 1,
        },
      ],
    },
    practice: [
      "Retake the test after re-reading the None lesson.",
      "Write a function that returns the first number greater than 10 in a list, or None when there is none, and test both cases.",
      "Write a function with a default argument of None that prints a different message when no value is given.",
    ],
    summary: [
      "None means no value; it is not zero, not an empty string, and not False.",
      "A function without return gives back None.",
      "A search function returns None when it finds nothing.",
      "Check for None with is None, never with ==.",
    ],
  },
  {
    slug: "python-user-input",
    title: "Python User Input",
    intro: "The input function reads text typed by the user. With input, your programs stop being fixed scripts and start responding to the person using them.",
    blocks: [
      { type: "heading", text: "Reading text from the user" },
      { type: "para", text: "The input function shows a message, waits for the user to type something, and returns what was typed when the user presses Enter. The message inside the parentheses is called a prompt, and it tells the user what to type. The value you get back is always a string, even if the user typed digits. The program pauses at the input call and waits, so the user can take as long as they need to type an answer." },
      {
        type: "code",
        title: "Asking for a name",
        code: `name = input("What is your name? ")
print("Hello, " + name + "!")`,
        output: "What is your name? Ada\nHello, Ada!",
      },
      { type: "para", text: "The output above shows the prompt, then the typed answer Ada, then the greeting. When you run this yourself, your answer will be different, and the greeting will use your name instead." },
      { type: "heading", text: "Input always returns a string" },
      { type: "para", text: "If the user types 17, Python gives you the text \"17\", not the number 17. Adding 1 to that text would fail, because you cannot add a number to text. You must convert the input to a number first, using int or float, before doing any maths with it." },
      {
        type: "code",
        title: "Converting input to a number",
        code: `age = int(input("Enter your age: "))
print("Next year you will be", age + 1)`,
        output: "Enter your age: 17\nNext year you will be 18",
      },
      { type: "heading", text: "Asking several questions" },
      { type: "para", text: "You can ask for several inputs in one program, one after another. Each input call waits for its own answer, so the program moves through the questions in order. Store each answer in its own variable so you can use them all at the end. Ask the questions in a sensible order, one at a time, and keep each prompt short so the user always knows what to type next. If the user types text where your program expects a number, int will fail with a ValueError and the program will stop. The Try...Except lesson shows how to catch that error and ask again. End your prompt with a space after the question mark or colon, like \"Enter your age: \". The space keeps the user's typing from touching the prompt." },
      {
        type: "code",
        title: "Asking two questions",
        code: `first = input("Enter your first name: ")
last = input("Enter your last name: ")
print("Your full name is " + first + " " + last)`,
        output: "Enter your first name: Ada\nEnter your last name: Lovelace\nYour full name is Ada Lovelace",
      },
    ],
    practice: [
      "Ask the user for their favourite colour and print a sentence using it.",
      "Ask the user for two numbers, add them, and print the total.",
      "Ask the user for their birth year and print their age in the year 2030.",
    ],
    summary: [
      "input shows a prompt, waits for typing, and returns a string.",
      "Convert input to int or float before doing maths with it.",
      "You can call input several times to ask several questions.",
      "A prompt should end with a space so the typed answer looks neat.",
    ],
  },
  {
    slug: "python-virtualenv",
    title: "Python VirtualEnv",
    intro: "A virtual environment is the standard way to keep each Python project and its packages separate. It stops one project from breaking another.",
    blocks: [
      { type: "para", text: "Why projects need their own space: Every Python project needs packages, and different projects often need different versions of the same package. If you install everything into one shared Python, the versions clash: upgrading a package for one project can break another. A virtual environment gives each project its own private copy of Python and its own package folder. Each project gets its own packages, so versions never clash. You can delete a project and its environment together, leaving nothing behind. Other people can recreate your exact setup from a list of packages." },
      { type: "heading", text: "Creating an environment" },
      { type: "para", text: "Python ships with a built-in module called venv, so you need nothing extra. Run python -m venv myenv in your project folder to create an environment named myenv. Then activate it: on Windows run myenv Scripts activate, and on Mac or Linux run source myenv/bin/activate. Your terminal prompt changes to show the environment name, and from then on pip installs go into that environment only. Run deactivate when you are done." },
      {
        type: "code",
        title: "The venv module is built in",
        code: `import venv

print(venv.__name__)
print(hasattr(venv, "create"))`,
        output: "venv\nTrue",
      },
      { type: "heading", text: "Creating one from Python code" },
      { type: "para", text: "You can also create an environment from inside a Python program with venv.create. The folder it makes holds the Python executable, a lib folder for packages, and a pyvenv.cfg file that records which Python it was built from. The with_pip=False option skips installing pip, which makes creation faster when you only want to check the layout." },
      {
        type: "code",
        title: "Creating an environment in code",
        code: `import os
import venv

venv.create("myenv", with_pip=False)
print(os.path.isdir("myenv"))
print(os.path.isfile("myenv/pyvenv.cfg"))`,
        output: "True\nTrue",
      },
      { type: "heading", text: "Sharing an environment" },
      { type: "para", text: "You never share the environment folder itself, because it is large and tied to your machine. Instead, you share a list of packages made with pip freeze, saved into a file called requirements.txt. Another person creates their own environment and runs pip install -r requirements.txt to get the same packages. Never commit the environment folder to git. It is large and machine-specific. Commit a requirements file instead, made with pip freeze, so others can rebuild the same environment. Make the environment before you install anything for a project. Installing first and creating the environment later leaves the packages in the wrong place. The exact list of packages depends on what is installed in that environment, so the freeze output on your machine will look different from the one shown here." },
      {
        type: "code",
        title: "Freezing and rebuilding packages",
        code: `pip freeze > requirements.txt
pip install -r requirements.txt`,
        output: "certifi==2026.10.23\ncharset-normalizer==3.5.2\nidna==3.20\nnumpy==2.5.5\npandas==3.1.1\npython-dateutil==4.0.0\nrequests==2.34.2\ntzdata==2026.6\nurllib3==2.8.0\nRequirement already satisfied: certifi==2026.10.23 in ./lib/python3.12/site-packages (from -r requirements.txt (line 1)) (2026.10.23)\nRequirement already satisfied: charset-normalizer==3.5.2 in ./lib/python3.12/site-packages (from -r requirements.txt (line 2)) (3.5.2)\nRequirement already satisfied: idna==3.20 in ./lib/python3.12/site-packages (from -r requirements.txt (line 3)) (3.20)\nRequirement already satisfied: numpy==2.5.5 in ./lib/python3.12/site-packages (from -r requirements.txt (line 4)) (2.5.5)\nRequirement already satisfied: pandas==3.1.1 in ./lib/python3.12/site-packages (from -r requirements.txt (line 5)) (3.1.1)\nRequirement already satisfied: python-dateutil==4.0.0 in ./lib/python3.12/site-packages (from -r requirements.txt (line 6)) (4.0.0)\nRequirement already satisfied: requests==2.34.2 in ./lib/python3.12/site-packages (from -r requirements.txt (line 7)) (2.34.2)\nRequirement already satisfied: tzdata==2026.6 in ./lib/python3.12/site-packages (from -r requirements.txt (line 8)) (2026.6)\nRequirement already satisfied: urllib3==2.8.0 in ./lib/python3.12/site-packages (from -r requirements.txt (line 9)) (2.8.0)",
      },
    ],
    practice: [
      "Create a virtual environment named myenv in a test folder and activate it from your terminal.",
      "Install a package inside the activated environment, then run pip list to confirm it is there.",
      "Deactivate, then check that the same package is not available in your system Python.",
    ],
    summary: [
      "A virtual environment gives each project its own Python and packages.",
      "Create one with python -m venv myenv, then activate it before installing packages.",
      "Separate environments stop package versions from clashing between projects.",
      "Share a requirements file, not the environment folder itself.",
    ],
  },
];
