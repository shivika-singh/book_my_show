import urllib.request
import re

def get_duckduckgo_image(query):
    url = f"https://html.duckduckgo.com/html/?q={urllib.parse.quote(query + ' filetype:jpg')}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        links = re.findall(r'img class="[^"]*" src="//external-content\.duckduckgo\.com/iu/\?u=([^&]+)', html)
        for link in links:
            decoded = urllib.parse.unquote(link)
            if 'http' in decoded:
                return decoded
    except Exception as e:
        return str(e)
    return None

print("Dune: " + str(get_duckduckgo_image("Dune Part Two official movie poster site:imdb.com")))
print("Kung Fu: " + str(get_duckduckgo_image("Kung Fu Panda 4 official movie poster site:imdb.com")))
print("Hail Mary: " + str(get_duckduckgo_image("Project Hail Mary poster site:imdb.com")))
print("Dhurandar: " + str(get_duckduckgo_image("Ranveer Singh official poster site:imdb.com")))
print("Jawan: " + str(get_duckduckgo_image("Jawan 2023 movie poster site:imdb.com")))
print("Oppenheimer: " + str(get_duckduckgo_image("Oppenheimer 2023 movie poster site:imdb.com")))
print("Karan: " + str(get_duckduckgo_image("Karan Aujhla poster site:imdb.com")))
print("Zakir: " + str(get_duckduckgo_image("Zakir Khan comedian site:imdb.com")))
