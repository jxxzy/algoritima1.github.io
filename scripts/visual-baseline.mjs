import {mkdir,writeFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const {GH_TOKEN,ENGINE,REPO,RUN_ID}=process.env;
const headers={Authorization:'Bearer '+GH_TOKEN,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};
const api=async(path)=>{const r=await fetch('https://api.github.com/repos/'+REPO+path,{headers});if(!r.ok)throw Error('GitHub API '+r.status+' '+path);return r.json();};
await mkdir('visual-baseline',{recursive:true});
const name='visual-'+ENGINE;
const data=await api('/actions/artifacts?name='+encodeURIComponent(name)+'&per_page=50');
const candidates=data.artifacts.filter(a=>!a.expired&&a.workflow_run?.head_branch==='main'&&String(a.workflow_run.id)!==RUN_ID).sort((a,b)=>b.id-a.id);
let selected;
for(const a of candidates){const run=await api('/actions/runs/'+a.workflow_run.id);if(run.conclusion==='success'){selected=a;break;}}
if(!selected){console.log('No successful main baseline; screenshots will establish a candidate, not certify regression.');process.exit(0);}
const response=await fetch(selected.archive_download_url,{headers});if(!response.ok)throw Error('Baseline archive '+response.status);
await writeFile('visual-baseline.zip',Buffer.from(await response.arrayBuffer()));
const result=spawnSync('python',['-c','import pathlib,zipfile; z=zipfile.ZipFile("visual-baseline.zip"); dest=pathlib.Path("visual-baseline"); [(dest/pathlib.PurePosixPath(n).name).write_bytes(z.read(n)) for n in z.namelist() if pathlib.PurePosixPath(n).name.endswith(".png") and not pathlib.PurePosixPath(n).name.startswith("diff-")]'],{stdio:'inherit'});
if(result.status!==0)throw Error('Failed to extract visual baseline');
console.log('Baseline from successful main run',selected.workflow_run.id);
