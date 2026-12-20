export const start='2026-12-21', end='2027-03-20'
export const months=[
 ['React Confidence & Portfolio Live',[1,1.5,2.5]],
 ['Node.js & Full-Stack Transition',[1.5,1,2.5]],
 ['Flagship Projects & AI Tools',[1,1,3]]]
export const rules={tutorial:35,handsOn:65,minimum:30,launches:8,goal:5}
export const baseline='HTML, CSS and vanilla JS • Dictionary, Weather, Currency and Expense Tracker complete. React + Vite underway. Al-Noor Quran deployed.'
export const deen=['After Fajr · 15–20 min','After Isha · 5–10 min']
export const gym=[
 ['Push Day 1','Chest, shoulders & triceps • 4–5 exercises',55],
 ['Pull Day 1','Back, rear delts & biceps • posture focus',55],
 ['Legs & Core','Squats/lunges, hamstrings, calves & abs',50],
 ['Push Day 2','Upper chest, side delts & triceps',55],
 ['Pull Day 2','Upper back, rows, forearms & biceps',50],
 ['Legs / Cardio','Light legs, 15 min brisk walk & abs',45],
 ['Active Rest','No gym. Walk outside for 20–30 minutes and stretch.',25]]
export const weeks=[
 ['Dec 21–27',7,'AGY / 2026 Personal Portfolio','Launch on Vercel with a clean GitHub README.','Finish layout, project data, cards, animations, WebP assets and mobile checks.'],
 ['Dec 28 – Jan 3',7,'Escape the Routine','Deploy the travel agency scroll site with WebP images.','Finalize destination cards, optimize loading and test smooth transitions on mobile.'],
 ['Jan 4–10',7,'Task & Expense Dashboard','Launch Expense Dashboard v2 in React with charts and local saving.','Add/delete, search, category filters, monthly totals and a light/dark toggle.'],
 ['Jan 11–20',10,'Movie / Book Finder','Deploy the app and review all four live links.','Public API, live search, loading and error states, saved watchlist.'],
 ['Jan 21–27',7,'Snippet & Notes Manager · Node.js API','Connect the frontend to a working local server.','Send, save and return JSON data.'],
 ['Jan 28 – Feb 3',7,'Personal Coding Snippet & Notes Manager','Finish the full-stack manager with a real database.','Save React/JS snippets, filter tags, add, edit, delete and search live data.'],
 ['Feb 4–10',7,'Al-Noor Quran v2','Save bookmarks, last-read ayah and personal notes.','Add accounts, favorite surahs and ayahs, and reflection notes.'],
 ['Feb 11–20',10,'Mini E-Commerce Storefront Demo','Deploy the connected frontend and backend.','Product pages, synced cart, add/remove, quantities and order form saved to database.'],
 ['Feb 21–27',7,'AI Study & Content Assistant · API','Get the first AI feature working.','Connect a summary or Q&A endpoint to a clean input/output screen.'],
 ['Feb 28 – Mar 6',7,'AI Study & Content Assistant','Deploy online with saved history.','Generate summaries, bullet points or quizzes from text or topics. Add copy and database history.'],
 ['Mar 7–13',7,'Client-Ready Business Website','Launch with booking, admin dashboard and fast WebP assets.','Gym, restaurant, café or agency. Service cards, contact form, orders and messages.'],
 ['Mar 14–20',7,'Portfolio v2 & GitHub Polish','Finish case studies and clean your GitHub profile.','For each project show the problem solved, screenshot, live link and GitHub link.']
].map(([dates,length,name,target,focus])=>({dates,length,name,target,focus}))
// Clock times are editable examples. Null means follow the preceding block.
export const blocks=[
 ['fajr','Fajr Window',40,360,'Pray, read 2–4 pages or half a para with translation, then drink water.'],
 ['learn','Deep Learning',90,null,'Learn one concept from docs or video. Phone silent, no copy-paste.',0],
 ['practice','Guided Practice',60,null,'Code from memory without the video. Fix small bugs.',1],
 ['zuhr','Zuhr Window',60,780,'Pray, eat and rest. Allow 45–60 min for lunch, university or home tasks.'],
 ['build','Project Building',120,null,'Build one clear feature for your current project.',2],
 ['asr','Asr Window',30,960,'Pray, take a screen break and have a pre-workout snack.'],
 ['gym','Gym',60,null,'Warm up, do 4–5 focused exercises and stretch.'],
 ['maghrib','Maghrib Window',45,1065,'Pray, have dinner and spend time with family away from code.'],
 ['push','Polish & Git Push',60,null,'Test mobile, optimize WebP, fix bugs, push to GitHub and plan tomorrow.',2],
 ['isha','Isha Window',25,1185,'Pray, read a short surah or the last rukoo, turn screens off and sleep.']
].map(([id,name,min,at,note,category=null])=>({id,name,min,at,note,category,prayer:at!==null,notify:true}))
export const defaults={blocks,gym,weeks,enabled:false,recap:1175,sleep:1210,wake:360,configured:false}

