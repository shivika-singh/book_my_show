import urllib.request
import re
import json

def get_imdb_image(title):
    try:
        search_url = f"https://v3.sg.media-imdb.com/suggestion/x/{urllib.parse.quote(title)}.json"
        req = urllib.request.Request(search_url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode())
            if 'd' in data and len(data['d']) > 0:
                for item in data['d']:
                    if 'i' in item and 'imageUrl' in item['i']:
                        return item['i']['imageUrl']
    except Exception as e:
        return str(e)
    return None

print("Dune: " + str(get_imdb_image('Dune Part Two')))
print("Kung Fu: " + str(get_imdb_image('Kung Fu Panda 4')))
print("Oppenheimer: " + str(get_imdb_image('Oppenheimer')))
print("Jawan: " + str(get_imdb_image('Jawan')))
print("Hail Mary: " + str(get_imdb_image('Project Hail Mary')))
