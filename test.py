import random

# set a secret number (you can randomize or fix it)
secret_number = random.randint(1, 10)  # secret number between 1 and 10
secret = random.rand
tries = 3

print("Guess the secret number (between 1 and 10). You have 3 tries!")

for attempt in range(1, tries + 1):
    guess = int(input(f"Attempt {attempt}: Enter your guess: "))
    
    if guess == secret_number:
        print("🎉 You win!")
        break
    else:
        print("❌ Wrong guess!")
else:
    # this runs only if the loop finishes without a break
    print(f"😢 You failed! The secret number was {secret_number}.")
