Meme Search App(using react,tailwind,router)
Simple meme search app for meme searching.memes ko api se fetch krke grid me show kiya h,for search bar filtering bhi add
kiya hai

first created test project name using -> 
npm create vite@latest test

then installed tailwind using -> 
npm install tailwindcss @tailwindcss/vite

then react router dom using -> 
npm install react-router-dom

in vite.config.js first I import tailwindcss ,also added in plugin array
and then changed complete index.css with @import "tailwindcss";

api used is:
https://api.imgflip.com/get_memes

folder structure->
src/
|->components/
|     |->Navbar.jsx
|->pages/
|     |->Home.jsx
|->App.css
|->App.jsx
|->index.jsx
|->main.jsx

->App.jsx

React Router setup kiya aur Navbar + Home route define kiya.
Yahi se pura app ka navigation control hota hai.

->main.jsx
App component ko root DOM me render kiya.
Aur global CSS (index.css) import kiya.

->index.css
Sirf @import "tailwindcss"; lagakar Tailwind enable kiya.
Isse saari Tailwind classes pura project me kaam karti hain.

->Navbar.jsx
Simple transparent navbar banaya with app title.
Tailwind se styling aur positioning handle ki.

->Home.jsx
API se memes fetch kiye using useEffect + useState.
Search bar + meme grid UI Tailwind ke saath banaya.

->vite.config.js
React plugin aur Tailwind Vite plugin add kiya.
Isse Tailwind + React sahi tarah build/run hote hain.

And features are->
UI use kiya hai responsive hai