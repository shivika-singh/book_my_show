import urllib.request
import re

def get_h(query):
    url = f"https://www.themoviedb.org/search?query={urllib.parse.quote(query)}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        match = re.search(r'data-src="https://media\.themoviedb\.org/t/p/w94_and_h141_bestv2/([^"]+)"', html)
        if match:
            return match.group(1)
        match2 = re.search(r'src="https://media\.themoviedb\.org/t/p/w94_and_h141_bestv2/([^"]+)"', html)
        if match2:
            return match2.group(1)
    except Exception as e:
        print(f"Err {query}: {e}")
    return None

print("Dune: " + str(get_h('Dune Part Two')))
print("Kung Fu: " + str(get_h('Kung Fu Panda 4')))
print("Oppenheimer: " + str(get_h('Oppenheimer')))
print("Jawan: " + str(get_h('Jawan')))
