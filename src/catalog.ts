export type Asset = {src: string; alt: string; type?: string; label?: string; thumbnail?: string}
export type Entry = {
  id: string
  kind: 'project' | 'work' | 'research' | 'skill'
  title: string
  tech: string
  intro: string
  role?: string
  utility: string
  lesson: string
  outcome?: string
  link: string
  when: string
  assets: Asset[]
}

export const github = 'https://github.com/Nidhishbhanse'
export const linkedin = 'https://www.linkedin.com/in/nidhishbhanse/'
export const address = 'nidhishbhanse3186@gmail.com'
export const resume = '/Nidhish-Bhanse-Resume.pdf'
export const originalResume = '/Nidhish-Bhanse-Resume.pdf'
export const symposium = 'https://scholar.dsu.edu/research-symposium/74/'
export const graduation = 'Expected 2029'

export const projects: Entry[] = [
  {
    id: 'lockbox', kind: 'project', title: 'lockBox', tech: 'Python · Tkinter · Matplotlib',
    when: 'December 2026', role: 'Desktop developer · Personal project',
    intro: 'I built a Python workbench for comparing password strength estimates, inspecting hashes and plotting results in one desktop app.',
    utility: 'I wanted to see how changing one character affected a strength estimate. A score on its own didn’t tell me why the result changed.',
    lesson: 'I built a terminal interface with command history and autocomplete. I separated the command guide and the Matplotlib charts into their own tabs to keep the prompt readable.',
    outcome: 'The terminal shows which patterns it found alongside the estimate. I can recall a previous example, edit it and compare both explanations in the same session.',
    link: github + '/lockBox',
    assets: [
      {src: '/terminal.png', label: 'Terminal', alt: 'The help command lists each available action and its syntax.'},
      {src: '/hashing.png', label: 'Session', alt: 'A sample session showing the input and the resulting hash.'},
      {src: '/analytics.png', label: 'Charts', alt: 'The analytics tab displays a Matplotlib chart on a logarithmic scale.'}
    ]
  },
  {
    id: 'study-compass', kind: 'project', title: 'Study Compass', tech: 'C# · .NET 10 · Windows Forms',
    when: 'December 2026', role: 'Sole developer · Dakota State University',
    intro: 'I built a planner that recommends one unfinished task, tracks progress and runs a 25-minute focus timer.',
    utility: 'I’d sit down with a deadline and a list of topics to review. I knew what was due, but I still had to decide where to start.',
    lesson: 'For my object-oriented design final, I wrote separate scoring rules for assignments and study sessions. The planner asks each task for a score and skips anything I’ve finished.',
    outcome: 'An assignment with difficulty 3 scores 6. A 60-minute study session scores 2. The planner recommends the assignment first. After I mark it complete, the study session moves up.',
    link: github + '/Study-Compass',
    assets: [
      {src: '/study-assignment.webp', label: 'Assignment', alt: 'I added a 60-minute assignment for my CSC 260 final project.'},
      {src: '/study-tasks.webp', label: 'Task list', alt: 'The project and a statistics study session share one task list.'},
      {src: '/study-timer.webp', label: 'Focus', alt: 'One task is complete and the focus timer is running.'},
      {src: '/study-done.webp', label: 'Progress', alt: 'Both tasks are complete. The progress bar is full and the pending list is empty.'}
    ]
  },
  {
    id: 'music-library', kind: 'project', title: 'Music Library', tech: 'HTML · CSS · JavaScript',
    when: 'Aug – Sep 2023', role: 'Co-developer with Yuvraj Birla',
    intro: 'Yuvraj Birla and I built a 102-track music library that students could browse on iPads over the school’s Wi-Fi.',
    utility: 'At Macro Vision Academy, we wanted students to choose a track on a shared iPad without copying the music collection onto every device.',
    lesson: 'I hosted the music on the local network. Yuvraj and I built a grid of album covers and connected each one to a track in a single player.',
    outcome: 'Students could tap a cover and listen in the browser. The audio came from the local network, but the page still fetched Bootstrap and APlayer from the web.',
    link: github + '/Music-Library', assets: []
  },
  {
    id: 'github-profile', kind: 'project', title: 'GitHub profile', tech: 'Python · GitHub Actions',
    when: 'December 2026', role: 'Designer and developer · Personal project',
    intro: 'I turned my GitHub README into a terminal with an ASCII portrait and a contribution calendar that updates automatically.',
    utility: 'I wanted visitors to see my projects, tools and activity without opening several repositories. A manual snapshot would go out of date every time I pushed new work.',
    lesson: 'I wrote Python scripts to render the terminal panels and set up GitHub Actions to refresh them. I designed the opening frame to carry the text even when animation is paused.',
    outcome: 'GitHub refreshes the activity panel on a schedule. I can work on another repository without editing the profile by hand.',
    link: github + '/Nidhishbhanse',
    assets: [
      {src: '/profile.gif', label: 'Profile', alt: 'The profile panel pairs my ASCII portrait with a short introduction.'},
      {src: '/tools.gif', label: 'Toolbox', alt: 'The toolbox places language and development tool icons in a single terminal row.'},
      {src: '/activity.gif', label: 'Activity', alt: 'A snapshot of the contribution calendar rendered for my GitHub profile.'}
    ]
  },
  {
    id: 'portfolio', kind: 'project', title: 'Personal portfolio', tech: 'React · TypeScript · Canvas',
    when: 'December 2026', role: 'Designer and developer · Personal project',
    intro: 'I designed this site around a developer pass that flips from my photograph to the ASCII portrait on my GitHub profile.',
    utility: 'I wanted a visitor to recognize my work on GitHub and have a quick way to find the code, my research poster and my résumé.',
    lesson: 'I connected the pass to pointer movement and scrolling. I kept the project links outside the animation and added keyboard controls so a visitor can flip the card with Enter or Space.',
    outcome: 'Each project has a page I can share directly. I can update project details, screenshots and milestones from one catalog.',
    link: github + '/Nidhishbhanse.github.io', assets: []
  }
]

export const experience = [
  ['Sep 2025 – Mar 2026', 'Undergraduate Researcher', 'Dakota State University · Madison, SD',
    'Through the Student Mentored Research Initiative, I reviewed papers on post-quantum cryptography and organized their findings by application. I co-authored a poster with my faculty mentor and presented it at the 2026 DSU Research Symposium.'],
  ['Jul – Oct 2024', 'Python Development Intern', 'Unisoft Technologies · Nagpur, India',
    'I wrote and tested Python scripts for automation tasks. With my mentor, Rohit Rane, I traced errors and broke larger tasks into smaller steps I could test separately.'],
  ['Aug 2022 – Feb 2024', 'Technical Committee President', 'Macro Vision Academy · Burhanpur, India',
    'I led the student technical committee, coordinated a technical festival with faculty and scheduled workshops around students’ classes.'],
  ['Aug – Sep 2023', 'Web Developer · Student Project', 'Macro Vision Academy · Burhanpur, India',
    'Yuvraj Birla and I built a music library with HTML, CSS and JavaScript. I hosted the audio on the school network so students could browse 102 tracks and play them on shared iPads.']
]

export const skills = [
  ['python','Python'], ['csharp','C#'], ['cplusplus','C++'], ['c','C'],
  ['javascript','JavaScript'], ['html5','HTML'], ['css3','CSS'], ['git','Git'],
  ['linux','Linux'], ['bash','Bash'], ['powershell','PowerShell'], ['vscode','VS Code']
]

export const journey:Entry[]=experience.map(([when,title,tech,intro],i)=>({
 id:['dsu-sri','unisoft','macro-vision','school-web'][i],kind:'work',when,title,tech,intro,assets:[],link:'',utility:'',lesson:''
}))
export const originals=[...projects,...journey]
export function careerOrder(entry:Entry){
 const date=entry.when.toLowerCase()
 if(/present|current|ongoing|now/.test(date))return 999999
 const year=date.match(/(?:19|20)\d\d/g)?.pop()
 const month=date.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/g)?.pop()
 return year?Number(year)*100+(month?'janfebmaraprmayjunjulaugsepoctnovdec'.indexOf(month)/3+1:0):0
}

export const appliedSkills = [
  ['Desktop development', 'Python, Tkinter and Matplotlib', 'lockBox', 'lockbox'],
  ['Object-oriented design', 'C# and .NET Windows Forms', 'Study Compass', 'study-compass'],
  ['Web development', 'React, TypeScript and Canvas', 'Personal portfolio', 'portfolio'],
  ['Automation', 'Python and GitHub Actions', 'GitHub profile', 'github-profile']
]
