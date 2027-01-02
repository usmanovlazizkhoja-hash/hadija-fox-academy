# App Store Connect API: заполнить страницу приложения. python asc.py info|fill|shots|build|sale
import os,sys,time,json,hashlib,glob,re,jwt,requests
ev=json.load(open(os.environ['GITHUB_EVENT_PATH']))['inputs'];KID,ISS=ev['key_id'],ev['issuer'];print('::add-mask::'+KID);print('::add-mask::'+ISS)
B='https://api.appstoreconnect.apple.com'
def tok():
    n=int(time.time());return jwt.encode({'iss':ISS,'iat':n,'exp':n+900,'aud':'appstoreconnect-v1'},os.environ['KEY'],algorithm='ES256',headers={'kid':KID})
def api(m,p,body=None,ok=()):
    for t in range(4):
        r=requests.request(m,B+p if p[0]=='/' else p,json=body,headers={'Authorization':'Bearer '+tok()},timeout=60)
        if r.status_code<500 and r.status_code!=429:break
        time.sleep(3*(t+1))
    if r.status_code>=400 and r.status_code not in ok:
        print('ОШИБКА',m,p.split('?')[0],r.status_code,json.dumps([(e.get('code'),e.get('detail'),(e.get('source') or {})) for e in r.json().get('errors',[])],ensure_ascii=False)[:1500]);return None
    return r.json() if r.text else {}
def body(t,a=None,rel=None,i=None):
    d={'type':t}
    if i:d['id']=i
    if a:d['attributes']=a
    if rel:d['relationships']={k:{'data':v if isinstance(v,list) else {'type':v[0],'id':v[1]}} for k,v in rel.items()}
    return {'data':d}
def txt(l):
    s=open(l+'.txt',encoding='utf-8-sig').read();o={};H=['NAME','SUBTITLE','PROMOTIONAL TEXT','KEYWORDS',"WHAT'S NEW",'DESCRIPTION'];c=None
    for x in s.splitlines():
        h=next((h for h in H if x==h or (h=="WHAT'S NEW" and x.startswith(h))),None)
        if h and h not in o:c=h;o[c]=[]
        elif c:o[c].append(x)
    return {k:'\n'.join(v).strip() for k,v in o.items()}
app=api('GET','/v1/apps?filter[bundleId]=uz.hadija.app')['data'][0];A=app['id']
info=api('GET',f'/v1/apps/{A}/appInfos')['data'][0];ver=api('GET',f'/v1/apps/{A}/appStoreVersions?filter[platform]=IOS')['data'][0]
IL={x['attributes']['locale']:x for x in api('GET',f"/v1/appInfos/{info['id']}/appInfoLocalizations")['data']}
VL={x['attributes']['locale']:x for x in api('GET',f"/v1/appStoreVersions/{ver['id']}/appStoreVersionLocalizations")['data']}
L={'en-US':('en','en'),'ru':('ru','ru')};S='https://hadija-academy.web.app/'
def do_info():
    print('приложение',app['attributes'].get('primaryLocale'),app['attributes'].get('contentRightsDeclaration'),'версия',{k:v for k,v in ver['attributes'].items() if k in('versionString','appStoreState','appVersionState','copyright','releaseType')})
    print('языки',list(IL),list(VL));a=api('GET',f"/v1/appInfos/{info['id']}/ageRatingDeclaration");print('возраст',json.dumps(a['data']['attributes']))
    for b in api('GET',f'/v1/builds?filter[app]={A}&limit=10')['data']:print('сборка',b['attributes']['version'],b['attributes']['processingState'],b['attributes'].get('usesNonExemptEncryption'))
    for l,x in VL.items():
        for z in api('GET',f"/v1/appStoreVersionLocalizations/{x['id']}/appScreenshotSets?include=appScreenshots")['data']:
            q=api('GET',f"/v1/appScreenshotSets/{z['id']}/appScreenshots")['data'];print('картинки',l,z['attributes']['screenshotDisplayType'],len(q),{(y['attributes'].get('assetDeliveryState') or {}).get('state') for y in q})
    v=api('GET',f'/v1/apps/{A}/appAvailabilityV2',ok=(404,));print('доступность','есть' if v and v.get('data') else 'нет')
    p=api('GET',f'/v1/apps/{A}/appPriceSchedule',ok=(404,));print('цена','есть' if p and p.get('data') else 'нет')
    c=api('GET',f"/v1/appInfos/{info['id']}/primaryCategory");print('категория',(c or {}).get('data') and c['data']['id'])
    d=api('GET',f"/v1/appStoreVersions/{ver['id']}/appStoreReviewDetail",ok=(404,));d=(d or {}).get('data');print('проверяющему',d and {k:bool(v) for k,v in d['attributes'].items()})
    d=api('GET',f"/v1/appStoreVersions/{ver['id']}/build");print('сборка у версии',d and d.get('data') and d['data']['attributes']['version'])
AGE=dict(parentalControls=True,ageAssurance=False,unrestrictedWebAccess=False,userGeneratedContent=False,messagingAndChat=False,advertising=False,lootBox=False,gambling=False,sharedLocation=False,socialMedia=False,socialMediaAgeRestricted=False,datingAndRelationships=False,healthOrWellnessTopics=True)
def do_fill():
    api('PATCH',f'/v1/apps/{A}',body('apps',{'contentRightsDeclaration':'USES_THIRD_PARTY_CONTENT'},i=A))
    for l,(f,w) in L.items():
        t=txt(f);a={'name':t['NAME'],'subtitle':t['SUBTITLE'],'privacyPolicyUrl':S+f'privacy-{w}.html'}
        if l in IL:r=api('PATCH',f"/v1/appInfoLocalizations/{IL[l]['id']}",body('appInfoLocalizations',a,i=IL[l]['id']))
        else:r=api('POST','/v1/appInfoLocalizations',body('appInfoLocalizations',dict(a,locale=l),{'appInfo':('appInfos',info['id'])}))
        print('сведения',l,bool(r))
        a={'description':t['DESCRIPTION'],'keywords':t['KEYWORDS'],'promotionalText':t['PROMOTIONAL TEXT'],'supportUrl':S+w+'.html','marketingUrl':S+w+'.html'}
        print(l,{k:len(v) for k,v in a.items()})
        vl={x['attributes']['locale']:x for x in api('GET',f"/v1/appStoreVersions/{ver['id']}/appStoreVersionLocalizations")['data']}
        if l in vl:r=api('PATCH',f"/v1/appStoreVersionLocalizations/{vl[l]['id']}",body('appStoreVersionLocalizations',a,i=vl[l]['id']))
        else:r=api('POST','/v1/appStoreVersionLocalizations',body('appStoreVersionLocalizations',dict(a,locale=l),{'appStoreVersion':('appStoreVersions',ver['id'])}))
        print('тексты',l,bool(r))
    print('категория',bool(api('PATCH',f"/v1/appInfos/{info['id']}",body('appInfos',rel={'primaryCategory':('appCategories','EDUCATION')},i=info['id']))))
    print('версия',bool(api('PATCH',f"/v1/appStoreVersions/{ver['id']}",body('appStoreVersions',{'copyright':'2027 Lazizkhuja Usmanov'},i=ver['id']))))
    g=api('GET',f"/v1/appInfos/{info['id']}/ageRatingDeclaration")['data'];at=g['attributes'];n={}
    for k,v in at.items():
        if k in AGE:n[k]=AGE[k]
        elif re.search('Override|kidsAgeBand|developerAgeRating',k):continue
        elif v is None and k not in('gracRatingClassificationNumber',):n[k]='?'
    bad=[k for k in n if n[k]=='?'];print('нет ответа в списке',bad)
    for k in bad:  # остальные вопросы: «нет». Тип ответа узнаём по отказу
        n[k]='NONE'
    r=api('PATCH',f"/v1/ageRatingDeclarations/{g['id']}",body('ageRatingDeclarations',n,i=g['id']));print('возраст',bool(r))
    d=(api('GET',f"/v1/appStoreVersions/{ver['id']}/appStoreReviewDetail",ok=(404,)) or {}).get('data');a={'notes':open('notes.txt',encoding='utf8').read().strip()}
    print('письмо',bool(api('PATCH',f"/v1/appStoreReviewDetails/{d['id']}",body('appStoreReviewDetails',a,i=d['id'])) if d else api('POST','/v1/appStoreReviewDetails',body('appStoreReviewDetails',a,{'appStoreVersion':('appStoreVersions',ver['id'])}))))
def do_shots():
    from concurrent.futures import ThreadPoolExecutor
    for l,(f,_) in L.items():
        x=VL[l]['id'];have={z['attributes']['screenshotDisplayType']:z['id'] for z in api('GET',f'/v1/appStoreVersionLocalizations/{x}/appScreenshotSets')['data']}
        for T,d in(('APP_IPHONE_67','iPhone'),('APP_IPAD_PRO_3GEN_129','iPad')):
            z=have.get(T) or api('POST','/v1/appScreenshotSets',body('appScreenshotSets',{'screenshotDisplayType':T},{'appStoreVersionLocalization':('appStoreVersionLocalizations',x)}))['data']['id']
            old={y['attributes']['fileName'] for y in api('GET',f'/v1/appScreenshotSets/{z}/appScreenshots')['data']};ids=[]
            for p in sorted(glob.glob(f'img/{d}-{f}/*.jpg')):
                if os.path.basename(p) in old:continue
                b=open(p,'rb').read();r=api('POST','/v1/appScreenshots',body('appScreenshots',{'fileName':os.path.basename(p),'fileSize':len(b)},{'appScreenshotSet':('appScreenshotSets',z)}))
                if not r:continue
                for o in r['data']['attributes']['uploadOperations']:requests.request(o['method'],o['url'],data=b[o['offset']:o['offset']+o['length']],headers={h['name']:h['value'] for h in o['requestHeaders']},timeout=120).raise_for_status()
                i=r['data']['id'];api('PATCH',f'/v1/appScreenshots/{i}',body('appScreenshots',{'uploaded':True,'sourceFileChecksum':hashlib.md5(b).hexdigest()},i=i));ids.append(i)
            print('картинки',l,T,'добавлено',len(ids),'было',len(old))
BLD=re.search(r'\d+',open('build.txt').read()).group()
def do_build():
    print('номер приложения',A)
    b=[x for x in api('GET',f'/v1/builds?filter[app]={A}')['data'] if x['attributes']['version']==BLD][0];print(b['attributes']['processingState'])
    print('сборка у версии',api('PATCH',f"/v1/appStoreVersions/{ver['id']}",body('appStoreVersions',rel={'build':('builds',b['id'])},i=ver['id'])) is not None)
def do_sale():
    p=api('GET',f'/v1/apps/{A}/appPricePoints?filter[territory]=USA&limit=10')['data'];z=[x for x in p if float(x['attributes']['customerPrice'])==0][0]
    b={'data':{'type':'appPriceSchedules','relationships':{'app':{'data':{'type':'apps','id':A}},'baseTerritory':{'data':{'type':'territories','id':'USA'}},'manualPrices':{'data':[{'type':'appPrices','id':'${p}'}]}}},'included':[{'type':'appPrices','id':'${p}','attributes':{'startDate':None},'relationships':{'appPricePoint':{'data':{'type':'appPricePoints','id':z['id']}}}}]}
    print('цена 0',bool(api('POST','/v1/appPriceSchedules',b)))
    T=[x['id'] for x in api('GET','/v1/territories?limit=200')['data']];off={'USA','CHN'}
    b={'data':{'type':'appAvailabilities','attributes':{'availableInNewTerritories':True},'relationships':{'app':{'data':{'type':'apps','id':A}},'territoryAvailabilities':{'data':[{'type':'territoryAvailabilities','id':'${'+t+'}'} for t in T]}}},'included':[{'type':'territoryAvailabilities','id':'${'+t+'}','attributes':{'available':t not in off,'preOrderEnabled':False},'relationships':{'territory':{'data':{'type':'territories','id':t}}}} for t in T]}
    print('стран',len(T),'выключены',sorted(off),bool(api('POST','/v2/appAvailabilities',b)))
def do_test():
    u=[x['attributes'] for x in api('GET','/v1/users?limit=10')['data']];u=[x for x in u if 'ACCOUNT_HOLDER' in x['roles']][0]
    for k in('username','firstName','lastName'):print('::add-mask::'+str(u[k]))
    g=[x for x in api('GET',f'/v1/betaGroups?filter[app]={A}')['data'] if x['attributes']['isInternalGroup']]
    g=g[0]['id'] if g else api('POST','/v1/betaGroups',body('betaGroups',{'name':'Family','isInternalGroup':True,'hasAccessToAllBuilds':True},{'app':('apps',A)}))['data']['id'];print('группа есть')
    t=api('GET',f'/v1/betaGroups/{g}/betaTesters')['data']
    if not t:print('проверяющий',bool(api('POST','/v1/betaTesters',{'data':{'type':'betaTesters','attributes':{'email':u['username'],'firstName':u['firstName'],'lastName':u['lastName']},'relationships':{'betaGroups':{'data':[{'type':'betaGroups','id':g}]}}}})))
    print('проверяющих',len(api('GET',f'/v1/betaGroups/{g}/betaTesters')['data']))
    b=[x for x in api('GET',f'/v1/builds?filter[app]={A}')['data']][0]
    print(api('GET',f"/v1/builds/{b['id']}/buildBetaDetail")['data']['attributes'],b['attributes'].get('usesNonExemptEncryption'))
def do_manual():
    print('ручной выпуск',api('PATCH',f"/v1/appStoreVersions/{ver['id']}",body('appStoreVersions',{'releaseType':'MANUAL'},i=ver['id']))['data']['attributes']['releaseType'])
def do_review():
    r=api('GET','/v1/reviewSubmissions?filter[app]=%s&limit=5&include=items'%A)
    for x in r['data']:print('отправка',x['id'],{k:v for k,v in x['attributes'].items()})
    for x in r.get('included',[]):print('часть',x['type'],x['attributes'])
    for x in r['data'][:1]:
        q=api('GET','/v1/reviewSubmissions/%s/items?limit=20&include=appStoreVersion'%x['id'])
        for y in q['data']:print('пункт',y['attributes'],[k for k,v in y['relationships'].items() if v.get('data')])
def do_notes():
    d=api('GET',f"/v1/appStoreVersions/{ver['id']}/appStoreReviewDetail")['data'];t=open('notes.txt',encoding='utf8').read().strip()
    print('заметки',len(t),bool(api('PATCH',f"/v1/appStoreReviewDetails/{d['id']}",body('appStoreReviewDetails',{'notes':t},i=d['id']))))
for c in sys.argv[1].split(','):print('==',c);globals()['do_'+c]()
