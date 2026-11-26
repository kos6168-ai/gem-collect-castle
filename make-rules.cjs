// Gem_Collect_Castle/database.rules.json 생성기(2026-11-10): 방은 상태 기계, 랭크 기록은 트랜잭션 노드 전체, 가입·랭크는 익명 금지.
// 숫자는 economy.config.js rank 블록과 같다: 승 20 · 패 10 · 티어 차이 한 단계당 2(1:1은 ×2 배율의 D) · 2분(120000) · 10분(600000) · 방 삭제 120000(클라 125000) · 5초 · 60초 · 57초(60초 자동 시작의 여유)
const fs=require('fs');
const MEMBER="auth != null && auth.token.firebase.sign_in_provider !== 'anonymous' && root.child('users/'+auth.uid+'/terms').exists()";
const S=[0,1,2,3];
const same=f=>`newData.child('${f}').val() === data.child('${f}').val()`;
const seatSame=i=>['uid','name','char','ready','tier','rp','lv'].map(f=>`newData.child('seats/${i}/${f}').val() === data.child('seats/${i}/${f}').val()`).join(' && ');
const RT=f=>`(root.child('rank/'+newData.child('mode').val()+'/'+auth.uid+'/${f}').exists() ? root.child('rank/'+newData.child('mode').val()+'/'+auth.uid+'/${f}').val() : 0)`;
// 랭크 방: 내 자리에 적는 tier·rp는 내 랭크 기록과 같아야 한다(상대 강함 계산의 근거, 앉은 뒤에는 못 바꾼다)
const seatRankOk=i=>`(newData.child('ranked').val() !== true || !newData.hasChild('seats/${i}') || newData.child('seats/${i}/uid').val() !== auth.uid || (newData.child('seats/${i}/tier').val() === ${RT('tier')} && newData.child('seats/${i}/rp').val() === ${RT('rp')}))`;
const seatMineOrEmpty=i=>`((!newData.hasChild('seats/${i}') || newData.child('seats/${i}/uid').val() === auth.uid) && (!data.hasChild('seats/${i}') || data.child('seats/${i}/uid').val() === auth.uid))`;
const SITTING=`(${S.map(i=>`data.child('seats/${i}/uid').val() === auth.uid`).join(' || ')})`;
const IMMUT=['mode','code','t0','host','ranked','pub'].map(same).join(' && ');
const SEATS_SAME=S.map(seatSame).join(' && ');
const NO_GO_AI_RES="!newData.hasChild('go') && !newData.hasChild('ai') && !newData.hasChild('result')";
const RANKED_OK=`(newData.child('ranked').val() !== true || (${MEMBER} && newData.child('mode').val() !== 'ffa' && !newData.hasChild('ai')))`;
const FULL=`((newData.child('mode').val() === '1v1' && newData.hasChild('seats/0') && newData.hasChild('seats/1')) || (newData.child('mode').val() === '2v2' && newData.hasChild('seats/0') && newData.hasChild('seats/1') && newData.hasChild('seats/2') && newData.hasChild('seats/3')))`;
const ALL_READY=S.map(i=>`(!data.hasChild('seats/${i}') || data.child('seats/${i}/ready').val() === true)`).join(' && ');
const AI_NO_OVERLAP=S.map(i=>`!(newData.hasChild('ai/${i}') && newData.hasChild('seats/${i}'))`).join(' && ');
const CREATE=`(!data.exists() && newData.child('state').val() === 'wait' && newData.child('host').val() === auth.uid && newData.child('t0').val() === now && newData.child('seats/0/uid').val() === auth.uid && !newData.hasChild('seats/1') && !newData.hasChild('seats/2') && !newData.hasChild('seats/3') && ${NO_GO_AI_RES} && ${RANKED_OK} && ${seatRankOk(0)})`;
const WAIT=`(data.child('state').val() === 'wait' && newData.child('state').val() === 'wait' && ${IMMUT} && ${NO_GO_AI_RES} && ${S.map(i=>`(${seatSame(i)} || ${seatMineOrEmpty(i)})`).join(' && ')} && ${S.map(seatRankOk).join(' && ')} && (newData.child('ranked').val() !== true || ${MEMBER}))`;
const START=`(data.child('state').val() === 'wait' && newData.child('state').val() === 'play' && ${IMMUT} && ${SEATS_SAME} && ${SITTING} && newData.child('go').val() === now && newData.child('seed').isNumber() && newData.child('authSeat').isNumber() && !newData.hasChild('result') && ${AI_NO_OVERLAP} && (${ALL_READY} || now >= data.child('t0').val() + 57000) && (newData.child('ranked').val() !== true || (${MEMBER} && !newData.hasChild('ai') && ${FULL})))`;
const PLAY_IMMUT=`${IMMUT} && ${SEATS_SAME} && newData.child('go').val() === data.child('go').val() && newData.child('seed').val() === data.child('seed').val() && newData.child('authSeat').val() === data.child('authSeat').val()`;
const CLAIM=`(data.child('state').val() === 'play' && newData.child('state').val() === 'play' && ${PLAY_IMMUT} && !data.hasChild('result') && newData.child('result/at').val() === now && newData.child('result/by').isString() && data.child('seats/'+newData.child('result/by').val()+'/uid').val() === auth.uid && newData.child('result/team').isNumber() && newData.child('result/team').val() >= -1 && newData.child('result/team').val() <= 2 && ((newData.child('result/why').val() === 'done' && now >= data.child('go').val() + 120000) || (newData.child('result/why').val() === 'time' && now >= data.child('go').val() + (data.child('mode').val() === '2v2' ? 410000 : 350000))))`;
const DONE=`(data.child('state').val() === 'play' && newData.child('state').val() === 'done' && ${PLAY_IMMUT} && data.hasChild('result') && ${['result/at','result/by','result/team','result/why'].map(same).join(' && ')})`;
const DELETE=`(!newData.exists() && ((data.child('state').val() === 'wait' && ${S.map(i=>`(!data.hasChild('seats/${i}') || data.child('seats/${i}/uid').val() === auth.uid)`).join(' && ')}) || (data.hasChild('result') && now >= data.child('result/at').val() + 120000) || now >= data.child('t0').val() + 840000))`;
// 랭크 기록
const OLD=(f,d=0)=>`(data.child('${f}').exists() ? data.child('${f}').val() : ${d})`;
const WEEK="(((now + 262800000) - (now + 262800000) % 604800000) / 604800000)";
const SEASON=`((${WEEK} - ${WEEK} % 4) / 4)`; // 2026-11-23: 4주 시즌(규칙은 달력 월을 못 셈)
const NEW0=f=>`(newData.child('${f}').exists() ? newData.child('${f}').val() : 0)`;
const DAY="(((now + 3600000) - (now + 3600000) % 86400000) / 86400000)";
const NICK_OK="newData.child('nick').isString() && newData.child('nick').val() === root.child('rank/profile/'+auth.uid+'/nick').val()";
const ROOM="root.child('vs/rooms/'+newData.child('last').val())";
const MYTEAM=`($mode === '1v1' ? (newData.child('seat').val() === '0' ? 0 : 1) : ((newData.child('seat').val() === '0' || newData.child('seat').val() === '1') ? 0 : 1))`;
const TIER_SAME=['tier','tp','ptk','tat'].map(f=>`newData.child('${f}').val() === ${OLD(f)}`).join(' && ')+` && ${NEW0('dv')} === ${OLD('dv')}`; // dv = 랭크 안 계급(0 Ⅲ · 1 Ⅱ · 2 Ⅰ), 경기로는 안 바뀐다
const T=i=>`${ROOM}.child('seats/${i}/tier').val()`;
const D1=`(newData.child('seat').val() === '0' ? 2*(${T(1)}-${T(0)}) : 2*(${T(0)}-${T(1)}))`;
const D2=`((newData.child('seat').val() === '0' || newData.child('seat').val() === '1') ? (${T(2)}+${T(3)})-(${T(0)}+${T(1)}) : (${T(0)}+${T(1)})-(${T(2)}+${T(3)}))`;
const DD=`($mode === '1v1' ? ${D1} : ${D2})`,GAIN=`(20 + 2*${DD})`,LOSSV=`(10 - ${DD})`;
const SP_BASE=`(${OLD('sk')} === ${WEEK} ? ${OLD('sp')} : 0)`;
const MP_BASE=`(${OLD('mk')} === ${SEASON} ? ${OLD('mp')} : 0)`;
const SEASON_OK=c=>`(!newData.child('mk').exists() || (newData.child('mk').val() === ${SEASON} && newData.child('ms').val() === newData.child('mk').val() * 10000000 + newData.child('mp').val() && ${c}))`; // 시즌 점수 mp(옛 화면은 안 써도 됨) · ms = 시즌×1천만 + mp(이번 시즌 Top 100 정렬)
const WIN=`(${MYTEAM} === ${ROOM}.child('result/team').val() && newData.child('rp').val() === ${OLD('rp')} + ${GAIN} && newData.child('total').val() === ${OLD('total')} + ${GAIN} && newData.child('w').val() === ${OLD('w')} + 1 && newData.child('l').val() === ${OLD('l')} && newData.child('sp').val() === ${SP_BASE} + ${GAIN} && ${SEASON_OK(`newData.child('mp').val() === ${MP_BASE} + ${GAIN}`)})`;
const LOSS=`(${MYTEAM} !== ${ROOM}.child('result/team').val() && newData.child('rp').val() === (${OLD('rp')} - ${LOSSV} < 0 ? 0 : ${OLD('rp')} - ${LOSSV}) && newData.child('total').val() === ${OLD('total')} && newData.child('l').val() === ${OLD('l')} + 1 && newData.child('w').val() === ${OLD('w')} && newData.child('sp').val() === (${SP_BASE} - ${LOSSV} < 0 ? 0 : ${SP_BASE} - ${LOSSV}) && ${SEASON_OK(`newData.child('mp').val() === (${MP_BASE} - ${LOSSV} < 0 ? 0 : ${MP_BASE} - ${LOSSV})`)})`;
const MATCH=`(newData.child('at').val() === now && newData.child('games').val() === ${OLD('games')} + 1 && newData.child('games').val() === newData.child('w').val() + newData.child('l').val() && ${NICK_OK} && newData.child('last').isString() && newData.child('seat').isString() && ${ROOM}.child('ranked').val() === true && ${ROOM}.child('mode').val() === $mode && ${ROOM}.child('result/team').val() >= 0 && now - ${ROOM}.child('result/at').val() < 600000 && ${ROOM}.child('go').val() > ${OLD('at')} && ${ROOM}.child('seats/'+newData.child('seat').val()+'/uid').val() === auth.uid && !${ROOM}.hasChild('ai') && ${ROOM}.hasChild('seats/0') && ${ROOM}.hasChild('seats/1') && ($mode === '1v1' || (${ROOM}.hasChild('seats/2') && ${ROOM}.hasChild('seats/3'))) && ${TIER_SAME} && newData.child('sk').val() === ${WEEK} && (${WIN} || ${LOSS}))`;
const RENAME=`(data.exists() && ${NICK_OK} && ${['rp','total','games','w','l','at','last','seat','tier','tp','ptk','tat','sp','sk','dv','mp','mk','ms'].map(same).join(' && ')})`;
const STEP_N=`(newData.child('tier').val() * 3 + ${NEW0('dv')})`,STEP_O=`(${OLD('tier')} * 3 + ${OLD('dv')})`;
const TIER=`(data.exists() && data.child('games').val() >= 5 && newData.child('tp').val() === ${WEEK} && ${OLD('tp')} < ${WEEK} && newData.child('ptk').val() === ${OLD('tier')} && newData.child('tat').val() === now && newData.child('tier').isNumber() && newData.child('tier').val() >= 0 && newData.child('tier').val() <= 4 && ${STEP_N} - ${STEP_O} <= 1 && ${STEP_N} - ${STEP_O} >= -1 && (${STEP_N} <= ${STEP_O} || ${OLD('sk')} === ${WEEK} - 1) && ${NEW0('dv')} >= 0 && ${NEW0('dv')} <= 2 && ${['nick','rp','total','games','w','l','at','last','seat','sp','sk','mp','mk','ms'].map(same).join(' && ')})`; // 주마다 15칸 사다리(스톤 Ⅲ ~ 선스톤 Ⅰ)에서 한 칸씩(2026-11-23)
const NICK_RE="/^[가-힣A-Za-z0-9]{2,10}$/";
const num=(min)=>({".validate":`newData.isNumber()${min!=null?` && newData.val() >= ${min}`:''}`});
const rules={rules:{
  vs:{
    open:{".read":"auth != null",
      "$mode":{"$rid":{".write":`auth != null && (!newData.exists() || (root.child('vs/rooms/'+$rid+'/host').val() === auth.uid && (($mode !== 'r1v1' && $mode !== 'r2v2') || ${MEMBER})))`,
        ".validate":"($mode === '1v1' || $mode === '2v2' || $mode === 'ffa' || $mode === 'r1v1' || $mode === 'r2v2') && newData.child('t').val() === now"},
        ".indexOn":["t"]}},
    codes:{"$code":{".read":"auth != null",".write":"auth != null && (!newData.exists() || !data.exists())",
      ".validate":"$code.matches(/^[0-9]{4}$/) && newData.isString() && newData.val().matches(/^-[A-Za-z0-9_-]{19}$/)"}},
    rooms:{".read":"auth != null",".indexOn":["t0"],
      "$rid":{".read":"auth != null",
        ".write":`auth != null && (${CREATE} || ${WAIT} || ${START} || ${CLAIM} || ${DONE} || ${DELETE})`,
        ".validate":"newData.hasChildren(['mode','code','t0','state','host'])",
        mode:{".validate":"newData.val() === '1v1' || newData.val() === '2v2' || newData.val() === 'ffa'"},
        code:{".validate":"newData.isString() && newData.val().matches(/^[0-9]{4}$/)"},
        state:{".validate":"newData.val() === 'wait' || newData.val() === 'play' || newData.val() === 'done'"},
        t0:num(),host:{".validate":"newData.isString() && newData.val().length <= 128"},pub:{".validate":"newData.isBoolean()"},ranked:{".validate":"newData.isBoolean()"},
        go:num(),seed:num(),authSeat:num(0),
        seats:{"$i":{".validate":"$i.matches(/^[0-3]$/) && newData.hasChildren(['uid','name','char'])",
          uid:{".validate":"newData.isString() && newData.val().length <= 128"},name:{".validate":"newData.isString() && newData.val().length <= 24"},char:{".validate":"newData.isString() && newData.val().length <= 12"},ready:{".validate":"newData.isBoolean()"},tier:num(0),rp:num(0),lv:num(1),"$other":{".validate":false}}},
        ai:{"$i":{".validate":"$i.matches(/^[0-3]$/)",char:{".validate":"newData.isString() && newData.val().length <= 12"},"$other":{".validate":false}}},
        result:{".validate":"newData.hasChildren(['team','why','at','by'])",team:num(),why:{".validate":"newData.isString() && newData.val().length <= 8"},at:num(),by:{".validate":"newData.isString() && newData.val().matches(/^[0-3]$/)"},"$other":{".validate":false}},
        "$other":{".validate":false}}},
    games:{"$rid":{".read":"auth != null",".write":"auth != null && !newData.exists()",
      p:{"$seat":{".write":"auth != null",".validate":"$seat.matches(/^[0-3]$/)"}},
      ev:{"$e":{".write":"auth != null && !data.exists()",".validate":"newData.hasChildren(['f','to','k'])"}}}}},
  users:{"$uid":{".read":"auth != null && auth.uid === $uid",
    ".write":"auth != null && auth.uid === $uid && (auth.token.firebase.sign_in_provider !== 'anonymous' || !newData.exists())",
    ".validate":"newData.hasChildren(['terms','at'])",terms:{".validate":"newData.isString() && newData.val().length <= 20"},at:num(),name:{".validate":"newData.isString() && newData.val().length <= 40"},"$other":{".validate":false}}},
  rank:{
    profile:{"$uid":{".read":"auth != null && auth.uid === $uid",
      ".write":`${MEMBER} && auth.uid === $uid && (!newData.exists() || (newData.child('at').val() === now && (!data.exists() || now - data.child('at').val() >= 60000) && newData.child('nick').isString() && newData.child('nick').val().matches(${NICK_RE}) && root.child('rank/nicks/'+newData.child('nick').val()).val() === auth.uid))`,
      ".validate":"newData.hasChildren(['nick','at'])",nick:{".validate":"newData.isString()"},at:num(),"$other":{".validate":false}}},
    nicks:{"$nick":{".read":"auth != null",
      ".write":`${MEMBER} && ((!data.exists() && newData.val() === auth.uid) || (data.val() === auth.uid && !newData.exists()))`,
      ".validate":`$nick.matches(${NICK_RE}) && newData.isString()`}},
    meta:{"$mode":{".read":"auth != null",
      changedAt:{".write":`${MEMBER} && ($mode === '1v1' || $mode === '2v2') && newData.val() === now && (!data.exists() || now - data.val() >= 5000) && ((root.child('rank/'+$mode+'/'+auth.uid+'/at').exists() && now - root.child('rank/'+$mode+'/'+auth.uid+'/at').val() < 60000) || (root.child('rank/'+$mode+'/'+auth.uid+'/tat').exists() && now - root.child('rank/'+$mode+'/'+auth.uid+'/tat').val() < 60000) || (root.child('rank/profile/'+auth.uid+'/at').exists() && now - root.child('rank/profile/'+auth.uid+'/at').val() < 60000))`},
      snap:{".write":`${MEMBER} && ($mode === '1v1' || $mode === '2v2') && newData.child('day').val() === ${DAY} && (!data.exists() || data.child('day').val() < ${DAY})`,
        ".validate":"newData.hasChildren(['day'])",day:num(),
        prev:{"$u":{".validate":"newData.isNumber() && newData.val() >= 1 && newData.val() <= 100 && root.child('rank/'+$mode+'/'+$u).exists()"}},"$other":{".validate":false}},
      "$other":{".validate":false}}},
    "$mode":{".read":`auth != null && ($mode === '1v1' || $mode === '2v2') && ((query.orderByChild === 'rp' && query.limitToLast <= 10) || (query.orderByChild === 'ms' && query.limitToLast <= 100) || (${MEMBER} && (query.orderByChild === 'tier' || query.orderByChild === 'ptk')))`,
      ".indexOn":["rp","tier","ptk","ms"],
      "$uid":{".read":"auth != null && auth.uid === $uid",
        ".write":`${MEMBER} && auth.uid === $uid && ($mode === '1v1' || $mode === '2v2') && (!newData.exists() || ${MATCH} || ${RENAME} || ${TIER})`,
        ".validate":"newData.hasChildren(['nick','rp','total','games','w','l','at','sp','sk','tier','tp'])",
        nick:{".validate":"newData.isString() && newData.val().length <= 10"},rp:num(0),total:num(0),games:num(0),w:num(0),l:num(0),at:num(),
        last:{".validate":"newData.isString() && newData.val().length <= 40"},seat:{".validate":"newData.isString() && newData.val().matches(/^[0-3]$/)"},
        tier:num(0),tp:num(0),ptk:num(0),tat:num(0),sp:num(0),sk:num(0),lv:num(1),dv:{".validate":"newData.isNumber() && newData.val() >= 0 && newData.val() <= 2"},mp:num(0),mk:num(0),ms:num(0),"$other":{".validate":false}}}}
}};
const out=process.argv[2]||require('path').join(__dirname,'database.rules.json'); // 2026-11-23: 게임 폴더로 옮김(계급 dv · 4주 시즌 mp/mk/ms · Top 100)
fs.writeFileSync(out,JSON.stringify(rules,null,2)+'\n');
const txt=fs.readFileSync(out,'utf8');console.log('규칙 파일',txt.length,'바이트 · 방 .write 길이',rules.rules.vs.rooms.$rid['.write'].length,'· 기록 .write 길이',rules.rules.rank.$mode.$uid['.write'].length);
