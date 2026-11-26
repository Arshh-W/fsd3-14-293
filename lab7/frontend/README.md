## Components
1. Simple JavaScript Functions that return html directly
2. It must start with capital letter.
3. It should br treated as html tag
4. it must be closed 



//by default button in html is submit button 
// App.jsx shoud have minimum code 


// add tailwind to existing react project

1. Open terminal and goto project frontend folder
2. install tailwind by 
'npm install tailwindcss @tailwindcss/vite'

3. import {defineConfig} from 'vite'
'''
export default defineConfig {
    plugins : [react(), tailwindcss()],
});
'''
4. open src/index.css and remove all contents, then add below line '@import "tailwindcss";'
