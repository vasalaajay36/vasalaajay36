import {readFile,writeFile,mkdir} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import sharp from "sharp";

const d=path.dirname(fileURLToPath(import.meta.url));
const c=JSON.parse(await readFile(path.join(d,"config.json"),"utf8"));
let s={followers:"—",publicRepos:"—",totalStars:"—",totalContributions:"—",contributionWeeks:[],languages:[]};
try{s=JSON.parse(await readFile(path.join(d,"generated/stats.json"),"utf8"));}catch{}
const out=path.join(d,"generated");await mkdir(out,{recursive:true});
const e=x=>String(x??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const t=c.theme;
const avatar=await sharp(path.join(d,"assets/ajay.webp")).resize(44,44,{fit:"cover",position:"attention",kernel:"nearest"}).png().toBuffer();
const avatar64="data:image/png;base64,"+avatar.toString("base64");
const glyphs={A:["01110","10001","10001","11111","10001","10001","10001"],J:["00111","00010","00010","00010","10010","10010","01100"],Y:["10001","10001","01010","00100","00100","00100","00100"]};
function pixelText(word,x,y,unit){return [...word].map((ch,k)=>(glyphs[ch]||glyphs.A).map((row,ry)=>[...row].map((bit,rx)=>bit==="1"?`<rect class="glow" x="${x+k*6*unit+rx*unit}" y="${y+ry*unit}" width="${unit-2}" height="${unit-2}" rx="1" fill="#ff3038"/>`:"").join("")).join("")).join("");}

const days=(s.contributionWeeks||[]).flatMap(w=>w.contributionDays||[]).sort((a,b)=>a.date.localeCompare(b.date));
let streak=0;if(days.length){let i=days.length-1;const today=new Date().toISOString().slice(0,10);if(days[i].date===today&&days[i].contributionCount===0)i--;for(;i>=0&&days[i].contributionCount>0;i--)streak++;}
const base=(title,body,h=180)=>`<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="${h}" viewBox="0 0 1100 ${h}"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#100809"/><stop offset="1" stop-color="#1d090c"/></linearGradient><pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" fill="none" stroke="#ff3038" stroke-opacity=".055" stroke-width="1"/></pattern><style>.term{font:600 13px ui-monospace,SFMono-Regular,Menlo,monospace;fill:#f1b6b8}.muted{font:12px ui-monospace,monospace;fill:#9e7779}.head{font:700 21px ui-monospace,monospace;fill:#ffe7e7}.red{fill:#ff3038}.glow{filter:drop-shadow(0 0 7px #ff303855)}.pixel{shape-rendering:crispEdges}</style></defs><rect x="1" y="1" width="1098" height="${h-2}" rx="15" fill="url(#bg)" stroke="#542127"/><rect x="2" y="2" width="1096" height="${h-4}" rx="14" fill="url(#grid)"/><rect x="20" y="17" width="7" height="7" fill="#ff3038"/><text x="39" y="25" class="muted">${e(title)}</text><path d="M20 38H1080" stroke="#552126"/>${body}</svg>`;
const techColors={Python:"#3776ab",Java:"#ed8b00","Spring Boot":"#6db33f",JavaScript:"#f0db4f",React:"#61dafb",HTML5:"#e34f26",CSS3:"#1572b6",PostgreSQL:"#4169e1",MySQL:"#4479a1",Git:"#f05032",GitHub:"#f5f5f5"};
const cards={};
cards.hero=base("ajay@github: ~/profile — zsh",`<rect x="28" y="54" width="254" height="218" rx="8" fill="#16090b" stroke="#69242c"/><rect x="36" y="62" width="238" height="202" fill="#260d11"/><image href="${avatar64}" x="48" y="72" width="214" height="180" preserveAspectRatio="xMidYMid slice" style="image-rendering:pixelated" class="pixel"/><rect x="48" y="72" width="214" height="180" fill="#ff2638" opacity=".08"/><text x="322" y="78" class="muted">SYSTEM ONLINE / PROFILE README</text>${pixelText("AJAY",320,91,12)}<text x="324" y="207" class="term">${e(c.headline)}</text><text x="324" y="235" class="muted">▸ ${e(c.location)}   ·   @${e(c.username)}</text><text x="324" y="258" class="muted">${e(c.bio)}</text>`,304);
cards.about=base("about  git log --graph --oneline",`<path d="M38 60V${145}" stroke="#b92735" stroke-width="2"/><circle cx="38" cy="67" r="5" fill="#ff3038"/><text x="58" y="72" class="term"><tspan class="red">●</tspan> B.Tech Artificial Intelligence — ${e(c.university)}</text><text x="58" y="94" class="muted">Currently building foundations in software engineering and AI.</text><circle cx="38" cy="119" r="5" fill="#ff3038"/><text x="58" y="124" class="term"><tspan class="red">●</tspan> Focus: ${e(c.focus.join(" / "))}</text><circle cx="38" cy="151" r="5" fill="#ff3038"/><text x="58" y="156" class="term"><tspan class="red">●</tspan> Learning by building: Java full-stack systems, Python DSA, AI projects.</text><text x="58" y="187" class="muted">status: open to learning, collaboration &amp; challenging problems_</text>`,212);
const stackItems=c.stack;
cards.stack=base("stack  ls -la ~/stack",`${stackItems.map((v,i)=>{const col=techColors[v]||"#ff5964",x=30+(i%6)*178,y=56+Math.floor(i/6)*78;return `<g><rect x="${x}" y="${y}" width="158" height="62" rx="7" fill="#190c0e" stroke="#512027"/><rect x="${x+12}" y="${y+12}" width="34" height="34" rx="5" fill="${col}" opacity=".18" stroke="${col}"/><text x="${x+29}" y="${y+35}" text-anchor="middle" font-family="monospace" font-size="14" font-weight="bold" fill="${col}">${e(v.slice(0,2).toUpperCase())}</text><text x="${x+57}" y="${y+35}" class="term">${e(v)}</text></g>`;}).join("")}`,Math.max(144,72+Math.ceil(stackItems.length/6)*78));
const metrics=[["CONTRIBUTIONS",s.totalContributions],["PUBLIC REPOS",s.publicRepos],["TOTAL STARS",s.totalStars],["FOLLOWERS",s.followers]];
cards.stats=base("stats  gh profile --summary",`${metrics.map((m,i)=>{const x=30+i*267;return `<g><rect x="${x}" y="58" width="245" height="82" rx="7" fill="#190c0e" stroke="#512027"/><text x="${x+15}" y="83" class="muted">${m[0]}</text><text x="${x+15}" y="120" font-family="monospace" font-size="30" font-weight="bold" fill="#ff3038">${e(m[1])}</text></g>`;}).join("")}`,166);
cards.languages=base("languages  du -sh ./repositories/*",`${(s.languages||[]).slice(0,6).map((v,i)=>{const x=30+(i%3)*355,y=58+Math.floor(i/3)*43,total=(s.languages||[]).reduce((a,b)=>a+b.size,0)||1,p=Math.round(v.size/total*100);return `<g><text x="${x}" y="${y+13}" class="term">${e(v.name)}</text><rect x="${x+110}" y="${y}" width="195" height="11" rx="3" fill="#3a2023"/><rect x="${x+110}" y="${y}" width="${195*p/100}" height="11" rx="3" fill="#ff3038"/><text x="${x+316}" y="${y+11}" class="muted">${p}%</text></g>`;}).join("")||'<text x="30" y="80" class="muted">Run the profile data fetch to populate language metrics.</text>'}`,154);
cards.activity=base("activity  gh contributions --year current",`<text x="30" y="61" class="muted">TOTAL THIS YEAR</text><text x="30" y="105" font-family="monospace" font-size="36" font-weight="bold" fill="#ff3038">${e(s.totalContributions)}</text><text x="30" y="130" class="muted">contributions</text><text x="350" y="61" class="muted">CURRENT STREAK</text><text x="350" y="105" font-family="monospace" font-size="36" font-weight="bold" fill="#ff3038">${streak} days</text><text x="350" y="130" class="muted">consecutive contribution days</text><g>${days.slice(-364).map((v,i)=>{const level={NONE:0,FIRST_QUARTILE:1,SECOND_QUARTILE:2,THIRD_QUARTILE:3,FOURTH_QUARTILE:4}[v.contributionLevel]??(v.contributionCount?2:0);const colors=["#271316","#64202a","#9f2633","#d52a39","#ff5964"];return `<rect x="${30+(i%52)*19}" y="${155+Math.floor(i/52)*18}" width="13" height="13" rx="2" fill="${colors[level]}"><title>${e(v.date)}: ${v.contributionCount}</title></rect>`;}).join("")}</g>`,236);
cards.projects=base("projects  find ./work -maxdepth 1 -type d",`${c.projects.map((p,i)=>{const x=30+(i%2)*525,y=55+Math.floor(i/2)*72;return `<g><rect x="${x}" y="${y}" width="495" height="60" rx="7" fill="#190c0e" stroke="#512027"/><text x="${x+15}" y="${y+24}" class="term red">${e(p.name)}</text><text x="${x+15}" y="${y+44}" class="muted">${e(p.description)}</text><text x="${x+468}" y="${y+34}" text-anchor="end" class="red">↗</text></g>`;}).join("")}`,218);
cards.contact=base("connect  cat ~/.config/socials",`<text x="30" y="70" class="term">printf "Let's build something useful together."</text><text x="30" y="108" class="muted">GitHub     github.com/vasalaajay36</text><text x="30" y="133" class="muted">LinkedIn   linkedin.com/in/vasala-ajay</text><text x="30" y="158" class="muted">Portfolio  vasalaajay.vercel.app</text><text x="30" y="183" class="muted">Email      vasalaajay36@gmail.com</text><text x="30" y="216" class="term red">ajay@github:~$ <tspan fill="#ffe7e7">_</tspan></text>`,244);
for(const [n,svg] of Object.entries(cards)){await writeFile(path.join(out,n+"-dark.svg"),svg);const light=svg.replaceAll("#100809","#fff8f8").replaceAll("#1d090c","#fff0f1").replaceAll("#190c0e","#fff").replaceAll("#16090b","#fff").replaceAll("#260d11","#fce8e9").replaceAll("#ffe7e7","#46151b").replaceAll("#f1b6b8","#54252a").replaceAll("#c69b9b","#78575b").replaceAll("#9e7779","#78575b").replaceAll("#542127","#e4c6c9").replaceAll("#552126","#e4c6c9").replaceAll("#512027","#e4c6c9").replaceAll("#3a2023","#f0dadd").replaceAll("#271316","#f0dadd").replaceAll("#64202a","#e9b5ba").replaceAll("#9f2633","#df7e87").replaceAll("#d52a39","#c83b48");await writeFile(path.join(out,n+"-light.svg"),light);}
const cell=n=>`<picture><source media="(prefers-color-scheme: dark)" srcset="./profile/generated/${n}-dark.svg"><source media="(prefers-color-scheme: light)" srcset="./profile/generated/${n}-light.svg"><img src="./profile/generated/${n}-dark.svg" width="100%" alt="${n} terminal panel"></picture>`;
const readme=[
"<!-- Generated by profile/render.mjs -->",
'<p align="center">'+cell("hero")+'</p>',
'<p align="center"><sub>AI STUDENT  /  SOFTWARE DEVELOPER  /  BUILDER</sub></p>',
'<p align="center">'+cell("about")+'</p>',
'<p align="center">'+cell("stack")+'</p>',
'<p align="center">'+cell("stats")+'</p>',
'<p align="center">'+cell("languages")+'</p>',
'<p align="center">'+cell("activity")+'</p>',
'<p align="center">'+cell("projects")+'</p>',
'<p align="center">'+cell("contact")+'</p>',
'<p align="center"><sub>END OF TRANSMISSION · BUILT WITH CODE & CURIOSITY</sub></p>',
""
].join("\n");
await writeFile(path.join(d,"..","README.md"),readme);
console.log("Crimson terminal profile generated.");

// Rebuild trigger: regenerate pixel-art portrait cards from profile/assets/ajay.webp.
