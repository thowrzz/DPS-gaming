"""Run against a built local Next server; never submits booking enquiries."""
import os
import urllib.request
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

base=os.environ.get("SEO_TEST_BASE","http://127.0.0.1:31891")
prod="https://gaming.digitalproductsolutions.in"
class Page(HTMLParser):
    def __init__(self,html):
        super().__init__()
        self.links=[]; self.canonical=[]; self.robots=[]; self.content=[]; self.inscript=0; self.h1=0
        self.feed(html)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=="script": self.inscript+=1
        if tag=="h1": self.h1+=1
        if tag=="a": self.links.append(a.get("href",""))
        if tag=="link" and a.get("rel")=="canonical": self.canonical.append(a.get("href"))
        if tag=="meta" and a.get("name")=="robots": self.robots.append(a.get("content"))
    def handle_endtag(self,tag):
        if tag=="script": self.inscript-=1
    def handle_data(self,x):
        if not self.inscript: self.content.append(x)
def get(route):
    with urllib.request.urlopen(base+route,timeout=10) as f:
        assert f.status==200, (route,f.status)
        return f.read().decode()
sitemap=ET.fromstring(get("/sitemap.xml"))
urls=[e.text for e in sitemap.iterfind(".//{*}loc")]
assert len(urls)==len(set(urls))==70
assert all(u.startswith(prod) for u in urls)
for u in urls:
    route=u[len(prod):] or "/"
    p=Page(get(route))
    assert p.canonical==[u],(route,p.canonical)
    assert not any("noindex" in x for x in p.robots),route
    assert p.h1==1,(route,p.h1)
    t=" ".join(p.content)
    assert "Gaming Passes & Hourly Rates" not in t and "4.9/5 Rating from 250+" not in t,route
    if route.startswith("/tv-rental/"):
        assert "₹699/day" not in t and "₹499/day" not in t,route
for r in ["/membership","/tournaments","/reviews","/gallery"]:
    p=Page(get(r))
    assert "noindex" in " ".join(p.robots),r
for route,commercial in [("/tv-rental-for-exhibitions-trivandrum","/tv-rental"),("/ps5-party-rental-trivandrum","/rentals")]:
    p=Page(get(route))
    assert any(a.startswith("https://wa.me/919400355185") for a in p.links)
    assert route in Page(get("/")).links and route in Page(get(commercial)).links
assert "https://gaming.digitalproductsolutions.in/sitemap.xml" in get("/robots.txt")
print("PASS: 70 sitemap routes HTTP200/self-canonical/single H1; 4 legacy pages noindex; 2 new pages internally linked with WhatsApp CTA; location FAQ prices checked.")
