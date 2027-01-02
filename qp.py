import subprocess,sys,time,gc
T0=time.time()
def log(*a): print(f'[{time.time()-T0:.0f}s]',*a,flush=True)
subprocess.run([sys.executable,'-m','pip','install','-q','-U','qwen-tts','soundfile'],check=False)
import torch,soundfile as sf,numpy as np,json
from qwen_tts import Qwen3TTSModel
W='/kaggle/working/';DT=torch.float32;log(torch.cuda.is_available(),torch.cuda.device_count())
D='Cheerful kind young woman, bright clear high voice, warm smile in the voice, lively and friendly like the heroine of a good children cartoon who teaches kids, clear unhurried diction, no whisper, no drama, native Russian speaker without accent'
TR='Привет! Я Хадижа, а это мой друг Фокс. Сегодня мы решим весёлую задачу. Готов? Тогда поехали!'
m=Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign',device_map='cuda:0',dtype=DT);log('design');R={}
for v in(1,2,3,4):
    torch.manual_seed(20+v);w,sr=m.generate_voice_design(text=TR,language='Russian',instruct=D);R[v]=w[0];sf.write(f'{W}ref{v}.wav',w[0],sr);log('ref',v,len(w[0])/sr)
del m;gc.collect();torch.cuda.empty_cache()
S={'ru':('Russian',['Молодец!','Верно! Ты отлично считаешь.','Почти! Вот подсказка.','У Малики было 12 яблок. Она отдала 5 подруге. Сколько яблок осталось?','Найди лишнее слово.','за семь монет,']),
'en':('English',['Hello! How are you?','Apple.','The cat is under the table.','Well done! Three in a row!']),
'de':('German',['Der Hund läuft im Garten.','Die Katze!']),'fr':('French',["J'aime les pommes rouges."]),'es':('Spanish',['¿Dónde está el perro?']),'pt':('Portuguese',['O gato está em cima da mesa.'])}
b=Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base',device_map='cuda:0',dtype=DT);log('base')
for v,w in R.items():
    p=b.create_voice_clone_prompt(ref_audio=(w,sr),ref_text=TR)
    for l,(L,T) in S.items():
        t=time.time();torch.manual_seed(5);o,sr=b.generate_voice_clone(text=T,language=[L]*len(T),voice_clone_prompt=p,max_new_tokens=300);s=0
        for i,x in enumerate(o):sf.write(f'{W}v{v}_{l}_{i}.wav',x,sr);s+=len(x)/sr
        log(v,l,len(T),'звук',round(s,1),'работа',round(time.time()-t,1))
# скорость на пачке из 24 коротких фраз
T=(S['ru'][1]*4);t=time.time();o,sr=b.generate_voice_clone(text=T,language=['Russian']*24,voice_clone_prompt=p,max_new_tokens=200);log('пачка 24: звук',round(sum(len(x) for x in o)/sr,1),'работа',round(time.time()-t,1),'память',torch.cuda.max_memory_allocated()/1e9)
log('done')
