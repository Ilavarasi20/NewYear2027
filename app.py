from pathlib import Path
import streamlit as st

st.set_page_config(page_title="Happy New Year 2027", page_icon="🎁", layout="wide")

folder = Path(__file__).parent

def read(name):
    return (folder / name).read_text(encoding="utf-8")

# Put the CSS and JavaScript inside the HTML
page = read("new.html")
page = page.replace(
    '<link rel="stylesheet" href="year.css">',
    f"<style>{read('year.css')}</style>",
)
page = page.replace(
    '<script src="new.js"></script>',
    f"<script>{read('new.js')}</script>",
)

st.iframe(page, height=750)
