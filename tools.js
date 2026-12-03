(() => {
'use strict';
const $=id=>document.getElementById(id), el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
const guarded=(name,fn)=>{try{fn();}catch(e){console.error(name,e);notify(name+' tidak dapat diinisialisasi.');}};
const toast=el('div');toast.className='academy-toast';toast.setAttribute('role','status');toast.hidden=true;document.body.append(toast);let hide;
function notify(message){clearTimeout(hide);toast.textContent=message;toast.hidden=false;hide=setTimeout(()=>toast.hidden=true,4000);}
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{notify('Data tidak dapat disimpan.');return false;}};
const download=(name,data,type)=>{const u=URL.createObjectURL(new Blob([data],{type}));const a=el('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
guarded('Pusat perintah',()=>{
 const d=el('dialog');d.className='academy-command';d.setAttribute('aria-label','Pusat perintah');const title=el('h2','Cari menu atau materi'),input=el('input'),list=el('ul'),close=el('button','Tutup');input.type='search';input.placeholder='Ketik nama menu…';input.setAttribute('aria-label','Cari menu atau materi');close.className='button button-quiet';close.onclick=()=>d.close();d.append(title,input,list,close);document.body.append(d);
 const routes=[['Beranda','index.html'],['Python Studio','lab/index.html#python-studio'],['Algorithm Lab','lab/index.html#dynamic-lab'],['Flowchart builder','lab/index.html#flowchart-builder'],['Assessment Center','index.html#assessment-center'],['Study Tools','index.html#study-tools'],['Referensi','referensi/index.html'],['Pomodoro','index.html#timer'],['Bookmark','index.html#tersimpan']];
 try{for(const c of JSON.parse($('curriculum-registry').textContent))for(const t of c.topics)routes.push(['Bab '+c.number+' · '+t.title,t.href]);}catch{}
 let prev=null;
 function render(){const term=input.value.trim().toLowerCase();list.replaceChildren(...routes.filter(([label])=>label.toLowerCase().includes(term)).map(([label,url])=>{const li=el('li'),a=el('a',label);a.href=url;a.onclick=()=>d.close();li.append(a);return li;}));if(!list.children.length)list.append(el('li','Tidak ada hasil.'));}
 function open(){if(d.open)return;prev=document.activeElement;input.value='';render();d.showModal();input.focus();}
 d.addEventListener('close',()=>prev?.focus());input.oninput=render;input.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();list.querySelector('a')?.focus();}if(e.key==='Enter'){e.preventDefault();list.querySelector('a')?.click();}};
 const btn=el('button','Cari / Ctrl K');btn.type='button';btn.className='button button-quiet command-launch';btn.onclick=open;document.querySelector('.topbar')?.append(btn);
 addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();e.stopImmediatePropagation();open();}},true);
});
guarded('Flowchart builder',()=>{
 if(!$('flow-add'))return;
 const key='academy-flow-v1',types=['start','input','process','decision','end'];
 let nodes;
 try{const v=JSON.parse(localStorage.getItem(key)||'null');if(Array.isArray(v))nodes=v.filter(n=>n&&types.includes(n.kind)&&typeof n.label==='string').slice(0,20).map((n,i)=>({...n,id:typeof n.id==='string'?n.id:'n'+(i+1)}));}catch{}
 if(!nodes)nodes=[{id:'n1',kind:'start',label:'Mulai',next:'n2'},{id:'n2',kind:'process',label:'Tentukan langkah',next:'n3'},{id:'n3',kind:'end',label:'Selesai'}];
 if(new Set(nodes.map(n=>n.id)).size!==nodes.length)nodes.forEach((n,i)=>{n.id='n'+(i+1);delete n.next;delete n.yesTo;delete n.noTo;});
 nodes.forEach((n,i)=>{if(n.kind!=='end'&&n.kind!=='decision'&&n.next===undefined)n.next=nodes[i+1]?.id||'';});
 const ns='http://www.w3.org/2000/svg',svgEl=(tag,attrs)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e;};
 const fields=n=>n.kind==='end'?[]:n.kind==='decision'?[['yesTo','Ya'],['noTo','Tidak']]:[['next','Lanjut']];
 const byId=id=>nodes.find(n=>n.id===id);
 let rendered;
 function render(){
 const list=$('flow-list');list.replaceChildren();
 nodes.forEach((n,i)=>{const li=el('li');li.append(el('strong',n.id+' · '+n.kind+' · '+n.label));
 for(const [field,label] of fields(n)){const lab=el('label',label+' → '),sel=el('select');sel.setAttribute('aria-label',n.id+' '+label);sel.append(new Option('Belum terhubung',''),...nodes.map(x=>new Option(x.id+' · '+x.label,x.id)));sel.value=byId(n[field])?n[field]:'';sel.onchange=()=>{n[field]=sel.value;render();};lab.append(sel);li.append(lab);}
 const rename=el('button','Edit');rename.type='button';rename.onclick=()=>{const label=prompt('Isi langkah',n.label);if(label&&label.trim()){n.label=label.trim().slice(0,80);render();}};li.append(rename);
 for(const [label,fn,disabled] of [['↑',()=>{[nodes[i-1],nodes[i]]=[nodes[i],nodes[i-1]];render();},i===0],['↓',()=>{[nodes[i+1],nodes[i]]=[nodes[i],nodes[i+1]];render();},i===nodes.length-1],['Hapus',()=>{nodes=nodes.filter(x=>x.id!==n.id);for(const x of nodes)for(const [f] of fields(x))if(x[f]===n.id)x[f]='';render();},false]]){const b=el('button',label);b.type='button';b.disabled=disabled;b.setAttribute('aria-label',label+' node '+n.id);b.onclick=fn;li.append(b);}list.append(li);});
 const height=Math.max(100,nodes.length*118+30),svg=svgEl('svg',{xmlns:ns,viewBox:'0 0 640 '+height,role:'img','aria-label':'Diagram alir bercabang',width:640,height});
 const defs=svgEl('defs',{}),marker=svgEl('marker',{id:'flow-arrow',markerWidth:8,markerHeight:8,refX:7,refY:4,orient:'auto'});marker.append(svgEl('path',{d:'M0 0L8 4L0 8Z',fill:'#475569'}));defs.append(marker);svg.append(defs);
 nodes.forEach((n,i)=>{for(const [field,label] of fields(n)){const target=nodes.findIndex(x=>x.id===n[field]);if(target<0)continue;const y=25+i*118+38,ty=25+target*118+38;const left=field==='noTo',sx=left?200:440,lane=left?65+(i%6)*15:575-(i%6)*15;const path=svgEl('path',{d:'M'+sx+' '+y+' H'+lane+' V'+(target===i?ty+46:ty)+' H'+(left?190:450)+(target===i?' V'+ty:''),stroke:'#475569','stroke-width':2,fill:'none','marker-end':'url(#flow-arrow)'});svg.append(path);const tag=svgEl('text',{x:lane,y:y-6,'font-size':11,'text-anchor':'middle',fill:'#334155'});tag.textContent=label+' '+n[field];svg.append(tag);}});
 nodes.forEach((n,i)=>{const y=25+i*118,attrs={fill:'#eef2ff',stroke:'#6554c0','stroke-width':2};const shape=n.kind==='decision'?svgEl('polygon',{points:'320,'+y+' 440,'+(y+38)+' 320,'+(y+76)+' 200,'+(y+38),...attrs}):n.kind==='input'?svgEl('polygon',{points:'215,'+y+' 445,'+y+' 425,'+(y+76)+' 195,'+(y+76),...attrs}):svgEl('rect',{x:200,y,width:240,height:76,rx:['start','end'].includes(n.kind)?38:8,...attrs});svg.append(shape);const text=svgEl('text',{x:320,y:y+22,'font-size':12,'text-anchor':'middle',fill:'#17213a'});[n.id,...(n.label.match(/.{1,28}/g)||[])].slice(0,4).forEach((line,j)=>{const s=svgEl('tspan',{x:320,dy:j?14:0});s.textContent=line;text.append(s);});svg.append(text);});
 rendered=svg;$('flow-preview').replaceChildren(svg);
 $('flow-pseudo').textContent=nodes.map(n=>n.id+': '+n.kind.toUpperCase()+' '+n.label+(n.kind==='decision'?'\n  IF true GOTO '+(n.yesTo||'?')+(n.yes?'  // '+n.yes:'')+'\n  ELSE GOTO '+(n.noTo||'?')+(n.no?'  // '+n.no:''):n.kind==='end'?'':' → '+(n.next||'?'))).join('\n');
 const starts=nodes.filter(n=>n.kind==='start'),ends=nodes.filter(n=>n.kind==='end'),seen=new Set(),visit=id=>{if(seen.has(id)||!byId(id))return;seen.add(id);const n=byId(id);fields(n).forEach(([f])=>visit(n[f]));};if(starts.length===1)visit(starts[0].id);
 const missing=nodes.flatMap(n=>fields(n).filter(([f])=>!byId(n[f])).map(([f])=>n.id+' '+f));const warnings=[];if(starts.length!==1)warnings.push('Harus ada satu Mulai');if(!ends.length||!ends.some(n=>seen.has(n.id)))warnings.push('Selesai harus dapat dicapai');if(missing.length)warnings.push('Sambungan kosong: '+missing.join(', '));if(seen.size!==nodes.length)warnings.push('Ada node tidak terjangkau');
 $('flow-status').textContent=nodes.length+' / 20 node · '+(warnings.join(' · ')||'Struktur terhubung (loop tetap mungkin).');save(key,nodes);
 }
 $('flow-add').onclick=()=>{const label=$('flow-label').value.trim();if(!label||nodes.length>=20){notify('Isi langkah dan batasi diagram hingga 20 node.');return;}let i=1;while(byId('n'+i))i++;nodes.push({id:'n'+i,kind:$('flow-kind').value,label,yes:$('flow-yes').value.trim(),no:$('flow-no').value.trim(),next:'',yesTo:'',noTo:''});$('flow-label').value='';render();};
 $('flow-clear').onclick=()=>{if(confirm('Hapus semua node?')){nodes=[];render();}};
 $('flow-export').onclick=()=>download('flowchart.svg',new XMLSerializer().serializeToString(rendered),'image/svg+xml');
 $('flow-copy').onclick=async()=>{try{await navigator.clipboard.writeText($('flow-pseudo').textContent);notify('Pseudocode tersalin.');}catch{notify('Gagal menyalin. Pilih teks secara manual.');}};
 render();
});
guarded('Custom decision tree',()=>{
 if(!$('dt-run'))return;
 const example={root:'a',nodes:[{id:'a',variable:'nilai',op:'>=',value:75,yes:'b',no:'c'},{id:'b',result:'Lulus'},{id:'c',result:'Belum lulus'}]};
 const key='academy-tree-v1';try{$('dt-json').value=localStorage.getItem(key)||JSON.stringify(example,null,2);}catch{$('dt-json').value=JSON.stringify(example,null,2);}
 const ops={'<':(a,b)=>a<b,'<=':(a,b)=>a<=b,'>':(a,b)=>a>b,'>=':(a,b)=>a>=b,'==':(a,b)=>a===b,'!=':(a,b)=>a!==b};
 function run(){try{const data=JSON.parse($('dt-json').value),values=JSON.parse($('dt-values').value);if(!data||!Array.isArray(data.nodes)||data.nodes.length<1||data.nodes.length>30||!values||Array.isArray(values)||typeof values!=='object')throw Error('Format pohon/input tidak valid.');
 const map=new Map();for(const n of data.nodes){if(!n||typeof n.id!=='string'||!/^[a-zA-Z0-9_-]{1,30}$/.test(n.id)||map.has(n.id))throw Error('ID node harus unik.');if(typeof n.result!=='string'&&(!Object.hasOwn(ops,n.op)||typeof n.variable!=='string'||!Number.isFinite(n.value)))throw Error('Kondisi node '+n.id+' tidak valid.');map.set(n.id,n);}
 const visited=new Set(),active=new Set();function validate(id){if(active.has(id))throw Error('Siklus tidak diperbolehkan pada decision tree.');if(visited.has(id))return;const n=map.get(id);if(!n)throw Error('Node tidak ditemukan: '+id);active.add(id);if(typeof n.result!=='string'){validate(n.yes);validate(n.no);}active.delete(id);visited.add(id);}validate(data.root);if(visited.size!==map.size)throw Error('Ada node tidak terjangkau.');
 let id=data.root,trace=[];while(true){const n=map.get(id);if(typeof n.result==='string'){trace.push(id+' → '+n.result);break;}const v=Object.hasOwn(values,n.variable)?values[n.variable]:null;if(!Number.isFinite(v))throw Error('Isi nilai numerik: '+n.variable);const yes=ops[n.op](v,n.value);trace.push(id+': '+n.variable+' '+n.op+' '+n.value+' → '+(yes?'Ya':'Tidak'));id=yes?n.yes:n.no;}
 $('dt-output').textContent=trace.join('\n');try{localStorage.setItem(key,JSON.stringify(data));}catch{notify('Pohon tidak dapat disimpan.');}
 }catch(e){$('dt-output').textContent='Error: '+e.message;}}
 $('dt-run').onclick=run;$('dt-reset').onclick=()=>{$('dt-json').value=JSON.stringify(example,null,2);$('dt-values').value='{"nilai":80}';run();};
});
guarded('Achievement center',()=>{
 if(!$('ac-achievements'))return;let curriculum=[];try{curriculum=JSON.parse($('curriculum-registry').textContent);}catch{}
 const get=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}');}catch{return {};}};
 const progress=get('belajar-algoritma-progress-v1'),quiz=get('belajar-algoritma-quizzes-v1'),list=$('ac-achievements');const earned=curriculum.filter(c=>c.topics.every(t=>progress?.[t.id]===true)&&quiz?.[c.number]===true);
 list.replaceChildren(...curriculum.map(c=>{const li=el('li',(earned.includes(c)?'✓ ':'○ ')+c.title);li.className=earned.includes(c)?'earned':'locked';return li;}));
 function refresh(){const progress=get('belajar-algoritma-progress-v1'),quiz=get('belajar-algoritma-quizzes-v1');return curriculum.filter(c=>c.topics.every(t=>progress?.[t.id]===true)&&quiz?.[c.number]===true);}
 $('ac-certificate').disabled=earned.length!==7;
 $('ac-certificate').onclick=()=>{const done=refresh(),name=$('ac-certificate-name').value.trim();if(done.length!==7||!name){notify('Lengkapi semua bab dan isi nama.');return;}const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794"><rect width="1123" height="794" fill="#fff"/><rect x="32" y="32" width="1059" height="730" rx="18" fill="none" stroke="#3149a3" stroke-width="5"/><g text-anchor="middle" fill="#17213a" font-family="Arial,sans-serif"><text x="561" y="140" font-size="28">ALGORITHM ACADEMY</text><text x="561" y="240" font-size="48">Sertifikat Penyelesaian Mandiri</text><text x="561" y="300" font-size="23">Diberikan kepada</text><text x="561" y="380" font-size="36">'+escape(name)+'</text><text x="561" y="450" font-size="23">Telah menandai seluruh topik dan menyelesaikan kuis Bab 1–7</text><text x="561" y="505" font-size="20">'+escape(new Date().toLocaleDateString('id-ID'))+'</text><text x="561" y="660" font-size="19">Berdasarkan data lokal yang dapat diubah.</text><text x="561" y="693" font-size="19">Bukan sertifikat resmi kampus atau bukti kompetensi terverifikasi.</text></g></svg>';download('sertifikat-belajar-mandiri.svg',svg,'image/svg+xml');};
});
})();