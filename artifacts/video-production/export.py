"""Encode and validate the silent SATY film. stdlib only; FFmpeg path is explicit."""
import sys, subprocess, json, re
from pathlib import Path
ffmpeg = sys.argv[1]
source = Path('artifacts/video-production/SATY-master.webm')
target = Path('artifacts/video/SATY-pitch-3m20.mp4')
target.parent.mkdir(parents=True,exist_ok=True)
cuts=[0,22,40,66,86,132,154,176,192,200]
names=['01-territorio','02-sentinel','03-metodo-calidad','04-contexto-ndwi','05-sistema-real','06-trazabilidad','07-serie-experimental','08-validacion','09-cierre']
def run(args):
    result=subprocess.run([ffmpeg,'-hide_banner','-nostdin',*args],capture_output=True,text=True,encoding='utf-8',errors='replace')
    if result.returncode: raise RuntimeError(result.stderr[-5000:])
    return result.stderr
print('Exportando MP4 H.264 1080p...',flush=True)
run(['-y','-i',str(source),'-map','0:v:0','-vf','fps=30,tpad=stop_mode=clone:stop_duration=1,format=yuv420p','-c:v','libx264','-preset','medium','-crf','18','-force_key_frames',','.join(map(str,cuts[:-1])),'-t','200','-an','-sn','-dn','-map_metadata','-1','-movflags','+faststart',str(target)])
print('Validando decodificacion completa...',flush=True)
run(['-v','error','-i',str(target),'-f','null','-'])
info=subprocess.run([ffmpeg,'-hide_banner','-i',str(target)],capture_output=True,text=True,encoding='utf-8',errors='replace').stderr
assert '1920x1080' in info and '30 fps' in info and 'Video: h264' in info,info
assert 'Audio:' not in info and 'Subtitle:' not in info,info
assert re.search(r'Duration: 00:03:20\.\d+',info),info
clips=target.parent/'clips';clips.mkdir(exist_ok=True)
for n,name in enumerate(names):
    run(['-y','-ss',str(cuts[n]),'-i',str(target),'-t',str(cuts[n+1]-cuts[n]),'-map','0:v:0','-c','copy','-an','-sn','-movflags','+faststart',str(clips/(name+'.mp4'))])
frames=target.parent/'revision';frames.mkdir(exist_ok=True)
for n,t in enumerate([9,29,54,74,96,144,166,183,197]):
    run(['-y','-ss',str(t),'-i',str(target),'-frames:v','1','-update','1',str(frames/(names[n]+'.png'))])
report={'file':str(target),'bytes':target.stat().st_size,'durationSeconds':200,'width':1920,'height':1080,'fps':30,'codec':'H.264','audioTracks':0,'subtitleTracks':0,'fullDecode':'passed','chapters':[{'name':name,'from':cuts[n],'to':cuts[n+1]}for n,name in enumerate(names)],'source':'Original vector animation, real Sentinel-2 assets, real local app recording. SATY presentation branding; local integrity check, no demonstrated chain publication.'}
(target.parent/'validacion.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(report,ensure_ascii=False),flush=True)
