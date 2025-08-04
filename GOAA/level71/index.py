numbers = [23, 1, 45, -10, 7, 99, 0]


min_number = numbers[0]
max_number = numbers[0]

for num in numbers:
    if num < min_number:
        min_number = num
    if num > max_number:
        max_number = num

print("პატარა რიცხვი:", min_number)
print("დიდი რიცხვი:", max_number)
