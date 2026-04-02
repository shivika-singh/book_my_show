import urllib.request
import json
import urllib.parse
def get_apple(query):
    try:
        url = "https://itunes.apple.com/search?term=" + urllib.parse.quote(query) + "&entity=movie"
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        res = urllib.request.urlopen(req).read()
        return json.loads(res)['results'][0]['artworkUrl100'].replace('100x100BB', '1000x1000BB')
    except Exception as e:
        return f"Error: {e}"
print("Dune: " + get_apple("Dune Part Two"))
print("Kung Fu: " + get_apple("Kung Fu Panda 4"))
print("Hail: " + get_apple("Project Hail Mary"))
print("Jawan: " + get_apple("Jawan"))
print("Opp: " + get_apple("Oppenheimer"))
