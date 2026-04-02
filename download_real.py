import urllib.request
import re

movies = {
    "dune": "title/tt15239678/",
    "kungfu": "title/tt2166240/",
    "hailmary": "title/tt12042730/",
    "dhurandar": "title/tt10403324/", # Pathaan as Dhurandar surrogate
    "oppenheimer": "title/tt15398776/",
    "jawan": "title/tt15340570/",
    "karan": "name/nm11124618/",
    "zakir": "name/nm7458694/"
}

for name, path in movies.items():
    url = f"https://www.imdb.com/{path}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        match = re.search(r'<meta property="og:image" content="([^"]+)"', html)
        if match:
            img_url = match.group(1)
            img_req = urllib.request.Request(img_url, headers={'User-Agent': 'Mozilla/5.0'})
            try:
                img_data = urllib.request.urlopen(img_req).read()
                with open(f"/Users/anshu/full_stack_mmt/frontend/public/images/{name}.jpg", "wb") as f:
                    f.write(img_data)
                print(f"Downloaded {name} [{len(img_data)} bytes]")
            except Exception as inner_e:
                print(f"Failed to download image for {name}: {inner_e}")
        else:
            print(f"No og:image found for {name}")
    except Exception as e:
        print(f"Failed {name}: {e}")
