import time
import webbrowser

open_these = [
    "https://www.youtube.com/c/JohnCena",
    "https://www.instagram.com/JohnCena/",
    "https://twitter.com/JohnCena",
    "https://www.facebook.com/JohnCena",
    "https://www.linkedin.com/in/JohnCena"
]

for open in open_these:
    webbrowser.open(open)
    time.sleep(5)


for open_this in open_these:
    webbrowser.close(open_this)
    time.sleep(3)
