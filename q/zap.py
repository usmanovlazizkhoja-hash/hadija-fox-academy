# Запись фраз Академии. J: язык, файл списка [[ключ, текст]], часть n из m, образец голоса (вывод ядра пробы), ядро с карточкой или без
import subprocess,sys,time,os,glob,json,urllib.request,re,difflib
J=@J@
T0=time.time()
def log(*a): print(f'[{time.time()-T0:.0f}s]',*a,flush=True)
subprocess.run([sys.executable,'-m','pip','install','-q','-U','qwen-tts','soundfile','faster-whisper','num2words'],check=False)
import torch,soundfile as sf,numpy as np
from qwen_tts import Qwen3TTSModel
from faster_whisper import WhisperModel
from num2words import num2words
W='/kaggle/working/';G=torch.cuda.is_available();LN={'ru':'Russian','en':'English','de':'German','fr':'French','es':'Spanish','pt':'Portuguese'}[J['l']]
L=json.loads(urllib.request.urlopen(J['u']).read());L=[(i,t) for i,(k,t) in enumerate(L) if i%J['m']==J['n']]
if J.get('lim'):L=L[:J['lim']]
L.sort(key=lambda x:len(x[1]));log(G,len(L),'фраз')
w,sr=sf.read(glob.glob(f"/kaggle/input/**/{J['ref']}.wav",recursive=True)[0],dtype='float32')
b=Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base',device_map='cuda:0' if G else 'cpu',dtype=torch.float32)
P=b.create_voice_clone_prompt(ref_audio=(w,sr),ref_text=J['rt'])
try:wm=WhisperModel('turbo',device='cuda',device_index=torch.cuda.device_count()-1,compute_type='int8_float16') if G else WhisperModel('turbo',device='cpu',compute_type='int8')
except Exception as e:log('whisper cpu',e);wm=WhisperModel('turbo',device='cpu',compute_type='int8')
log('модели готовы')
def nz(s):
    s=re.sub(r'\d+',lambda m:num2words(int(m[0]),lang=J['l']),s.lower().replace('ё','е'));return re.sub(r'[\W_\d]','',s)
def hear(x,s):
    y=np.interp(np.arange(int(len(x)*16000/s))*s/16000,np.arange(len(x)),x).astype('float32');y=np.concatenate([np.zeros(4800,'float32'),y,np.zeros(4800,'float32')])
    return ' '.join(z.text for z in wm.transcribe(y,language=J['l'],beam_size=3,condition_on_previous_text=False)[0]).strip()
best={};todo=L;B=J.get('b',24 if G else 1)
for a in range(J.get('tries',5)):
    bad=[]
    for c in range(0,len(todo),B):
        if time.time()-T0>J.get('max',30000):log('время вышло',a,c);break
        p=todo[c:c+B];torch.manual_seed(1000*a+c)
        o,sr=b.generate_voice_clone(text=[t for _,t in p],language=[LN]*len(p),voice_clone_prompt=P,max_new_tokens=60+int(len(p[-1][1])*2.2))
        for (i,t),x in zip(p,o):
            d=len(x)/sr;h=hear(x,sr);q=difflib.SequenceMatcher(None,nz(t),nz(h)).ratio()
            if not .25+len(t)/26<d<2.2+len(t)/7:q-=.5
            if i not in best or q>best[i][0]:best[i]=(round(q,3),h,round(d,2),a+1);sf.write(f"{W}{J['l']}-{i:04d}.flac",x,sr)
            if best[i][0]<.97:bad.append((i,t))
        if c//B%20==0:log(a,c,len(todo),'плохих',len(bad));json.dump(best,open(f"{W}itog-{J['l']}-{J['n']}.json",'w'),ensure_ascii=False)
    todo=bad;log('проход',a+1,'осталось',len(bad))
    if not bad:break
json.dump(best,open(f"{W}itog-{J['l']}-{J['n']}.json",'w'),ensure_ascii=False)
subprocess.run(f"cd {W} && tar cf {J['l']}-{J['n']}.tar *.flac && rm *.flac",shell=True)
for i,t in todo[:60]:log(i,t,'|',best.get(i))
log('done')
