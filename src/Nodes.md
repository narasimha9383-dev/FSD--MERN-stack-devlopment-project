Hello

=================================================================
Step 1:
1.Create the folder with --> npm create vite@latest..

2.lucide-react is installed in React projects because it gives you:
✅ A full icon library (hundreds of icons)
✅ Icons as React components (easy to use like <Home />)
✅ Tree-shaking (only the icons you import end up in your bundle)
✅ Customizable (size, color, stroke width via props)
✅ No SVG copying/pasting

3.Install npm react-router-dom for routing purposes for one page to another page

4.After checking in the package.json "dependencies": {
"lucide-react": "^0.563.0",
"react": "^19.2.0",
"react-dom": "^19.2.0",
"react-router-dom": "^7.13.0"
},

5.npm install tailwindcss @tailwindcss/vite
import tailwindcss from '@tailwindcss/vite' in ----> vite.config.ts file
plugins: [react(), tailwindcss()] in ----> vite.config.ts file
@import "tailwindcss" in index.css

6.Google Font --Outfit
import the code @import <url> in index.css

7.Create the Component Folder
8.Remove the <StrictMode > and replace with <BrowserRouter > in 'react-router-dom' for navigation purposes
